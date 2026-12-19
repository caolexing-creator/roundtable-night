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
*/var tv=0,Nf=1,iv=2,Bp=1,Bu=2,ha=3,Ga=0,Fi=1,ai=2,Oa=0,Ha=1,Yi=2,kf=3,Ff=4,rv=5,dn=100,av=101,nv=102,sv=103,ov=104,lv=200,cv=201,hv=202,uv=203,Yh=204,Kh=205,dv=206,fv=207,pv=208,mv=209,gv=210,vv=211,xv=212,_v=213,yv=214,Jh=0,Qh=1,eu=2,ps=3,tu=4,iu=5,ru=6,au=7,Gu=0,bv=1,Mv=2,Va=0,Sv=1,wv=2,Tv=3,Ev=4,Av=5,Rv=6,Cv=7,Gp=300,ms=301,gs=302,nu=303,su=304,Kl=306,ou=1e3,pn=1001,lu=1002,nr=1003,Lv=1004,ul=1005,gr=1006,ph=1007,mn=1008,Gr=1009,$p=1010,Wp=1011,yo=1012,$u=1013,fa=1014,ua=1015,To=1016,Wu=1017,ju=1018,bo=1020,jp=35902,qp=35899,Xp=1021,Zp=1022,Lr=1023,Mo=1026,So=1027,Yp=1028,qu=1029,Kp=1030,Xu=1031,Zu=1033,Fl=33776,Ol=33777,Hl=33778,Vl=33779,cu=35840,hu=35841,uu=35842,du=35843,fu=36196,pu=37492,mu=37496,gu=37808,vu=37809,xu=37810,_u=37811,yu=37812,bu=37813,Mu=37814,Su=37815,wu=37816,Tu=37817,Eu=37818,Au=37819,Ru=37820,Cu=37821,Lu=36492,Iu=36494,Pu=36495,Du=36283,Uu=36284,zu=36285,Nu=36286,Wl=2300,ku=2301,mh=2302,Of=2400,Hf=2401,Vf=2402,Iv=3200,Pv=3201,Jp=0,Dv=1,Fa="",Si="srgb",vs="srgb-linear",jl="linear",$t="srgb",$n=7680,Bf=519,Uv=512,zv=513,Nv=514,Qp=515,kv=516,Fv=517,Ov=518,Hv=519,Fu=35044,ma=35048,Gf="300 es",Br=2e3,ql=2001,_s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gh=Math.PI/180,Ou=180/Math.PI;function Ba(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ni[e&255]+Ni[e>>8&255]+Ni[e>>16&255]+Ni[e>>24&255]+"-"+Ni[t&255]+Ni[t>>8&255]+"-"+Ni[t>>16&15|64]+Ni[t>>24&255]+"-"+Ni[i&63|128]+Ni[i>>8&255]+"-"+Ni[i>>16&255]+Ni[i>>24&255]+Ni[r&255]+Ni[r>>8&255]+Ni[r>>16&255]+Ni[r>>24&255]).toLowerCase()}function At(e,t,i){return Math.max(t,Math.min(i,e))}function Vv(e,t){return(e%t+t)%t}function vh(e,t,i){return(1-i)*e+i*t}function Vr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Wt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var lt=class em{constructor(t=0,i=0){em.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(At(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ir=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],u=i[r+3],f=a[n+0],d=a[n+1],_=a[n+2],v=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(s===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=v;return}if(u!==v||o!==f||l!==d||c!==_){let m=1-s,p=o*f+l*d+c*_+u*v,h=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let S=Math.sqrt(y),M=Math.atan2(S,p*h);m=Math.sin(m*M)/S,s=Math.sin(s*M)/S}let x=s*h;if(o=o*m+f*x,l=l*m+d*x,c=c*m+_*x,u=u*m+v*x,m===1-s){let S=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=S,l*=S,c*=S,u*=S}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],u=a[n],f=a[n+1],d=a[n+2],_=a[n+3];return e[t]=s*_+c*u+o*d-l*f,e[t+1]=o*_+c*f+l*u-s*d,e[t+2]=l*_+c*d+s*f-o*u,e[t+3]=c*_-s*u-o*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),u=s(a/2),f=o(i/2),d=o(r/2),_=o(a/2);switch(n){case"XYZ":this._x=f*c*u+l*d*_,this._y=l*d*u-f*c*_,this._z=l*c*_+f*d*u,this._w=l*c*u-f*d*_;break;case"YXZ":this._x=f*c*u+l*d*_,this._y=l*d*u-f*c*_,this._z=l*c*_-f*d*u,this._w=l*c*u+f*d*_;break;case"ZXY":this._x=f*c*u-l*d*_,this._y=l*d*u+f*c*_,this._z=l*c*_+f*d*u,this._w=l*c*u-f*d*_;break;case"ZYX":this._x=f*c*u-l*d*_,this._y=l*d*u+f*c*_,this._z=l*c*_-f*d*u,this._w=l*c*u+f*d*_;break;case"YZX":this._x=f*c*u+l*d*_,this._y=l*d*u+f*c*_,this._z=l*c*_-f*d*u,this._w=l*c*u-f*d*_;break;case"XZY":this._x=f*c*u-l*d*_,this._y=l*d*u-f*c*_,this._z=l*c*_+f*d*u,this._w=l*c*u+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],u=t[10],f=i+s+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>u){let d=2*Math.sqrt(1+i-s-u);this._w=(c-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>u){let d=2*Math.sqrt(1+s-i-u);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+u-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),u=Math.sin((1-t)*c)/l,f=Math.sin(t*c)/l;return this._w=n*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class tm{constructor(t=0,i=0,r=0){tm.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion($f.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion($f.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*a-o*r),u=2*(o*i-n*a),f=2*(n*r-s*i);return this.x=i+l*c+s*f-o*u,this.y=r+l*u+o*c-n*f,this.z=a+l*f+n*u-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this.z=At(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this.z=At(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(At(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new K,$f=new Ir,dt=class im{constructor(t,i,r,a,n,s,o,l,c){im.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c)}set(t,i,r,a,n,s,o,l,c){let u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=i,u[4]=n,u[5]=l,u[6]=r,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],u=r[4],f=r[7],d=r[2],_=r[5],v=r[8],m=a[0],p=a[3],h=a[6],y=a[1],x=a[4],S=a[7],M=a[2],b=a[5],w=a[8];return n[0]=s*m+o*y+l*M,n[3]=s*p+o*x+l*b,n[6]=s*h+o*S+l*w,n[1]=c*m+u*y+f*M,n[4]=c*p+u*x+f*b,n[7]=c*h+u*S+f*w,n[2]=d*m+_*y+v*M,n[5]=d*p+_*x+v*b,n[8]=d*h+_*S+v*w,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return i*s*u-i*o*c-r*n*u+r*o*l+a*n*c-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*s-o*c,d=o*l-u*n,_=c*n-s*l,v=i*f+r*d+a*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=f*m,t[1]=(a*c-u*r)*m,t[2]=(o*r-a*s)*m,t[3]=d*m,t[4]=(u*i-a*l)*m,t[5]=(a*n-o*i)*m,t[6]=_*m,t[7]=(r*l-c*i)*m,t[8]=(s*i-r*n)*m,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-a*c,a*l,-a*(-c*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(_h.makeScale(t,i)),this}rotate(t){return this.premultiply(_h.makeRotation(-t)),this}translate(t,i){return this.premultiply(_h.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_h=new dt;function rm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Bv(){let e=Xl("canvas");return e.style.display="block",e}var Wf={};function wo(e){e in Wf||(Wf[e]=!0,console.warn(e))}function Gv(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var jf=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $v(){let e={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===$t&&(a.r=da(a.r),a.g=da(a.g),a.b=da(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===$t&&(a.r=fs(a.r),a.g=fs(a.g),a.b=fs(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Fa?jl:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vs]:{primaries:t,whitePoint:r,transfer:jl,toXYZ:jf,fromXYZ:qf,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:t,whitePoint:r,transfer:$t,toXYZ:jf,fromXYZ:qf,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),e}var Dt=$v();function da(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function fs(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Wn,Wv=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wn===void 0&&(Wn=Xl("canvas")),Wn.width=e.width,Wn.height=e.height;let r=Wn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Wn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=da(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(da(t[i]/255)*255):t[i]=da(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jv=0,Yu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Ba(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(yh(r[n].image)):a.push(yh(r[n]))}else a=yh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function yh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Wv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qv=0,bh=new K,Pr=class Bl extends _s{constructor(t=Bl.DEFAULT_IMAGE,i=Bl.DEFAULT_MAPPING,r=pn,a=pn,n=gr,s=mn,o=Lr,l=Gr,c=Bl.DEFAULT_ANISOTROPY,u=Fa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=Ba(),this.name="",this.source=new Yu(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ou:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case lu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ou:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case lu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pr.DEFAULT_IMAGE=null;Pr.DEFAULT_MAPPING=Gp;Pr.DEFAULT_ANISOTROPY=1;var kt=class am{constructor(t=0,i=0,r=0,a=1){am.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],c=s[8],u=s[1],f=s[5],d=s[9],_=s[2],v=s[6],m=s[10];if(Math.abs(l-u)<.01&&Math.abs(c-_)<.01&&Math.abs(d-v)<.01){if(Math.abs(l+u)<.1&&Math.abs(c+_)<.1&&Math.abs(d+v)<.1&&Math.abs(o+f+m-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let h=(o+1)/2,y=(f+1)/2,x=(m+1)/2,S=(l+u)/4,M=(c+_)/4,b=(d+v)/4;return h>y&&h>x?h<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(h),a=S/r,n=M/r):y>x?y<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(y),r=S/a,n=b/a):x<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(x),r=M/n,a=b/n),this.set(r,a,n,i),this}let p=Math.sqrt((v-d)*(v-d)+(c-_)*(c-_)+(u-l)*(u-l));return Math.abs(p)<.001&&(p=1),this.x=(v-d)/p,this.y=(c-_)/p,this.z=(u-l)/p,this.w=Math.acos((o+f+m-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this.z=At(this.z,t.z,i.z),this.w=At(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this.z=At(this.z,t,i),this.w=At(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xv=class extends _s{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new Pr(r);this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:gr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Yu(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pa=class extends Xv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},nm=class extends Pr{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nr,this.minFilter=nr,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Zv=class extends Pr{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nr,this.minFilter=nr,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ar.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ar.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ar.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ar):Ar.fromBufferAttribute(a,n),Ar.applyMatrix4(e.matrixWorld),this.expandByPoint(Ar);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dl.copy(i.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ar),Ar.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),fl.subVectors(this.max,co),jn.subVectors(e.a,co),qn.subVectors(e.b,co),Xn.subVectors(e.c,co),Pa.subVectors(qn,jn),Da.subVectors(Xn,qn),an.subVectors(jn,Xn);let t=[0,-Pa.z,Pa.y,0,-Da.z,Da.y,0,-an.z,an.y,Pa.z,0,-Pa.x,Da.z,0,-Da.x,an.z,0,-an.x,-Pa.y,Pa.x,0,-Da.y,Da.x,0,-an.y,an.x,0];return!Mh(t,jn,qn,Xn,fl)||(t=[1,0,0,0,1,0,0,0,1],!Mh(t,jn,qn,Xn,fl))?!1:(pl.crossVectors(Pa,Da),t=[pl.x,pl.y,pl.z],Mh(t,jn,qn,Xn,fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ar).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ar).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},na=[new K,new K,new K,new K,new K,new K,new K,new K],Ar=new K,dl=new gn,jn=new K,qn=new K,Xn=new K,Pa=new K,Da=new K,an=new K,co=new K,fl=new K,pl=new K,nn=new K;function Mh(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){nn.fromArray(e,n);let o=a.x*Math.abs(nn.x)+a.y*Math.abs(nn.y)+a.z*Math.abs(nn.z),l=t.dot(nn),c=i.dot(nn),u=r.dot(nn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Yv=new gn,ho=new K,Sh=new K,Jl=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yv.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ho,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(Sh)),this.expandByPoint(ho.copy(e.center).sub(Sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sa=new K,wh=new K,ml=new K,Ua=new K,Th=new K,gl=new K,Eh=new K,sm=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sa.copy(this.origin).addScaledVector(this.direction,t),sa.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){wh.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(wh);let a=e.distanceTo(t)*.5,n=-this.direction.dot(ml),s=Ua.dot(this.direction),o=-Ua.dot(ml),l=Ua.lengthSq(),c=Math.abs(1-n*n),u,f,d,_;if(c>0)if(u=n*o-s,f=n*s-o,_=a*c,u>=0)if(f>=-_)if(f<=_){let v=1/c;u*=v,f*=v,d=u*(u+n*f+2*s)+f*(n*u+f+2*o)+l}else f=a,u=Math.max(0,-(n*f+s)),d=-u*u+f*(f+2*o)+l;else f=-a,u=Math.max(0,-(n*f+s)),d=-u*u+f*(f+2*o)+l;else f<=-_?(u=Math.max(0,-(-n*a+s)),f=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+f*(f+2*o)+l):f<=_?(u=0,f=Math.min(Math.max(-a,-o),a),d=f*(f+2*o)+l):(u=Math.max(0,-(n*a+s)),f=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+f*(f+2*o)+l);else f=n>0?-a:a,u=Math.max(0,-(n*f+s)),d=-u*u+f*(f+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wh).addScaledVector(ml,f),d}intersectSphere(e,t){sa.subVectors(e.center,this.origin);let i=sa.dot(this.direction),r=sa.dot(sa)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),c>=0?(a=(e.min.y-f.y)*c,n=(e.max.y-f.y)*c):(a=(e.max.y-f.y)*c,n=(e.min.y-f.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),u>=0?(s=(e.min.z-f.z)*u,o=(e.max.z-f.z)*u):(s=(e.max.z-f.z)*u,o=(e.min.z-f.z)*u),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sa)!==null}intersectTriangle(e,t,i,r,a){Th.subVectors(t,e),gl.subVectors(i,e),Eh.crossVectors(Th,gl);let n=this.direction.dot(Eh),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Ua.subVectors(this.origin,e);let o=s*this.direction.dot(gl.crossVectors(Ua,gl));if(o<0)return null;let l=s*this.direction.dot(Th.cross(Ua));if(l<0||o+l>n)return null;let c=-s*Ua.dot(Eh);return c<0?null:this.at(c/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class Hu{constructor(t,i,r,a,n,s,o,l,c,u,f,d,_,v,m,p){Hu.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c,u,f,d,_,v,m,p)}set(t,i,r,a,n,s,o,l,c,u,f,d,_,v,m,p){let h=this.elements;return h[0]=t,h[4]=i,h[8]=r,h[12]=a,h[1]=n,h[5]=s,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=_,h[7]=v,h[11]=m,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hu().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/Zn.setFromMatrixColumn(t,0).length(),n=1/Zn.setFromMatrixColumn(t,1).length(),s=1/Zn.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),u=Math.cos(n),f=Math.sin(n);if(t.order==="XYZ"){let d=s*u,_=s*f,v=o*u,m=o*f;i[0]=l*u,i[4]=-l*f,i[8]=c,i[1]=_+v*c,i[5]=d-m*c,i[9]=-o*l,i[2]=m-d*c,i[6]=v+_*c,i[10]=s*l}else if(t.order==="YXZ"){let d=l*u,_=l*f,v=c*u,m=c*f;i[0]=d+m*o,i[4]=v*o-_,i[8]=s*c,i[1]=s*f,i[5]=s*u,i[9]=-o,i[2]=_*o-v,i[6]=m+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*u,_=l*f,v=c*u,m=c*f;i[0]=d-m*o,i[4]=-s*f,i[8]=v+_*o,i[1]=_+v*o,i[5]=s*u,i[9]=m-d*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*u,_=s*f,v=o*u,m=o*f;i[0]=l*u,i[4]=v*c-_,i[8]=d*c+m,i[1]=l*f,i[5]=m*c+d,i[9]=_*c-v,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,_=s*c,v=o*l,m=o*c;i[0]=l*u,i[4]=m-d*f,i[8]=v*f+_,i[1]=f,i[5]=s*u,i[9]=-o*u,i[2]=-c*u,i[6]=_*f+v,i[10]=d-m*f}else if(t.order==="XZY"){let d=s*l,_=s*c,v=o*l,m=o*c;i[0]=l*u,i[4]=-f,i[8]=c*u,i[1]=d*f+m,i[5]=s*u,i[9]=_*f-v,i[2]=v*f-_,i[6]=o*u,i[10]=m*f+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kv,t,Jv)}lookAt(t,i,r){let a=this.elements;return rr.subVectors(t,i),rr.lengthSq()===0&&(rr.z=1),rr.normalize(),za.crossVectors(r,rr),za.lengthSq()===0&&(Math.abs(r.z)===1?rr.x+=1e-4:rr.z+=1e-4,rr.normalize(),za.crossVectors(r,rr)),za.normalize(),vl.crossVectors(rr,za),a[0]=za.x,a[4]=vl.x,a[8]=rr.x,a[1]=za.y,a[5]=vl.y,a[9]=rr.y,a[2]=za.z,a[6]=vl.z,a[10]=rr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],u=r[1],f=r[5],d=r[9],_=r[13],v=r[2],m=r[6],p=r[10],h=r[14],y=r[3],x=r[7],S=r[11],M=r[15],b=a[0],w=a[4],A=a[8],T=a[12],E=a[1],C=a[5],L=a[9],R=a[13],I=a[2],D=a[6],P=a[10],F=a[14],V=a[3],j=a[7],Q=a[11],ne=a[15];return n[0]=s*b+o*E+l*I+c*V,n[4]=s*w+o*C+l*D+c*j,n[8]=s*A+o*L+l*P+c*Q,n[12]=s*T+o*R+l*F+c*ne,n[1]=u*b+f*E+d*I+_*V,n[5]=u*w+f*C+d*D+_*j,n[9]=u*A+f*L+d*P+_*Q,n[13]=u*T+f*R+d*F+_*ne,n[2]=v*b+m*E+p*I+h*V,n[6]=v*w+m*C+p*D+h*j,n[10]=v*A+m*L+p*P+h*Q,n[14]=v*T+m*R+p*F+h*ne,n[3]=y*b+x*E+S*I+M*V,n[7]=y*w+x*C+S*D+M*j,n[11]=y*A+x*L+S*P+M*Q,n[15]=y*T+x*R+S*F+M*ne,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],_=t[14],v=t[3],m=t[7],p=t[11],h=t[15];return v*(+n*l*f-a*c*f-n*o*d+r*c*d+a*o*_-r*l*_)+m*(+i*l*_-i*c*d+n*s*d-a*s*_+a*c*u-n*l*u)+p*(+i*c*f-i*o*_-n*s*f+r*s*_+n*o*u-r*c*u)+h*(-a*o*u-i*l*f+i*o*d+a*s*f-r*s*d+r*l*u)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],_=t[11],v=t[12],m=t[13],p=t[14],h=t[15],y=f*p*c-m*d*c+m*l*_-o*p*_-f*l*h+o*d*h,x=v*d*c-u*p*c-v*l*_+s*p*_+u*l*h-s*d*h,S=u*m*c-v*f*c+v*o*_-s*m*_-u*o*h+s*f*h,M=v*f*l-u*m*l-v*o*d+s*m*d+u*o*p-s*f*p,b=i*y+r*x+a*S+n*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=y*w,t[1]=(m*d*n-f*p*n-m*a*_+r*p*_+f*a*h-r*d*h)*w,t[2]=(o*p*n-m*l*n+m*a*c-r*p*c-o*a*h+r*l*h)*w,t[3]=(f*l*n-o*d*n-f*a*c+r*d*c+o*a*_-r*l*_)*w,t[4]=x*w,t[5]=(u*p*n-v*d*n+v*a*_-i*p*_-u*a*h+i*d*h)*w,t[6]=(v*l*n-s*p*n-v*a*c+i*p*c+s*a*h-i*l*h)*w,t[7]=(s*d*n-u*l*n+u*a*c-i*d*c-s*a*_+i*l*_)*w,t[8]=S*w,t[9]=(v*f*n-u*m*n-v*r*_+i*m*_+u*r*h-i*f*h)*w,t[10]=(s*m*n-v*o*n+v*r*c-i*m*c-s*r*h+i*o*h)*w,t[11]=(u*o*n-s*f*n-u*r*c+i*f*c+s*r*_-i*o*_)*w,t[12]=M*w,t[13]=(u*m*a-v*f*a+v*r*d-i*m*d-u*r*p+i*f*p)*w,t[14]=(v*o*a-s*m*a-v*r*l+i*m*l+s*r*p-i*o*p)*w,t[15]=(s*f*a-u*o*a+u*r*l-i*f*l-s*r*d+i*o*d)*w,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,c=n*s,u=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+r,u*l-a*s,0,c*l-a*o,u*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,u=s+s,f=o+o,d=n*c,_=n*u,v=n*f,m=s*u,p=s*f,h=o*f,y=l*c,x=l*u,S=l*f,M=r.x,b=r.y,w=r.z;return a[0]=(1-(m+h))*M,a[1]=(_+S)*M,a[2]=(v-x)*M,a[3]=0,a[4]=(_-S)*b,a[5]=(1-(d+h))*b,a[6]=(p+y)*b,a[7]=0,a[8]=(v+x)*w,a[9]=(p-y)*w,a[10]=(1-(d+m))*w,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=Zn.set(a[0],a[1],a[2]).length(),s=Zn.set(a[4],a[5],a[6]).length(),o=Zn.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Rr.copy(this);let l=1/n,c=1/s,u=1/o;return Rr.elements[0]*=l,Rr.elements[1]*=l,Rr.elements[2]*=l,Rr.elements[4]*=c,Rr.elements[5]*=c,Rr.elements[6]*=c,Rr.elements[8]*=u,Rr.elements[9]*=u,Rr.elements[10]*=u,i.setFromRotationMatrix(Rr),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=Br,l=!1){let c=this.elements,u=2*n/(i-t),f=2*n/(r-a),d=(i+t)/(i-t),_=(r+a)/(r-a),v,m;if(l)v=n/(s-n),m=s*n/(s-n);else if(o===Br)v=-(s+n)/(s-n),m=-2*s*n/(s-n);else if(o===ql)v=-s/(s-n),m=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Br,l=!1){let c=this.elements,u=2/(i-t),f=2/(r-a),d=-(i+t)/(i-t),_=-(r+a)/(r-a),v,m;if(l)v=1/(s-n),m=s/(s-n);else if(o===Br)v=-2/(s-n),m=-(s+n)/(s-n);else if(o===ql)v=-1/(s-n),m=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Zn=new K,Rr=new Ot,Kv=new K(0,0,0),Jv=new K(1,1,1),za=new K,vl=new K,rr=new K,Xf=new Ot,Zf=new Ir,$r=class om{constructor(t=0,i=0,r=0,a=om.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],u=a[9],f=a[2],d=a[6],_=a[10];switch(i){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,n),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,_),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,_),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,n)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-At(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xf,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$r.DEFAULT_ORDER="XYZ";var lm=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qv=0,Yf=new K,Yn=new Ir,oa=new Ot,xl=new K,uo=new K,ex=new K,tx=new Ir,Kf=new K(1,0,0),Jf=new K(0,1,0),Qf=new K(0,0,1),ep={type:"added"},ix={type:"removed"},Kn={type:"childadded",child:null},Ah={type:"childremoved",child:null},Wi=class Gl extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=Ba(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gl.DEFAULT_UP.clone();let t=new K,i=new $r,r=new Ir,a=new K(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ot},normalMatrix:{value:new dt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Gl.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gl.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Yn.setFromAxisAngle(t,i),this.quaternion.multiply(Yn),this}rotateOnWorldAxis(t,i){return Yn.setFromAxisAngle(t,i),this.quaternion.premultiply(Yn),this}rotateX(t){return this.rotateOnAxis(Kf,t)}rotateY(t){return this.rotateOnAxis(Jf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,i){return Yf.copy(t).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Kf,t)}translateY(t){return this.translateOnAxis(Jf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oa.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?xl.copy(t):xl.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oa.lookAt(uo,xl,this.up):oa.lookAt(xl,uo,this.up),this.quaternion.setFromRotationMatrix(oa),a&&(oa.extractRotation(a.matrixWorld),Yn.setFromRotationMatrix(oa),this.quaternion.premultiply(Yn.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ep),Kn.child=t,this.dispatchEvent(Kn),Kn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(ix),Ah.child=t,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oa.multiply(t.parent.matrixWorld)),t.applyMatrix4(oa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ep),Kn.child=t,this.dispatchEvent(Kn),Kn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,ex),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,tx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];n(t.shapes,f)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),u=s(t.images),f=s(t.shapes),d=s(t.skeletons),_=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),u.length>0&&(r.images=u),f.length>0&&(r.shapes=f),d.length>0&&(r.skeletons=d),_.length>0&&(r.animations=_),v.length>0&&(r.nodes=v)}return r.object=a,r;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};Wi.DEFAULT_UP=new K(0,1,0);Wi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cr=new K,la=new K,Rh=new K,ca=new K,Jn=new K,Qn=new K,tp=new K,Ch=new K,Lh=new K,Ih=new K,Ph=new kt,Dh=new kt,Uh=new kt,ls=class cs{constructor(t=new K,i=new K,r=new K){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Cr.subVectors(t,i),a.cross(Cr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Cr.subVectors(a,i),la.subVectors(r,i),Rh.subVectors(t,i);let s=Cr.dot(Cr),o=Cr.dot(la),l=Cr.dot(Rh),c=la.dot(la),u=la.dot(Rh),f=s*c-o*o;if(f===0)return n.set(0,0,0),null;let d=1/f,_=(c*l-o*u)*d,v=(s*u-o*l)*d;return n.set(1-_-v,v,_)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,ca)===null?!1:ca.x>=0&&ca.y>=0&&ca.x+ca.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,ca)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,ca.x),l.addScaledVector(s,ca.y),l.addScaledVector(o,ca.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return Ph.setScalar(0),Dh.setScalar(0),Uh.setScalar(0),Ph.fromBufferAttribute(t,i),Dh.fromBufferAttribute(t,r),Uh.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Ph,n.x),s.addScaledVector(Dh,n.y),s.addScaledVector(Uh,n.z),s}static isFrontFacing(t,i,r,a){return Cr.subVectors(r,i),la.subVectors(t,i),Cr.cross(la).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cr.subVectors(this.c,this.b),la.subVectors(this.a,this.b),Cr.cross(la).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cs.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return cs.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return cs.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return cs.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cs.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Jn.subVectors(a,r),Qn.subVectors(n,r),Ch.subVectors(t,r);let l=Jn.dot(Ch),c=Qn.dot(Ch);if(l<=0&&c<=0)return i.copy(r);Lh.subVectors(t,a);let u=Jn.dot(Lh),f=Qn.dot(Lh);if(u>=0&&f<=u)return i.copy(a);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return s=l/(l-u),i.copy(r).addScaledVector(Jn,s);Ih.subVectors(t,n);let _=Jn.dot(Ih),v=Qn.dot(Ih);if(v>=0&&_<=v)return i.copy(n);let m=_*c-l*v;if(m<=0&&c>=0&&v<=0)return o=c/(c-v),i.copy(r).addScaledVector(Qn,o);let p=u*v-_*f;if(p<=0&&f-u>=0&&_-v>=0)return tp.subVectors(n,a),o=(f-u)/(f-u+(_-v)),i.copy(a).addScaledVector(tp,o);let h=1/(p+m+d);return s=m*h,o=d*h,i.copy(r).addScaledVector(Jn,s).addScaledVector(Qn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Na={h:0,s:0,l:0},_l={h:0,s:0,l:0};function zh(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Dt.workingColorSpace){if(e=Vv(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=zh(n,a,e+1/3),this.g=zh(n,a,e),this.b=zh(n,a,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Si){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Si){let i=cm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Si){return Dt.workingToColorSpace(ki.copy(this),e),Math.round(At(ki.r*255,0,255))*65536+Math.round(At(ki.g*255,0,255))*256+Math.round(At(ki.b*255,0,255))}getHexString(e=Si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(ki.copy(this),t);let i=ki.r,r=ki.g,a=ki.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let u=n-s;switch(l=c<=.5?u/(n+s):u/(2-n-s),n){case i:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-i)/u+2;break;case a:o=(i-r)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(ki.copy(this),t),e.r=ki.r,e.g=ki.g,e.b=ki.b,e}getStyle(e=Si){Dt.workingToColorSpace(ki.copy(this),e);let t=ki.r,i=ki.g,r=ki.b;return e!==Si?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Na),this.setHSL(Na.h+e,Na.s+t,Na.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Na),e.getHSL(_l);let i=vh(Na.h,_l.h,t),r=vh(Na.s,_l.s,t),a=vh(Na.l,_l.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ki=new Ye;Ye.NAMES=cm;var rx=0,vn=class extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Ba(),this.name="",this.type="Material",this.blending=Ha,this.side=Ga,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=Kh,this.blendEquation=dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ha&&(i.blending=this.blending),this.side!==Ga&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yh&&(i.blendSrc=this.blendSrc),this.blendDst!==Kh&&(i.blendDst=this.blendDst),this.blendEquation!==dn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ga=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fi=new K,yl=new lt,ax=0,li=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ax++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fu,this.updateRanges=[],this.gpuType=ua,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix3(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix4(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyNormalMatrix(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.transformDirection(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),r=Wt(r,this.array),a=Wt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fu&&(e.usage=this.usage),e}},hm=class extends li{constructor(e,t,i){super(new Uint16Array(e),t,i)}},um=class extends li{constructor(e,t,i){super(new Uint32Array(e),t,i)}},jt=class extends li{constructor(e,t,i){super(new Float32Array(e),t,i)}},nx=0,pr=new Ot,Nh=new Wi,es=new K,ar=new gn,fo=new gn,Mi=new K,ci=class dm extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Ba(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rm(t)?um:hm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new dt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pr.makeRotationFromQuaternion(t),this.applyMatrix4(pr),this}rotateX(t){return pr.makeRotationX(t),this.applyMatrix4(pr),this}rotateY(t){return pr.makeRotationY(t),this.applyMatrix4(pr),this}rotateZ(t){return pr.makeRotationZ(t),this.applyMatrix4(pr),this}translate(t,i,r){return pr.makeTranslation(t,i,r),this.applyMatrix4(pr),this}scale(t,i,r){return pr.makeScale(t,i,r),this.applyMatrix4(pr),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new jt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ar.setFromBufferAttribute(n),this.morphTargetsRelative?(Mi.addVectors(this.boundingBox.min,ar.min),this.boundingBox.expandByPoint(Mi),Mi.addVectors(this.boundingBox.max,ar.max),this.boundingBox.expandByPoint(Mi)):(this.boundingBox.expandByPoint(ar.min),this.boundingBox.expandByPoint(ar.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jl);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let r=this.boundingSphere.center;if(ar.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];fo.setFromBufferAttribute(o),this.morphTargetsRelative?(Mi.addVectors(ar.min,fo.min),ar.expandByPoint(Mi),Mi.addVectors(ar.max,fo.max),ar.expandByPoint(Mi)):(ar.expandByPoint(fo.min),ar.expandByPoint(fo.max))}ar.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Mi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Mi));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Mi.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(t,c),Mi.add(es)),a=Math.max(a,r.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new li(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<r.count;A++)o[A]=new K,l[A]=new K;let c=new K,u=new K,f=new K,d=new lt,_=new lt,v=new lt,m=new K,p=new K;function h(A,T,E){c.fromBufferAttribute(r,A),u.fromBufferAttribute(r,T),f.fromBufferAttribute(r,E),d.fromBufferAttribute(n,A),_.fromBufferAttribute(n,T),v.fromBufferAttribute(n,E),u.sub(c),f.sub(c),_.sub(d),v.sub(d);let C=1/(_.x*v.y-v.x*_.y);isFinite(C)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-_.y).multiplyScalar(C),p.copy(f).multiplyScalar(_.x).addScaledVector(u,-v.x).multiplyScalar(C),o[A].add(m),o[T].add(m),o[E].add(m),l[A].add(p),l[T].add(p),l[E].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,T=y.length;A<T;++A){let E=y[A],C=E.start,L=E.count;for(let R=C,I=C+L;R<I;R+=3)h(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let x=new K,S=new K,M=new K,b=new K;function w(A){M.fromBufferAttribute(a,A),b.copy(M);let T=o[A];x.copy(T),x.sub(M.multiplyScalar(M.dot(T))).normalize(),S.crossVectors(b,T);let E=S.dot(l[A])<0?-1:1;s.setXYZW(A,x.x,x.y,x.z,E)}for(let A=0,T=y.length;A<T;++A){let E=y[A],C=E.start,L=E.count;for(let R=C,I=C+L;R<I;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new li(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,_=r.count;d<_;d++)r.setXYZ(d,0,0,0);let a=new K,n=new K,s=new K,o=new K,l=new K,c=new K,u=new K,f=new K;if(t)for(let d=0,_=t.count;d<_;d+=3){let v=t.getX(d+0),m=t.getX(d+1),p=t.getX(d+2);a.fromBufferAttribute(i,v),n.fromBufferAttribute(i,m),s.fromBufferAttribute(i,p),u.subVectors(s,n),f.subVectors(a,n),u.cross(f),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,m),c.fromBufferAttribute(r,p),o.add(u),l.add(u),c.add(u),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(m,l.x,l.y,l.z),r.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,_=i.count;d<_;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),u.subVectors(s,n),f.subVectors(a,n),u.cross(f),r.setXYZ(d+0,u.x,u.y,u.z),r.setXYZ(d+1,u.x,u.y,u.z),r.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Mi.fromBufferAttribute(t,i),Mi.normalize(),t.setXYZ(i,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),_=0,v=0;for(let m=0,p=l.length;m<p;m++){o.isInterleavedBufferAttribute?_=l[m]*o.data.stride+o.offset:_=l[m]*u;for(let h=0;h<u;h++)d[v++]=c[_++]}return new li(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new dm,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],_=t(d,r);l.push(_)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let _=c[f];u.push(_.toJSON(t.data))}u.length>0&&(a[l]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(i))}let n=t.morphAttributes;for(let c in n){let u=[],f=n[c];for(let d=0,_=f.length;d<_;d++)u.push(f[d].clone(i));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,u=s.length;c<u;c++){let f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new Ot,sn=new sm,bl=new Jl,rp=new K,Ml=new K,Sl=new K,wl=new K,kh=new K,Tl=new K,ap=new K,El=new K,Ht=class extends Wi{constructor(e=new ci,t=new ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Tl.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],u=a[o];c!==0&&(kh.fromBufferAttribute(u,e),n?Tl.addScaledVector(kh,c):Tl.addScaledVector(kh.sub(t),c))}t.add(Tl)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(a),sn.copy(e.ray).recast(e.near),!(bl.containsPoint(sn.origin)===!1&&(sn.intersectSphere(bl,rp)===null||sn.origin.distanceToSquared(rp)>(e.far-e.near)**2))&&(ip.copy(a).invert(),sn.copy(e.ray).applyMatrix4(ip),!(i.boundingBox!==null&&sn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,sn)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let _=0,v=f.length;_<v;_++){let m=f[_],p=n[m.materialIndex],h=Math.max(m.start,d.start),y=Math.min(s.count,Math.min(m.start+m.count,d.start+d.count));for(let x=h,S=y;x<S;x+=3){let M=s.getX(x),b=s.getX(x+1),w=s.getX(x+2);r=Al(this,p,e,i,l,c,u,M,b,w),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,d.start),v=Math.min(s.count,d.start+d.count);for(let m=_,p=v;m<p;m+=3){let h=s.getX(m),y=s.getX(m+1),x=s.getX(m+2);r=Al(this,n,e,i,l,c,u,h,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let _=0,v=f.length;_<v;_++){let m=f[_],p=n[m.materialIndex],h=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=h,S=y;x<S;x+=3){let M=x,b=x+1,w=x+2;r=Al(this,p,e,i,l,c,u,M,b,w),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=_,p=v;m<p;m+=3){let h=m,y=m+1,x=m+2;r=Al(this,n,e,i,l,c,u,h,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function sx(e,t,i,r,a,n,s,o){let l;if(t.side===Fi?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===Ga,o),l===null)return null;El.copy(o),El.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(El);return c<i.near||c>i.far?null:{distance:c,point:El.clone(),object:e}}function Al(e,t,i,r,a,n,s,o,l,c){e.getVertexPosition(o,Ml),e.getVertexPosition(l,Sl),e.getVertexPosition(c,wl);let u=sx(e,t,i,r,Ml,Sl,wl,ap);if(u){let f=new K;ls.getBarycoord(ap,Ml,Sl,wl,f),a&&(u.uv=ls.getInterpolatedAttribute(a,o,l,c,f,new lt)),n&&(u.uv1=ls.getInterpolatedAttribute(n,o,l,c,f,new lt)),s&&(u.normal=ls.getInterpolatedAttribute(s,o,l,c,f,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new K,materialIndex:0};ls.getNormal(Ml,Sl,wl,d.normal),u.face=d,u.barycoord=f}return u}var Eo=class fm extends ci{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=0,_=0;v("z","y","x",-1,-1,r,i,t,s,n,0),v("z","y","x",1,-1,r,i,-t,s,n,1),v("x","z","y",1,1,t,r,i,a,s,2),v("x","z","y",1,-1,t,r,-i,a,s,3),v("x","y","z",1,-1,t,i,r,a,n,4),v("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(f,2));function v(m,p,h,y,x,S,M,b,w,A,T){let E=S/w,C=M/A,L=S/2,R=M/2,I=b/2,D=w+1,P=A+1,F=0,V=0,j=new K;for(let Q=0;Q<P;Q++){let ne=Q*C-R;for(let le=0;le<D;le++){let se=le*E-L;j[m]=se*y,j[p]=ne*x,j[h]=I,c.push(j.x,j.y,j.z),j[m]=0,j[p]=0,j[h]=b>0?1:-1,u.push(j.x,j.y,j.z),f.push(le/w),f.push(1-Q/A),F+=1}}for(let Q=0;Q<A;Q++)for(let ne=0;ne<w;ne++){let le=d+ne+D*Q,se=d+ne+D*(Q+1),de=d+(ne+1)+D*(Q+1),O=d+(ne+1)+D*Q;l.push(le,se,O),l.push(se,de,O),V+=6}o.addGroup(_,V,T),_+=V,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fm(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function $i(e){let t={};for(let i=0;i<e.length;i++){let r=xs(e[i]);for(let a in r)t[a]=r[a]}return t}function ox(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function pm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Dt.workingColorSpace}var lx={clone:xs,merge:$i},cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cx,this.fragmentShader=hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},mm=class extends Wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Br,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ka=new K,np=new lt,sp=new lt,mr=class extends mm{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ou*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ou*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ka.x,ka.y).multiplyScalar(-e/ka.z),ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ka.x,ka.y).multiplyScalar(-e/ka.z)}getViewSize(e,t){return this.getViewBounds(e,np,sp),t.subVectors(sp,np)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ts=-90,is=1,ux=class extends Wi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mr(ts,is,e,t);r.layers=this.layers,this.add(r);let a=new mr(ts,is,e,t);a.layers=this.layers,this.add(a);let n=new mr(ts,is,e,t);n.layers=this.layers,this.add(n);let s=new mr(ts,is,e,t);s.layers=this.layers,this.add(s);let o=new mr(ts,is,e,t);o.layers=this.layers,this.add(o);let l=new mr(ts,is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Br)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ql)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(u,f,d),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},gm=class extends Pr{constructor(e=[],t=ms,i,r,a,n,s,o,l,c){super(e,t,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dx=class extends pa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new gm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Eo(5,5,5),a=new wi({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fi,blending:Oa});a.uniforms.tEquirect.value=t;let n=new Ht(r,a),s=t.minFilter;return t.minFilter===mn&&(t.minFilter=gr),new ux(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},us=class extends Wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},fx={type:"move"},Fh=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new us;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},vm=class xm{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ye(t),this.near=i,this.far=r}clone(){return new xm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ql=class extends Wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $r,this.environmentIntensity=1,this.environmentRotation=new $r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},px=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fu,this.updateRanges=[],this.version=0,this.uuid=Ba()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ba()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ba()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gi=new K,op=class _m{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Gi.fromBufferAttribute(this,i),Gi.applyMatrix4(t),this.setXYZ(i,Gi.x,Gi.y,Gi.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Gi.fromBufferAttribute(this,i),Gi.applyNormalMatrix(t),this.setXYZ(i,Gi.x,Gi.y,Gi.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Gi.fromBufferAttribute(this,i),Gi.transformDirection(t),this.setXYZ(i,Gi.x,Gi.y,Gi.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Vr(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Wt(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=Wt(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Wt(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Wt(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Wt(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Vr(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Vr(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Vr(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Vr(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=Wt(i,this.array),r=Wt(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=Wt(i,this.array),r=Wt(r,this.array),a=Wt(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=Wt(i,this.array),r=Wt(r,this.array),a=Wt(a,this.array),n=Wt(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new li(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _m(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ku=class extends vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rs,po=new K,as=new K,ns=new K,ss=new lt,mo=new lt,ym=new Ot,Rl=new K,go=new K,Cl=new K,lp=new lt,Oh=new lt,cp=new lt,bm=class extends Wi{constructor(e=new Ku){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new ci;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new px(t,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new op(i,3,0,!1)),rs.setAttribute("uv",new op(i,2,3,!1))}this.geometry=rs,this.material=e,this.center=new lt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),ym.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-ns.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;Ll(Rl.set(-.5,-.5,0),ns,n,as,r,a),Ll(go.set(.5,-.5,0),ns,n,as,r,a),Ll(Cl.set(.5,.5,0),ns,n,as,r,a),lp.set(0,0),Oh.set(1,0),cp.set(1,1);let s=e.ray.intersectTriangle(Rl,go,Cl,!1,po);if(s===null&&(Ll(go.set(-.5,.5,0),ns,n,as,r,a),Oh.set(0,1),s=e.ray.intersectTriangle(Rl,Cl,go,!1,po),s===null))return;let o=e.ray.origin.distanceTo(po);o<e.near||o>e.far||t.push({distance:o,point:po.clone(),uv:ls.getInterpolation(po,Rl,go,Cl,lp,Oh,cp,new lt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ll(e,t,i,r,a,n){ss.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(mo.x=n*ss.x-a*ss.y,mo.y=a*ss.x+n*ss.y):mo.copy(ss),e.copy(t),e.x+=mo.x,e.y+=mo.y,e.applyMatrix4(ym)}var Mm=class extends Pr{constructor(e=null,t=1,i=1,r,a,n,s,o,l=nr,c=nr,u,f){super(null,n,s,o,l,c,r,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hh=new K,mx=new K,gx=new dt,hn=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Hh.subVectors(i,t).cross(mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Hh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gx.getNormalMatrix(e),r=this.coplanarPoint(Hh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},on=new Jl,vx=new lt(.5,.5),Il=new K,Ao=class{constructor(e=new hn,t=new hn,i=new hn,r=new hn,a=new hn,n=new hn){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Br,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],u=a[5],f=a[6],d=a[7],_=a[8],v=a[9],m=a[10],p=a[11],h=a[12],y=a[13],x=a[14],S=a[15];if(r[0].setComponents(l-n,d-c,p-_,S-h).normalize(),r[1].setComponents(l+n,d+c,p+_,S+h).normalize(),r[2].setComponents(l+s,d+u,p+v,S+y).normalize(),r[3].setComponents(l-s,d-u,p-v,S-y).normalize(),i)r[4].setComponents(o,f,m,x).normalize(),r[5].setComponents(l-o,d-f,p-m,S-x).normalize();else if(r[4].setComponents(l-o,d-f,p-m,S-x).normalize(),t===Br)r[5].setComponents(l+o,d+f,p+m,S+x).normalize();else if(t===ql)r[5].setComponents(o,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),on.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),on.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(on)}intersectsSprite(e){on.center.set(0,0,0);let t=vx.distanceTo(e.center);return on.radius=.7071067811865476+t,on.applyMatrix4(e.matrixWorld),this.intersectsSphere(on)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Il.x=r.normal.x>0?e.max.x:e.min.x,Il.y=r.normal.y>0?e.max.y:e.min.y,Il.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ec=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zl=new K,Yl=new K,hp=new Ot,vo=new sm,Pl=new Jl,Vh=new K,up=new K,xx=class extends Wi{constructor(e=new ci,t=new ec){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Zl.fromBufferAttribute(t,r-1),Yl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Zl.distanceTo(Yl);e.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),Pl.radius+=a,e.ray.intersectsSphere(Pl)===!1)return;hp.copy(r).invert(),vo.copy(e.ray).applyMatrix4(hp);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let _=f,v=d-1;_<v;_+=l){let m=c.getX(_),p=c.getX(_+1),h=Dl(this,e,vo,o,m,p,_);h&&t.push(h)}if(this.isLineLoop){let _=c.getX(d-1),v=c.getX(f),m=Dl(this,e,vo,o,_,v,d-1);m&&t.push(m)}}else{let f=Math.max(0,n.start),d=Math.min(u.count,n.start+n.count);for(let _=f,v=d-1;_<v;_+=l){let m=Dl(this,e,vo,o,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Dl(this,e,vo,o,d-1,f,d-1);_&&t.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Dl(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(Zl.fromBufferAttribute(o,a),Yl.fromBufferAttribute(o,n),i.distanceSqToSegment(Zl,Yl,Vh,up)>r)return;Vh.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Vh);if(!(l<t.near||l>t.far))return{distance:l,point:up.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var dp=new K,fp=new K,Ju=class extends xx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)dp.fromBufferAttribute(t,r),fp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+dp.distanceTo(fp);e.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},tc=class extends Pr{constructor(e,t,i=fa,r,a,n,s=nr,o=nr,l,c=Mo,u=1){if(c!==Mo&&c!==So)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sm=class extends Pr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class wm extends ci{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let u=[],f=[],d=[],_=[],v=0,m=[],p=r/2,h=0;y(),s===!1&&(t>0&&x(!0),i>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(_,2));function y(){let S=new K,M=new K,b=0,w=(i-t)/r;for(let A=0;A<=n;A++){let T=[],E=A/n,C=E*(i-t)+t;for(let L=0;L<=a;L++){let R=L/a,I=R*l+o,D=Math.sin(I),P=Math.cos(I);M.x=C*D,M.y=-E*r+p,M.z=C*P,f.push(M.x,M.y,M.z),S.set(D,w,P).normalize(),d.push(S.x,S.y,S.z),_.push(R,1-E),T.push(v++)}m.push(T)}for(let A=0;A<a;A++)for(let T=0;T<n;T++){let E=m[T][A],C=m[T+1][A],L=m[T+1][A+1],R=m[T][A+1];(t>0||T!==0)&&(u.push(E,C,R),b+=3),(i>0||T!==n-1)&&(u.push(C,L,R),b+=3)}c.addGroup(h,b,0),h+=b}function x(S){let M=v,b=new lt,w=new K,A=0,T=S===!0?t:i,E=S===!0?1:-1;for(let L=1;L<=a;L++)f.push(0,p*E,0),d.push(0,E,0),_.push(.5,.5),v++;let C=v;for(let L=0;L<=a;L++){let R=L/a*l+o,I=Math.cos(R),D=Math.sin(R);w.x=T*D,w.y=p*E,w.z=T*I,f.push(w.x,w.y,w.z),d.push(0,E,0),b.x=I*.5+.5,b.y=D*.5*E+.5,_.push(b.x,b.y),v++}for(let L=0;L<a;L++){let R=M+L,I=C+L;S===!0?u.push(I,I+1,R):u.push(I+1,I,R),A+=3}c.addGroup(h,A,S===!0?1:2),h+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_x=class Tm extends ci{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),c(r),u(),this.setAttribute("position",new jt(n,3)),this.setAttribute("normal",new jt(n.slice(),3)),this.setAttribute("uv",new jt(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new K,S=new K,M=new K;for(let b=0;b<i.length;b+=3)_(i[b+0],x),_(i[b+1],S),_(i[b+2],M),l(x,S,M,y)}function l(y,x,S,M){let b=M+1,w=[];for(let A=0;A<=b;A++){w[A]=[];let T=y.clone().lerp(S,A/b),E=x.clone().lerp(S,A/b),C=b-A;for(let L=0;L<=C;L++)L===0&&A===b?w[A][L]=T:w[A][L]=T.clone().lerp(E,L/C)}for(let A=0;A<b;A++)for(let T=0;T<2*(b-A)-1;T++){let E=Math.floor(T/2);T%2===0?(d(w[A][E+1]),d(w[A+1][E]),d(w[A][E])):(d(w[A][E+1]),d(w[A+1][E+1]),d(w[A+1][E]))}}function c(y){let x=new K;for(let S=0;S<n.length;S+=3)x.x=n[S+0],x.y=n[S+1],x.z=n[S+2],x.normalize().multiplyScalar(y),n[S+0]=x.x,n[S+1]=x.y,n[S+2]=x.z}function u(){let y=new K;for(let x=0;x<n.length;x+=3){y.x=n[x+0],y.y=n[x+1],y.z=n[x+2];let S=p(y)/2/Math.PI+.5,M=h(y)/Math.PI+.5;s.push(S,1-M)}v(),f()}function f(){for(let y=0;y<s.length;y+=6){let x=s[y+0],S=s[y+2],M=s[y+4],b=Math.max(x,S,M),w=Math.min(x,S,M);b>.9&&w<.1&&(x<.2&&(s[y+0]+=1),S<.2&&(s[y+2]+=1),M<.2&&(s[y+4]+=1))}}function d(y){n.push(y.x,y.y,y.z)}function _(y,x){let S=y*3;x.x=t[S+0],x.y=t[S+1],x.z=t[S+2]}function v(){let y=new K,x=new K,S=new K,M=new K,b=new lt,w=new lt,A=new lt;for(let T=0,E=0;T<n.length;T+=9,E+=6){y.set(n[T+0],n[T+1],n[T+2]),x.set(n[T+3],n[T+4],n[T+5]),S.set(n[T+6],n[T+7],n[T+8]),b.set(s[E+0],s[E+1]),w.set(s[E+2],s[E+3]),A.set(s[E+4],s[E+5]),M.copy(y).add(x).add(S).divideScalar(3);let C=p(M);m(b,E+0,y,C),m(w,E+2,x,C),m(A,E+4,S,C)}}function m(y,x,S,M){M<0&&y.x===1&&(s[x]=y.x-1),S.x===0&&S.z===0&&(s[x]=M/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tm(t.vertices,t.indices,t.radius,t.details)}},Em=class Am extends _x{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Am(t.radius,t.detail)}},$a=class Rm extends ci{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,u=l+1,f=t/o,d=i/l,_=[],v=[],m=[],p=[];for(let h=0;h<u;h++){let y=h*d-s;for(let x=0;x<c;x++){let S=x*f-n;v.push(S,-y,0),m.push(0,0,1),p.push(x/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){let x=y+c*h,S=y+c*(h+1),M=y+1+c*(h+1),b=y+1+c*h;_.push(x,S,b),_.push(S,M,b)}this.setIndex(_),this.setAttribute("position",new jt(v,3)),this.setAttribute("normal",new jt(m,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rm(t.width,t.height,t.widthSegments,t.heightSegments)}},Cm=class Lm extends ci{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,u=[],f=new K,d=new K,_=[],v=[],m=[],p=[];for(let h=0;h<=r;h++){let y=[],x=h/r,S=0;h===0&&s===0?S=.5/i:h===r&&l===Math.PI&&(S=-.5/i);for(let M=0;M<=i;M++){let b=M/i;f.x=-t*Math.cos(a+b*n)*Math.sin(s+x*o),f.y=t*Math.cos(s+x*o),f.z=t*Math.sin(a+b*n)*Math.sin(s+x*o),v.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),p.push(b+S,1-x),y.push(c++)}u.push(y)}for(let h=0;h<r;h++)for(let y=0;y<i;y++){let x=u[h][y+1],S=u[h][y],M=u[h+1][y],b=u[h+1][y+1];(h!==0||s>0)&&_.push(x,S,b),(h!==r-1||l<Math.PI)&&_.push(S,M,b)}this.setIndex(_),this.setAttribute("position",new jt(v,3)),this.setAttribute("normal",new jt(m,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ro=class extends vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jp,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yx=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bx=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ul(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Mx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ic=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sx=class extends ic{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Of,endingEnd:Of}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Hf:a=e,s=2*t-i;break;case Vf:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Hf:n=e,o=2*i-t;break;case Vf:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(i-t)/(r-t),v=_*_,m=v*_,p=-f*m+2*f*v-f*_,h=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*_+1,y=(-1-d)*m+(1.5+d)*v+.5*_,x=d*m-d*v;for(let S=0;S!==s;++S)a[S]=p*n[c+S]+h*n[l+S]+y*n[o+S]+x*n[u+S];return a}},wx=class extends ic{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),u=1-c;for(let f=0;f!==s;++f)a[f]=n[l+f]*u+n[o+f]*c;return a}},Tx=class extends ic{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ul(t,this.TimeBufferType),this.values=Ul(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ul(e.times,Array),values:Ul(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Tx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wl:t=this.InterpolantFactoryMethodDiscrete;break;case ku:t=this.InterpolantFactoryMethodLinear;break;case mh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wl;case this.InterpolantFactoryMethodLinear:return ku;case this.InterpolantFactoryMethodSmooth:return mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Mx(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===mh,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let u=s*i,f=u-i,d=u+i;for(let _=0;_!==i;++_){let v=t[u+_];if(v!==t[f+_]||v!==t[d+_]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let u=s*i,f=n*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Wr.prototype.ValueTypeName="";Wr.prototype.TimeBufferType=Float32Array;Wr.prototype.ValueBufferType=Float32Array;Wr.prototype.DefaultInterpolation=ku;var Co=class extends Wr{constructor(e,t,i){super(e,t,i)}};Co.prototype.ValueTypeName="bool";Co.prototype.ValueBufferType=Array;Co.prototype.DefaultInterpolation=Wl;Co.prototype.InterpolantFactoryMethodLinear=void 0;Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ex=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}};Ex.prototype.ValueTypeName="color";var Ax=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}};Ax.prototype.ValueTypeName="number";var Rx=class extends ic{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)Ir.slerpFlat(a,0,n,l-s,n,l,o);return a}},Im=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Rx(this.times,this.values,this.getValueSize(),e)}};Im.prototype.ValueTypeName="quaternion";Im.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Wr{constructor(e,t,i){super(e,t,i)}};Lo.prototype.ValueTypeName="string";Lo.prototype.ValueBufferType=Array;Lo.prototype.DefaultInterpolation=Wl;Lo.prototype.InterpolantFactoryMethodLinear=void 0;Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Cx=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}};Cx.prototype.ValueTypeName="vector";var Lx=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],_=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ix=new Lx,Px=class{constructor(e){this.manager=e!==void 0?e:Ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Px.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qu=class extends Wi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pm=class extends Qu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bh=new Ot,pp=new K,mp=new K,Dm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Gr,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(pp),mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mp),t.updateMatrixWorld(),Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gp=new Ot,xo=new K,Gh=new K,Dx=class extends Dm{constructor(){super(new mr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),xo.setFromMatrixPosition(e.matrixWorld),i.position.copy(xo),Gh.copy(i.position),Gh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Gh),i.updateMatrixWorld(),r.makeTranslation(-xo.x,-xo.y,-xo.z),gp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gp,i.coordinateSystem,i.reversedDepth)}},Um=class extends Qu{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Dx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ys=class extends mm{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ux=class extends Dm{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ed=class extends Qu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wi.DEFAULT_UP),this.updateMatrix(),this.target=new Wi,this.shadow=new Ux}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zx=class extends mr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},td="\\[\\]\\.:\\/",Nx=new RegExp("["+td+"]","g"),id="[^"+td+"]",kx="[^"+td.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",id),Ox=/(WCOD+)?/.source.replace("WCOD",kx),Hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),Vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),Bx=new RegExp("^"+Fx+Ox+Hx+Vx+"$"),Gx=["material","materials","bones","map"],$x=class{constructor(e,t,i){let r=i||oi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},oi=class hs{constructor(t,i,r){this.path=i,this.parsedPath=r||hs.parseTrackName(i),this.node=hs.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new hs.Composite(t,i,r):new hs(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(t){let i=Bx.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Gx.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=hs.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oi.Composite=$x;oi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oi.prototype.GetterByBindingType=[oi.prototype._getValue_direct,oi.prototype._getValue_array,oi.prototype._getValue_arrayElement,oi.prototype._getValue_toArray];oi.prototype.SetterByBindingTypeAndVersioning=[[oi.prototype._setValue_direct,oi.prototype._setValue_direct_setNeedsUpdate,oi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_array,oi.prototype._setValue_array_setNeedsUpdate,oi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_arrayElement,oi.prototype._setValue_arrayElement_setNeedsUpdate,oi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_fromArray,oi.prototype._setValue_fromArray_setNeedsUpdate,oi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A6=new Float32Array(1);function vp(e,t,i,r){let a=Wx(r);switch(i){case Xp:return e*t;case Yp:return e*t/a.components*a.byteLength;case qu:return e*t/a.components*a.byteLength;case Kp:return e*t*2/a.components*a.byteLength;case Xu:return e*t*2/a.components*a.byteLength;case Zp:return e*t*3/a.components*a.byteLength;case Lr:return e*t*4/a.components*a.byteLength;case Zu:return e*t*4/a.components*a.byteLength;case Fl:case Ol:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Hl:case Vl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hu:case du:return Math.max(e,16)*Math.max(t,8)/4;case cu:case uu:return Math.max(e,8)*Math.max(t,8)/2;case fu:case pu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _u:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case yu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case bu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Mu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Su:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case wu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Tu:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Eu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Au:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ru:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Cu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Lu:case Iu:case Pu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Du:case Uu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case zu:case Nu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Wx(e){switch(e){case Gr:case $p:return{byteLength:1,components:1};case yo:case Wp:case To:return{byteLength:2,components:1};case Wu:case ju:return{byteLength:2,components:4};case fa:case $u:case ua:return{byteLength:4,components:1};case jp:case qp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zm(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function jx(e){let t=new WeakMap;function i(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,u),o.onUploadCallback();let _;if(c instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=e.SHORT;else if(c instanceof Uint32Array)_=e.UNSIGNED_INT;else if(c instanceof Int32Array)_=e.INT;else if(c instanceof Int8Array)_=e.BYTE;else if(c instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function r(o,l,c){let u=l.array,f=l.updateRanges;if(e.bindBuffer(c,o),f.length===0)e.bufferSubData(c,0,u);else{f.sort((_,v)=>_.start-v.start);let d=0;for(let _=1;_<f.length;_++){let v=f[d],m=f[_];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let _=0,v=f.length;_<v;_++){let m=f[_];e.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}var qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xx=`#ifdef USE_ALPHAHASH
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
#endif`,Zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qx=`#ifdef USE_AOMAP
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
#endif`,e3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t3=`#ifdef USE_BATCHING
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
#endif`,i3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s3=`#ifdef USE_IRIDESCENCE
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
#endif`,o3=`#ifdef USE_BUMPMAP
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
#endif`,l3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g3=`#define PI 3.141592653589793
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
} // validated`,v3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x3=`vec3 transformedNormal = objectNormal;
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
#endif`,_3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S3="gl_FragColor = linearToOutputTexel( gl_FragColor );",w3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T3=`#ifdef USE_ENVMAP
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
#endif`,E3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A3=`#ifdef USE_ENVMAP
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
#endif`,R3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C3=`#ifdef USE_ENVMAP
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
#endif`,L3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U3=`#ifdef USE_GRADIENTMAP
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
}`,z3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F3=`uniform bool receiveShadow;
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
#endif`,O3=`#ifdef USE_ENVMAP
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
#endif`,H3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$3=`PhysicalMaterial material;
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
#endif`,W3=`struct PhysicalMaterial {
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
}`,j3=`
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
#endif`,q3=`#if defined( RE_IndirectDiffuse )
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
#endif`,X3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,c_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m_=`#ifdef USE_NORMALMAP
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
#endif`,g_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,__=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I_=`float getShadowMask() {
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
}`,P_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,U_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q_=`uniform sampler2D t2D;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`#include <common>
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
}`,Q_=`#if DEPTH_PACKING == 3200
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
}`,e4=`#define DISTANCE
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
}`,t4=`#define DISTANCE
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
}`,i4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a4=`uniform float scale;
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
}`,n4=`uniform vec3 diffuse;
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
}`,s4=`#include <common>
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
}`,o4=`uniform vec3 diffuse;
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
}`,l4=`#define LAMBERT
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
}`,c4=`#define LAMBERT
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
}`,h4=`#define MATCAP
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
}`,u4=`#define MATCAP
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
}`,d4=`#define NORMAL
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
}`,f4=`#define NORMAL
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
}`,p4=`#define PHONG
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
}`,m4=`#define PHONG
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
}`,g4=`#define STANDARD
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
}`,v4=`#define STANDARD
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
}`,x4=`#define TOON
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
}`,_4=`#define TOON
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
}`,y4=`uniform float size;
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
}`,b4=`uniform vec3 diffuse;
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
}`,M4=`#include <common>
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
}`,S4=`uniform vec3 color;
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
}`,w4=`uniform float rotation;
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
}`,T4=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:qx,alphahash_pars_fragment:Xx,alphamap_fragment:Zx,alphamap_pars_fragment:Yx,alphatest_fragment:Kx,alphatest_pars_fragment:Jx,aomap_fragment:Qx,aomap_pars_fragment:e3,batching_pars_vertex:t3,batching_vertex:i3,begin_vertex:r3,beginnormal_vertex:a3,bsdfs:n3,iridescence_fragment:s3,bumpmap_pars_fragment:o3,clipping_planes_fragment:l3,clipping_planes_pars_fragment:c3,clipping_planes_pars_vertex:h3,clipping_planes_vertex:u3,color_fragment:d3,color_pars_fragment:f3,color_pars_vertex:p3,color_vertex:m3,common:g3,cube_uv_reflection_fragment:v3,defaultnormal_vertex:x3,displacementmap_pars_vertex:_3,displacementmap_vertex:y3,emissivemap_fragment:b3,emissivemap_pars_fragment:M3,colorspace_fragment:S3,colorspace_pars_fragment:w3,envmap_fragment:T3,envmap_common_pars_fragment:E3,envmap_pars_fragment:A3,envmap_pars_vertex:R3,envmap_physical_pars_fragment:O3,envmap_vertex:C3,fog_vertex:L3,fog_pars_vertex:I3,fog_fragment:P3,fog_pars_fragment:D3,gradientmap_pars_fragment:U3,lightmap_pars_fragment:z3,lights_lambert_fragment:N3,lights_lambert_pars_fragment:k3,lights_pars_begin:F3,lights_toon_fragment:H3,lights_toon_pars_fragment:V3,lights_phong_fragment:B3,lights_phong_pars_fragment:G3,lights_physical_fragment:$3,lights_physical_pars_fragment:W3,lights_fragment_begin:j3,lights_fragment_maps:q3,lights_fragment_end:X3,logdepthbuf_fragment:Z3,logdepthbuf_pars_fragment:Y3,logdepthbuf_pars_vertex:K3,logdepthbuf_vertex:J3,map_fragment:Q3,map_pars_fragment:e_,map_particle_fragment:t_,map_particle_pars_fragment:i_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:a_,morphinstance_vertex:n_,morphcolor_vertex:s_,morphnormal_vertex:o_,morphtarget_pars_vertex:l_,morphtarget_vertex:c_,normal_fragment_begin:h_,normal_fragment_maps:u_,normal_pars_fragment:d_,normal_pars_vertex:f_,normal_vertex:p_,normalmap_pars_fragment:m_,clearcoat_normal_fragment_begin:g_,clearcoat_normal_fragment_maps:v_,clearcoat_pars_fragment:x_,iridescence_pars_fragment:__,opaque_fragment:y_,packing:b_,premultiplied_alpha_fragment:M_,project_vertex:S_,dithering_fragment:w_,dithering_pars_fragment:T_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:A_,shadowmap_pars_fragment:R_,shadowmap_pars_vertex:C_,shadowmap_vertex:L_,shadowmask_pars_fragment:I_,skinbase_vertex:P_,skinning_pars_vertex:D_,skinning_vertex:U_,skinnormal_vertex:z_,specularmap_fragment:N_,specularmap_pars_fragment:k_,tonemapping_fragment:F_,tonemapping_pars_fragment:O_,transmission_fragment:H_,transmission_pars_fragment:V_,uv_pars_fragment:B_,uv_pars_vertex:G_,uv_vertex:$_,worldpos_vertex:W_,background_vert:j_,background_frag:q_,backgroundCube_vert:X_,backgroundCube_frag:Z_,cube_vert:Y_,cube_frag:K_,depth_vert:J_,depth_frag:Q_,distanceRGBA_vert:e4,distanceRGBA_frag:t4,equirect_vert:i4,equirect_frag:r4,linedashed_vert:a4,linedashed_frag:n4,meshbasic_vert:s4,meshbasic_frag:o4,meshlambert_vert:l4,meshlambert_frag:c4,meshmatcap_vert:h4,meshmatcap_frag:u4,meshnormal_vert:d4,meshnormal_frag:f4,meshphong_vert:p4,meshphong_frag:m4,meshphysical_vert:g4,meshphysical_frag:v4,meshtoon_vert:x4,meshtoon_frag:_4,points_vert:y4,points_frag:b4,shadow_vert:M4,shadow_frag:S4,sprite_vert:w4,sprite_frag:T4},Ue={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Hr={basic:{uniforms:$i([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:$i([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ye(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:$i([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:$i([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:$i([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ye(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:$i([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:$i([Ue.points,Ue.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:$i([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:$i([Ue.common,Ue.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:$i([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:$i([Ue.sprite,Ue.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:$i([Ue.common,Ue.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:$i([Ue.lights,Ue.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Hr.physical={uniforms:$i([Hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var zl={r:0,b:0,g:0},ln=new $r,E4=new Ot;function A4(e,t,i,r,a,n,s){let o=new Ye(0),l=n===!0?0:1,c,u,f=null,d=0,_=null;function v(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?i:t).get(S)),S}function m(x){let S=!1,M=v(x);M===null?h(o,l):M&&M.isColor&&(h(M,1),S=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?r.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||S)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function p(x,S){let M=v(S);M&&(M.isCubeTexture||M.mapping===Kl)?(u===void 0&&(u=new Ht(new Eo(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:xs(Hr.backgroundCube.uniforms),vertexShader:Hr.backgroundCube.vertexShader,fragmentShader:Hr.backgroundCube.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),ln.copy(S.backgroundRotation),ln.x*=-1,ln.y*=-1,ln.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ln.y*=-1,ln.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(E4.makeRotationFromEuler(ln)),u.material.toneMapped=Dt.getTransfer(M.colorSpace)!==$t,(f!==M||d!==M.version||_!==e.toneMapping)&&(u.material.needsUpdate=!0,f=M,d=M.version,_=e.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ht(new $a(2,2),new wi({name:"BackgroundMaterial",uniforms:xs(Hr.background.uniforms),vertexShader:Hr.background.vertexShader,fragmentShader:Hr.background.fragmentShader,side:Ga,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(M.colorSpace)!==$t,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||_!==e.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,_=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,S){x.getRGB(zl,pm(e)),r.buffers.color.setClear(zl.r,zl.g,zl.b,S,s)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),l=S,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(o,l)},render:m,addToRenderList:p,dispose:y}}function R4(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(E,C,L,R,I){let D=!1,P=f(R,L,C);n!==P&&(n=P,c(n.object)),D=_(E,R,L,I),D&&v(E,R,L,I),I!==null&&t.update(I,e.ELEMENT_ARRAY_BUFFER),(D||s)&&(s=!1,S(E,C,L,R),I!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return e.createVertexArray()}function c(E){return e.bindVertexArray(E)}function u(E){return e.deleteVertexArray(E)}function f(E,C,L){let R=L.wireframe===!0,I=r[E.id];I===void 0&&(I={},r[E.id]=I);let D=I[C.id];D===void 0&&(D={},I[C.id]=D);let P=D[R];return P===void 0&&(P=d(l()),D[R]=P),P}function d(E){let C=[],L=[],R=[];for(let I=0;I<i;I++)C[I]=0,L[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:R,object:E,attributes:{},index:null}}function _(E,C,L,R){let I=n.attributes,D=C.attributes,P=0,F=L.getAttributes();for(let V in F)if(F[V].location>=0){let j=I[V],Q=D[V];if(Q===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),j===void 0||j.attribute!==Q||Q&&j.data!==Q.data)return!0;P++}return n.attributesNum!==P||n.index!==R}function v(E,C,L,R){let I={},D=C.attributes,P=0,F=L.getAttributes();for(let V in F)if(F[V].location>=0){let j=D[V];j===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));let Q={};Q.attribute=j,j&&j.data&&(Q.data=j.data),I[V]=Q,P++}n.attributes=I,n.attributesNum=P,n.index=R}function m(){let E=n.newAttributes;for(let C=0,L=E.length;C<L;C++)E[C]=0}function p(E){h(E,0)}function h(E,C){let L=n.newAttributes,R=n.enabledAttributes,I=n.attributeDivisors;L[E]=1,R[E]===0&&(e.enableVertexAttribArray(E),R[E]=1),I[E]!==C&&(e.vertexAttribDivisor(E,C),I[E]=C)}function y(){let E=n.newAttributes,C=n.enabledAttributes;for(let L=0,R=C.length;L<R;L++)C[L]!==E[L]&&(e.disableVertexAttribArray(L),C[L]=0)}function x(E,C,L,R,I,D,P){P===!0?e.vertexAttribIPointer(E,C,L,I,D):e.vertexAttribPointer(E,C,L,R,I,D)}function S(E,C,L,R){m();let I=R.attributes,D=L.getAttributes(),P=C.defaultAttributeValues;for(let F in D){let V=D[F];if(V.location>=0){let j=I[F];if(j===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),j!==void 0){let Q=j.normalized,ne=j.itemSize,le=t.get(j);if(le===void 0)continue;let se=le.buffer,de=le.type,O=le.bytesPerElement,G=de===e.INT||de===e.UNSIGNED_INT||j.gpuType===$u;if(j.isInterleavedBufferAttribute){let $=j.data,B=$.stride,W=j.offset;if($.isInstancedInterleavedBuffer){for(let te=0;te<V.locationSize;te++)h(V.location+te,$.meshPerAttribute);E.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let te=0;te<V.locationSize;te++)p(V.location+te);e.bindBuffer(e.ARRAY_BUFFER,se);for(let te=0;te<V.locationSize;te++)x(V.location+te,ne/V.locationSize,de,Q,B*O,(W+ne/V.locationSize*te)*O,G)}else{if(j.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)h(V.location+$,j.meshPerAttribute);E.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let $=0;$<V.locationSize;$++)p(V.location+$);e.bindBuffer(e.ARRAY_BUFFER,se);for(let $=0;$<V.locationSize;$++)x(V.location+$,ne/V.locationSize,de,Q,ne*O,ne/V.locationSize*$*O,G)}}else if(P!==void 0){let Q=P[F];if(Q!==void 0)switch(Q.length){case 2:e.vertexAttrib2fv(V.location,Q);break;case 3:e.vertexAttrib3fv(V.location,Q);break;case 4:e.vertexAttrib4fv(V.location,Q);break;default:e.vertexAttrib1fv(V.location,Q)}}}}y()}function M(){A();for(let E in r){let C=r[E];for(let L in C){let R=C[L];for(let I in R)u(R[I].object),delete R[I];delete C[L]}delete r[E]}}function b(E){if(r[E.id]===void 0)return;let C=r[E.id];for(let L in C){let R=C[L];for(let I in R)u(R[I].object),delete R[I];delete C[L]}delete r[E.id]}function w(E){for(let C in r){let L=r[C];if(L[E.id]===void 0)continue;let R=L[E.id];for(let I in R)u(R[I].object),delete R[I];delete L[E.id]}}function A(){T(),s=!0,n!==a&&(n=a,c(n.object))}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:m,enableAttribute:p,disableUnusedAttributes:y}}function C4(e,t,i){let r;function a(c){r=c}function n(c,u){e.drawArrays(r,c,u),i.update(u,r,1)}function s(c,u,f){f!==0&&(e.drawArraysInstanced(r,c,u,f),i.update(u,r,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,u,0,f);let d=0;for(let _=0;_<f;_++)d+=u[_];i.update(d,r,1)}function l(c,u,f,d){if(f===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let v=0;v<c.length;v++)s(c[v],u[v],d[v]);else{_.multiDrawArraysInstancedWEBGL(r,c,0,u,0,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m]*d[m];i.update(v,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function L4(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(w){return!(w!==Lr&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let A=w===To&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Gr&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ua&&!A)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=i.logarithmicDepthBuffer===!0,d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:_,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:S,vertexTextures:M,maxSamples:b}}function I4(e){let t=this,i=null,r=0,a=!1,n=!1,s=new hn,o=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let _=f.length!==0||d||r!==0||a;return a=d,r=f.length,_},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(f,d){i=u(f,d,0)},this.setState=function(f,d,_){let v=f.clippingPlanes,m=f.clipIntersection,p=f.clipShadows,h=e.get(f);if(!a||v===null||v.length===0||n&&!p)n?u(null):c();else{let y=n?0:r,x=y*4,S=h.clippingState||null;l.value=S,S=u(v,d,x,_);for(let M=0;M!==x;++M)S[M]=i[M];h.clippingState=S,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(f,d,_,v){let m=f!==null?f.length:0,p=null;if(m!==0){if(p=l.value,v!==!0||p===null){let h=_+m*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<h)&&(p=new Float32Array(h));for(let x=0,S=_;x!==m;++x,S+=4)s.copy(f[x]).applyMatrix4(y,o),s.normal.toArray(p,S),p[S+3]=s.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}function P4(e){let t=new WeakMap;function i(s,o){return o===nu?s.mapping=ms:o===su&&(s.mapping=gs),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===nu||o===su)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new dx(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",a),i(c.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var ds=4,xp=[.125,.215,.35,.446,.526,.582],fn=20,$h=new ys,_p=new Ye,Wh=null,jh=0,qh=0,Xh=!1,un=(1+Math.sqrt(5))/2,os=1/un,yp=[new K(-un,os,0),new K(un,os,0),new K(-os,0,un),new K(os,0,un),new K(0,un,-os),new K(0,un,os),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],D4=new K,bp=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:n=256,position:s=D4}=a;Wh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wh,jh,qh),this._renderer.xr.enabled=Xh,e.scissorTest=!1,Nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gr,minFilter:gr,generateMipmaps:!1,type:To,format:Lr,colorSpace:vs,depthBuffer:!1},r=Mp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U4(a)),this._blurMaterial=z4(a,e,t)}return r}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,$h)}_sceneToCubeUV(e,t,i,r,a){let n=new mr(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,u=l.toneMapping;l.getClearColor(_p),l.toneMapping=Va,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let f=new ga({name:"PMREM.Background",side:Fi,depthWrite:!1,depthTest:!1}),d=new Ht(new Eo,f),_=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,_=!0):(f.color.copy(_p),_=!0);for(let m=0;m<6;m++){let p=m%3;p===0?(n.up.set(0,s[m],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[m],a.y,a.z)):p===1?(n.up.set(0,0,s[m]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[m],a.z)):(n.up.set(0,s[m],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[m]));let h=this._cubeSize;Nl(r,p*h,m>2?h:0,h,h),l.setRenderTarget(r),_&&l.render(d,n),l.render(e,n)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=u,l.autoClear=c,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ms||e.mapping===gs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new Ht(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;Nl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,$h)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=yp[(r-a-1)%yp.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Ht(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,_=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*fn-1),v=a/_,m=isFinite(a)?1+Math.floor(c*v):fn;m>fn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fn}`);let p=[],h=0;for(let b=0;b<fn;++b){let w=b/v,A=Math.exp(-w*w/2);p.push(A),b===0?h+=A:b<m&&(h+=2*A)}for(let b=0;b<p.length;b++)p[b]=p[b]/h;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=n==="latitudinal",s&&(f.poleAxis.value=s);let{_lodMax:y}=this;f.dTheta.value=_,f.mipInt.value=y-i;let x=this._sizeLods[r],S=3*x*(r>y-ds?r-y+ds:0),M=4*(this._cubeSize-x);Nl(t,S,M,3*x,2*x),o.setRenderTarget(t),o.render(u,$h)}};function U4(e){let t=[],i=[],r=[],a=e,n=e-ds+1+xp.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-ds?l=xp[s-e+ds-1]:s===0&&(l=0),r.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],_=6,v=6,m=3,p=2,h=1,y=new Float32Array(m*v*_),x=new Float32Array(p*v*_),S=new Float32Array(h*v*_);for(let b=0;b<_;b++){let w=b%3*2/3-1,A=b>2?0:-1,T=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];y.set(T,m*v*b),x.set(d,p*v*b);let E=[b,b,b,b,b,b];S.set(E,h*v*b)}let M=new ci;M.setAttribute("position",new li(y,m)),M.setAttribute("uv",new li(x,p)),M.setAttribute("faceIndex",new li(S,h)),t.push(M),a>ds&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Mp(e,t,i){let r=new pa(e,t,i);return r.texture.mapping=Kl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Nl(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function z4(e,t,i){let r=new Float32Array(fn),a=new K(0,1,0);return new wi({name:"SphericalGaussianBlur",defines:{n:fn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:rd(),fragmentShader:`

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
		`,blending:Oa,depthTest:!1,depthWrite:!1})}function Sp(){return new wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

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
		`,blending:Oa,depthTest:!1,depthWrite:!1})}function wp(){return new wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oa,depthTest:!1,depthWrite:!1})}function rd(){return`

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
	`}function N4(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,c=l===nu||l===su,u=l===ms||l===gs;if(c||u){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new bp(e)),f=c?i.fromEquirectangular(o,f):i.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let _=o.image;return c&&_&&_.height>0||u&&_&&a(_)?(i===null&&(i=new bp(e)),f=c?i.fromEquirectangular(o):i.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",n),f.texture):null}}}return o}function a(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function n(o){let l=o.target;l.removeEventListener("dispose",n);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function k4(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&wo("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function F4(e,t,i,r){let a={},n=new WeakMap;function s(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",s),delete a[d.id];let _=n.get(d);_&&(t.remove(_),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(f,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(f){let d=f.attributes;for(let _ in d)t.update(d[_],e.ARRAY_BUFFER)}function c(f){let d=[],_=f.index,v=f.attributes.position,m=0;if(_!==null){let y=_.array;m=_.version;for(let x=0,S=y.length;x<S;x+=3){let M=y[x+0],b=y[x+1],w=y[x+2];d.push(M,b,b,w,w,M)}}else if(v!==void 0){let y=v.array;m=v.version;for(let x=0,S=y.length/3-1;x<S;x+=3){let M=x+0,b=x+1,w=x+2;d.push(M,b,b,w,w,M)}}else return;let p=new(rm(d)?um:hm)(d,1);p.version=m;let h=n.get(f);h&&t.remove(h),n.set(f,p)}function u(f){let d=n.get(f);if(d){let _=f.index;_!==null&&d.version<_.version&&c(f)}else c(f);return n.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function O4(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,_){e.drawElements(r,_,n,d*s),i.update(_,r,1)}function c(d,_,v){v!==0&&(e.drawElementsInstanced(r,_,n,d*s,v),i.update(_,r,v))}function u(d,_,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,n,d,0,v);let m=0;for(let p=0;p<v;p++)m+=_[p];i.update(m,r,1)}function f(d,_,v,m){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)c(d[h]/s,_[h],m[h]);else{p.multiDrawElementsInstancedWEBGL(r,_,0,n,d,0,m,0,v);let h=0;for(let y=0;y<v;y++)h+=_[y]*m[y];i.update(h,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function H4(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function V4(e,t,i){let r=new WeakMap,a=new kt;function n(s,o,l){let c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=r.get(o);if(d===void 0||d.count!==f){let _=function(){A.dispose(),r.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let v=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;v===!0&&(S=1),m===!0&&(S=2),p===!0&&(S=3);let M=o.attributes.position.count*S,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*b*4*f),A=new nm(w,M,b,f);A.type=ua,A.needsUpdate=!0;let T=S*4;for(let E=0;E<f;E++){let C=h[E],L=y[E],R=x[E],I=M*b*4*E;for(let D=0;D<C.count;D++){let P=D*T;v===!0&&(a.fromBufferAttribute(C,D),w[I+P+0]=a.x,w[I+P+1]=a.y,w[I+P+2]=a.z,w[I+P+3]=0),m===!0&&(a.fromBufferAttribute(L,D),w[I+P+4]=a.x,w[I+P+5]=a.y,w[I+P+6]=a.z,w[I+P+7]=0),p===!0&&(a.fromBufferAttribute(R,D),w[I+P+8]=a.x,w[I+P+9]=a.y,w[I+P+10]=a.z,w[I+P+11]=R.itemSize===4?a.w:1)}}d={count:f,texture:A,size:new lt(M,b)},r.set(o,d),o.addEventListener("dispose",_)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];let v=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function B4(e,t,i,r){let a=new WeakMap;function n(l){let c=r.render.frame,u=l.geometry,f=t.get(l,u);if(a.get(f)!==c&&(t.update(f),a.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==c&&(d.update(),a.set(d,c))}return f}function s(){a=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:n,dispose:s}}var Nm=new Pr,Tp=new tc(1,1),km=new nm,Fm=new Zv,Om=new gm,Ep=[],Ap=[],Rp=new Float32Array(16),Cp=new Float32Array(9),Lp=new Float32Array(4);function bs(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Ep[a];if(n===void 0&&(n=new Float32Array(a),Ep[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function gi(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function vi(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function rc(e,t){let i=Ap[t];i===void 0&&(i=new Int32Array(t),Ap[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function G4(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function $4(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(gi(i,t))return;e.uniform2fv(this.addr,t),vi(i,t)}}function W4(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(gi(i,t))return;e.uniform3fv(this.addr,t),vi(i,t)}}function j4(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(gi(i,t))return;e.uniform4fv(this.addr,t),vi(i,t)}}function q4(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(gi(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),vi(i,t)}else{if(gi(i,r))return;Lp.set(r),e.uniformMatrix2fv(this.addr,!1,Lp),vi(i,r)}}function X4(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(gi(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),vi(i,t)}else{if(gi(i,r))return;Cp.set(r),e.uniformMatrix3fv(this.addr,!1,Cp),vi(i,r)}}function Z4(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(gi(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),vi(i,t)}else{if(gi(i,r))return;Rp.set(r),e.uniformMatrix4fv(this.addr,!1,Rp),vi(i,r)}}function Y4(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function K4(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(gi(i,t))return;e.uniform2iv(this.addr,t),vi(i,t)}}function J4(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(gi(i,t))return;e.uniform3iv(this.addr,t),vi(i,t)}}function Q4(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(gi(i,t))return;e.uniform4iv(this.addr,t),vi(i,t)}}function ey(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function ty(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(gi(i,t))return;e.uniform2uiv(this.addr,t),vi(i,t)}}function iy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(gi(i,t))return;e.uniform3uiv(this.addr,t),vi(i,t)}}function ry(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(gi(i,t))return;e.uniform4uiv(this.addr,t),vi(i,t)}}function ay(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(Tp.compareFunction=Qp,n=Tp):n=Nm,i.setTexture2D(t||n,a)}function ny(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Fm,a)}function sy(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Om,a)}function oy(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||km,a)}function ly(e){switch(e){case 5126:return G4;case 35664:return $4;case 35665:return W4;case 35666:return j4;case 35674:return q4;case 35675:return X4;case 35676:return Z4;case 5124:case 35670:return Y4;case 35667:case 35671:return K4;case 35668:case 35672:return J4;case 35669:case 35673:return Q4;case 5125:return ey;case 36294:return ty;case 36295:return iy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return oy}}function cy(e,t){e.uniform1fv(this.addr,t)}function hy(e,t){let i=bs(t,this.size,2);e.uniform2fv(this.addr,i)}function uy(e,t){let i=bs(t,this.size,3);e.uniform3fv(this.addr,i)}function dy(e,t){let i=bs(t,this.size,4);e.uniform4fv(this.addr,i)}function fy(e,t){let i=bs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function py(e,t){let i=bs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function my(e,t){let i=bs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function gy(e,t){e.uniform1iv(this.addr,t)}function vy(e,t){e.uniform2iv(this.addr,t)}function xy(e,t){e.uniform3iv(this.addr,t)}function _y(e,t){e.uniform4iv(this.addr,t)}function yy(e,t){e.uniform1uiv(this.addr,t)}function by(e,t){e.uniform2uiv(this.addr,t)}function My(e,t){e.uniform3uiv(this.addr,t)}function Sy(e,t){e.uniform4uiv(this.addr,t)}function wy(e,t,i){let r=this.cache,a=t.length,n=rc(i,a);gi(r,n)||(e.uniform1iv(this.addr,n),vi(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Nm,n[s])}function Ty(e,t,i){let r=this.cache,a=t.length,n=rc(i,a);gi(r,n)||(e.uniform1iv(this.addr,n),vi(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Fm,n[s])}function Ey(e,t,i){let r=this.cache,a=t.length,n=rc(i,a);gi(r,n)||(e.uniform1iv(this.addr,n),vi(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Om,n[s])}function Ay(e,t,i){let r=this.cache,a=t.length,n=rc(i,a);gi(r,n)||(e.uniform1iv(this.addr,n),vi(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||km,n[s])}function Ry(e){switch(e){case 5126:return cy;case 35664:return hy;case 35665:return uy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return vy;case 35668:case 35672:return xy;case 35669:case 35673:return _y;case 5125:return yy;case 36294:return by;case 36295:return My;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Ay}}var Cy=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ly(t.type)}},Ly=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ry(t.type)}},Iy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function Ip(e,t){e.seq.push(t),e.map[t.id]=t}function Py(e,t,i){let r=e.name,a=r.length;for(Zh.lastIndex=0;;){let n=Zh.exec(r),s=Zh.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){Ip(i,c===void 0?new Cy(o,e,t):new Ly(o,e,t));break}else{let u=i.map[o];u===void 0&&(u=new Iy(o),Ip(i,u)),i=u}}}var $l=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);Py(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Pp(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Dy=37297,Uy=0;function zy(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Dp=new dt;function Ny(e){Dt._getMatrix(Dp,Dt.workingColorSpace,e);let t=`mat3( ${Dp.elements.map(i=>i.toFixed(4))} )`;switch(Dt.getTransfer(e)){case jl:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Up(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+zy(e.getShaderSource(t),s)}else return a}function ky(e,t){let i=Ny(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Fy(e,t){let i;switch(t){case Sv:i="Linear";break;case wv:i="Reinhard";break;case Tv:i="Cineon";break;case Ev:i="ACESFilmic";break;case Rv:i="AgX";break;case Cv:i="Neutral";break;case Av:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var kl=new K;function Oy(){Dt.getLuminanceCoefficients(kl);let e=kl.x.toFixed(4),t=kl.y.toFixed(4),i=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hy(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function Vy(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function By(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function _o(e){return e!==""}function zp(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Np(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(e){return e.replace(Gy,Wy)}var $y=new Map;function Wy(e,t){let i=vt[t];if(i===void 0){let r=$y.get(t);if(r!==void 0)i=vt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Vu(i)}var jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(e){return e.replace(jy,qy)}function qy(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Fp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Xy(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Bp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ha&&(t="SHADOWMAP_TYPE_VSM"),t}function Zy(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case Kl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yy(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===gs&&(t="ENVMAP_MODE_REFRACTION"),t}function Ky(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Gu:t="ENVMAP_BLENDING_MULTIPLY";break;case bv:t="ENVMAP_BLENDING_MIX";break;case Mv:t="ENVMAP_BLENDING_ADD";break}return t}function Jy(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function Qy(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=Xy(i),c=Zy(i),u=Yy(i),f=Ky(i),d=Jy(i),_=Hy(i),v=Vy(n),m=a.createProgram(),p,h,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(_o).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(_o).join(`
`),h.length>0&&(h+=`
`)):(p=[Fp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),h=[Fp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",i.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Va?"#define TONE_MAPPING":"",i.toneMapping!==Va?vt.tonemapping_pars_fragment:"",i.toneMapping!==Va?Fy("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,ky("linearToOutputTexel",i.outputColorSpace),Oy(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(_o).join(`
`)),s=Vu(s),s=zp(s,i),s=Np(s,i),o=Vu(o),o=zp(o,i),o=Np(o,i),s=kp(s),o=kp(o),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",i.glslVersion===Gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let x=y+p+s,S=y+h+o,M=Pp(a,a.VERTEX_SHADER,x),b=Pp(a,a.FRAGMENT_SHADER,S);a.attachShader(m,M),a.attachShader(m,b),i.index0AttributeName!==void 0?a.bindAttribLocation(m,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function w(C){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(m)||"",R=a.getShaderInfoLog(M)||"",I=a.getShaderInfoLog(b)||"",D=L.trim(),P=R.trim(),F=I.trim(),V=!0,j=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,M,b);else{let Q=Up(a,M,"vertex"),ne=Up(a,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Q+`
`+ne)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(P===""||F==="")&&(j=!1);j&&(C.diagnostics={runnable:V,programLog:D,vertexShader:{log:P,prefix:p},fragmentShader:{log:F,prefix:h}})}a.deleteShader(M),a.deleteShader(b),A=new $l(a,m),T=By(a,m)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let E=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(m,Dy)),E},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Uy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var eb=0,tb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ib(e),t.set(e,i)),i}},ib=class{constructor(e){this.id=eb++,this.code=e,this.usedTimes=0}};function rb(e,t,i,r,a,n,s){let o=new lm,l=new tb,c=new Set,u=[],f=a.logarithmicDepthBuffer,d=a.vertexTextures,_=a.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(T){return c.add(T),T===0?"uv":`uv${T}`}function p(T,E,C,L,R){let I=L.fog,D=R.geometry,P=T.isMeshStandardMaterial?L.environment:null,F=(T.isMeshStandardMaterial?i:t).get(T.envMap||P),V=F&&F.mapping===Kl?F.image.height:null,j=v[T.type];T.precision!==null&&(_=a.getMaxPrecision(T.precision),_!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",_,"instead."));let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=Q!==void 0?Q.length:0,le=0;D.morphAttributes.position!==void 0&&(le=1),D.morphAttributes.normal!==void 0&&(le=2),D.morphAttributes.color!==void 0&&(le=3);let se,de,O,G;if(j){let Nt=Hr[j];se=Nt.vertexShader,de=Nt.fragmentShader}else se=T.vertexShader,de=T.fragmentShader,l.update(T),O=l.getVertexShaderID(T),G=l.getFragmentShaderID(T);let $=e.getRenderTarget(),B=e.state.buffers.depth.getReversed(),W=R.isInstancedMesh===!0,te=R.isBatchedMesh===!0,ae=!!T.map,k=!!T.matcap,Se=!!F,Ee=!!T.aoMap,Le=!!T.lightMap,we=!!T.bumpMap,ge=!!T.normalMap,Ce=!!T.displacementMap,Fe=!!T.emissiveMap,bt=!!T.metalnessMap,Lt=!!T.roughnessMap,yt=T.anisotropy>0,H=T.clearcoat>0,U=T.dispersion>0,J=T.iridescence>0,ue=T.sheen>0,pe=T.transmission>0,ce=yt&&!!T.anisotropyMap,Ve=H&&!!T.clearcoatMap,Me=H&&!!T.clearcoatNormalMap,$e=H&&!!T.clearcoatRoughnessMap,Ke=J&&!!T.iridescenceMap,ve=J&&!!T.iridescenceThicknessMap,Ne=ue&&!!T.sheenColorMap,rt=ue&&!!T.sheenRoughnessMap,Ze=!!T.specularMap,ke=!!T.specularColorMap,pt=!!T.specularIntensityMap,X=pe&&!!T.transmissionMap,ze=pe&&!!T.thicknessMap,Te=!!T.gradientMap,je=!!T.alphaMap,xe=T.alphaTest>0,fe=!!T.alphaHash,Xe=!!T.extensions,tt=Va;T.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(tt=e.toneMapping);let si={shaderID:j,shaderType:T.type,shaderName:T.name,vertexShader:se,fragmentShader:de,defines:T.defines,customVertexShaderID:O,customFragmentShaderID:G,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:_,batching:te,batchingColor:te&&R._colorsTexture!==null,instancing:W,instancingColor:W&&R.instanceColor!==null,instancingMorph:W&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:vs,alphaToCoverage:!!T.alphaToCoverage,map:ae,matcap:k,envMap:Se,envMapMode:Se&&F.mapping,envMapCubeUVHeight:V,aoMap:Ee,lightMap:Le,bumpMap:we,normalMap:ge,displacementMap:d&&Ce,emissiveMap:Fe,normalMapObjectSpace:ge&&T.normalMapType===Dv,normalMapTangentSpace:ge&&T.normalMapType===Jp,metalnessMap:bt,roughnessMap:Lt,anisotropy:yt,anisotropyMap:ce,clearcoat:H,clearcoatMap:Ve,clearcoatNormalMap:Me,clearcoatRoughnessMap:$e,dispersion:U,iridescence:J,iridescenceMap:Ke,iridescenceThicknessMap:ve,sheen:ue,sheenColorMap:Ne,sheenRoughnessMap:rt,specularMap:Ze,specularColorMap:ke,specularIntensityMap:pt,transmission:pe,transmissionMap:X,thicknessMap:ze,gradientMap:Te,opaque:T.transparent===!1&&T.blending===Ha&&T.alphaToCoverage===!1,alphaMap:je,alphaTest:xe,alphaHash:fe,combine:T.combine,mapUv:ae&&m(T.map.channel),aoMapUv:Ee&&m(T.aoMap.channel),lightMapUv:Le&&m(T.lightMap.channel),bumpMapUv:we&&m(T.bumpMap.channel),normalMapUv:ge&&m(T.normalMap.channel),displacementMapUv:Ce&&m(T.displacementMap.channel),emissiveMapUv:Fe&&m(T.emissiveMap.channel),metalnessMapUv:bt&&m(T.metalnessMap.channel),roughnessMapUv:Lt&&m(T.roughnessMap.channel),anisotropyMapUv:ce&&m(T.anisotropyMap.channel),clearcoatMapUv:Ve&&m(T.clearcoatMap.channel),clearcoatNormalMapUv:Me&&m(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&m(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&m(T.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&m(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&m(T.sheenColorMap.channel),sheenRoughnessMapUv:rt&&m(T.sheenRoughnessMap.channel),specularMapUv:Ze&&m(T.specularMap.channel),specularColorMapUv:ke&&m(T.specularColorMap.channel),specularIntensityMapUv:pt&&m(T.specularIntensityMap.channel),transmissionMapUv:X&&m(T.transmissionMap.channel),thicknessMapUv:ze&&m(T.thicknessMap.channel),alphaMapUv:je&&m(T.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ge||yt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(ae||je),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:B,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:le,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:tt,decodeVideoTexture:ae&&T.map.isVideoTexture===!0&&Dt.getTransfer(T.map.colorSpace)===$t,decodeVideoTextureEmissive:Fe&&T.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(T.emissiveMap.colorSpace)===$t,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ai,flipSided:T.side===Fi,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Xe&&T.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&T.extensions.multiDraw===!0||te)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return si.vertexUv1s=c.has(1),si.vertexUv2s=c.has(2),si.vertexUv3s=c.has(3),c.clear(),si}function h(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)E.push(C),E.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(y(E,T),x(E,T),E.push(e.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function y(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function x(T,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),T.push(o.mask)}function S(T){let E=v[T.type],C;if(E){let L=Hr[E];C=lx.clone(L.uniforms)}else C=T.uniforms;return C}function M(T,E){let C;for(let L=0,R=u.length;L<R;L++){let I=u[L];if(I.cacheKey===E){C=I,++C.usedTimes;break}}return C===void 0&&(C=new Qy(e,E,T,n),u.push(C)),C}function b(T){if(--T.usedTimes===0){let E=u.indexOf(T);u[E]=u[u.length-1],u.pop(),T.destroy()}}function w(T){l.remove(T)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:S,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:A}}function ab(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function nb(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Op(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Hp(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(f,d,_,v,m,p){let h=e[t];return h===void 0?(h={id:f.id,object:f,geometry:d,material:_,groupOrder:v,renderOrder:f.renderOrder,z:m,group:p},e[t]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=_,h.groupOrder=v,h.renderOrder=f.renderOrder,h.z=m,h.group=p),t++,h}function o(f,d,_,v,m,p){let h=s(f,d,_,v,m,p);_.transmission>0?r.push(h):_.transparent===!0?a.push(h):i.push(h)}function l(f,d,_,v,m,p){let h=s(f,d,_,v,m,p);_.transmission>0?r.unshift(h):_.transparent===!0?a.unshift(h):i.unshift(h)}function c(f,d){i.length>1&&i.sort(f||nb),r.length>1&&r.sort(d||Op),a.length>1&&a.sort(d||Op)}function u(){for(let f=t,d=e.length;f<d;f++){let _=e[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:u,sort:c}}function sb(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Hp,e.set(r,[s])):a>=n.length?(s=new Hp,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function ob(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new K,color:new Ye};break;case"SpotLight":i={position:new K,direction:new K,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new K,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new K,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":i={color:new Ye,position:new K,halfWidth:new K,halfHeight:new K};break}return e[t.id]=i,i}}}function lb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var cb=0;function hb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ub(e){let t=new ob,i=lb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new K);let a=new K,n=new Ot,s=new Ot;function o(c){let u=0,f=0,d=0;for(let T=0;T<9;T++)r.probe[T].set(0,0,0);let _=0,v=0,m=0,p=0,h=0,y=0,x=0,S=0,M=0,b=0,w=0;c.sort(hb);for(let T=0,E=c.length;T<E;T++){let C=c[T],L=C.color,R=C.intensity,I=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=L.r*R,f+=L.g*R,d+=L.b*R;else if(C.isLightProbe){for(let P=0;P<9;P++)r.probe[P].addScaledVector(C.sh.coefficients[P],R);w++}else if(C.isDirectionalLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,V=i.get(C);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,r.directionalShadow[_]=V,r.directionalShadowMap[_]=D,r.directionalShadowMatrix[_]=C.shadow.matrix,y++}r.directional[_]=P,_++}else if(C.isSpotLight){let P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(L).multiplyScalar(R),P.distance=I,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,r.spot[m]=P;let F=C.shadow;if(C.map&&(r.spotLightMap[M]=C.map,M++,F.updateMatrices(C),C.castShadow&&b++),r.spotLightMatrix[m]=F.matrix,C.castShadow){let V=i.get(C);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,r.spotShadow[m]=V,r.spotShadowMap[m]=D,S++}m++}else if(C.isRectAreaLight){let P=t.get(C);P.color.copy(L).multiplyScalar(R),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),r.rectArea[p]=P,p++}else if(C.isPointLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){let F=C.shadow,V=i.get(C);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,V.shadowCameraNear=F.camera.near,V.shadowCameraFar=F.camera.far,r.pointShadow[v]=V,r.pointShadowMap[v]=D,r.pointShadowMatrix[v]=C.shadow.matrix,x++}r.point[v]=P,v++}else if(C.isHemisphereLight){let P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(R),P.groundColor.copy(C.groundColor).multiplyScalar(R),r.hemi[h]=P,h++}}p>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ue.LTC_FLOAT_1,r.rectAreaLTC2=Ue.LTC_FLOAT_2):(r.rectAreaLTC1=Ue.LTC_HALF_1,r.rectAreaLTC2=Ue.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=f,r.ambient[2]=d;let A=r.hash;(A.directionalLength!==_||A.pointLength!==v||A.spotLength!==m||A.rectAreaLength!==p||A.hemiLength!==h||A.numDirectionalShadows!==y||A.numPointShadows!==x||A.numSpotShadows!==S||A.numSpotMaps!==M||A.numLightProbes!==w)&&(r.directional.length=_,r.spot.length=m,r.rectArea.length=p,r.point.length=v,r.hemi.length=h,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=x,r.pointShadowMap.length=x,r.spotShadow.length=S,r.spotShadowMap.length=S,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=x,r.spotLightMatrix.length=S+M-b,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=w,A.directionalLength=_,A.pointLength=v,A.spotLength=m,A.rectAreaLength=p,A.hemiLength=h,A.numDirectionalShadows=y,A.numPointShadows=x,A.numSpotShadows=S,A.numSpotMaps=M,A.numLightProbes=w,r.version=cb++)}function l(c,u){let f=0,d=0,_=0,v=0,m=0,p=u.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){let x=c[h];if(x.isDirectionalLight){let S=r.directional[f];S.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(p),f++}else if(x.isSpotLight){let S=r.spot[_];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(p),_++}else if(x.isRectAreaLight){let S=r.rectArea[v];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(p),s.identity(),n.copy(x.matrixWorld),n.premultiply(p),s.extractRotation(n),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),v++}else if(x.isPointLight){let S=r.point[d];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let S=r.hemi[m];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:r}}function Vp(e){let t=new ub(e),i=[],r=[];function a(u){c.camera=u,i.length=0,r.length=0}function n(u){i.push(u)}function s(u){r.push(u)}function o(){t.setup(i)}function l(u){t.setupView(i,u)}let c={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function db(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Vp(e),t.set(a,[o])):n>=s.length?(o=new Vp(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pb=`uniform sampler2D shadow_pass;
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
}`;function mb(e,t,i){let r=new Ao,a=new lt,n=new lt,s=new kt,o=new yx({depthPacking:Pv}),l=new bx,c={},u=i.maxTextureSize,f={[Ga]:Fi,[Fi]:Ga,[ai]:ai},d=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:fb,fragmentShader:pb}),_=d.clone();_.defines.HORIZONTAL_PASS=1;let v=new ci;v.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Ht(v,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bp;let h=this.type;this.render=function(b,w,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let T=e.getRenderTarget(),E=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),L=e.state;L.setBlending(Oa),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=h!==ha&&this.type===ha,I=h===ha&&this.type!==ha;for(let D=0,P=b.length;D<P;D++){let F=b[D],V=F.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);let j=V.getFrameExtents();if(a.multiply(j),n.copy(V.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/j.x),a.x=n.x*j.x,V.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/j.y),a.y=n.y*j.y,V.mapSize.y=n.y)),V.map===null||R===!0||I===!0){let ne=this.type!==ha?{minFilter:nr,magFilter:nr}:{};V.map!==null&&V.map.dispose(),V.map=new pa(a.x,a.y,ne),V.map.texture.name=F.name+".shadowMap",V.camera.updateProjectionMatrix()}e.setRenderTarget(V.map),e.clear();let Q=V.getViewportCount();for(let ne=0;ne<Q;ne++){let le=V.getViewport(ne);s.set(n.x*le.x,n.y*le.y,n.x*le.z,n.y*le.w),L.viewport(s),V.updateMatrices(F,ne),r=V.getFrustum(),S(w,A,V.camera,F,this.type)}V.isPointLightShadow!==!0&&this.type===ha&&y(V,A),V.needsUpdate=!1}h=this.type,p.needsUpdate=!1,e.setRenderTarget(T,E,C)};function y(b,w){let A=t.update(m);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,_.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,_.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new pa(a.x,a.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(w,null,A,d,m,null),_.uniforms.shadow_pass.value=b.mapPass.texture,_.uniforms.resolution.value=b.mapSize,_.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(w,null,A,_,m,null)}function x(b,w,A,T){let E=null,C=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)E=C;else if(E=A.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let L=E.uuid,R=w.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let D=I[R];D===void 0&&(D=E.clone(),I[R]=D,w.addEventListener("dispose",M)),E=D}if(E.visible=w.visible,E.wireframe=w.wireframe,T===ha?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=e.properties.get(E);L.light=A}return E}function S(b,w,A,T,E){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===ha)&&(!b.frustumCulled||r.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let L=t.update(b),R=b.material;if(Array.isArray(R)){let I=L.groups;for(let D=0,P=I.length;D<P;D++){let F=I[D],V=R[F.materialIndex];if(V&&V.visible){let j=x(b,V,T,E);b.onBeforeShadow(e,b,w,A,L,j,F),e.renderBufferDirect(A,null,L,j,b,F),b.onAfterShadow(e,b,w,A,L,j,F)}}}else if(R.visible){let I=x(b,R,T,E);b.onBeforeShadow(e,b,w,A,L,I,null),e.renderBufferDirect(A,null,L,I,b,null),b.onAfterShadow(e,b,w,A,L,I,null)}}let C=b.children;for(let L=0,R=C.length;L<R;L++)S(C[L],w,A,T,E)}function M(b){b.target.removeEventListener("dispose",M);for(let w in c){let A=c[w],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}var gb={[Jh]:Qh,[eu]:ru,[tu]:au,[ps]:iu,[Qh]:Jh,[ru]:eu,[au]:tu,[iu]:ps};function vb(e,t){function i(){let X=!1,ze=new kt,Te=null,je=new kt(0,0,0,0);return{setMask:function(xe){Te!==xe&&!X&&(e.colorMask(xe,xe,xe,xe),Te=xe)},setLocked:function(xe){X=xe},setClear:function(xe,fe,Xe,tt,si){si===!0&&(xe*=tt,fe*=tt,Xe*=tt),ze.set(xe,fe,Xe,tt),je.equals(ze)===!1&&(e.clearColor(xe,fe,Xe,tt),je.copy(ze))},reset:function(){X=!1,Te=null,je.set(-1,0,0,0)}}}function r(){let X=!1,ze=!1,Te=null,je=null,xe=null;return{setReversed:function(fe){if(ze!==fe){let Xe=t.get("EXT_clip_control");fe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),ze=fe;let tt=xe;xe=null,this.setClear(tt)}},getReversed:function(){return ze},setTest:function(fe){fe?$(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(fe){Te!==fe&&!X&&(e.depthMask(fe),Te=fe)},setFunc:function(fe){if(ze&&(fe=gb[fe]),je!==fe){switch(fe){case Jh:e.depthFunc(e.NEVER);break;case Qh:e.depthFunc(e.ALWAYS);break;case eu:e.depthFunc(e.LESS);break;case ps:e.depthFunc(e.LEQUAL);break;case tu:e.depthFunc(e.EQUAL);break;case iu:e.depthFunc(e.GEQUAL);break;case ru:e.depthFunc(e.GREATER);break;case au:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}je=fe}},setLocked:function(fe){X=fe},setClear:function(fe){xe!==fe&&(ze&&(fe=1-fe),e.clearDepth(fe),xe=fe)},reset:function(){X=!1,Te=null,je=null,xe=null,ze=!1}}}function a(){let X=!1,ze=null,Te=null,je=null,xe=null,fe=null,Xe=null,tt=null,si=null;return{setTest:function(Nt){X||(Nt?$(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(Nt){ze!==Nt&&!X&&(e.stencilMask(Nt),ze=Nt)},setFunc:function(Nt,ur,dr){(Te!==Nt||je!==ur||xe!==dr)&&(e.stencilFunc(Nt,ur,dr),Te=Nt,je=ur,xe=dr)},setOp:function(Nt,ur,dr){(fe!==Nt||Xe!==ur||tt!==dr)&&(e.stencilOp(Nt,ur,dr),fe=Nt,Xe=ur,tt=dr)},setLocked:function(Nt){X=Nt},setClear:function(Nt){si!==Nt&&(e.clearStencil(Nt),si=Nt)},reset:function(){X=!1,ze=null,Te=null,je=null,xe=null,fe=null,Xe=null,tt=null,si=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,_=[],v=null,m=!1,p=null,h=null,y=null,x=null,S=null,M=null,b=null,w=new Ye(0,0,0),A=0,T=!1,E=null,C=null,L=null,R=null,I=null,D=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(V)[1]),P=F>=1):V.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),P=F>=2);let j=null,Q={},ne=e.getParameter(e.SCISSOR_BOX),le=e.getParameter(e.VIEWPORT),se=new kt().fromArray(ne),de=new kt().fromArray(le);function O(X,ze,Te,je){let xe=new Uint8Array(4),fe=e.createTexture();e.bindTexture(X,fe),e.texParameteri(X,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(X,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Xe=0;Xe<Te;Xe++)X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?e.texImage3D(ze,0,e.RGBA,1,1,je,0,e.RGBA,e.UNSIGNED_BYTE,xe):e.texImage2D(ze+Xe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return fe}let G={};G[e.TEXTURE_2D]=O(e.TEXTURE_2D,e.TEXTURE_2D,1),G[e.TEXTURE_CUBE_MAP]=O(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[e.TEXTURE_2D_ARRAY]=O(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),G[e.TEXTURE_3D]=O(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),$(e.DEPTH_TEST),s.setFunc(ps),we(!1),ge(Nf),$(e.CULL_FACE),Ee(Oa);function $(X){u[X]!==!0&&(e.enable(X),u[X]=!0)}function B(X){u[X]!==!1&&(e.disable(X),u[X]=!1)}function W(X,ze){return f[X]!==ze?(e.bindFramebuffer(X,ze),f[X]=ze,X===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=ze),X===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=ze),!0):!1}function te(X,ze){let Te=_,je=!1;if(X){Te=d.get(ze),Te===void 0&&(Te=[],d.set(ze,Te));let xe=X.textures;if(Te.length!==xe.length||Te[0]!==e.COLOR_ATTACHMENT0){for(let fe=0,Xe=xe.length;fe<Xe;fe++)Te[fe]=e.COLOR_ATTACHMENT0+fe;Te.length=xe.length,je=!0}}else Te[0]!==e.BACK&&(Te[0]=e.BACK,je=!0);je&&e.drawBuffers(Te)}function ae(X){return v!==X?(e.useProgram(X),v=X,!0):!1}let k={[dn]:e.FUNC_ADD,[av]:e.FUNC_SUBTRACT,[nv]:e.FUNC_REVERSE_SUBTRACT};k[sv]=e.MIN,k[ov]=e.MAX;let Se={[lv]:e.ZERO,[cv]:e.ONE,[hv]:e.SRC_COLOR,[Yh]:e.SRC_ALPHA,[gv]:e.SRC_ALPHA_SATURATE,[pv]:e.DST_COLOR,[dv]:e.DST_ALPHA,[uv]:e.ONE_MINUS_SRC_COLOR,[Kh]:e.ONE_MINUS_SRC_ALPHA,[mv]:e.ONE_MINUS_DST_COLOR,[fv]:e.ONE_MINUS_DST_ALPHA,[vv]:e.CONSTANT_COLOR,[xv]:e.ONE_MINUS_CONSTANT_COLOR,[_v]:e.CONSTANT_ALPHA,[yv]:e.ONE_MINUS_CONSTANT_ALPHA};function Ee(X,ze,Te,je,xe,fe,Xe,tt,si,Nt){if(X===Oa){m===!0&&(B(e.BLEND),m=!1);return}if(m===!1&&($(e.BLEND),m=!0),X!==rv){if(X!==p||Nt!==T){if((h!==dn||S!==dn)&&(e.blendEquation(e.FUNC_ADD),h=dn,S=dn),Nt)switch(X){case Ha:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yi:e.blendFunc(e.ONE,e.ONE);break;case kf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ff:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ha:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case kf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ff:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}y=null,x=null,M=null,b=null,w.set(0,0,0),A=0,p=X,T=Nt}return}xe=xe||ze,fe=fe||Te,Xe=Xe||je,(ze!==h||xe!==S)&&(e.blendEquationSeparate(k[ze],k[xe]),h=ze,S=xe),(Te!==y||je!==x||fe!==M||Xe!==b)&&(e.blendFuncSeparate(Se[Te],Se[je],Se[fe],Se[Xe]),y=Te,x=je,M=fe,b=Xe),(tt.equals(w)===!1||si!==A)&&(e.blendColor(tt.r,tt.g,tt.b,si),w.copy(tt),A=si),p=X,T=!1}function Le(X,ze){X.side===ai?B(e.CULL_FACE):$(e.CULL_FACE);let Te=X.side===Fi;ze&&(Te=!Te),we(Te),X.blending===Ha&&X.transparent===!1?Ee(Oa):Ee(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),s.setFunc(X.depthFunc),s.setTest(X.depthTest),s.setMask(X.depthWrite),n.setMask(X.colorWrite);let je=X.stencilWrite;o.setTest(je),je&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Fe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(X){E!==X&&(X?e.frontFace(e.CW):e.frontFace(e.CCW),E=X)}function ge(X){X!==tv?($(e.CULL_FACE),X!==C&&(X===Nf?e.cullFace(e.BACK):X===iv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):B(e.CULL_FACE),C=X}function Ce(X){X!==L&&(P&&e.lineWidth(X),L=X)}function Fe(X,ze,Te){X?($(e.POLYGON_OFFSET_FILL),(R!==ze||I!==Te)&&(e.polygonOffset(ze,Te),R=ze,I=Te)):B(e.POLYGON_OFFSET_FILL)}function bt(X){X?$(e.SCISSOR_TEST):B(e.SCISSOR_TEST)}function Lt(X){X===void 0&&(X=e.TEXTURE0+D-1),j!==X&&(e.activeTexture(X),j=X)}function yt(X,ze,Te){Te===void 0&&(j===null?Te=e.TEXTURE0+D-1:Te=j);let je=Q[Te];je===void 0&&(je={type:void 0,texture:void 0},Q[Te]=je),(je.type!==X||je.texture!==ze)&&(j!==Te&&(e.activeTexture(Te),j=Te),e.bindTexture(X,ze||G[X]),je.type=X,je.texture=ze)}function H(){let X=Q[j];X!==void 0&&X.type!==void 0&&(e.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function U(){try{e.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function J(){try{e.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{e.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(){try{e.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{e.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{e.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{e.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $e(){try{e.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ke(){try{e.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{e.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(X){se.equals(X)===!1&&(e.scissor(X.x,X.y,X.z,X.w),se.copy(X))}function rt(X){de.equals(X)===!1&&(e.viewport(X.x,X.y,X.z,X.w),de.copy(X))}function Ze(X,ze){let Te=c.get(ze);Te===void 0&&(Te=new WeakMap,c.set(ze,Te));let je=Te.get(X);je===void 0&&(je=e.getUniformBlockIndex(ze,X.name),Te.set(X,je))}function ke(X,ze){let Te=c.get(ze).get(X);l.get(ze)!==Te&&(e.uniformBlockBinding(ze,Te,X.__bindingPointIndex),l.set(ze,Te))}function pt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},j=null,Q={},f={},d=new WeakMap,_=[],v=null,m=!1,p=null,h=null,y=null,x=null,S=null,M=null,b=null,w=new Ye(0,0,0),A=0,T=!1,E=null,C=null,L=null,R=null,I=null,se.set(0,0,e.canvas.width,e.canvas.height),de.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:$,disable:B,bindFramebuffer:W,drawBuffers:te,useProgram:ae,setBlending:Ee,setMaterial:Le,setFlipSided:we,setCullFace:ge,setLineWidth:Ce,setPolygonOffset:Fe,setScissorTest:bt,activeTexture:Lt,bindTexture:yt,unbindTexture:H,compressedTexImage2D:U,compressedTexImage3D:J,texImage2D:Ke,texImage3D:ve,updateUBOMapping:Ze,uniformBlockBinding:ke,texStorage2D:Me,texStorage3D:$e,texSubImage2D:ue,texSubImage3D:pe,compressedTexSubImage2D:ce,compressedTexSubImage3D:Ve,scissor:Ne,viewport:rt,reset:pt}}function xb(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap,f,d=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(H,U){return _?new OffscreenCanvas(H,U):Xl("canvas")}function m(H,U,J){let ue=1,pe=yt(H);if((pe.width>J||pe.height>J)&&(ue=J/Math.max(pe.width,pe.height)),ue<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ce=Math.floor(ue*pe.width),Ve=Math.floor(ue*pe.height);f===void 0&&(f=v(ce,Ve));let Me=U?v(ce,Ve):f;return Me.width=ce,Me.height=Ve,Me.getContext("2d").drawImage(H,0,0,ce,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ce+"x"+Ve+")."),Me}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),H;return H}function p(H){return H.generateMipmaps}function h(H){e.generateMipmap(H)}function y(H){return H.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?e.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(H,U,J,ue,pe=!1){if(H!==null){if(e[H]!==void 0)return e[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let ce=U;if(U===e.RED&&(J===e.FLOAT&&(ce=e.R32F),J===e.HALF_FLOAT&&(ce=e.R16F),J===e.UNSIGNED_BYTE&&(ce=e.R8)),U===e.RED_INTEGER&&(J===e.UNSIGNED_BYTE&&(ce=e.R8UI),J===e.UNSIGNED_SHORT&&(ce=e.R16UI),J===e.UNSIGNED_INT&&(ce=e.R32UI),J===e.BYTE&&(ce=e.R8I),J===e.SHORT&&(ce=e.R16I),J===e.INT&&(ce=e.R32I)),U===e.RG&&(J===e.FLOAT&&(ce=e.RG32F),J===e.HALF_FLOAT&&(ce=e.RG16F),J===e.UNSIGNED_BYTE&&(ce=e.RG8)),U===e.RG_INTEGER&&(J===e.UNSIGNED_BYTE&&(ce=e.RG8UI),J===e.UNSIGNED_SHORT&&(ce=e.RG16UI),J===e.UNSIGNED_INT&&(ce=e.RG32UI),J===e.BYTE&&(ce=e.RG8I),J===e.SHORT&&(ce=e.RG16I),J===e.INT&&(ce=e.RG32I)),U===e.RGB_INTEGER&&(J===e.UNSIGNED_BYTE&&(ce=e.RGB8UI),J===e.UNSIGNED_SHORT&&(ce=e.RGB16UI),J===e.UNSIGNED_INT&&(ce=e.RGB32UI),J===e.BYTE&&(ce=e.RGB8I),J===e.SHORT&&(ce=e.RGB16I),J===e.INT&&(ce=e.RGB32I)),U===e.RGBA_INTEGER&&(J===e.UNSIGNED_BYTE&&(ce=e.RGBA8UI),J===e.UNSIGNED_SHORT&&(ce=e.RGBA16UI),J===e.UNSIGNED_INT&&(ce=e.RGBA32UI),J===e.BYTE&&(ce=e.RGBA8I),J===e.SHORT&&(ce=e.RGBA16I),J===e.INT&&(ce=e.RGBA32I)),U===e.RGB&&(J===e.UNSIGNED_INT_5_9_9_9_REV&&(ce=e.RGB9_E5),J===e.UNSIGNED_INT_10F_11F_11F_REV&&(ce=e.R11F_G11F_B10F)),U===e.RGBA){let Ve=pe?jl:Dt.getTransfer(ue);J===e.FLOAT&&(ce=e.RGBA32F),J===e.HALF_FLOAT&&(ce=e.RGBA16F),J===e.UNSIGNED_BYTE&&(ce=Ve===$t?e.SRGB8_ALPHA8:e.RGBA8),J===e.UNSIGNED_SHORT_4_4_4_4&&(ce=e.RGBA4),J===e.UNSIGNED_SHORT_5_5_5_1&&(ce=e.RGB5_A1)}return(ce===e.R16F||ce===e.R32F||ce===e.RG16F||ce===e.RG32F||ce===e.RGBA16F||ce===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ce}function S(H,U){let J;return H?U===null||U===fa||U===bo?J=e.DEPTH24_STENCIL8:U===ua?J=e.DEPTH32F_STENCIL8:U===yo&&(J=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===fa||U===bo?J=e.DEPTH_COMPONENT24:U===ua?J=e.DEPTH_COMPONENT32F:U===yo&&(J=e.DEPTH_COMPONENT16),J}function M(H,U){return p(H)===!0||H.isFramebufferTexture&&H.minFilter!==nr&&H.minFilter!==gr?Math.log2(Math.max(U.width,U.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?U.mipmaps.length:1}function b(H){let U=H.target;U.removeEventListener("dispose",b),A(U),U.isVideoTexture&&u.delete(U)}function w(H){let U=H.target;U.removeEventListener("dispose",w),E(U)}function A(H){let U=r.get(H);if(U.__webglInit===void 0)return;let J=H.source,ue=d.get(J);if(ue){let pe=ue[U.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&T(H),Object.keys(ue).length===0&&d.delete(J)}r.remove(H)}function T(H){let U=r.get(H);e.deleteTexture(U.__webglTexture);let J=H.source,ue=d.get(J);delete ue[U.__cacheKey],s.memory.textures--}function E(H){let U=r.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),r.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(U.__webglFramebuffer[ue]))for(let pe=0;pe<U.__webglFramebuffer[ue].length;pe++)e.deleteFramebuffer(U.__webglFramebuffer[ue][pe]);else e.deleteFramebuffer(U.__webglFramebuffer[ue]);U.__webglDepthbuffer&&e.deleteRenderbuffer(U.__webglDepthbuffer[ue])}else{if(Array.isArray(U.__webglFramebuffer))for(let ue=0;ue<U.__webglFramebuffer.length;ue++)e.deleteFramebuffer(U.__webglFramebuffer[ue]);else e.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&e.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&e.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ue=0;ue<U.__webglColorRenderbuffer.length;ue++)U.__webglColorRenderbuffer[ue]&&e.deleteRenderbuffer(U.__webglColorRenderbuffer[ue]);U.__webglDepthRenderbuffer&&e.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let J=H.textures;for(let ue=0,pe=J.length;ue<pe;ue++){let ce=r.get(J[ue]);ce.__webglTexture&&(e.deleteTexture(ce.__webglTexture),s.memory.textures--),r.remove(J[ue])}r.remove(H)}let C=0;function L(){C=0}function R(){let H=C;return H>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+a.maxTextures),C+=1,H}function I(H){let U=[];return U.push(H.wrapS),U.push(H.wrapT),U.push(H.wrapR||0),U.push(H.magFilter),U.push(H.minFilter),U.push(H.anisotropy),U.push(H.internalFormat),U.push(H.format),U.push(H.type),U.push(H.generateMipmaps),U.push(H.premultiplyAlpha),U.push(H.flipY),U.push(H.unpackAlignment),U.push(H.colorSpace),U.join()}function D(H,U){let J=r.get(H);if(H.isVideoTexture&&bt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&J.__version!==H.version){let ue=H.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(J,H,U);return}}else H.isExternalTexture&&(J.__webglTexture=H.sourceTexture?H.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,J.__webglTexture,e.TEXTURE0+U)}function P(H,U){let J=r.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&J.__version!==H.version){G(J,H,U);return}i.bindTexture(e.TEXTURE_2D_ARRAY,J.__webglTexture,e.TEXTURE0+U)}function F(H,U){let J=r.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&J.__version!==H.version){G(J,H,U);return}i.bindTexture(e.TEXTURE_3D,J.__webglTexture,e.TEXTURE0+U)}function V(H,U){let J=r.get(H);if(H.version>0&&J.__version!==H.version){$(J,H,U);return}i.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture,e.TEXTURE0+U)}let j={[ou]:e.REPEAT,[pn]:e.CLAMP_TO_EDGE,[lu]:e.MIRRORED_REPEAT},Q={[nr]:e.NEAREST,[Lv]:e.NEAREST_MIPMAP_NEAREST,[ul]:e.NEAREST_MIPMAP_LINEAR,[gr]:e.LINEAR,[ph]:e.LINEAR_MIPMAP_NEAREST,[mn]:e.LINEAR_MIPMAP_LINEAR},ne={[Uv]:e.NEVER,[Hv]:e.ALWAYS,[zv]:e.LESS,[Qp]:e.LEQUAL,[Nv]:e.EQUAL,[Ov]:e.GEQUAL,[kv]:e.GREATER,[Fv]:e.NOTEQUAL};function le(H,U){if(U.type===ua&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===gr||U.magFilter===ph||U.magFilter===ul||U.magFilter===mn||U.minFilter===gr||U.minFilter===ph||U.minFilter===ul||U.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(H,e.TEXTURE_WRAP_S,j[U.wrapS]),e.texParameteri(H,e.TEXTURE_WRAP_T,j[U.wrapT]),(H===e.TEXTURE_3D||H===e.TEXTURE_2D_ARRAY)&&e.texParameteri(H,e.TEXTURE_WRAP_R,j[U.wrapR]),e.texParameteri(H,e.TEXTURE_MAG_FILTER,Q[U.magFilter]),e.texParameteri(H,e.TEXTURE_MIN_FILTER,Q[U.minFilter]),U.compareFunction&&(e.texParameteri(H,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(H,e.TEXTURE_COMPARE_FUNC,ne[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===nr||U.minFilter!==ul&&U.minFilter!==mn||U.type===ua&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||r.get(U).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");e.texParameterf(H,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,a.getMaxAnisotropy())),r.get(U).__currentAnisotropy=U.anisotropy}}}function se(H,U){let J=!1;H.__webglInit===void 0&&(H.__webglInit=!0,U.addEventListener("dispose",b));let ue=U.source,pe=d.get(ue);pe===void 0&&(pe={},d.set(ue,pe));let ce=I(U);if(ce!==H.__cacheKey){pe[ce]===void 0&&(pe[ce]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,J=!0),pe[ce].usedTimes++;let Ve=pe[H.__cacheKey];Ve!==void 0&&(pe[H.__cacheKey].usedTimes--,Ve.usedTimes===0&&T(U)),H.__cacheKey=ce,H.__webglTexture=pe[ce].texture}return J}function de(H,U,J){return Math.floor(Math.floor(H/J)/U)}function O(H,U,J,ue){let pe=H.updateRanges;if(pe.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,U.width,U.height,J,ue,U.data);else{pe.sort((Ke,ve)=>Ke.start-ve.start);let ce=0;for(let Ke=1;Ke<pe.length;Ke++){let ve=pe[ce],Ne=pe[Ke],rt=ve.start+ve.count,Ze=de(Ne.start,U.width,4),ke=de(ve.start,U.width,4);Ne.start<=rt+1&&Ze===ke&&de(Ne.start+Ne.count-1,U.width,4)===Ze?ve.count=Math.max(ve.count,Ne.start+Ne.count-ve.start):(++ce,pe[ce]=Ne)}pe.length=ce+1;let Ve=e.getParameter(e.UNPACK_ROW_LENGTH),Me=e.getParameter(e.UNPACK_SKIP_PIXELS),$e=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,U.width);for(let Ke=0,ve=pe.length;Ke<ve;Ke++){let Ne=pe[Ke],rt=Math.floor(Ne.start/4),Ze=Math.ceil(Ne.count/4),ke=rt%U.width,pt=Math.floor(rt/U.width),X=Ze;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ke),e.pixelStorei(e.UNPACK_SKIP_ROWS,pt),i.texSubImage2D(e.TEXTURE_2D,0,ke,pt,X,1,J,ue,U.data)}H.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,Ve),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,$e)}}function G(H,U,J){let ue=e.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ue=e.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ue=e.TEXTURE_3D);let pe=se(H,U),ce=U.source;i.bindTexture(ue,H.__webglTexture,e.TEXTURE0+J);let Ve=r.get(ce);if(ce.version!==Ve.__version||pe===!0){i.activeTexture(e.TEXTURE0+J);let Me=Dt.getPrimaries(Dt.workingColorSpace),$e=U.colorSpace===Fa?null:Dt.getPrimaries(U.colorSpace),Ke=U.colorSpace===Fa||Me===$e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ve=m(U.image,!1,a.maxTextureSize);ve=Lt(U,ve);let Ne=n.convert(U.format,U.colorSpace),rt=n.convert(U.type),Ze=x(U.internalFormat,Ne,rt,U.colorSpace,U.isVideoTexture);le(ue,U);let ke,pt=U.mipmaps,X=U.isVideoTexture!==!0,ze=Ve.__version===void 0||pe===!0,Te=ce.dataReady,je=M(U,ve);if(U.isDepthTexture)Ze=S(U.format===So,U.type),ze&&(X?i.texStorage2D(e.TEXTURE_2D,1,Ze,ve.width,ve.height):i.texImage2D(e.TEXTURE_2D,0,Ze,ve.width,ve.height,0,Ne,rt,null));else if(U.isDataTexture)if(pt.length>0){X&&ze&&i.texStorage2D(e.TEXTURE_2D,je,Ze,pt[0].width,pt[0].height);for(let xe=0,fe=pt.length;xe<fe;xe++)ke=pt[xe],X?Te&&i.texSubImage2D(e.TEXTURE_2D,xe,0,0,ke.width,ke.height,Ne,rt,ke.data):i.texImage2D(e.TEXTURE_2D,xe,Ze,ke.width,ke.height,0,Ne,rt,ke.data);U.generateMipmaps=!1}else X?(ze&&i.texStorage2D(e.TEXTURE_2D,je,Ze,ve.width,ve.height),Te&&O(U,ve,Ne,rt)):i.texImage2D(e.TEXTURE_2D,0,Ze,ve.width,ve.height,0,Ne,rt,ve.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){X&&ze&&i.texStorage3D(e.TEXTURE_2D_ARRAY,je,Ze,pt[0].width,pt[0].height,ve.depth);for(let xe=0,fe=pt.length;xe<fe;xe++)if(ke=pt[xe],U.format!==Lr)if(Ne!==null)if(X){if(Te)if(U.layerUpdates.size>0){let Xe=vp(ke.width,ke.height,U.format,U.type);for(let tt of U.layerUpdates){let si=ke.data.subarray(tt*Xe/ke.data.BYTES_PER_ELEMENT,(tt+1)*Xe/ke.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,tt,ke.width,ke.height,1,Ne,si)}U.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,ke.width,ke.height,ve.depth,Ne,ke.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,xe,Ze,ke.width,ke.height,ve.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Te&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,ke.width,ke.height,ve.depth,Ne,rt,ke.data):i.texImage3D(e.TEXTURE_2D_ARRAY,xe,Ze,ke.width,ke.height,ve.depth,0,Ne,rt,ke.data)}else{X&&ze&&i.texStorage2D(e.TEXTURE_2D,je,Ze,pt[0].width,pt[0].height);for(let xe=0,fe=pt.length;xe<fe;xe++)ke=pt[xe],U.format!==Lr?Ne!==null?X?Te&&i.compressedTexSubImage2D(e.TEXTURE_2D,xe,0,0,ke.width,ke.height,Ne,ke.data):i.compressedTexImage2D(e.TEXTURE_2D,xe,Ze,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Te&&i.texSubImage2D(e.TEXTURE_2D,xe,0,0,ke.width,ke.height,Ne,rt,ke.data):i.texImage2D(e.TEXTURE_2D,xe,Ze,ke.width,ke.height,0,Ne,rt,ke.data)}else if(U.isDataArrayTexture)if(X){if(ze&&i.texStorage3D(e.TEXTURE_2D_ARRAY,je,Ze,ve.width,ve.height,ve.depth),Te)if(U.layerUpdates.size>0){let xe=vp(ve.width,ve.height,U.format,U.type);for(let fe of U.layerUpdates){let Xe=ve.data.subarray(fe*xe/ve.data.BYTES_PER_ELEMENT,(fe+1)*xe/ve.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,fe,ve.width,ve.height,1,Ne,rt,Xe)}U.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ne,rt,ve.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ze,ve.width,ve.height,ve.depth,0,Ne,rt,ve.data);else if(U.isData3DTexture)X?(ze&&i.texStorage3D(e.TEXTURE_3D,je,Ze,ve.width,ve.height,ve.depth),Te&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ne,rt,ve.data)):i.texImage3D(e.TEXTURE_3D,0,Ze,ve.width,ve.height,ve.depth,0,Ne,rt,ve.data);else if(U.isFramebufferTexture){if(ze)if(X)i.texStorage2D(e.TEXTURE_2D,je,Ze,ve.width,ve.height);else{let xe=ve.width,fe=ve.height;for(let Xe=0;Xe<je;Xe++)i.texImage2D(e.TEXTURE_2D,Xe,Ze,xe,fe,0,Ne,rt,null),xe>>=1,fe>>=1}}else if(pt.length>0){if(X&&ze){let xe=yt(pt[0]);i.texStorage2D(e.TEXTURE_2D,je,Ze,xe.width,xe.height)}for(let xe=0,fe=pt.length;xe<fe;xe++)ke=pt[xe],X?Te&&i.texSubImage2D(e.TEXTURE_2D,xe,0,0,Ne,rt,ke):i.texImage2D(e.TEXTURE_2D,xe,Ze,Ne,rt,ke);U.generateMipmaps=!1}else if(X){if(ze){let xe=yt(ve);i.texStorage2D(e.TEXTURE_2D,je,Ze,xe.width,xe.height)}Te&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Ne,rt,ve)}else i.texImage2D(e.TEXTURE_2D,0,Ze,Ne,rt,ve);p(U)&&h(ue),Ve.__version=ce.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function $(H,U,J){if(U.image.length!==6)return;let ue=se(H,U),pe=U.source;i.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+J);let ce=r.get(pe);if(pe.version!==ce.__version||ue===!0){i.activeTexture(e.TEXTURE0+J);let Ve=Dt.getPrimaries(Dt.workingColorSpace),Me=U.colorSpace===Fa?null:Dt.getPrimaries(U.colorSpace),$e=U.colorSpace===Fa||Ve===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let Ke=U.isCompressedTexture||U.image[0].isCompressedTexture,ve=U.image[0]&&U.image[0].isDataTexture,Ne=[];for(let fe=0;fe<6;fe++)!Ke&&!ve?Ne[fe]=m(U.image[fe],!0,a.maxCubemapSize):Ne[fe]=ve?U.image[fe].image:U.image[fe],Ne[fe]=Lt(U,Ne[fe]);let rt=Ne[0],Ze=n.convert(U.format,U.colorSpace),ke=n.convert(U.type),pt=x(U.internalFormat,Ze,ke,U.colorSpace),X=U.isVideoTexture!==!0,ze=ce.__version===void 0||ue===!0,Te=pe.dataReady,je=M(U,rt);le(e.TEXTURE_CUBE_MAP,U);let xe;if(Ke){X&&ze&&i.texStorage2D(e.TEXTURE_CUBE_MAP,je,pt,rt.width,rt.height);for(let fe=0;fe<6;fe++){xe=Ne[fe].mipmaps;for(let Xe=0;Xe<xe.length;Xe++){let tt=xe[Xe];U.format!==Lr?Ze!==null?X?Te&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe,0,0,tt.width,tt.height,Ze,tt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe,pt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Te&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe,0,0,tt.width,tt.height,Ze,ke,tt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe,pt,tt.width,tt.height,0,Ze,ke,tt.data)}}}else{if(xe=U.mipmaps,X&&ze){xe.length>0&&je++;let fe=yt(Ne[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,je,pt,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ve){X?Te&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ne[fe].width,Ne[fe].height,Ze,ke,Ne[fe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,pt,Ne[fe].width,Ne[fe].height,0,Ze,ke,Ne[fe].data);for(let Xe=0;Xe<xe.length;Xe++){let tt=xe[Xe].image[fe].image;X?Te&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe+1,0,0,tt.width,tt.height,Ze,ke,tt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe+1,pt,tt.width,tt.height,0,Ze,ke,tt.data)}}else{X?Te&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ze,ke,Ne[fe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,pt,Ze,ke,Ne[fe]);for(let Xe=0;Xe<xe.length;Xe++){let tt=xe[Xe];X?Te&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe+1,0,0,Ze,ke,tt.image[fe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe+1,pt,Ze,ke,tt.image[fe])}}}p(U)&&h(e.TEXTURE_CUBE_MAP),ce.__version=pe.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function B(H,U,J,ue,pe,ce){let Ve=n.convert(J.format,J.colorSpace),Me=n.convert(J.type),$e=x(J.internalFormat,Ve,Me,J.colorSpace),Ke=r.get(U),ve=r.get(J);if(ve.__renderTarget=U,!Ke.__hasExternalTextures){let Ne=Math.max(1,U.width>>ce),rt=Math.max(1,U.height>>ce);pe===e.TEXTURE_3D||pe===e.TEXTURE_2D_ARRAY?i.texImage3D(pe,ce,$e,Ne,rt,U.depth,0,Ve,Me,null):i.texImage2D(pe,ce,$e,Ne,rt,0,Ve,Me,null)}i.bindFramebuffer(e.FRAMEBUFFER,H),Fe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,pe,ve.__webglTexture,0,Ce(U)):(pe===e.TEXTURE_2D||pe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ue,pe,ve.__webglTexture,ce),i.bindFramebuffer(e.FRAMEBUFFER,null)}function W(H,U,J){if(e.bindRenderbuffer(e.RENDERBUFFER,H),U.depthBuffer){let ue=U.depthTexture,pe=ue&&ue.isDepthTexture?ue.type:null,ce=S(U.stencilBuffer,pe),Ve=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=Ce(U);Fe(U)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,ce,U.width,U.height):J?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,ce,U.width,U.height):e.renderbufferStorage(e.RENDERBUFFER,ce,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ve,e.RENDERBUFFER,H)}else{let ue=U.textures;for(let pe=0;pe<ue.length;pe++){let ce=ue[pe],Ve=n.convert(ce.format,ce.colorSpace),Me=n.convert(ce.type),$e=x(ce.internalFormat,Ve,Me,ce.colorSpace),Ke=Ce(U);J&&Fe(U)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ke,$e,U.width,U.height):Fe(U)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ke,$e,U.width,U.height):e.renderbufferStorage(e.RENDERBUFFER,$e,U.width,U.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function te(H,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,H),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=r.get(U.depthTexture);J.__renderTarget=U,(!J.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),D(U.depthTexture,0);let ue=J.__webglTexture,pe=Ce(U);if(U.depthTexture.format===Mo)Fe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ue,0,pe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ue,0);else if(U.depthTexture.format===So)Fe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ue,0,pe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function ae(H){let U=r.get(H),J=H.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==H.depthTexture){let ue=H.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),ue){let pe=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,ue.removeEventListener("dispose",pe)};ue.addEventListener("dispose",pe),U.__depthDisposeCallback=pe}U.__boundDepthTexture=ue}if(H.depthTexture&&!U.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let ue=H.texture.mipmaps;ue&&ue.length>0?te(U.__webglFramebuffer[0],H):te(U.__webglFramebuffer,H)}else if(J){U.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer[ue]),U.__webglDepthbuffer[ue]===void 0)U.__webglDepthbuffer[ue]=e.createRenderbuffer(),W(U.__webglDepthbuffer[ue],H,!1);else{let pe=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=U.__webglDepthbuffer[ue];e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,ce)}}else{let ue=H.texture.mipmaps;if(ue&&ue.length>0?i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=e.createRenderbuffer(),W(U.__webglDepthbuffer,H,!1);else{let pe=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=U.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,ce)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function k(H,U,J){let ue=r.get(H);U!==void 0&&B(ue.__webglFramebuffer,H,H.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),J!==void 0&&ae(H)}function Se(H){let U=H.texture,J=r.get(H),ue=r.get(U);H.addEventListener("dispose",w);let pe=H.textures,ce=H.isWebGLCubeRenderTarget===!0,Ve=pe.length>1;if(Ve||(ue.__webglTexture===void 0&&(ue.__webglTexture=e.createTexture()),ue.__version=U.version,s.memory.textures++),ce){J.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(U.mipmaps&&U.mipmaps.length>0){J.__webglFramebuffer[Me]=[];for(let $e=0;$e<U.mipmaps.length;$e++)J.__webglFramebuffer[Me][$e]=e.createFramebuffer()}else J.__webglFramebuffer[Me]=e.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){J.__webglFramebuffer=[];for(let Me=0;Me<U.mipmaps.length;Me++)J.__webglFramebuffer[Me]=e.createFramebuffer()}else J.__webglFramebuffer=e.createFramebuffer();if(Ve)for(let Me=0,$e=pe.length;Me<$e;Me++){let Ke=r.get(pe[Me]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=e.createTexture(),s.memory.textures++)}if(H.samples>0&&Fe(H)===!1){J.__webglMultisampledFramebuffer=e.createFramebuffer(),J.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Me=0;Me<pe.length;Me++){let $e=pe[Me];J.__webglColorRenderbuffer[Me]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,J.__webglColorRenderbuffer[Me]);let Ke=n.convert($e.format,$e.colorSpace),ve=n.convert($e.type),Ne=x($e.internalFormat,Ke,ve,$e.colorSpace,H.isXRRenderTarget===!0),rt=Ce(H);e.renderbufferStorageMultisample(e.RENDERBUFFER,rt,Ne,H.width,H.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,J.__webglColorRenderbuffer[Me])}e.bindRenderbuffer(e.RENDERBUFFER,null),H.depthBuffer&&(J.__webglDepthRenderbuffer=e.createRenderbuffer(),W(J.__webglDepthRenderbuffer,H,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ce){i.bindTexture(e.TEXTURE_CUBE_MAP,ue.__webglTexture),le(e.TEXTURE_CUBE_MAP,U);for(let Me=0;Me<6;Me++)if(U.mipmaps&&U.mipmaps.length>0)for(let $e=0;$e<U.mipmaps.length;$e++)B(J.__webglFramebuffer[Me][$e],H,U,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e);else B(J.__webglFramebuffer[Me],H,U,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);p(U)&&h(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ve){for(let Me=0,$e=pe.length;Me<$e;Me++){let Ke=pe[Me],ve=r.get(Ke),Ne=e.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ne=H.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Ne,ve.__webglTexture),le(Ne,Ke),B(J.__webglFramebuffer,H,Ke,e.COLOR_ATTACHMENT0+Me,Ne,0),p(Ke)&&h(Ne)}i.unbindTexture()}else{let Me=e.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Me=H.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Me,ue.__webglTexture),le(Me,U),U.mipmaps&&U.mipmaps.length>0)for(let $e=0;$e<U.mipmaps.length;$e++)B(J.__webglFramebuffer[$e],H,U,e.COLOR_ATTACHMENT0,Me,$e);else B(J.__webglFramebuffer,H,U,e.COLOR_ATTACHMENT0,Me,0);p(U)&&h(Me),i.unbindTexture()}H.depthBuffer&&ae(H)}function Ee(H){let U=H.textures;for(let J=0,ue=U.length;J<ue;J++){let pe=U[J];if(p(pe)){let ce=y(H),Ve=r.get(pe).__webglTexture;i.bindTexture(ce,Ve),h(ce),i.unbindTexture()}}}let Le=[],we=[];function ge(H){if(H.samples>0){if(Fe(H)===!1){let U=H.textures,J=H.width,ue=H.height,pe=e.COLOR_BUFFER_BIT,ce=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ve=r.get(H),Me=U.length>1;if(Me)for(let Ke=0;Ke<U.length;Ke++)i.bindFramebuffer(e.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ke,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ke,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);let $e=H.texture.mipmaps;$e&&$e.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ke=0;Ke<U.length;Ke++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(pe|=e.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(pe|=e.STENCIL_BUFFER_BIT)),Me){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ke]);let ve=r.get(U[Ke]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ve,0)}e.blitFramebuffer(0,0,J,ue,0,0,J,ue,pe,e.NEAREST),l===!0&&(Le.length=0,we.length=0,Le.push(e.COLOR_ATTACHMENT0+Ke),H.depthBuffer&&H.resolveDepthBuffer===!1&&(Le.push(ce),we.push(ce),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,we)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Me)for(let Ke=0;Ke<U.length;Ke++){i.bindFramebuffer(e.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ke,e.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ke]);let ve=r.get(U[Ke]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ke,e.TEXTURE_2D,ve,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&l){let U=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[U])}}}function Ce(H){return Math.min(a.maxSamples,H.samples)}function Fe(H){let U=r.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function bt(H){let U=s.render.frame;u.get(H)!==U&&(u.set(H,U),H.update())}function Lt(H,U){let J=H.colorSpace,ue=H.format,pe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||J!==vs&&J!==Fa&&(Dt.getTransfer(J)===$t?(ue!==Lr||pe!==Gr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),U}function yt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=L,this.setTexture2D=D,this.setTexture2DArray=P,this.setTexture3D=F,this.setTextureCube=V,this.rebindTextures=k,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=B,this.useMultisampledRTT=Fe}function _b(e,t){function i(r,a=Fa){let n,s=Dt.getTransfer(a);if(r===Gr)return e.UNSIGNED_BYTE;if(r===Wu)return e.UNSIGNED_SHORT_4_4_4_4;if(r===ju)return e.UNSIGNED_SHORT_5_5_5_1;if(r===jp)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===qp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===$p)return e.BYTE;if(r===Wp)return e.SHORT;if(r===yo)return e.UNSIGNED_SHORT;if(r===$u)return e.INT;if(r===fa)return e.UNSIGNED_INT;if(r===ua)return e.FLOAT;if(r===To)return e.HALF_FLOAT;if(r===Xp)return e.ALPHA;if(r===Zp)return e.RGB;if(r===Lr)return e.RGBA;if(r===Mo)return e.DEPTH_COMPONENT;if(r===So)return e.DEPTH_STENCIL;if(r===Yp)return e.RED;if(r===qu)return e.RED_INTEGER;if(r===Kp)return e.RG;if(r===Xu)return e.RG_INTEGER;if(r===Zu)return e.RGBA_INTEGER;if(r===Fl||r===Ol||r===Hl||r===Vl)if(s===$t)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Fl)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ol)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Hl)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Vl)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Fl)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ol)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Hl)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Vl)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===cu||r===hu||r===uu||r===du)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===cu)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hu)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uu)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===du)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fu||r===pu||r===mu)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===fu||r===pu)return s===$t?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===mu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===gu||r===vu||r===xu||r===_u||r===yu||r===bu||r===Mu||r===Su||r===wu||r===Tu||r===Eu||r===Au||r===Ru||r===Cu)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===gu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===vu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_u)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Su)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===wu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Eu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Au)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ru)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Cu)return s===$t?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Lu||r===Iu||r===Pu)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Lu)return s===$t?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Iu)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Pu)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Du||r===Uu||r===zu||r===Nu)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Du)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Uu)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zu)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nu)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bo?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bb=`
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

}`,Mb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Sm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new wi({vertexShader:yb,fragmentShader:bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new $a(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sb=class extends _s{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,u=null,f=null,d=null,_=null,v=typeof XRWebGLBinding<"u",m=new Mb,p={},h=t.getContextAttributes(),y=null,x=null,S=[],M=[],b=new lt,w=null,A=new mr;A.viewport=new kt;let T=new mr;T.viewport=new kt;let E=[A,T],C=new zx,L=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let G=S[O];return G===void 0&&(G=new Fh,S[O]=G),G.getTargetRaySpace()},this.getControllerGrip=function(O){let G=S[O];return G===void 0&&(G=new Fh,S[O]=G),G.getGripSpace()},this.getHand=function(O){let G=S[O];return G===void 0&&(G=new Fh,S[O]=G),G.getHandSpace()};function I(O){let G=M.indexOf(O.inputSource);if(G===-1)return;let $=S[G];$!==void 0&&($.update(O.inputSource,O.frame,l||n),$.dispatchEvent({type:O.type,data:O.inputSource}))}function D(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",P);for(let O=0;O<S.length;O++){let G=M[O];G!==null&&(M[O]=null,S[O].disconnect(G))}L=null,R=null,m.reset();for(let O in p)delete p[O];e.setRenderTarget(y),d=null,f=null,u=null,r=null,x=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){s=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",D),r.addEventListener("inputsourceschange",P),h.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,$=null,B=null;h.depth&&(B=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=h.stencil?So:Mo,$=h.stencil?bo:fa);let W={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(W),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new pa(f.textureWidth,f.textureHeight,{format:Lr,type:Gr,depthTexture:new tc(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let G={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,G),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new pa(d.framebufferWidth,d.framebufferHeight,{format:Lr,type:Gr,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function P(O){for(let G=0;G<O.removed.length;G++){let $=O.removed[G],B=M.indexOf($);B>=0&&(M[B]=null,S[B].disconnect($))}for(let G=0;G<O.added.length;G++){let $=O.added[G],B=M.indexOf($);if(B===-1){for(let te=0;te<S.length;te++)if(te>=M.length){M.push($),B=te;break}else if(M[te]===null){M[te]=$,B=te;break}if(B===-1)break}let W=S[B];W&&W.connect($)}}let F=new K,V=new K;function j(O,G,$){F.setFromMatrixPosition(G.matrixWorld),V.setFromMatrixPosition($.matrixWorld);let B=F.distanceTo(V),W=G.projectionMatrix.elements,te=$.projectionMatrix.elements,ae=W[14]/(W[10]-1),k=W[14]/(W[10]+1),Se=(W[9]+1)/W[5],Ee=(W[9]-1)/W[5],Le=(W[8]-1)/W[0],we=(te[8]+1)/te[0],ge=ae*Le,Ce=ae*we,Fe=B/(-Le+we),bt=Fe*-Le;if(G.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(bt),O.translateZ(Fe),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),W[10]===-1)O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Lt=ae+Fe,yt=k+Fe,H=ge-bt,U=Ce+(B-bt),J=Se*k/yt*Lt,ue=Ee*k/yt*Lt;O.projectionMatrix.makePerspective(H,U,J,ue,Lt,yt),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Q(O,G){G===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(G.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let G=O.near,$=O.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&($=m.depthFar)),C.near=T.near=A.near=G,C.far=T.far=A.far=$,(L!==C.near||R!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,R=C.far),C.layers.mask=O.layers.mask|6,A.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let B=O.parent,W=C.cameras;Q(C,B);for(let te=0;te<W.length;te++)Q(W[te],B);W.length===2?j(C,A,T):C.projectionMatrix.copy(A.projectionMatrix),ne(O,C,B)};function ne(O,G,$){$===null?O.matrix.copy(G.matrixWorld):(O.matrix.copy($.matrixWorld),O.matrix.invert(),O.matrix.multiply(G.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ou*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(O){o=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(O){return p[O]};let le=null;function se(O,G){if(c=G.getViewerPose(l||n),_=G,c!==null){let $=c.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let B=!1;$.length!==C.cameras.length&&(C.cameras.length=0,B=!0);for(let te=0;te<$.length;te++){let ae=$[te],k=null;if(d!==null)k=d.getViewport(ae);else{let Ee=u.getViewSubImage(f,ae);k=Ee.viewport,te===0&&(e.setRenderTargetTextures(x,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(x))}let Se=E[te];Se===void 0&&(Se=new mr,Se.layers.enable(te),Se.viewport=new kt,E[te]=Se),Se.matrix.fromArray(ae.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(ae.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(k.x,k.y,k.width,k.height),te===0&&(C.matrix.copy(Se.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),B===!0&&C.cameras.push(Se)}let W=r.enabledFeatures;if(W&&W.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let te=u.getDepthInformation($[0]);te&&te.isValid&&te.texture&&m.init(te,r.renderState)}if(W&&W.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let te=0;te<$.length;te++){let ae=$[te].camera;if(ae){let k=p[ae];k||(k=new Sm,p[ae]=k);let Se=u.getCameraImage(ae);k.sourceTexture=Se}}}}for(let $=0;$<S.length;$++){let B=M[$],W=S[$];B!==null&&W!==void 0&&W.update(B,G,l||n)}le&&le(O,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),_=null}let de=new zm;de.setAnimationLoop(se),this.setAnimationLoop=function(O){le=O},this.dispose=function(){}}},cn=new $r,wb=new Ot;function Tb(e,t){function i(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function r(p,h){h.color.getRGB(p.fogColor.value,pm(e)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function a(p,h,y,x,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?n(p,h):h.isMeshToonMaterial?(n(p,h),f(p,h)):h.isMeshPhongMaterial?(n(p,h),u(p,h)):h.isMeshStandardMaterial?(n(p,h),d(p,h),h.isMeshPhysicalMaterial&&_(p,h,S)):h.isMeshMatcapMaterial?(n(p,h),v(p,h)):h.isMeshDepthMaterial?n(p,h):h.isMeshDistanceMaterial?(n(p,h),m(p,h)):h.isMeshNormalMaterial?n(p,h):h.isLineBasicMaterial?(s(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,y,x):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function n(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,i(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,i(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,i(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Fi&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,i(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Fi&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,i(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,i(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,i(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let y=t.get(h),x=y.envMap,S=y.envMapRotation;x&&(p.envMap.value=x,cn.copy(S),cn.x*=-1,cn.y*=-1,cn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(cn.y*=-1,cn.z*=-1),p.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(cn)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,i(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,i(h.aoMap,p.aoMapTransform))}function s(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,i(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,y,x){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*y,p.scale.value=x*.5,h.map&&(p.map.value=h.map,i(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,i(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,i(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,i(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,i(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,i(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function _(p,h,y){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,i(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,i(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,i(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,i(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,i(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Fi&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,i(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,i(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,i(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,i(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,i(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,i(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,i(h.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,h){h.matcap&&(p.matcap.value=h.matcap)}function m(p,h){let y=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Eb(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let S=x.program;r.uniformBlockBinding(y,S)}function c(y,x){let S=a[y.id];S===void 0&&(v(y),S=u(y),a[y.id]=S,y.addEventListener("dispose",p));let M=x.program;r.updateUBOMapping(y,M);let b=t.render.frame;n[y.id]!==b&&(d(y),n[y.id]=b)}function u(y){let x=f();y.__bindingPointIndex=x;let S=e.createBuffer(),M=y.__size,b=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,M,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,S),S}function f(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=a[y.id],S=y.uniforms,M=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let b=0,w=S.length;b<w;b++){let A=Array.isArray(S[b])?S[b]:[S[b]];for(let T=0,E=A.length;T<E;T++){let C=A[T];if(_(C,b,T,M)===!0){let L=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],I=0;for(let D=0;D<R.length;D++){let P=R[D],F=m(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,e.bufferSubData(e.UNIFORM_BUFFER,L+I,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,I),I+=F.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,L,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(y,x,S,M){let b=y.value,w=x+"_"+S;if(M[w]===void 0)return typeof b=="number"||typeof b=="boolean"?M[w]=b:M[w]=b.clone(),!0;{let A=M[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return M[w]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function v(y){let x=y.uniforms,S=0,M=16;for(let w=0,A=x.length;w<A;w++){let T=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,C=T.length;E<C;E++){let L=T[E],R=Array.isArray(L.value)?L.value:[L.value];for(let I=0,D=R.length;I<D;I++){let P=R[I],F=m(P),V=S%M,j=V%F.boundary,Q=V+j;S+=j,Q!==0&&M-Q<F.storage&&(S+=M-Q),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=F.storage}}}let b=S%M;return b>0&&(S+=M-b),y.__size=S,y.__cache={},this}function m(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){let x=y.target;x.removeEventListener("dispose",p);let S=s.indexOf(x.__bindingPointIndex);s.splice(S,1),e.deleteBuffer(a[x.id]),delete a[x.id],delete n[x.id]}function h(){for(let y in a)e.deleteBuffer(a[y]);s=[],a={},n={}}return{bind:l,update:c,dispose:h}}var Hm=class{constructor(e={}){let{canvas:t=Bv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let _=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,h=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Va,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=Si;let M=0,b=0,w=null,A=-1,T=null,E=new kt,C=new kt,L=null,R=new Ye(0),I=0,D=t.width,P=t.height,F=1,V=null,j=null,Q=new kt(0,0,D,P),ne=new kt(0,0,D,P),le=!1,se=new Ao,de=!1,O=!1,G=new Ot,$=new K,B=new kt,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function ae(){return w===null?F:1}let k=i;function Se(z,Z){return t.getContext(z,Z)}try{let z={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",je,!1),k===null){let Z="webgl2";if(k=Se(Z,z),k===null)throw Se(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let Ee,Le,we,ge,Ce,Fe,bt,Lt,yt,H,U,J,ue,pe,ce,Ve,Me,$e,Ke,ve,Ne,rt,Ze,ke;function pt(){Ee=new k4(k),Ee.init(),rt=new _b(k,Ee),Le=new L4(k,Ee,e,rt),we=new vb(k,Ee),Le.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),ge=new H4(k),Ce=new ab,Fe=new xb(k,Ee,we,Ce,Le,rt,ge),bt=new P4(x),Lt=new N4(x),yt=new jx(k),Ze=new R4(k,yt),H=new F4(k,yt,ge,Ze),U=new B4(k,H,yt,ge),Ke=new V4(k,Le,Fe),Ve=new I4(Ce),J=new rb(x,bt,Lt,Ee,Le,Ze,Ve),ue=new Tb(x,Ce),pe=new sb,ce=new db(Ee),$e=new A4(x,bt,Lt,we,U,d,o),Me=new mb(x,U,Le),ke=new Eb(k,ge,Le,we),ve=new C4(k,Ee,ge),Ne=new O4(k,Ee,ge),ge.programs=J.programs,x.capabilities=Le,x.extensions=Ee,x.properties=Ce,x.renderLists=pe,x.shadowMap=Me,x.state=we,x.info=ge}pt();let X=new Sb(x,k);this.xr=X,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let z=Ee.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Ee.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(z){z!==void 0&&(F=z,this.setSize(D,P,!1))},this.getSize=function(z){return z.set(D,P)},this.setSize=function(z,Z,ie=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=z,P=Z,t.width=Math.floor(z*F),t.height=Math.floor(Z*F),ie===!0&&(t.style.width=z+"px",t.style.height=Z+"px"),this.setViewport(0,0,z,Z)},this.getDrawingBufferSize=function(z){return z.set(D*F,P*F).floor()},this.setDrawingBufferSize=function(z,Z,ie){D=z,P=Z,F=ie,t.width=Math.floor(z*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,z,Z)},this.getCurrentViewport=function(z){return z.copy(E)},this.getViewport=function(z){return z.copy(Q)},this.setViewport=function(z,Z,ie,ee){z.isVector4?Q.set(z.x,z.y,z.z,z.w):Q.set(z,Z,ie,ee),we.viewport(E.copy(Q).multiplyScalar(F).round())},this.getScissor=function(z){return z.copy(ne)},this.setScissor=function(z,Z,ie,ee){z.isVector4?ne.set(z.x,z.y,z.z,z.w):ne.set(z,Z,ie,ee),we.scissor(C.copy(ne).multiplyScalar(F).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(z){we.setScissorTest(le=z)},this.setOpaqueSort=function(z){V=z},this.setTransparentSort=function(z){j=z},this.getClearColor=function(z){return z.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(z=!0,Z=!0,ie=!0){let ee=0;if(z){let Y=!1;if(w!==null){let me=w.texture.format;Y=me===Zu||me===Xu||me===qu}if(Y){let me=w.texture.type,Re=me===Gr||me===fa||me===yo||me===bo||me===Wu||me===ju,_e=$e.getClearColor(),Ie=$e.getClearAlpha(),Qe=_e.r,et=_e.g,at=_e.b;Re?(_[0]=Qe,_[1]=et,_[2]=at,_[3]=Ie,k.clearBufferuiv(k.COLOR,0,_)):(v[0]=Qe,v[1]=et,v[2]=at,v[3]=Ie,k.clearBufferiv(k.COLOR,0,v))}else ee|=k.COLOR_BUFFER_BIT}Z&&(ee|=k.DEPTH_BUFFER_BIT),ie&&(ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",je,!1),$e.dispose(),pe.dispose(),ce.dispose(),Ce.dispose(),bt.dispose(),Lt.dispose(),U.dispose(),Ze.dispose(),ke.dispose(),J.dispose(),X.dispose(),X.removeEventListener("sessionstart",ur),X.removeEventListener("sessionend",dr),ra.stop()};function ze(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let z=ge.autoReset,Z=Me.enabled,ie=Me.autoUpdate,ee=Me.needsUpdate,Y=Me.type;pt(),ge.autoReset=z,Me.enabled=Z,Me.autoUpdate=ie,Me.needsUpdate=ee,Me.type=Y}function je(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function xe(z){let Z=z.target;Z.removeEventListener("dispose",xe),fe(Z)}function fe(z){Xe(z),Ce.remove(z)}function Xe(z){let Z=Ce.get(z).programs;Z!==void 0&&(Z.forEach(function(ie){J.releaseProgram(ie)}),z.isShaderMaterial&&J.releaseShaderCache(z))}this.renderBufferDirect=function(z,Z,ie,ee,Y,me){Z===null&&(Z=W);let Re=Y.isMesh&&Y.matrixWorld.determinant()<0,_e=He(z,Z,ie,ee,Y);we.setMaterial(ee,Re);let Ie=ie.index,Qe=1;if(ee.wireframe===!0){if(Ie=H.getWireframeAttribute(ie),Ie===void 0)return;Qe=2}let et=ie.drawRange,at=ie.attributes.position,gt=et.start*Qe,Et=(et.start+et.count)*Qe;me!==null&&(gt=Math.max(gt,me.start*Qe),Et=Math.min(Et,(me.start+me.count)*Qe)),Ie!==null?(gt=Math.max(gt,0),Et=Math.min(Et,Ie.count)):at!=null&&(gt=Math.max(gt,0),Et=Math.min(Et,at.count));let Bt=Et-gt;if(Bt<0||Bt===1/0)return;Ze.setup(Y,ee,_e,ie,Ie);let Xt,Gt=ve;if(Ie!==null&&(Xt=yt.get(Ie),Gt=Ne,Gt.setIndex(Xt)),Y.isMesh)ee.wireframe===!0?(we.setLineWidth(ee.wireframeLinewidth*ae()),Gt.setMode(k.LINES)):Gt.setMode(k.TRIANGLES);else if(Y.isLine){let qe=ee.linewidth;qe===void 0&&(qe=1),we.setLineWidth(qe*ae()),Y.isLineSegments?Gt.setMode(k.LINES):Y.isLineLoop?Gt.setMode(k.LINE_LOOP):Gt.setMode(k.LINE_STRIP)}else Y.isPoints?Gt.setMode(k.POINTS):Y.isSprite&&Gt.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Gt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Gt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qe=Y._multiDrawStarts,ii=Y._multiDrawCounts,tr=Y._multiDrawCount,ir=Ie?yt.get(Ie).bytesPerElement:1,aa=Ce.get(ee).currentProgram.getUniforms();for(let Bi=0;Bi<tr;Bi++)aa.setValue(k,"_gl_DrawID",Bi),Gt.render(qe[Bi]/ir,ii[Bi])}else if(Y.isInstancedMesh)Gt.renderInstances(gt,Bt,Y.count);else if(ie.isInstancedBufferGeometry){let qe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ii=Math.min(ie.instanceCount,qe);Gt.renderInstances(gt,Bt,ii)}else Gt.render(gt,Bt)};function tt(z,Z,ie){z.transparent===!0&&z.side===ai&&z.forceSinglePass===!1?(z.side=Fi,z.needsUpdate=!0,q(z,Z,ie),z.side=Ga,z.needsUpdate=!0,q(z,Z,ie),z.side=ai):q(z,Z,ie)}this.compile=function(z,Z,ie=null){ie===null&&(ie=z),p=ce.get(ie),p.init(Z),y.push(p),ie.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),z!==ie&&z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ee=new Set;return z.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let me=Y.material;if(me)if(Array.isArray(me))for(let Re=0;Re<me.length;Re++){let _e=me[Re];tt(_e,ie,Y),ee.add(_e)}else tt(me,ie,Y),ee.add(me)}),p=y.pop(),ee},this.compileAsync=function(z,Z,ie=null){let ee=this.compile(z,Z,ie);return new Promise(Y=>{function me(){if(ee.forEach(function(Re){Ce.get(Re).currentProgram.isReady()&&ee.delete(Re)}),ee.size===0){Y(z);return}setTimeout(me,10)}Ee.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let si=null;function Nt(z){si&&si(z)}function ur(){ra.stop()}function dr(){ra.start()}let ra=new zm;ra.setAnimationLoop(Nt),typeof self<"u"&&ra.setContext(self),this.setAnimationLoop=function(z){si=z,X.setAnimationLoop(z),z===null?ra.stop():ra.start()},X.addEventListener("sessionstart",ur),X.addEventListener("sessionend",dr),this.render=function(z,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(Z),Z=X.getCamera()),z.isScene===!0&&z.onBeforeRender(x,z,Z,w),p=ce.get(z,y.length),p.init(Z),y.push(p),G.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),se.setFromProjectionMatrix(G,Br,Z.reversedDepth),O=this.localClippingEnabled,de=Ve.init(this.clippingPlanes,O),m=pe.get(z,h.length),m.init(),h.push(m),X.enabled===!0&&X.isPresenting===!0){let me=x.xr.getDepthSensingMesh();me!==null&&oo(me,Z,-1/0,x.sortObjects)}oo(z,Z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(V,j),te=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,te&&$e.addToRenderList(m,z),this.info.render.frame++,de===!0&&Ve.beginShadows();let ie=p.state.shadowsArray;Me.render(ie,z,Z),de===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,Y=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let me=Z.cameras;if(Y.length>0)for(let Re=0,_e=me.length;Re<_e;Re++){let Ie=me[Re];cl(ee,Y,z,Ie)}te&&$e.render(z);for(let Re=0,_e=me.length;Re<_e;Re++){let Ie=me[Re];lo(m,z,Ie,Ie.viewport)}}else Y.length>0&&cl(ee,Y,z,Z),te&&$e.render(z),lo(m,z,Z);w!==null&&b===0&&(Fe.updateMultisampleRenderTarget(w),Fe.updateRenderTargetMipmap(w)),z.isScene===!0&&z.onAfterRender(x,z,Z),Ze.resetDefaultState(),A=-1,T=null,y.pop(),y.length>0?(p=y[y.length-1],de===!0&&Ve.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,h.pop(),h.length>0?m=h[h.length-1]:m=null};function oo(z,Z,ie,ee){if(z.visible===!1)return;if(z.layers.test(Z.layers)){if(z.isGroup)ie=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(Z);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||se.intersectsSprite(z)){ee&&B.setFromMatrixPosition(z.matrixWorld).applyMatrix4(G);let me=U.update(z),Re=z.material;Re.visible&&m.push(z,me,Re,ie,B.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||se.intersectsObject(z))){let me=U.update(z),Re=z.material;if(ee&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),B.copy(z.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),B.copy(me.boundingSphere.center)),B.applyMatrix4(z.matrixWorld).applyMatrix4(G)),Array.isArray(Re)){let _e=me.groups;for(let Ie=0,Qe=_e.length;Ie<Qe;Ie++){let et=_e[Ie],at=Re[et.materialIndex];at&&at.visible&&m.push(z,me,at,ie,B.z,et)}}else Re.visible&&m.push(z,me,Re,ie,B.z,null)}}let Y=z.children;for(let me=0,Re=Y.length;me<Re;me++)oo(Y[me],Z,ie,ee)}function lo(z,Z,ie,ee){let Y=z.opaque,me=z.transmissive,Re=z.transparent;p.setupLightsView(ie),de===!0&&Ve.setGlobalState(x.clippingPlanes,ie),ee&&we.viewport(E.copy(ee)),Y.length>0&&Bn(Y,Z,ie),me.length>0&&Bn(me,Z,ie),Re.length>0&&Bn(Re,Z,ie),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function cl(z,Z,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new pa(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?To:Gr,minFilter:mn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let Y=p.state.transmissionRenderTarget[ee.id],me=ee.viewport||E;Y.setSize(me.z*x.transmissionResolutionScale,me.w*x.transmissionResolutionScale);let Re=x.getRenderTarget(),_e=x.getActiveCubeFace(),Ie=x.getActiveMipmapLevel();x.setRenderTarget(Y),x.getClearColor(R),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),te&&$e.render(ie);let Qe=x.toneMapping;x.toneMapping=Va;let et=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),de===!0&&Ve.setGlobalState(x.clippingPlanes,ee),Bn(z,ie,ee),Fe.updateMultisampleRenderTarget(Y),Fe.updateRenderTargetMipmap(Y),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let gt=0,Et=Z.length;gt<Et;gt++){let Bt=Z[gt],Xt=Bt.object,Gt=Bt.geometry,qe=Bt.material,ii=Bt.group;if(qe.side===ai&&Xt.layers.test(ee.layers)){let tr=qe.side;qe.side=Fi,qe.needsUpdate=!0,hl(Xt,ie,ee,Gt,qe,ii),qe.side=tr,qe.needsUpdate=!0,at=!0}}at===!0&&(Fe.updateMultisampleRenderTarget(Y),Fe.updateRenderTargetMipmap(Y))}x.setRenderTarget(Re,_e,Ie),x.setClearColor(R,I),et!==void 0&&(ee.viewport=et),x.toneMapping=Qe}function Bn(z,Z,ie){let ee=Z.isScene===!0?Z.overrideMaterial:null;for(let Y=0,me=z.length;Y<me;Y++){let Re=z[Y],_e=Re.object,Ie=Re.geometry,Qe=Re.group,et=Re.material;et.allowOverride===!0&&ee!==null&&(et=ee),_e.layers.test(ie.layers)&&hl(_e,Z,ie,Ie,et,Qe)}}function hl(z,Z,ie,ee,Y,me){z.onBeforeRender(x,Z,ie,ee,Y,me),z.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Y.onBeforeRender(x,Z,ie,ee,z,me),Y.transparent===!0&&Y.side===ai&&Y.forceSinglePass===!1?(Y.side=Fi,Y.needsUpdate=!0,x.renderBufferDirect(ie,Z,ee,Y,z,me),Y.side=Ga,Y.needsUpdate=!0,x.renderBufferDirect(ie,Z,ee,Y,z,me),Y.side=ai):x.renderBufferDirect(ie,Z,ee,Y,z,me),z.onAfterRender(x,Z,ie,ee,Y,me)}function q(z,Z,ie){Z.isScene!==!0&&(Z=W);let ee=Ce.get(z),Y=p.state.lights,me=p.state.shadowsArray,Re=Y.state.version,_e=J.getParameters(z,Y.state,me,Z,ie),Ie=J.getProgramCacheKey(_e),Qe=ee.programs;ee.environment=z.isMeshStandardMaterial?Z.environment:null,ee.fog=Z.fog,ee.envMap=(z.isMeshStandardMaterial?Lt:bt).get(z.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&z.envMap===null?Z.environmentRotation:z.envMapRotation,Qe===void 0&&(z.addEventListener("dispose",xe),Qe=new Map,ee.programs=Qe);let et=Qe.get(Ie);if(et!==void 0){if(ee.currentProgram===et&&ee.lightsStateVersion===Re)return De(z,_e),et}else _e.uniforms=J.getUniforms(z),z.onBeforeCompile(_e,x),et=J.acquireProgram(_e,Ie),Qe.set(Ie,et),ee.uniforms=_e.uniforms;let at=ee.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(at.clippingPlanes=Ve.uniform),De(z,_e),ee.needsLights=mt(z),ee.lightsStateVersion=Re,ee.needsLights&&(at.ambientLightColor.value=Y.state.ambient,at.lightProbe.value=Y.state.probe,at.directionalLights.value=Y.state.directional,at.directionalLightShadows.value=Y.state.directionalShadow,at.spotLights.value=Y.state.spot,at.spotLightShadows.value=Y.state.spotShadow,at.rectAreaLights.value=Y.state.rectArea,at.ltc_1.value=Y.state.rectAreaLTC1,at.ltc_2.value=Y.state.rectAreaLTC2,at.pointLights.value=Y.state.point,at.pointLightShadows.value=Y.state.pointShadow,at.hemisphereLights.value=Y.state.hemi,at.directionalShadowMap.value=Y.state.directionalShadowMap,at.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,at.spotShadowMap.value=Y.state.spotShadowMap,at.spotLightMatrix.value=Y.state.spotLightMatrix,at.spotLightMap.value=Y.state.spotLightMap,at.pointShadowMap.value=Y.state.pointShadowMap,at.pointShadowMatrix.value=Y.state.pointShadowMatrix),ee.currentProgram=et,ee.uniformsList=null,et}function be(z){if(z.uniformsList===null){let Z=z.currentProgram.getUniforms();z.uniformsList=$l.seqWithValue(Z.seq,z.uniforms)}return z.uniformsList}function De(z,Z){let ie=Ce.get(z);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.batchingColor=Z.batchingColor,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.instancingMorph=Z.instancingMorph,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function He(z,Z,ie,ee,Y){Z.isScene!==!0&&(Z=W),Fe.resetTextureUnits();let me=Z.fog,Re=ee.isMeshStandardMaterial?Z.environment:null,_e=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:vs,Ie=(ee.isMeshStandardMaterial?Lt:bt).get(ee.envMap||Re),Qe=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,et=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),at=!!ie.morphAttributes.position,gt=!!ie.morphAttributes.normal,Et=!!ie.morphAttributes.color,Bt=Va;ee.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Bt=x.toneMapping);let Xt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Gt=Xt!==void 0?Xt.length:0,qe=Ce.get(ee),ii=p.state.lights;if(de===!0&&(O===!0||z!==T)){let ri=z===T&&ee.id===A;Ve.setState(ee,z,ri)}let tr=!1;ee.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==ii.state.version||qe.outputColorSpace!==_e||Y.isBatchedMesh&&qe.batching===!1||!Y.isBatchedMesh&&qe.batching===!0||Y.isBatchedMesh&&qe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&qe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&qe.instancing===!1||!Y.isInstancedMesh&&qe.instancing===!0||Y.isSkinnedMesh&&qe.skinning===!1||!Y.isSkinnedMesh&&qe.skinning===!0||Y.isInstancedMesh&&qe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&qe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&qe.instancingMorph===!1&&Y.morphTexture!==null||qe.envMap!==Ie||ee.fog===!0&&qe.fog!==me||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ve.numPlanes||qe.numIntersection!==Ve.numIntersection)||qe.vertexAlphas!==Qe||qe.vertexTangents!==et||qe.morphTargets!==at||qe.morphNormals!==gt||qe.morphColors!==Et||qe.toneMapping!==Bt||qe.morphTargetsCount!==Gt)&&(tr=!0):(tr=!0,qe.__version=ee.version);let ir=qe.currentProgram;tr===!0&&(ir=q(ee,Z,Y));let aa=!1,Bi=!1,rn=!1,wt=ir.getUniforms(),Zi=qe.uniforms;if(we.useProgram(ir.program)&&(aa=!0,Bi=!0,rn=!0),ee.id!==A&&(A=ee.id,Bi=!0),aa||T!==z){we.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),wt.setValue(k,"projectionMatrix",z.projectionMatrix),wt.setValue(k,"viewMatrix",z.matrixWorldInverse);let ri=wt.map.cameraPosition;ri!==void 0&&ri.setValue(k,$.setFromMatrixPosition(z.matrixWorld)),Le.logarithmicDepthBuffer&&wt.setValue(k,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&wt.setValue(k,"isOrthographic",z.isOrthographicCamera===!0),T!==z&&(T=z,Bi=!0,rn=!0)}if(Y.isSkinnedMesh){wt.setOptional(k,Y,"bindMatrix"),wt.setOptional(k,Y,"bindMatrixInverse");let ri=Y.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),wt.setValue(k,"boneTexture",ri.boneTexture,Fe))}Y.isBatchedMesh&&(wt.setOptional(k,Y,"batchingTexture"),wt.setValue(k,"batchingTexture",Y._matricesTexture,Fe),wt.setOptional(k,Y,"batchingIdTexture"),wt.setValue(k,"batchingIdTexture",Y._indirectTexture,Fe),wt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&wt.setValue(k,"batchingColorTexture",Y._colorsTexture,Fe));let zi=ie.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Ke.update(Y,ie,ir),(Bi||qe.receiveShadow!==Y.receiveShadow)&&(qe.receiveShadow=Y.receiveShadow,wt.setValue(k,"receiveShadow",Y.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Zi.envMap.value=Ie,Zi.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&Z.environment!==null&&(Zi.envMapIntensity.value=Z.environmentIntensity),Bi&&(wt.setValue(k,"toneMappingExposure",x.toneMappingExposure),qe.needsLights&&ye(Zi,rn),me&&ee.fog===!0&&ue.refreshFogUniforms(Zi,me),ue.refreshMaterialUniforms(Zi,ee,F,P,p.state.transmissionRenderTarget[z.id]),$l.upload(k,be(qe),Zi,Fe)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&($l.upload(k,be(qe),Zi,Fe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&wt.setValue(k,"center",Y.center),wt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),wt.setValue(k,"normalMatrix",Y.normalMatrix),wt.setValue(k,"modelMatrix",Y.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let ri=ee.uniformsGroups;for(let fr=0,Gn=ri.length;fr<Gn;fr++){let Or=ri[fr];ke.update(Or,ir),ke.bind(Or,ir)}}return ir}function ye(z,Z){z.ambientLightColor.needsUpdate=Z,z.lightProbe.needsUpdate=Z,z.directionalLights.needsUpdate=Z,z.directionalLightShadows.needsUpdate=Z,z.pointLights.needsUpdate=Z,z.pointLightShadows.needsUpdate=Z,z.spotLights.needsUpdate=Z,z.spotLightShadows.needsUpdate=Z,z.rectAreaLights.needsUpdate=Z,z.hemisphereLights.needsUpdate=Z}function mt(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(z,Z,ie){let ee=Ce.get(z);ee.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ce.get(z.texture).__webglTexture=Z,Ce.get(z.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,Z){let ie=Ce.get(z);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0};let ht=k.createFramebuffer();this.setRenderTarget=function(z,Z=0,ie=0){w=z,M=Z,b=ie;let ee=!0,Y=null,me=!1,Re=!1;if(z){let _e=Ce.get(z);if(_e.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(k.FRAMEBUFFER,null),ee=!1;else if(_e.__webglFramebuffer===void 0)Fe.setupRenderTarget(z);else if(_e.__hasExternalTextures)Fe.rebindTextures(z,Ce.get(z.texture).__webglTexture,Ce.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let et=z.depthTexture;if(_e.__boundDepthTexture!==et){if(et!==null&&Ce.has(et)&&(z.width!==et.image.width||z.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(z)}}let Ie=z.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Re=!0);let Qe=Ce.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(Qe[Z])?Y=Qe[Z][ie]:Y=Qe[Z],me=!0):z.samples>0&&Fe.useMultisampledRTT(z)===!1?Y=Ce.get(z).__webglMultisampledFramebuffer:Array.isArray(Qe)?Y=Qe[ie]:Y=Qe,E.copy(z.viewport),C.copy(z.scissor),L=z.scissorTest}else E.copy(Q).multiplyScalar(F).floor(),C.copy(ne).multiplyScalar(F).floor(),L=le;if(ie!==0&&(Y=ht),we.bindFramebuffer(k.FRAMEBUFFER,Y)&&ee&&we.drawBuffers(z,Y),we.viewport(E),we.scissor(C),we.setScissorTest(L),me){let _e=Ce.get(z.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e.__webglTexture,ie)}else if(Re){let _e=Z;for(let Ie=0;Ie<z.textures.length;Ie++){let Qe=Ce.get(z.textures[Ie]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ie,Qe.__webglTexture,ie,_e)}}else if(z!==null&&ie!==0){let _e=Ce.get(z.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,ie)}A=-1},this.readRenderTargetPixels=function(z,Z,ie,ee,Y,me,Re,_e=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ce.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie){we.bindFramebuffer(k.FRAMEBUFFER,Ie);try{let Qe=z.textures[_e],et=Qe.format,at=Qe.type;if(!Le.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=z.width-ee&&ie>=0&&ie<=z.height-Y&&(z.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e),k.readPixels(Z,ie,ee,Y,rt.convert(et),rt.convert(at),me))}finally{let Qe=w!==null?Ce.get(w).__webglFramebuffer:null;we.bindFramebuffer(k.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(z,Z,ie,ee,Y,me,Re,_e=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ce.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie)if(Z>=0&&Z<=z.width-ee&&ie>=0&&ie<=z.height-Y){we.bindFramebuffer(k.FRAMEBUFFER,Ie);let Qe=z.textures[_e],et=Qe.format,at=Qe.type;if(!Le.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,gt),k.bufferData(k.PIXEL_PACK_BUFFER,me.byteLength,k.STREAM_READ),z.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e),k.readPixels(Z,ie,ee,Y,rt.convert(et),rt.convert(at),0);let Et=w!==null?Ce.get(w).__webglFramebuffer:null;we.bindFramebuffer(k.FRAMEBUFFER,Et);let Bt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Gv(k,Bt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,gt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,me),k.deleteBuffer(gt),k.deleteSync(Bt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,Z=null,ie=0){let ee=Math.pow(2,-ie),Y=Math.floor(z.image.width*ee),me=Math.floor(z.image.height*ee),Re=Z!==null?Z.x:0,_e=Z!==null?Z.y:0;Fe.setTexture2D(z,0),k.copyTexSubImage2D(k.TEXTURE_2D,ie,0,0,Re,_e,Y,me),we.unbindTexture()};let ut=k.createFramebuffer(),Pt=k.createFramebuffer();this.copyTextureToTexture=function(z,Z,ie=null,ee=null,Y=0,me=null){me===null&&(Y!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=Y,Y=0):me=0);let Re,_e,Ie,Qe,et,at,gt,Et,Bt,Xt=z.isCompressedTexture?z.mipmaps[me]:z.image;if(ie!==null)Re=ie.max.x-ie.min.x,_e=ie.max.y-ie.min.y,Ie=ie.isBox3?ie.max.z-ie.min.z:1,Qe=ie.min.x,et=ie.min.y,at=ie.isBox3?ie.min.z:0;else{let zi=Math.pow(2,-Y);Re=Math.floor(Xt.width*zi),_e=Math.floor(Xt.height*zi),z.isDataArrayTexture?Ie=Xt.depth:z.isData3DTexture?Ie=Math.floor(Xt.depth*zi):Ie=1,Qe=0,et=0,at=0}ee!==null?(gt=ee.x,Et=ee.y,Bt=ee.z):(gt=0,Et=0,Bt=0);let Gt=rt.convert(Z.format),qe=rt.convert(Z.type),ii;Z.isData3DTexture?(Fe.setTexture3D(Z,0),ii=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Fe.setTexture2DArray(Z,0),ii=k.TEXTURE_2D_ARRAY):(Fe.setTexture2D(Z,0),ii=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let tr=k.getParameter(k.UNPACK_ROW_LENGTH),ir=k.getParameter(k.UNPACK_IMAGE_HEIGHT),aa=k.getParameter(k.UNPACK_SKIP_PIXELS),Bi=k.getParameter(k.UNPACK_SKIP_ROWS),rn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Xt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Xt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Qe),k.pixelStorei(k.UNPACK_SKIP_ROWS,et),k.pixelStorei(k.UNPACK_SKIP_IMAGES,at);let wt=z.isDataArrayTexture||z.isData3DTexture,Zi=Z.isDataArrayTexture||Z.isData3DTexture;if(z.isDepthTexture){let zi=Ce.get(z),ri=Ce.get(Z),fr=Ce.get(zi.__renderTarget),Gn=Ce.get(ri.__renderTarget);we.bindFramebuffer(k.READ_FRAMEBUFFER,fr.__webglFramebuffer),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Or=0;Or<Ie;Or++)wt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.get(z).__webglTexture,Y,at+Or),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.get(Z).__webglTexture,me,Bt+Or)),k.blitFramebuffer(Qe,et,Re,_e,gt,Et,Re,_e,k.DEPTH_BUFFER_BIT,k.NEAREST);we.bindFramebuffer(k.READ_FRAMEBUFFER,null),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||z.isRenderTargetTexture||Ce.has(z)){let zi=Ce.get(z),ri=Ce.get(Z);we.bindFramebuffer(k.READ_FRAMEBUFFER,ut),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pt);for(let fr=0;fr<Ie;fr++)wt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zi.__webglTexture,Y,at+fr):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,zi.__webglTexture,Y),Zi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ri.__webglTexture,me,Bt+fr):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ri.__webglTexture,me),Y!==0?k.blitFramebuffer(Qe,et,Re,_e,gt,Et,Re,_e,k.COLOR_BUFFER_BIT,k.NEAREST):Zi?k.copyTexSubImage3D(ii,me,gt,Et,Bt+fr,Qe,et,Re,_e):k.copyTexSubImage2D(ii,me,gt,Et,Qe,et,Re,_e);we.bindFramebuffer(k.READ_FRAMEBUFFER,null),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Zi?z.isDataTexture||z.isData3DTexture?k.texSubImage3D(ii,me,gt,Et,Bt,Re,_e,Ie,Gt,qe,Xt.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(ii,me,gt,Et,Bt,Re,_e,Ie,Gt,Xt.data):k.texSubImage3D(ii,me,gt,Et,Bt,Re,_e,Ie,Gt,qe,Xt):z.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,me,gt,Et,Re,_e,Gt,qe,Xt.data):z.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,me,gt,Et,Xt.width,Xt.height,Gt,Xt.data):k.texSubImage2D(k.TEXTURE_2D,me,gt,Et,Re,_e,Gt,qe,Xt);k.pixelStorei(k.UNPACK_ROW_LENGTH,tr),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ir),k.pixelStorei(k.UNPACK_SKIP_PIXELS,aa),k.pixelStorei(k.UNPACK_SKIP_ROWS,Bi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,rn),me===0&&Z.generateMipmaps&&k.generateMipmap(ii),we.unbindTexture()},this.initRenderTarget=function(z){Ce.get(z).__webglFramebuffer===void 0&&Fe.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Fe.setTextureCube(z,0):z.isData3DTexture?Fe.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Fe.setTexture2DArray(z,0):Fe.setTexture2D(z,0),we.unbindTexture()},this.resetState=function(){M=0,b=0,w=null,we.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};function Vm(e,t,i,r,a,n=0){if(!e||n>=.52)return null;let s=i<670,o=t/i<.815,l=i/e.height,u=i*e.offset-l*(8.09*Math.sin(e.pitch)+2.38*Math.cos(e.pitch))-r,f=Math.max(.29,Math.min(o?.548:.654,(u-5)/(l*1.72))),d=r+Math.max((s?7:8)+f*l*.8,u*(o?.415:.407)),_=(o?s?3.71:2.54:4.05)+Math.sin(e.angle)*(o?1.75:3.38),v=((d/i-e.offset)*e.height+(a-e.ty)*Math.cos(e.pitch))/Math.sin(e.pitch),m=Math.cos(e.angle),p=Math.sin(e.angle),h=e.tx+_*m+v*p,y=e.tz-_*p+v*m;return{x:h,z:Math.min(-8.91,y),r:f,energy:(1-Math.min(1,n/.52))**2}}var Bm=`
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
  }`;var Be=2*Math.PI,We=1,N=2,xr=3,ni=4,_n=5,ac=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Ab=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ad=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],nd=e=>{let t=Math.hypot(...e);return t<1e-7?null:e.map(i=>i/t)},Gm=e=>[0,1,2].map(t=>e.reduce((i,r)=>i+r[t],0)/e.length),$m=(e,t,i,r,a,n)=>Array.from({length:a},(s,o)=>{let l=o*Be/a+n;return[e+Math.cos(l)*r,t,i+Math.sin(l)*r]}),nc=(e,t,i,r,a)=>[[e-r/2,t,i-a/2],[e+r/2,t,i-a/2],[e+r/2,t,i+a/2],[e-r/2,t,i+a/2]],Rb=e=>[e>>16&255,e>>8&255,e&255];function Wa(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function _r(e,t){let i=[],r=[],a=[],n=[],s=[0,0,0,0],o=null,l=([b,w,A])=>{let[T,E,C,L]=s,R=Math.cos(L),I=Math.sin(L);return[T+b*R-A*I,E+w,C+b*I+A*R]},c=(b,w,A,T,E)=>{let C=s;s=[...l([b,w,A]),T+C[3]],E(),s=C};function u(b,w,A,T,E){let C=o;o=[...l([w,A,T]),b],E(),o=C}function f(b,w,A=0,T=null){let E=b.map(l),C=Gm(E),L=nd(ad(ac(E[1],E[0]),ac(E[2],E[0])));L&&(T&&Ab(L,ac(C,l(T)))<0&&(E.reverse(),L=L.map(R=>-R)),i.push({vertices:E,normal:L,center:C,rgb:Rb(w),material:A,double:!T,bone:o}))}function d(b,w,A,T=0,E=A){let C=Gm(b.concat(w)),L=b.length;L>2&&f(b,A,T,C),w.length>2&&f(w,E,T,C);for(let R=0;R<L;R++){let I=(R+1)%L,D=w.length===1?[b[R],b[I],w[0]]:[b[R],b[I],w[I],w[R]];f(D,A,T,C)}}function _(b,w,A,T,E,C,L,R=0,I=L){d(nc(b,w,A,T,C),nc(b,w+E,A,T,C),L,R,I)}function v(b,w,A,T,E,C,L,R,I,D=0){d(nc(b,w,A,T,C),L&&R?nc(b,w+E,A,L,R):[[b,w+E,A]],I,D)}function m(b,w,A,T,E,C,L=12,R=T,I=0,D=C,P=0){d($m(b,w,A,T,L,P),R>0?$m(b,w+E,A,R,L,P):[[b,w+E,A]],C,I,D)}function p(b,w,A,T,E=5,C=0){let L=nd(ac(w,b));if(!L)return;let R=nd(ad(L,Math.abs(L[1])>.95?[1,0,0]:[0,1,0])),I=ad(L,R),D=[b,w].map(P=>Array.from({length:E},(F,V)=>{let j=V*Be/E;return P.map((Q,ne)=>Q+A*(Math.cos(j)*R[ne]+Math.sin(j)*I[ne]))}));d(D[0],D[1],T,C)}function h(b,w,A,T,E,C,L=We){f([[b-T/2,w,A],[b+T/2,w,A],[b+T/2,w+E,A],[b-T/2,w+E,A]],C,L)}function y(b,w,A,T,E,C=.7){r.push({at:l([b,w,A]),r:T,color:E,strength:C})}function x(b,w,A,T,E){a.push({at:l([b,w,A]),length:T,color:E})}function S(b,w,A,T,E={}){n.push({type:b,at:l([w,A,T]),...E})}function M(b,w,A,T,E,C,L=yn){let R=Math.cos(E+s[3]),I=Math.sin(E+s[3]),D=l([w,A,T]),P=([V,j,Q])=>[V*R-Q*I,j,V*I+Q*R],F=V=>P(V).map((j,Q)=>D[Q]+C*j);for(let V of b.faces){let j=V.vertices.map(ne=>F(Ms(ne,V.bone,L))),Q=P(Ms(V.normal,V.bone,L,!0));i.push({...V,vertices:j,normal:Q,center:F(Ms(V.center,V.bone,L)),bone:null})}for(let V of b.glows)r.push({...V,at:F(V.at),r:V.r*C});for(let V of b.flags)a.push({...V,at:F(V.at),length:V.length*C})}return t({at:c,joint:u,place:M,face:f,loft:d,drum:m,box:_,roof:v,beam:p,pane:h,glow:y,flag:x,accent:S}),{id:e,faces:i,glows:r,flags:a,accents:n}}var yn=Object.freeze([0,0,0,0]);function Ms(e,t,i,r=!1){if(t&&t[3]===5)return r||!i[3]?e:[e[0],e[1]+i[3],e[2]];if(!t||!i[t[3]-1])return e;let a=i[t[3]-1],n=Math.cos(a),s=Math.sin(a),o=r?0:t[0],l=r?0:t[1],c=r?0:t[2],u=e[0]-o,f=e[1]-l,d=e[2]-c;return t[3]===1?[o+u*n-d*s,e[1],c+u*s+d*n]:[o+u*n-f*s,l+u*s+f*n,e[2]]}function Wm(e){let t=0;for(let l of e.faces)t+=(l.vertices.length-2)*3;let i=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*4),n=new Float32Array(t*4),s=0,o=0;for(let l of e.faces){let c=l.vertices,u=l.rgb[0]/255,f=l.rgb[1]/255,d=l.rgb[2]/255;for(let _=1;_<c.length-1;_++)for(let v=0;v<3;v++){let m=c[v?_+v-1:0];i[s]=m[0],i[s+1]=m[1],i[s+2]=m[2],r[s]=l.normal[0],r[s+1]=l.normal[1],r[s+2]=l.normal[2],a[o]=u,a[o+1]=f,a[o+2]=d,a[o+3]=l.material,l.bone&&(n[o]=l.bone[0],n[o+1]=l.bone[1],n[o+2]=l.bone[2],n[o+3]=l.bone[3]),s+=3,o+=4}}return{position:{size:3,data:i},normal:{size:3,data:r},joint:{size:4,data:n},surface:{size:4,data:a}}}var Cb=[["merlin","梅林","good","兜帽下的一点星光，金绶斜披过肩。","辨认潜伏的邪恶同伴，暗中引导远征。"],["percival","派西维尔","good","银盔如隼，双手拢在身前。","辨别梅林和莫甘娜，掩护梅林。"],["servant","忠臣","good","兜帽下是整面鸢盾，盾心有金色徽记。","观察组队和投票，协助远征成功。"],["assassin","刺客","evil","暗红兜帽与交叠的短披肩，斗篷斜落。","隐藏立场，寻找真正的梅林。"],["morgana","莫甘娜","evil","覆面长纱，月牙杖中悬着一颗星。","让派西维尔误认你是梅林。"],["mordred","莫德雷德","evil","尖冠与面甲连为一体，双肩如峰。","梅林看不见你。隐藏立场，阻碍远征。"],["oberon","奥伯伦","evil","双环在身后若隐若现，肩章上有独冠。","不与其他邪恶角色相认，独自寻找同伴。"],["minion","爪牙","evil","玄铁兜帽，一侧立着独眼长幡。","与邪恶同伴配合，设法阻碍远征。"]],yr=Object.fromEntries(Cb.map(([e,t,i,r,a])=>{let n=e==="servant"?"loyal-servant":e;return[e,{key:e,name:t,side:i,signature:r,goal:a,painting:"./art/avalon/figures/"+n+"-v5.jpg",seal:"./art/avalon/seals/"+n+(e==="percival"?"-v10":"-v5")+".jpg"}]})),oc=Object.fromEntries(Object.values(yr).map(e=>[e.name,e])),va=1512995,sd=592146,sc=16771241,Lb={merlin:[2368310,4210769,5325878,11632976,16700547,16772783],percival:[2499377,3684423,6510944,11704956,16772034,16768398],servant:[2564914,4340033,6574918,12029022,15912342,16769442],assassin:[2169127,4403261,5845306,10041394,14841936,16750709],morgana:[2627879,4990005,8989754,12872019,16755327,16763801],mordred:[2365735,4337984,4470077,8929851,13793106,16733748],oberon:[2367538,4207942,5587014,9921355,15243630,16759418],minion:[2104105,3551804,6308410,9982020,15045479,16738367]};function jm(e,t,i,r,a,n=.2){let s=r/2,o=a/2,l=Math.min(s,o)*n;return[[e-s+l,t,i-o],[e+s-l,t,i-o],[e+s,t,i-o+l],[e+s,t,i+o-l],[e+s-l,t,i+o],[e-s+l,t,i+o],[e-s,t,i+o-l],[e-s,t,i-o+l]]}function qm(e,t){let[i,r,a,n,s,o]=Lb[t],{box:l,loft:c,beam:u,drum:f,face:d,at:_,joint:v,glow:m}=e,p=(R,I,D,P,F,V)=>m(R,I,D,P,F,V),h=(R,I,D,P,F,V,j=i,Q=0)=>l(R,I-F/2,D,P,F,V,j,Q),y=(R,I,D,P,F,V,j,Q=0,ne=.22)=>c(jm(R,I,D,P,V,ne),jm(R,I+F,D,P,V,ne),j,Q),x=(R,I,D,P,F=N)=>u(R,I,D,P,5,F),S=(R,I,D,P,F,V,j=N)=>{let Q=[[R-P,I,D],[R,I+F,D],[R+P,I,D],[R,I-F,D]];for(let ne=0;ne<4;ne++)d([Q[ne],Q[(ne+1)%4],[R,I,D+P*.6]],ne===0?o:V,ne===0?We:j)},M=(R,I,D,P,F=o)=>{h(R,I,D,P*1.7,P*.24,4,F,We),h(R,I,D,P*.24,P*2.5,4,F,We),S(R,I,D+2,P*.43,P*.58,sc,We)},b=(R,I,D,P,F,V,j,Q,ne=1,le=26)=>{for(let se=0;se<le;se++){let de=V+(j-V)*se/le,O=V+(j-V)*(se+1)/le,G=(B,W)=>[R+Math.cos(B)*W,I+Math.sin(B)*W*ne,D],$=se<le*.44?Q:s;d([G(de,P-F),G(de,P),G(O,P),G(O,P-F)],$,N),d([G(de,P),[...G(de,P).slice(0,2),D-4],[...G(O,P).slice(0,2),D-4],G(O,P)],n,N)}};function w(R,I,D,P,F){if(R==="merlin"||R==="minion"||R==="percival"){for(let V of[-1,1])x([I-V*F,D,P],[I,D+F*.49,P],1.7,s),x([I-V*F,D,P],[I,D-F*.49,P],1.7,n);S(I,D,P+1,F*.23,F*.41,o),R==="merlin"&&b(I,D,P-1,F*.74,1.5,0,Be,n)}else if(R==="servant"){x([I-F,D+F*.65,P],[I+F,D+F*.65,P],2.2,s);for(let V of[-1,1])x([I+V*F,D+F*.65,P],[I+V*F*.76,D-F*.24,P],2,n),x([I+V*F*.76,D-F*.24,P],[I,D-F,P],2,s);x([I,D+F*.95,P+1],[I,D-F*1.28,P+1],1.9,s)}else if(R==="morgana")b(I,D+F*.98,P,F*.87,3,Math.PI*.95,Be+.16,n),b(I,D-F*.98,P,F*.87,3,-.16,Math.PI+.16,n),M(I,D,P+2,F*.28);else if(R==="mordred"){b(I,D,P,F*.62,F*.17,0,Be,s);for(let V=0;V<8;V++){let j=ne=>[I+Math.cos(ne)*F*.57,D+Math.sin(ne)*F*.57,P],Q=V*Be/8;d([j(Q-.21),j(Q+.21),[I+Math.cos(Q)*F,D+Math.sin(Q)*F,P]],s,N)}S(I,D,P+1,F*.16,F*.26,o)}else if(R==="oberon"){for(let V=-1;V<=1;V++)h(I+V*F*.61,D,P,4,V===0?1.5*F:F,4,s,N);h(I,D-F*.34,P,F*1.44,4,4,n,N),M(I+F*.88,D+F*.83,P+2,3)}else R==="assassin"&&(b(I,D,P,F,F*.24,.7,5.7,n),M(I+F,D,P,5))}let A=["merlin","morgana","mordred","oberon"].includes(t),T=t==="merlin"||t==="morgana"||t==="oberon";f(0,-110,0,98,7,va,16,106),f(0,-103,0,106,5,n,16,106,N),f(0,-98,0,106,11,i,16,99,N),f(0,-87,0,99,3,s,16,95,N),f(0,-84,0,95,2,va,16,95);for(let R=0;R<16;R++)_(0,0,0,R*Be/16,()=>h(0,-93,102,R%4?4:10,4,4,R%4?n:o,N));let E=t==="assassin"?-32:t==="morgana"?-24:t==="percival"?-13:0;for(let R=-5;R<=5;R++){let I=R*.344,D=t==="assassin"?9-Math.max(0,R)*.8:9;for(let P=0;P<D;P++){let F=P/8,V=68+F*F*34+(R%2===0?8:0),j=Math.sin(I)*V+E*F*F,Q=-Math.cos(I)*V*.85-12,ne=87-P*19.1,le=R%2?i:r;_(j,ne,Q,-I,()=>{h(0,0,0,36+F*10,24,19,le),h(0,1,-9,12,23,4,R%2?va:i),Math.abs(R)===5&&h(R<0?-11:11,0,-1,5,23,22,n,N),P===8&&(h(0,-10,0,42,4,20,n,N),h(0,-14,0,41,7,21,i))})}}_(E*.09,0,-90,Math.PI,()=>{for(let R=0;R<6;R++)h(0,74-R*12,0,54-R*4,15,5,va);w(t,0,54,5,17),t==="merlin"&&x([0,81,6],[0,29,6],2,n);for(let R of[-1,1])for(let I=0;I<9;I++){let D=I/8,P=R*(46+D*D*23)-E*D*D+E*.09;h(P,86-I*19,22*D*D-12,4,20,4,I===7?s:a,N),I===7&&S(P,86-I*19,23*D*D-8,5,8,n)}});for(let R of[-1,1])h(R*26,-22,0,35,99,42,i),h(R*26,-49,5,40,52,47,a,N),h(R*26,-64,11,41,29,62,va),h(R*26,-76,15,44,11,67,r),h(R*26,-70,32,38,6,26,n,N);if(A)for(let R=0;R<8;R++){let I=16-R*12;y(0,I,-5,90+7*R,14,61+R*6,i),h(-23-R*3,I+6,29+R*3,10,14,5,r),h(4+R*.6,I+6,28+R*3,7,14,4,a),h(6+R*.6,I+6,31+R*3,2.5,14,2.5,n,N),h(39+R*2,I+6,27+R*3,9,14,8,r),R===7&&y(0,I,-4,140,4,101,n,N)}if(y(0,3,-3,101,90,70,r),y(0,1,0,104,16,74,va),h(0,9,39,21,13,6,n,N),!T){for(let R=0;R<5;R++){let I=42+R*4;h(0,25+R*14,24,I*2,16,29,R%2?r:a,N),h(0,19+R*14,39,I*2,4,5,n,N)}h(0,47,42,7,69,6,s,N)}for(let R of[-1,1]){let I=R*63;v(R<0?2:3,I,84,-6,()=>{h(I,45,-1,32,102,46,i),h(I,2,8,33,30,40,r,N),h(I,-16,16,28,17,28,va);for(let D=0;D<3;D++){let P=t==="mordred"?D*4:0;y(I+R*(6+P),68+D*10,-4,51-D*3,12,70-D*3,D===2?a:r,N),h(I+R*(6+P),70+D*10,31-D*1.4,48-D*3,3,3,D===2?s:n,N)}if(t==="mordred"){for(let D=0;D<3;D++)h(R*(88+D*8),95+D*6,1,22-D*4,11,46-D*13,a,N);h(R*107,111,2,10,4,20,s,N)}t==="oberon"&&R===1&&w("oberon",70,80,34,13)})}let C=t==="percival"||t==="mordred",L=t==="morgana";if(v(1,0,105,0,()=>{if(C){let R=t==="mordred",I=R?2828084:6512481;y(0,101,1,135,104,113,I,N,.33),y(0,204,-2,115,21,99,a,N,.36),y(0,221,-2,82,12,74,r,N);for(let D of[-1,1]){y(D*62,128,-5,22,70,78,a,N),h(D*58,145,40,20,81,41,I,N),h(D*56,144,61,5,76,7,n,N),h(D*26,158,58,52,14,6,sd);for(let P=0;P<5;P++){let F=D*(11+P*10),V=165+P*4;h(F,V,64,13,8,8,P<3?s:n,N),h(F,V-9,64,14,9,5,sd),h(F,V-8,67,10,3,5,R?14894393:16768931,We)}for(let P=0;P<3;P++)h(D*(18+P*12),125,61,6,27+P*5,5,R?va:r);if(!R){for(let P=0;P<4;P++)h(D*(9+P*13),181+P*6,57-P*3,14,18,13,a,N);h(D*69,171,11,11,24,22,s,N)}}h(0,151,67,14,106,18,R?va:s,N),h(0,171,77,6,75,8,R?n:sc,N);for(let D=0;D<5;D++){y(0,110+D*16,-51,118-D*3,7,18,D%2?a:r,N);for(let P of[-1,1])h(P*69,134+13*D,-8-D*4,9,6,40,D%2?r:n,N)}if(R){y(0,200,0,155,12,137,a,N),y(0,209,0,149,4,126,n,N),y(0,213,0,145,6,119,r,N);for(let D=0;D<10;D++)_(0,0,0,D*Be/10,()=>{let P=D===0?59:D%2===0?50:26;h(0,221+P*.27,54,21,P*.64,20,a,N),h(0,221+P*.7,55,12,P*.36,13,n,N),h(0,220+P*.94,54,5,P*.26,6,s,N),h(0,211+P*.46,65,4,P*.72,3,n,N)});S(0,209,74,10,14,14895672)}else{for(let D=0;D<6;D++)h(0,191+D*10,57-D*7,17,14,19,n,N),h(0,197+D*10,65-D*7,7,11,10,sc,N);S(0,149,78,12,32,s);for(let D of[-1,1])for(let P=0;P<4;P++)h(D*(14+P*11),139-P*4,66-P*2,13,29-P*3,7,a,N),h(D*(14+P*11),147-P*5,69-P*2,14,4,4,n,N)}}else{let R=L?2693414:t==="assassin"?3153971:i,I=t==="merlin"?7:t==="assassin"?6:5,D=t==="assassin"?-11:L?3:0;y(0,102,-14,146,103,111,R,0,.34);for(let P=0;P<I;P++){let F=P/(I-1),V=144-110*F;y(D*F,200+P*9,-9+15*F,V,11,124-79*F,P===I-1?a:r,0,.28),F>.65&&h(D*F,204+P*9,49-22*F,V*.52,7,6,a,N)}h(0,150,46,117,99,27,sd);for(let P of[-1,1])for(let F=0;F<4;F++)h(P*(35+6*F),190-19*F,-68,12,24,7,F%2?i:r),h(P*72,187-17*F,-21+F*7,8,20,15,F%2?i:r);h(0,152,-70,6,105,6,r),S(0,184,-74,5,8,a);for(let P of[-1,1]){h(P*58,147,44,25,101,39,R);for(let F=0;F<6;F++){let V=P*(57-F*10)+D*F/7,j=171+F*7;h(V,j+9,52,22,26,30,r),h(V,j,67,16,6,6,F>3?s:n,N),h(V,j-5,66,15,5,4,a,N)}for(let F=0;F<6;F++){let V=P*(58+(F<3?1:4));h(V,105+11*F,64,7,13,7,F>=4?n:a,N),h(P*72,130+F*11,9,6,16,60,r)}}if(h(D*.6,212,67,13,11,9,s,N),t==="merlin"){M(0,154,64,18);for(let P of[-1,1])h(21*P,154,65,3,3,3,s,We);for(let P=0;P<4;P++)h(0,219+P*9,50-P*7,8,11,10,n,N)}if(t==="assassin"){for(let P of[-1,1])h(P*21,147,60,11,3,3,13522240,We);for(let P=0;P<3;P++)h(-14+P*8,111+9*P,61,104-P*5,10,9,r)}if(L){for(let P=-3;P<=3;P++){let F=P===0?43:Math.abs(P)===2?31:17;h(P*18,206+F*.45,44,12,F,23,n,N),S(P*18,206+F,47,6,9,s)}for(let P of[-1,1])h(P*68,115,24,23,127,65,i),h(P*70,127,59,6,100,7,a),h(P*50,149,64,6,55,5,n,N),h(P*28,158,61,19,4,4,s,N),h(P*21,130,61,8,42,5,r);S(0,191,70,10,19,15231315),h(0,131,64,5,52,5,n,N)}t==="oberon"&&(b(0,160,-50,110,4,0,Be,n,1,40),b(0,160,-48,95,2,0,Be,s,1,36),M(88,222,-46,10)),t==="minion"&&(h(0,125,61,85,10,5,r),h(-24,121,65,21,8,3,a))}}),t==="merlin"){p(0,154,66,28,16760142,.5);for(let R=0;R<10;R++)h(-49+R*10,89-R*11,42,23,16,14,n,N),h(-55+R*10,90-R*11,50,9,12,5,s,N),h(55+R*2,62-R*14,39,14,23,15,r),h(45+R*2,62-R*14,46,5,19,6,n,N);w("merlin",-41,84,57,19);for(let R=0;R<7;R++)h(-53-R*4,35-R*17,38+R*2,14,21,16,r)}else if(t==="servant"){for(let R=0;R<11;R++){let I=R<4?102:102-(R-4)*14,D=53-R*12;h(24,D,66,I,14,17,n,N),h(24,D,76,Math.max(3,I-12),12,6,5325623,N)}h(24,54,72,111,6,21,s,N),h(24,2,83,5,90,5,s,N),h(24,29,84,29,4,5,s,N);for(let R of[-1,1])x([24+28*R,13,82],[24+21*R,-14,82],2.2,s),x([24+21*R,-14,82],[24,-29,82],2.2,s);for(let R=0;R<3;R++)h(10+R*11,59,72,9,16,17,r,N)}else if(t==="percival"){for(let R of[-1,1])for(let I=0;I<4;I++)h(R*(58-I*13),27+I*5,30+I*11,28,22,24,a,N),h(R*(56-I*13),34+I*5,39+I*11,26,5,7,n,N);h(0,43,76,43,21,20,a,N);for(let R=0;R<4;R++)h(-15+10*R,42,86,6,16,5,n,N);h(0,-14,71,9,119,9,r,N),h(0,-18,79,4,103,5,sc,N),h(0,21,76,63,7,12,n,N),w("percival",0,20,86,14)}else if(t==="morgana"){for(let R=0;R<11;R++){let I=-31+Math.sin(R*.58)*21;h(I,69-R*14,47,23,16,14,a),h(I+11,69-R*14,54,5,14,6,s,N)}x([110,-77,42],[110,185,42],3.8,n),b(110,217,42,38,8,-Math.PI*1.26,Math.PI*.26,s),M(110,218,43,11),p(110,218,43,23,16741960,.58),S(110,170,46,8,13,s),h(91,34,39,57,25,19,a,N);for(let R=0;R<3;R++)h(109,26+R*8,52,19,6,10,r,N);for(let R=0;R<8;R++)h(-58-R*6,65-16*R,17+R*3,18+R*2,19,23,r),h(-64-R*6,59-16*R,27+R*3,6,17,6,n,N)}else if(t==="mordred"){w("mordred",0,62,62,24),p(0,158,69,24,14037032,.33),h(0,-24,56,5,97,6,10699320,N);for(let R of[-1,1])for(let I=0;I<7;I++)h(R*(53+3*I),47-17*I,34,13,21,13,i),h(R*(58+3*I),47-17*I,39,4,18,5,n,N)}else if(t==="oberon")for(let R=0;R<5;R++)for(let I of[-1,1]){let D=77-R*24,P=57+R*2;x([I*P,D+12,39],[0,D-16,61],9,r,0),x([I*P,D+16,47],[0,D-11,67],2.6,R===0?s:a)}else if(t==="minion"){h(-97,49,47,8,255,8,a,N),S(-97,194,48,15,34,n),w("minion",-97,180,59,18),h(-82,9,42,44,24,22,r);for(let R=0;R<4;R++)h(-96,-2+R*7,57,18,6,12,a,N);for(let R=0;R<4;R++)h(6,32-R*17,49,83-R*7,6,6,r,N)}else{for(let R=0;R<10;R++)h(-56+R*13,96-R*5,49,20,28,22,r),h(-56+R*13,90-R*5,61,17,5,7,a,N);w("assassin",31,61,66,15);for(let R=0;R<4;R++)h(-67+9*R,87-17*R,52,19,20,14,r);x([68,2,44],[40,-53,65],4,s),h(69,4,43,16,10,11,n,N);for(let R=0;R<7;R++)h(-66-R*6,41-R*15,13,19,22,53,r)}}var _t=14654531,jr=16771244,xi=16773584,qr=10444845,Rt=1052700,od=2104880,Ss=4014675,xa=11978975,lc=8579041,xt=[-1,1];function ws(e){let{box:t,loft:i,beam:r,face:a,drum:n,joint:s}=e,o=(m,p,h,y,x,S,M,b=0,w=M)=>t(m,p-x/2,h,y,x,S,M,b,w);function l(m,p,h,y,x,S){let M=y/2,b=x/2,w=Math.min(M,b,S);return[[m-M+w,p,h-b],[m+M-w,p,h-b],[m+M,p,h-b+w],[m+M,p,h+b-w],[m+M-w,p,h+b],[m-M+w,p,h+b],[m-M,p,h+b-w],[m-M,p,h-b+w]]}function c(m,p,h,y,x,S,M,b=0,w=8,A=M){i(l(m,p-x/2,h,y,S,w),l(m,p+x/2,h,y,S,w),M,b,A)}function u(m,p,h,y,x=0){i(m.map(([S,M])=>[S,M,p-h/2]),m.map(([S,M])=>[S,M,p+h/2]),y,x)}function f(m,p,h,y,x,S=xi){let M=[[m-y,p,h],[m,p+y*1.25,h],[m+y,p,h],[m,p-y*1.25,h]];for(let b=0;b<4;b++)a([M[b],M[(b+1)%4],[m,p,h+y*.65]],b===0?S:x,b===0?We:N)}function d(m,p,h,y,x,S,M=14){let b=w=>[m+Math.cos(w*Be/M)*y,p+Math.sin(w*Be/M)*y,h];for(let w=0;w<M;w++)r(b(w),b(w+1),x,S,4,N)}function _(m,p){n(0,-111,0,93,7,Rt,20,101),n(0,-104,0,101,5,p,20,101,N),n(0,-99,0,101,11,m,20,95),n(0,-88,0,95,3,p,20,92,N),n(0,-85,0,91,1,2630962,20);for(let h of xt)o(h*22,-94,97,11,4,4,p,N);f(0,-94,99,6,p)}function v({cloth:m,trim:p,lining:h,hand:y,accent:x=_t,shoes:S=3481642}){_(h,x);for(let M of xt){let b=24*M;o(b,-36,0,35,68,40,h),c(b,-67,6,40,30,58,S),c(b,-81,6,42,6,60,Rt),o(b,-56,1,39,9,48,p),o(b,-55,26,9,7,3,x,N);let w=65*M;s(M<0?2:3,w,66,0,()=>{c(w,33,0,34,77,46,m),c(w,68,0,40,24,51,m),o(w,5,2,36,13,48,h),o(w,10,2,37,5,49,x,N),o(w,-11,5,31,24,36,y),o(w-11*M,-8,24,12,14,11,y)})}c(0,29,0,96,111,61,m),c(0,-15,0,102,22,65,h),c(0,-24,0,103,5,66,p),o(0,20,32,27,81,6,h),o(0,83,1,83,20,59,p);for(let M of xt){o(M*32,27,33,27,98,9,m),o(M*42,8,34,10,33,7,h);for(let b=0;b<3;b++)o(M*24,3+b*17,40,5,5,4,x,N);o(M*27,31,-31,5,98,5,h)}o(0,4,-35,70,11,8,h),o(0,4,-40,19,15,5,x,N),o(0,4,-43,10,7,5,Rt)}return{b:o,step:c,panel:u,gem:f,hoop:d,pedestal:_,suit:v}}var ld=[[16743990,9911334,16770749,1398615,2525561,16768432,9367211],[2697022,1381665,7365504,4272470,8665429,10363961,16701011],[16775143,12363662,16776172,2377601,4285856,16774872,7684375],[8029331,3751505,14866629,7877942,11422020,3221818,16763216],[16771288,12484989,16774875,9908550,13060955,16764300,9450569],[2304063,1250853,4671588,3228792,4745112,9404510,11790079],[11361072,7026984,15314030,3686965,5857349,10360886,16757836],[9994611,3550005,16769465,5386298,8671317,2365220,8768447],[15330288,2434611,16775148,1597012,2257260,16772543,8572401],[16758599,9911577,16770732,2253412,2850944,15704894,13336897]],Xm=["赤耳白颊，孔雀绿外套搭象牙色领巾。","琥珀眼、金单片镜与暗红领结。","心形白面，蓝金披肩上扣着苍蓝宝石。","灰白鬓毛与深色高领。","粉耳长长，石榴红绒装配金别针。","黑羽长喙，外套一抹靛蓝。","圆耳棕毛，酒红领结。","眼周有深色斑纹，尾巴上有横纹。","黑色额纹、冰蓝眼，墨绿燕尾服。","鬃毛一层叠一层，围着金色领巾。"];function Zm(e,t){let[i,r,a,n,s,o,l]=ld[t],{b:c,step:u,gem:f,suit:d,panel:_,hoop:v}=ws(e),m=t===0,p=t===1,h=t===2,y=t===3,x=t===4,S=t===5,M=t===6,b=t===7,w=t===8,A=t===9,T=y||S?xa:_t;d({cloth:n,trim:s,lining:2367799,hand:i,accent:T});for(let E of xt)if(_([[E*17,19],[E*54,76],[E*28,92],[E*11,64]],41,12,s),e.beam([E*16,20,48],[E*50,75,48],2.5,T,4,N),u(E*42,58,-27,33,40,35,s),h||S)for(let C=0;C<4;C++)u(E*(29+5*C),44-C*23,-42-C*4,44,39,17,C%2?n:s);if(M||p){c(0,37,41,24,72,7,xi);for(let E of xt)_([[E*4,59],[E*29,76],[E*31,44]],54,12,o);c(0,60,57,19,19,14,11680316)}else if(y){for(let E=0;E<3;E++)u(0,65+9*E,0,106+E*4,10,93,E%2?4734280:o);for(let E=0;E<5;E++)c(-17,57-E*14,44,24,13,12,E%2?o:6902362)}else{for(let E=0;E<4;E++)u(E%2?4:0,71-E*13,45,57-E*10,15,13,o);f(0,65,54,11,h?1465026:T)}if(!h&&!S&&!M){let E=x?2:m||b||p?6:4;for(let C=0;C<E;C++){let L=m||x?33:p?17:23,R=b&&C%2?r:i;m&&C>=4&&(R=a),w&&C%2&&(R=Rt),c(19+C*10,-28+C*8,-36-C*9,L,L+6,L,R)}}e.joint(1,0,98,0,()=>{let E=x?-7:0;u(0,157+E,0,150,130,126,i,0,14);for(let C of xt)c(C*35,141+E,-61,41,43,13,i);if(u(0,217+E,-3,126,18,108,i),x)for(let C of xt)c(C*37,239,-9,34,71,37,i),c(C*38,273,-9,23,13,28,i),c(C*37,241,12,17,51,7,14979979),c(C*37,263,14,10,11,5,16762535);else if(m||p||y)for(let C of xt){for(let L=0;L<4;L++)c(C*(50+5*L),219+L*16,0,52-L*12,19,46-L*6,L===3?m?Rt:r:i);c(C*55,233,24,22,22,8,p?12546938:14054480),c(C*62,246,20,11,15,7,16034945),c(C*69,147,38,24,29,48,a),c(C*74,134,27,20,17,43,a)}else if(!h&&!S)for(let C of xt)u(C*56,220,0,45,41,41,w?Rt:r),c(C*56,225,19,29,25,9,i),c(C*56,225,26,16,16,6,M?4334641:14385787);if(A){for(let C of xt){for(let L=0;L<6;L++){let R=L===0||L===5?66:L===3?91:81;u(C*R,99+L*26,-4,34-L*.4,44,125+L,L%2?11290909:13395494),c(C*(R-5),105+L*26,61+L*.6,29-L*.4,33,26,L%2?16623154:14843171)}u(C*34,238,-3,71,32,117,14711590),c(C*33,248,44,63,20,47,16229423)}c(0,245,15,51,47,95,15239214),c(0,231,60,38,27,27,16759105)}if(h){for(let C of xt){for(let L=0;L<4;L++)c(C*(38-6*L),176-L*22,64,73-L*11,29,16,L%2?xi:a),c(C*(68-11*L),170-L*22,70,11,27,17,15257514);u(C*38,195,63,59,22,29,a);for(let L=0;L<4;L++)c(C*(14+L*11),201-L*4,82,12,8,5,14335114);c(C*37,161,76,46,44,13,r),c(C*37,159,83,38,36,10,Rt),c(C*33,165,90,10,12,4,xi,We);for(let L=0;L<3;L++)c(C*(76-L),184-L*26,-7-L*4,18,37,57-L*3,L%2?a:15586219)}c(0,126,84,19,38,31,_t),c(0,108,95,11,19,22,qr);return}if(S){for(let C of xt)for(let L=0;L<4;L++)c(C*(57+L*5),198-L*24,-20,35,34,80,L%2?3555681:i),c(C*(44-L*7),221+L*7,-46-L*13,24,19,35,L%2?Ss:i);c(0,128,82,70,31,63,Rt),c(0,139,99,49,24,66,3356743),c(0,128,128,29,20,35,2564913),c(0,120,140,18,19,20,Rt),c(0,152,111,16,5,44,5726852);for(let C of xt)for(let L=0;L<3;L++)c(C*(24+L*16),182+4*L,64,22,7,9,4806265)}for(let C of xt){if(!S){if((m||y||p||b||w)&&(c(C*41,133,62,54,19,15,a),c(C*55,145,62,29,19,12,a),c(C*29,118,65,48,28,20,a)),(m||y)&&(c(C*47,199,63,44,9,9,a),c(C*34,187,65,32,8,9,r),c(C*64,177,33,25,12,76,r)),b&&(c(C*41,167,71,64,39,16,r),c(C*48,154,76,48,18,12,r),c(C*51,193,64,42,9,13,a),c(C*64,144,47,35,26,49,r),c(C*49,122,61,18,13,9,a)),w){c(C*19,213,55,15,23,27,Rt),c(C*34,196,62,23,7,11,r);for(let I=0;I<3;I++)c(C*(61+I*3),185-I*21,36,30,9,71,r);c(C*19,122,93,14,6,7,Rt)}if(x&&c(C*47,138,65,27,9,6,16034966),(p||M||A)&&c(C*36,190,64,26,6,7,p?6706032:r),A)for(let I=0;I<3;I++)c(C*(48+I*5),125+I*26,66,11,11,12,16233289);if(m||y||b||p||M)for(let I=0;I<3;I++)c(C*(74+I),168-I*20,-16+I*5,8,12,34-I*6,I===0?r:a)}let L=b?82:66,R=165+(x?-4:0);c(C*34,R,L,23,27,8,Rt),c(C*34,R-3,L+5,15,16,5,l,N),c(C*34,R,L+8,7,15,4,Rt),c(C*30,R+7,L+11,7,7,4,xi,We)}if(!S){let C=m||y?56:x?22:33;u(0,117,69,57,29,34,a);for(let L of xt)c(L*14,132,69+C*.36,30,27,C,a);if(c(0,145,69+C*.83,27,15,14,x?13260903:Rt),c(0,138,69+C*.88,14,9,10,x?12740463:Rt),w||p||x)for(let L of xt)for(let R=0;R<2;R++)e.beam([L*27,129+R*7,89],[L*76,124+R*16,83],1.4,p?jr:8481385,4);x&&c(0,113,86,15,12,11,xi),w&&c(0,214,62,8,38,13,Rt),p&&(v(35,163,83,26,3,_t,12),e.beam([61,161,84],[73,186,51],3,_t,4,N),e.beam([57,143,85],[72,85,59],1.7,_t,4,N),f(72,94,60,6,jr))}})}var Ts=[["新月","象牙白面具，额前一弯月，黑羽簇成冠。",1271139,534843,16770734,2497838,16765828],["金狮","金鬃团成卷，狮面下是一层层丝质领巾。",2109517,1055278,15904334,6305563,15579748],["长喙","三角帽镶着金边，银白长喙向下弯。",2179408,1516088,16772562,12102307,15841639],["翠蝶","鎏金线勾出四片翡翠蝶翼。",1402469,730683,1620136,3153968,16764793],["曜日","兜帽围着一整圈金色日芒。",1269873,1058103,16434015,3219769,16301908],["丑角","黑白菱格交错，尖帽两端各坠一枚铃。",3748936,1775659,16772033,3416879,14789470],["银鸮","银羽层叠，眼角上扬，肩上披着孔雀羽。",484199,599611,14738403,11511968,14476522],["蔷薇","黑金卷纹面具，发鬓别着一朵红玫瑰。",6697274,2235698,3416882,2496040,15248723]],cc=1153415,Io=12154166,Ym=10298676;function Km(e,t){let[,,i,r,a,n,s]=Ts[t],{b:o,step:l,panel:c,gem:u,suit:f}=ws(e),d=t===1||t===4||t===6?N:0,_=t===7?13705798:t===6?lc:t===5?jr:cc,v=(p,h,y,x)=>e.beam(p,h,y,x,5,N),m=t===4||t===0||t===3||t===7;f({cloth:i,lining:r,trim:s,accent:s,hand:t===5?xi:r});for(let p=0;p<5;p++){l(0,56-p*24,-39-p*6,117+p*8,32,18,r),o(0,48-p*24,-49-p*6,93+p*8,4,4,i);for(let h of xt)o(h*(50+4*p),56-p*24,-49-p*6,8,26,5,s,N)}o(0,-50,-73,141,6,8,s,N);for(let p of xt){c([[18*p,9],[p*76,97],[p*45,104],[p*17,64]],41,11,i),v([p*16,8,49],[p*71,91,49],2.6,s);for(let h=0;h<5;h++)o(p*(42-h*5),62-h*7,51,5,5,4,s,N);if(m)for(let h=0;h<3;h++)l(p*(46+8*h),81+h*9,-11-h*10,43,39-h*5,89,i),o(p*(44+10*h),96+h*8,27-h*8,38,5,19,s,N)}if(t===1||t===2)for(let p=0;p<4;p++){l(0,71-p*15,56,40+p*7,17,12,p%2?16047542:xi);for(let h of xt)o(h*(13+p*2),70-p*15,64,6,15,5,13612945)}else if(t===5){for(let p=0;p<13;p++){let h=Be*p/13;l(72*Math.cos(h),76+6*Math.sin(h),58*Math.sin(h),33,23,29,xi),o(72*Math.cos(h),66+6*Math.sin(h),58*Math.sin(h),24,5,25,s,N)}for(let p of xt)for(let h=0;h<3;h++)u(p*30,44-h*26,41,12,h%2?xi:s)}else if(t===6)for(let p of xt)for(let h=0;h<5;h++){let y=p*(47+h*11),x=57+h*4;c([[y-p*16,x+13],[y,x+33],[y+p*18,x+28],[y+p*9,x-13]],36-h*2,14,h%2?cc:i),u(y,x+18,49-h*2,7,lc)}else{o(0,44,42,27,60,11,r);for(let p=0;p<3;p++)u(0,48-p*22,51,6,s)}u(0,66,70,13,_,jr),e.joint(1,0,103,0,()=>{l(0,156,-8,149,129,119,n,0,15),l(0,219,-9,115,16,101,n),o(0,133,19,108,77,68,t===3?16108697:r);for(let y of xt){if(o(y*70,165,2,23,16,109,s,N),t!==1&&t!==4)for(let x=0;x<3;x++)l(y*81,148+x*29,x%2?-16:-28,20,26,28,n),o(y*91,149+x*29,x%2?-16:-28,8,10,15,x===1?s:t===6?xa:i,N);l(y*69,146,-13,30,98,89,n);for(let x=0;x<3;x++){let S=t===2||t===6?14800062:t===1?Io:4863297;l(y*(71+3*(x%2)),177-29*x,22,25-x,31,44,x%2?n:S),o(y*72,186-29*x,45,17,5,6,S),l(y*(47-x*5),173-28*x,-64,40,28,23,n)}(m||t===6)&&(o(y*73,109,40,5,24,6,s,N),u(y*73,100,48,9,_))}if(m||t===6){for(let y=0;y<4;y++)l(0,192-y*28,-64,70-y*12,30,46-y*4,n);o(0,139,-85,58,14,11,s,N),u(0,141,-93,12,_)}let h=t!==3?a:16770495;l(0,163,52,129,96,36,h,d,15),l(0,112,54,101,28,39,h,d),l(0,100,58,66,12,32,h,d);for(let y of xt)if(o(y*32,159,71,41,21,8,Rt),o(y*51,166,72,13,17,8,Rt),o(y*39,165,76,16,3,3,5394788),o(y*48,178,71,33,6,5,s,N),o(y*29,174,71,23,6,6,s,N),t!==6&&t!==2&&t!==3)for(let x=0;x<4;x++)o(y*(44-6*x),143-x*5,75,9,6,5,s,N),o(y*(56-3*x),125+x*6,74,5,8,4,s,N);if(t!==2&&t!==6&&t!==1&&(l(0,145,75,18,31,20,h,d),o(0,131,86,20,7,10,s,N),o(0,115,75,26,6,7,t===5?Rt:qr),o(0,110,76,17,5,6,s,N)),t===0){for(let y of xt){for(let x=0;x<6;x++){let S=(41+11*x)*y,M=211+Math.sin(x*.44)*(y<0?53:44);l(S,M,17-x*4,21,23,25,Rt),o(S+8*y,M+6,28-x*4,15,14,9,i),o(S-6*y,M-9,27-x*4,14,12,7,1523021),l((29+x*9)*y,219+Math.sin(x*.41)*37,37,16,19,23,3156035),o((32+x*9)*y,227+Math.sin(x*.41)*37,52,9,9,7,x%2?i:qr)}l(y*48,211,35,36,20,26,qr,N),u(y*49,213,50,12,s);for(let x=0;x<3;x++)o(y*(23+12*x),207,65,8,6,9,_t,N)}for(let y of xt)for(let x=0;x<4;x++)o(y*(22-3*x),200-x*5,73,8+x*2,7,6,qr,N);o(0,182,74,20,8,6,Io,N),u(0,214,68,8,_)}else if(t===1){for(let y=0;y<16;y++){let x=y*Be/16,S=83*Math.cos(x),M=171+79*Math.sin(x),b=y%2?_t:Io;l(S,M,11,38,38,117+y*.17,b,N),l(S,M,69,31,29,19,s,N),o(S+4,M-2,81,14,15,7,qr),o(S+6,M+2,87,8,6,7,jr,N)}for(let y of xt)l(y*17,125,80,33,28,29,16039012,N),o(y*29,178,82,40,12,12,Io,N),o(y*19,113,95,14,6,4,qr);l(0,156,80,25,53,21,s,N),l(0,139,98,36,16,17,5976614),l(0,105,80,49,13,26,Io,N)}else if(t===2){l(0,215,-3,194,19,159,r),l(0,222,-5,154,35,112,r),c([[-94,209],[0,193],[96,209],[0,253]],69,23,1516856);for(let y of xt){v([y*95,209,84],[0,251,84],5,_t),c([[y*72,211],[y*106,228],[y*98,266],[y*57,225]],28,37,r);for(let x=0;x<5;x++){let S=-53-x*12,M=218+x*11;y<0&&o(S,M,-7,24,22,19,x%2?cc:i)}o(y*54,142,73,10,19,5,_t,N)}u(0,223,87,13,s);for(let y=0;y<6;y++)l(0,150-y*8,76+y*14,51-7*y,34-y*3,30,a),o(0,167-y*9,86+y*14,7,5,16,s,N);o(0,99,154,10,14,14,qr,N);for(let y of xt)v([y*21,147,94],[y*6,111,155],2.3,_t)}else if(t===3){for(let y of xt){let x=(S,M,b)=>c(S.map(([w,A])=>[y*w,A]),M,10,b,N);x([[4,151],[12,195],[99,233],[87,185],[49,157]],80,s),x([[11,155],[16,190],[91,224],[81,190],[44,164]],87,cc),x([[10,150],[55,162],[84,143],[58,109],[23,115]],79,_t),x([[17,145],[54,157],[76,142],[55,115],[26,121]],85,1281932),x([[17,154],[30,170],[69,181],[55,158],[33,152]],94,Rt);for(let S=0;S<3;S++){let M=56+S*11,b=201-S*9;u(y*M,b,96,5,lc),u(y*(62-S*14),133,92,5,jr)}v([y*6,175,90],[y*33,212,85],2,_t),u(y*33,212,87,6,_t)}u(0,158,98,12,_t)}else if(t===4){l(0,164,-27,176,148,115,i,0,24),l(0,235,-25,126,35,106,i);for(let x=0;x<5;x++){l(0,225-x*20,-61-x*8,113-x*19,27,50,r);for(let S of xt)l(S*(84-x),210-x*24,-7,16,13,79,x%2?r:2257268)}for(let x of xt)v([x*84,207,31],[x*76,111,31],3,_t);let y=(x,S)=>[S*Math.cos(x),159+S*Math.sin(x)];for(let x=0;x<20;x++){let S=Be*x/20,M=(A,T,E)=>c([y(S-.14,63),y(S+.14,63),y(S+.09,83),y(S+.035,A)],T,10,E,N);M(x%2?106:118,66,11889707),M(x%2?99:111,74,s);let[b,w]=y(S,71);u(b,w,80,6,jr)}for(let x=0;x<3;x++)u(0,188+12*x,77,8,_t)}else if(t===5){for(let y of xt){for(let x=0;x<5;x++)l(y*(34+x*16),222+Math.sin(x*.78)*35,5,56-x*7,37-x*3,108-x*17,(y>0?x%2:!(x%2))?xi:od);v([y*99,226,15],[y*102,195,16],3,_t),e.drum(y*102,182,16,12,19,_t,10,9,N),o(y*102,184,18,27,5,25,jr,N);for(let[x,S]of[[29,195],[52,136],[26,116]])c([[x*y-13,S],[x*y,S+18],[x*y+13,S],[x*y,S-18]],78,6,od)}l(0,216,15,54,61,104,2499648),u(0,195,79,14,_t),o(0,218,66,92,8,15,s,N)}else if(t===6){for(let y of xt){for(let x=0;x<5;x++){let S=y*(29+12*x),M=185+10*x;c([[S-13,M-28],[S+13,M-28],[S+y*17,M+23]],70-x,13,x%2?xa:a,N),v([S,M-16,78-x],[S+y*9,M+10,78-x],2,9280689)}for(let x=0;x<4;x++)for(let S=0;S<2;S++){let M=y*(22+14*x),b=142-S*20+x*2;c([[M-11,b],[M+11,b],[M,b-24]],82-x-S*2,12,S%2?xa:a,N)}o(37*y,158,78,44,19,9,Rt),o(59*y,166,76,16,17,9,Rt),l(79*y,183,-9,23,104,88,n)}c([[-19,166],[19,166],[0,100]],91,26,10267322,N),c([[-7,158],[7,158],[0,112]],107,8,xi,N)}else{for(let y of xt){for(let x=0;x<4;x++){let S=y*(19+x*13);o(S,188+Math.sin(x*1.1)*11,75,14,8,5,s,N),o(y*(19+x*9),107+x*3,74,10,6,4,_t,N)}v([y*12,140,80],[y*13,174,80],3,s),v([y*50,188,76],[y*59,153,75],3,s),u(y*11,179,77,8,_t)}for(let[y,x,S]of[[-61,213,34],[-78,173,19],[-34,234,19]]){for(let M=0;M<6;M++){let b=Be*M/6;l(y+Math.cos(b)*S*.56,x+Math.sin(b)*S*.54,62+M,S,S*.84,S,M%2?Ym:13382468)}l(y,x,89,S,S,21,7805234),u(y,x+2,104,S*.28,16738400)}u(0,192,83,12,Ym)}})}var Xr={chief:[0,"深蓝制服、金肩章，银色的额发向一侧梳起。",2635610,1120300,5400718,2696503,16168322],officer:[1,"卷起衬衫袖口，黑背带之间垂着一枚金徽。",15590089,2828858,11836293,2169896,14525296],boss:[2,"金边墨镜、短须与敞开的酒红衬衫。",3679535,1775400,7222336,2958386,13865317],insider:[3,"齐耳黑发、金耳坠和一片绯红的高领。",2170673,1381670,4605013,1578280,16758670],double:[4,"一半金边墨镜，一半银色额发。",2564921,1250085,6501443,2892597,14389604]},Jm=10362935,Ib=13948638,Pb=16771479,cd=2703457;function Qm(e,t){let[,,i,r,a,n,s]=Xr[t],{b:o,step:l,panel:c,gem:u,suit:f,hoop:d}=ws(e),_=t==="officer",v=t==="insider",m=t==="double",p=x=>t==="chief"||m&&x<0,h=x=>t==="boss"||m&&x>0,y=(x,S,M,b)=>e.beam(x,S,M,b,5,N);f({cloth:i,trim:a,lining:r,hand:s,accent:_?9859154:v?10188945:_t,shoes:Rt});for(let x of xt){let S=x*65,M=p(x)?Xr.chief[4]:a,b=p(x)?cd:i,w=_?i:p(x)?xi:h(x)?Jm:7607595;if(o(x*13,50,41,26,65,16,w),c([[x*5,70],[x*18,48],[x*42,80],[x*9,94]],53,8,p(x)||_?xi:w),!_){o(x*30,23,42,36,91,11,b),c([[x*13,11],[x*47,57],[x*30,82],[x*9,49]],52,8,M),e.beam([x*13,11,57],[x*45,55,57],2,p(x)?xa:v?7168628:10309972,4);for(let A=0;A<2;A++)o(x*21,5-A*16,50,6,6,5,p(x)?_t:7890544,N)}if(p(x)){l(S,73,0,41,12,52,cd);for(let A=0;A<3;A++)o(x*(49+10*A),79,4,5,5,47,_t,N);o(x*33,34,52,23,6,5,7637406),(x>0||m)&&(c([[x*21,53],[x*41,53],[x*39,39],[x*30,32],[x*22,39]],59,6,_t,N),u(x*31,45,64,6,Pb)),o(x*29,-6,49,54,14,11,Rt),o(x*4,-6,56,11,12,7,_t,N),o(x*6,36,51,12,67,4,Rt);for(let A=0;A<2;A++)o(x*36,26,-35,4,82,6,cd)}h(x)&&(o(x*16,57,56,9,41,6,12399696),c([[0,47],[x*12,75],[x*10,85],[0,88]],59,6,s),x===1&&c([[21,32],[30,42],[44,34]],58,5,Jm),o(x*28,31,-35,28,78,8,4793137)),_&&(o(x*35,32,48,13,108,9,2565169),o(x*34,13,54,16,10,4,8480333,N),o(x*35,12,56,10,4,4,Rt),o(x*33,30,-37,16,102,7,3746105),e.beam([x*42,74,-41],[0,6,-47],6,3221553,4),y([x*30,81,56],[0,21,66],2.2,Rt),e.joint(x<0?2:3,S,66,0,()=>{l(S,22,0,41,16,55,15919313),l(S,1,1,37,30,51,s),l(S,-14,1,34,15,41,s)})),v&&(l(x*60,65,-4,51,24,66,Ss),e.beam([x*39,70,58],[x*52,75,33],3.4,9785426),o(x*33,30,-35,6,92,9,Ss),e.beam([x*46,56,-40],[0,11,-43],3,5518664))}_&&(o(0,46,50,15,61,9,2565684),o(0,71,56,22,17,12,2696755),l(0,13,66,28,36,8,Rt),u(0,15,73,13,_t,xi),l(0,-7,0,105,15,102,Rt),o(0,-7,59,23,17,7,11176025,N)),v&&(l(0,80,0,99,23,82,8919090),e.beam([-36,58,62],[14,-15,60],2,8816796,4,N)),e.joint(1,0,97,0,()=>{l(0,153,3,139,117,113,s,0,12),l(0,102,15,103,19,85,s),l(0,190,-5,150,56,128,n),l(0,222,-14,119,28,96,n),l(0,143,-47,142,88,44,n);for(let x of xt){let S=x*69,M=p(x)&&m?Xr.chief[6]:s;if(m&&o(x*31,147,57,62,89,10,M),o(S,143,5,18,26,31,M),o(S,142,22,13,12,8,12746860),o(x*63,174,28,24,46,66,n),o(x*55,169,56,14,27,19,n),o(x*29,145,65,21,23,6,Rt),o(x*30,141,68,13,10,5,_?3363419:6304066),o(x*25,149,71,7,7,4,xi,We),o(x*28,164,65,29,5,6,n),o(x*41,128,65,12,5,5,14846056),o(x*6,114,65,12,5,6,p(x)||v?10559802:8536884),(p(x)||v)&&(o(x*40,149,69,10,6,5,n),o(x*42,152,70,7,5,4,n),o(S,127,24,12,10,8,_t,N),u(S,116,29,7,_t)),p(x)&&(l(S,169,-8,25,85,87,3157056),o(x*64,167,44,13,52,18,8749972),o(x*55,174,55,12,32,22,Ib),x<0))for(let b=0;b<6;b++){let w=-60+b*12;o(w,182+Math.sin(.4*b)*31,66,14,26,19,10920364),o(w,174+Math.sin(.4*b)*32,74,14,11,11,16314076),o(w,196+Math.sin(.4*b)*28,49,15,16,37,13618385)}if(h(x)){l(x*63,178,0,27,41,111,7762051),o(x*55,174,56,14,26,14,12235690),o(x*29,151,80,55,34,16,857123),o(x*29,147,88,47,24,5,3153199,ni),o(x*29,167,87,57,4,5,_t,N),o(x*27,133,87,44,3,4,_t,N),o(x*57,151,87,4,31,4,12287825,N),o(x*68,152,46,7,7,81,_t,N);for(let b=0;b<3;b++)o(x*(40-b*6),155-b*3,92,7,4,4,11043965);for(let b=0;b<4;b++)o(x*(30-b*7),106-b*3,61,12,12,15,n);o(x*14,119,67,27,8,7,n),o(x*22,115,67,12,7,7,n),o(x*12,191,57,46,27,21,n),o(x*9,144,68,19,7,8,Rt)}v&&(l(x*70,148,0,26,111,129,n),o(x*65,106,13,36,24,112,n),o(x*60,151,63,21,81,18,n),o(x*52,125,68,8,41,11,4665412),o(x*77,162,54,7,94,26,x<0?12071241:3420227),d(x*60,121,78,9,2,_t,9))}if((t==="chief"||m)&&(l(-19,168,-72,80,73,53,n),l(-19,168,-99,62,51,16,4405063),o(-19,165,-106,70,6,9,_t,N),l(-13,227,-1,81,27,106,n),u(-16,165,-114,10,xa)),t==="boss"||m){let x=m?0:-2;for(let S=x;S<3;S++)l(S*23,216-S*4,21,31,28,82,n),o(S*23,206-S*4,64,26,8,9,5914181);if(o(0,154,86,18,5,8,_t,N),m)for(let S=0;S<5;S++)o(0,116+S*24,94,4,11,5,_t,N)}if(_){for(let x=0;x<7;x++){let S=-62+x*20,M=204+14*Math.sin(x*.96);l(S,M,39,27,63,62,n),o(S+4,M-23,70+x*.2,21,28,10,2828601),o(S-6,M+21,65,20,7,13,Ss),o(S,M-39,68,9,15,7,n)}l(-13,233,14,91,26,97,n),l(-29,244,28,61,21,69,2893104),o(39,195,63,28,6,7,6505290);for(let x of xt)for(let S=0;S<3;S++)l(x*(69+S*3),202-S*21,-8-S*10,21,25,75,n)}if(v){l(0,151,-48,164,114,63,n),l(0,99,-51,168,27,60,n),o(0,192,60,115,42,18,n);for(let x=0;x<6;x++)o(-49+x*19,176+Math.sin(x*1.6)*6,67,17,26,12,n);o(-39,199,69,10,30,9,9318472),o(-16,206,67,31,6,8,6175049),o(0,115,67,24,7,5,12262460),o(-78,162,-27,14,86,86,5709880)}})}function ud(e,t,i=0){if(e==="cipher")return Object.hasOwn(Xr,t.roleKey)?t.roleKey:void 0;if(e==="avalon")return oc[t.role]?.key}var hc=[...ld.map((e,t)=>"guest"+t),...Object.keys(yr),...Object.keys(Xr),...Ts.map((e,t)=>"mask"+t)],Db=new Set(hc),hd=new Map;function bn(e){if(!Db.has(e))return null;if(!hd.has(e)){let t=_r(e,i=>{yr[e]?qm(i,e):e.startsWith("guest")?Zm(i,Number(e.slice(5))):e.startsWith("mask")?Km(i,Number(e.slice(4))):Qm(i,e)});hd.set(e,t)}return hd.get(e)}function e0(e){return yr[e]?[.29,.102]:e==="mask2"?[-.65,.12]:e==="mask3"||e==="mask4"?[-.16,.09]:e==="guest5"?[-.54,.12]:e==="double"?[.08,.14]:e==="chief"||e==="insider"?[.21,.12]:[.29,.145]}var Dr=["赤狐","墨猫","雪鸮","灰狼","白兔","夜鸦","棕熊","浣熊","白虎","雄狮"],t0=["新月","金狮","长喙","翠蝶","曜日","丑角","银鸮","蔷薇"],br=[...Dr,...t0],Mn=e=>Number.isInteger(e)&&e>=0&&e<br.length;function _i(e){let t=Mn(e)?e:0,i=t>=Dr.length,r=i?t-Dr.length:t;return{i:t,masked:i,index:r,name:br[t],model:(i?"mask":"guest")+r,chapter:i?2:0,x:r%(i?4:5)*100,y:Math.floor(r/(i?4:5))*(i?133.333333:100),photo:i?"cast-venice.jpg":"guests.jpg"}}function uc(e,t){return!Number.isInteger(t)||t<0?-1:e===0&&t<Dr.length?t:e===2&&t<t0.length?Dr.length+t:-1}var Jt=Math.PI,Vt=2*Jt,Mt=(e=0,t=0,i=0)=>new K(e,t,i),Oi=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),qt=(e,t,i)=>e+(t-e)*i;function Je(e){return e=Oi(e),e*e*(3-2*e)}function Ci(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function hi(e,t){return new Ye(e).multiplyScalar(t)}var i0=new Eo,Ub=new Em(1,0),dd=new Map,r0=Mt(0,1,0);function a0(e,t){return dd.has(e)||dd.set(e,t()),dd.get(e)}var n0=new Ot,Po=Mt(),zb=Mt(),dc=new Ir,ja=new Ye,Nb=new $r,Do=new Ro({vertexColors:!0,flatShading:!0,side:ai});Do.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPatina;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPatina=position;`),e.fragmentShader=`varying vec3 vPatina;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `)};var s0=new ga({vertexColors:!0,side:ai});function Tt(e){let t=[[],[]],i=[[],[]];function r(d,_,v,m,p,h,y){t[d].push(_,v,m),i[d].push(p,h,y)}function a(d,_,v,m,p,h,y,x,S=0,M=!1){let b=+!!M,w=d.attributes.position,A=d.index,T=A?A.count:w.count;typeof S=="number"?dc.setFromAxisAngle(r0,S):S?.isQuaternion?dc.copy(S):dc.setFromEuler(Nb.set(...S)),n0.compose(Po.set(_,v,m),dc,zb.set(p,h,y)),ja.set(x);for(let E=0;E<T;E++)Po.fromBufferAttribute(w,A?A.getX(E):E).applyMatrix4(n0),r(b,Po.x,Po.y,Po.z,ja.r,ja.g,ja.b)}function n(d,_,v=!1){ja.set(_);for(let m=2;m<d.length;m++)for(let p of[d[0],d[m-1],d[m]])r(+v,...p,ja.r,ja.g,ja.b)}function s(d,_,v,m,p,h,y,x=0,S=!1){a(i0,d,_+p*.5,v,m,p,h,y,x,S)}function o(d,_,v,m,p,h,y=12,x=m,S=!1,M=0){let b=x/m,w=a0("d"+y+"_"+b,()=>new xn(b,1,1,y));a(w,d,_+p/2,v,m,p,m,h,M,S)}function l(d,_,v,m,p,h,y,x=0){a(Ub,d,_,v,m,p,h,y,[.13+Math.sin(x*2)*.32,x,.14])}function c(d,_,v,m,p=!1,h=!1){let y=Mt(...d),x=Mt(..._),S=x.clone().sub(y),M=S.length();if(M<1e-4)return;let b=y.lerp(x,.5),w=new Ir().setFromUnitVectors(r0,S.normalize()),A=h?i0:a0("beam",()=>new xn(1,1,1,6));a(A,b.x,b.y,b.z,v,M,v,m,w,p)}function u(d,_,v,m,p,h,y,x,S,M=0){let b=Math.sin(M),w=Math.cos(M);function A(C,L,R){return[[-C,-L],[C,-L],[C,L],[-C,L]].map(([I,D])=>[d+.5*(I*w+D*b),R,v+.5*(D*w-I*b)])}let T=A(m,h,_),E=A(y,x,_+p);for(let C=0;C<4;C++){let L=(C+1)%4;n([T[L],T[C],E[C],E[L]],S)}n(E.slice().reverse(),S)}function f(d=!0){for(let _=0;_<2;_++){if(!t[_].length)continue;let v=new ci;v.setAttribute("position",new jt(t[_],3)),v.setAttribute("color",new jt(i[_],3)),v.computeVertexNormals();let m=new Ht(v,_?s0:Do);m.castShadow=d&&_===0,m.receiveShadow=_===0,e.add(m),t[_].length=i[_].length=0}}return{block:s,drum:o,beam:c,roof:u,stone:l,tri:n,geom:a,flush:f}}function nt(e,t=0,i=0,r=0){let a=new us;return e.add(a),a.position.set(t,i,r),a}var fd=new Map;function o0(e,t,i=1,r=!1){let a=_i(t).model,n=nt(e),s=nt(n),o=.00558;if(!fd.has(a)){let d=Array.from({length:6},()=>({p:[],colors:[],origin:null}));for(let _ of bn(a).faces){if(_.center[1]<-78)continue;let v=_.bone?.[3]||(_.center[1]<-36?_.center[0]<0?4:5:0),m=d[v];m.origin||(m.origin=_.bone?.slice(0,3)||(v>=4?[v===4?-23:23,-27,0]:[0,0,0]));let p=new Ye().setRGB(..._.rgb.map(h=>h/255),Si).multiplyScalar(1.2);for(let h=2;h<_.vertices.length;h++)for(let y of[_.vertices[0],_.vertices[h-1],_.vertices[h]])m.p.push(...y.map((x,S)=>(x-m.origin[S])*o)),m.colors.push(p.r,p.g,p.b)}fd.set(a,d.map(_=>{let v=new ci;return v.setAttribute("position",new jt(_.p,3)),v.setAttribute("color",new jt(_.colors,3)),v.computeVertexNormals(),v.userData.player=!0,{g:v,origin:(_.origin||[0,0,0]).map(m=>m*o)}}))}let l=Do.clone(),c={value:1},u={value:r?1:0};l.onBeforeCompile=d=>{Do.onBeforeCompile(d),d.uniforms.matte=c,d.uniforms.harbourRim=u,d.fragmentShader=`uniform float harbourRim;
`+d.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.-clamp(abs(normal.z),0.,1.),2.);
      float shade=1.-smoothstep(.06,.48,dot(outgoingLight,vec3(.26,.64,.10)));
      outgoingLight+=harbourRim*shade*vec3(.019,.047,.094)*(.15+edge*1.18);
      #include <opaque_fragment>`),d.fragmentShader=`uniform float matte;
`+d.fragmentShader.replace("#include <dithering_fragment>",`
      if(matte<.999&&fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>matte)discard;
      #include <dithering_fragment>`)};let f=fd.get(a).map(({g:d,origin:_})=>{let v=new Ht(d,l);return v.position.set(..._),v.position.y+=.432,v.castShadow=v.receiveShadow=!0,s.add(v),v});return n.scale.setScalar(i),l.userData.matte=c,{root:n,body:s,fade:d=>{c.value=d},head:f[1],left:f[2],right:f[3],footA:f[4],footB:f[5]}}function md(e=!1){let t=new Uint8Array(65536),i=e?[[0,1],[.48,.84],[.86,.26],[1,0]]:[[0,1],[.13,.76],[.38,.21],[.74,.043],[1,0]];for(let a=0;a<128;a++)for(let n=0;n<128;n++){let s=Math.min(1,Math.hypot(n-63.5,a-63.5)/64),o=(n+128*a)*4,l=Math.max(1,i.findIndex(f=>f[0]>=s)),c=i[l-1],u=i[l];t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(255*qt(c[1],u[1],(s-c[0])/(u[0]-c[0])))}let r=new Mm(t,128,128);return r.magFilter=r.minFilter=gr,r.needsUpdate=!0,r}var Es,pd,l0=new $a;function Qt(e,t,i,r,a,n,s=.6){Es||(Es=md());let o=new bm(new Ku({map:Es,color:n,transparent:!0,blending:Yi,depthWrite:!1,opacity:s,fog:!1}));return o.position.set(t,i,r),o.scale.set(a,a,1),e.add(o),o}function Ti(e,t,i,r,a,n,s,o=.54,l=!1){Es||(Es=md()),pd||(pd=md(!0));let c=new ga({map:l?pd:Es,color:s,transparent:!0,blending:l?Ha:Yi,depthWrite:!1,opacity:o}),u=new Ht(l0,c);return u.rotation.x=-Jt/2,u.scale.set(a,n,1),u.position.set(t,i,r),e.add(u),u}function qa(e,t,i,r,a,n=.6,s=16761968,o=!0){let l=n;o&&(t.drum(i,r,a,.18*l,.18*l,3747640,6,.13*l),t.drum(i,r+.16*l,a,.064*l,1.16*l,4665913,6),r+=l*1.27),t.block(i,r,a,l*.3,.09*l,l*.3,4992032),t.block(i,r+.09*l,a,l*.22,.36*l,l*.22,s,0,!0);for(let u of[-1,1])t.block(i+.12*l*u,r+.04*l,a+.09*l,.025*l,.41*l,.03*l,6829354);return t.roof(i,r+.45*l,a,.39*l,.18*l,.39*l,.09*l,.09*l,11037490),t.drum(i,r+.59*l,a,.031*l,.09*l,16760158,6),Qt(e,i,r+.24*l,a+.14*l,2.3*l,s,.84)}function As(e,t,i,r,a=-.63,n=-11,s=!1,o=!1){let l=o,c=l?125:70,u=new $a(110,c,8,14);u.rotateX(-Jt*.5);let f={time:{value:0},storm:{value:s?1:0},deep:{value:l?1:0},poolMoon:{value:new kt},flash:{value:0},dark:{value:new Ye(t)},foam:{value:new Ye(i)},spec:{value:new Ye(r)}},d=new wi({transparent:!0,depthWrite:!0,uniforms:f,vertexShader:`
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,fragmentShader:`
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${Bm}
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
  `}),_=new Ht(u,d);return _.position.set(0,a,l?-4.2:n+35),_.renderOrder=-1,e.add(_),(v,m=0,p=null)=>{f.time.value=v,f.flash.value=m;let h=l&&p?Vm(p.eye,p.w,p.h,p.header,a,p.shot):null;f.poolMoon.value.set(h?.x||0,h?.z||0,h?.r||1,h?.energy||0)}}function gd(e,t,i,r,a,n=.9,s=.42,o=1){let l=new $a(n,s,9,3);l.translate(n*.5,-s*.5,0);let c=new Ht(l,new Ro({color:a,side:ai}));e.add(c),c.position.set(t,i,r),c.scale.x=o;let u=l.attributes.position,f=u.array.slice();return d=>{for(let _=0;_<u.count;_++){let v=f[_*3],m=v/n;u.setY(_,f[_*3+1]+m*.063*Math.sin(4*m+d*1.85)),u.setZ(_,.128*m*Math.cos(6*m+d*2.32+v+r))}u.needsUpdate=!0}}function Rs(e,t,i,r,a,n,s,o,l=15){for(let c=0;c<l;c++){let u=c*Jt/l,f=(c+1)*Jt/l,d=(p,h,y)=>[t+Math.cos(p)*h,i+Math.sin(p)*h,r+y*s/2],_=d(f,a+n,1),v=d(u,a+n,1),m=hi(o,.84+c*17%5*.047);e.tri([d(u,a,1),v,_,d(f,a,1)],m),e.tri([d(u,a,-1),d(u,a,1),d(f,a,1),d(f,a,-1)],m),e.tri([v,d(u,a+n,-1),d(f,a+n,-1),_],m)}}function vd(e){e.traverse(t=>{!t.isMesh&&!t.isSprite&&!t.isLineSegments||(!t.isSprite&&t.geometry!==l0&&!t.geometry.userData.player&&t.geometry.dispose(),t.material!==Do&&t.material!==s0&&t.material.dispose())}),e.removeFromParent()}function xd(){let e=null;return function(i,r,a,n,s){if(r&&a){(!e||e.target!==a||e.exit!=null)&&(e={target:a,start:i,power:0});let o=i-e.start,l=s?1.92:3.03,c=s?.11:.34,u=n?1:Je((o-c)/.47),f=n?1:Je((o-c*.45)/.38)*(1-Je((o-l)/.73));e.power=f,e.front=u}else e&&(e.exit==null&&(e.exit=i,e.strength=e.power),e.power=e.strength*(1-Je((i-e.exit)/.31)),e.power<.001&&(e=null));return!e||e.power<=0?null:{point:e.target,power:e.power,front:e.front,fixed:s}}}var c0=`
uniform mat4 worldFromClip;
uniform float fixedSpot;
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
  float y=axial.y-.142;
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
`;function h0(e,t,i,r,a){if(!i?.power)return;let n=i.point.clone().project(t),s=i.point.clone().add(Mt(0,2.15,0)).project(t),o=(n.x+1)*r/2,l=(1-n.y)*a/2,c=Math.max(6,(s.y-n.y)*a*.269),u=i.power;e.save(),e.scale(1,1.22);let f=e.createRadialGradient(o,(l-.76*c)/1.22,c*.31,o,(l-.76*c)/1.22,c*1.43);f.addColorStop(0,"rgba(20,22,37,0)"),f.addColorStop(.5,"rgba(20,22,37,.09)"),f.addColorStop(1,"rgba(3,8,24,.69)"),e.globalAlpha=u,e.fillStyle=f,e.fillRect(0,0,r,a),e.restore(),e.save();let d=i.fixed?Math.max(0,l-c*3.8):0,_=d+(l-d)*i.front,v=e.createLinearGradient(0,d,0,Math.max(d+1,_));v.addColorStop(0,i.fixed?"rgba(255,242,201,0)":"rgba(255,242,201,.43)"),i.fixed&&v.addColorStop(.42,"rgba(255,242,201,.17)"),v.addColorStop(1,"rgba(255,224,159,.024)"),e.globalAlpha=u,e.fillStyle=v,e.beginPath(),e.moveTo(o-.17*c,d),e.lineTo(o+.17*c,d),e.lineTo(o+.9*c,_),e.lineTo(o-.9*c,_),e.closePath(),e.fill(),e.globalAlpha=u*(i.fixed?1:i.front),e.beginPath(),e.ellipse(o,l,c,.31*c,0,0,2*Math.PI),e.fillStyle="rgba(255,221,142,.31)",e.fill(),e.restore()}function u0(e){let t=new tc(2,2,fa),i=new pa(2,2,{depthTexture:t,depthBuffer:!0});i.texture.colorSpace=Si;let r=new Ql,a=new ys(-1,1,1,-1,0,1),n={shaft:{value:new kt},worldFromClip:{value:new Ot},fixedSpot:{value:0},depthTerms:{value:new kt},tex:{value:i.texture},depth:{value:t},metre:{value:new lt(.05,.05)},flash:{value:0},shade:{value:0},phase:{value:0},focusAmount:{value:0},sun:{value:new lt(.78,.9)}},s=new wi({depthWrite:!1,depthTest:!1,uniforms:n,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,depth;uniform vec4 depthTerms;varying vec2 v;uniform vec2 metre,sun;uniform float shade,phase,focusAmount,flash;
    ${c0}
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
    }`}),o=new Ht(new $a(2,2),s);o.frustumCulled=!1,r.add(o);function l(c,u,f,d,_,v,m=0){n.flash.value=m,n.focusAmount.value=v||0,_?(n.fixedSpot.value=_.fixed?1:0,n.worldFromClip.value.multiplyMatrices(u.matrixWorld,u.projectionMatrixInverse),n.shaft.value.set(_.point.x,_.point.z,_.power,_.front)):n.shaft.value.set(0,0,0,0);let p=e.domElement;(p.width!==i.width||p.height!==i.height)&&i.setSize(p.width,p.height);let h=u.projectionMatrix.elements;n.depthTerms.value.set(h[10],h[14],h[11],h[15]),n.metre.value.set(u.zoom/(u.right-u.left),u.zoom/(u.top-u.bottom)),n.shade.value=f,n.phase.value=d,n.sun.value.set(f===0?.26:.65,.86),e.setRenderTarget(i),e.render(c,u),e.setRenderTarget(null),e.render(r,a)}return l.dispose=()=>{i.dispose(),s.dispose(),o.geometry.dispose()},l}var Uo=e=>Math.max(0,Math.min(1,e)),_d=Uint8Array.from({length:1025},(e,t)=>Math.round(255*Math.pow(t/1024,1/2.23)));function d0(e,t,i){return 255<<24|_d[Math.floor(1024*Uo(i))]<<16|_d[Math.floor(1024*Uo(t))]<<8|_d[Math.floor(1024*Uo(e))]}var kb=[["#232542","#ce8a74","#234655"],["#071d36","#24696e","#052e42"],["#050b1c","#15304f","#193955"]];function f0(e){let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0}),i,r,a,n,s,o,l,c=new Ot,u=new Ot,f=new Ao,d=new dt,_=new K,v=new K,m=new K,p=1,h,y,x={domElement:e,shadowMap:{},setClearColor(){},setPixelRatio(L){p=L},setSize(L,R){let I=Math.min(p,847/Math.max(L,R),Math.sqrt(34e4/(L*R)));e.width=i=Math.max(1,Math.round(L*I)),e.height=r=Math.max(1,Math.round(R*I)),a=new Float32Array(i*r),o=new Uint8Array(i*r),h=null}},S=new Float32Array(9);function M(L,R,I){let D=L[0],P=L[1],F=L[3],V=L[4],j=L[6],Q=L[7],ne=Math.max(0,Math.ceil(Math.min(D,F,j))),le=Math.min(i-1,Math.floor(Math.max(D,F,j))),se=Math.max(0,Math.ceil(Math.min(P,V,Q))),de=Math.min(r-1,Math.floor(Math.max(P,V,Q)));if(ne>le||se>de)return;let O=F-D,G=V-P,$=j-D,B=Q-P,W=O*B-G*$;if(Math.abs(W)<.005)return;let te=B/W,ae=-$/W,k=-G/W,Se=O/W,Ee=L[2],Le=L[5]-Ee,we=L[8]-Ee;for(let ge=se;ge<=de;ge++){let Ce=(ne-D)*te+(ge-P)*ae,Fe=(ne-D)*k+(ge-P)*Se,bt=ge*i+ne;for(let Lt=ne;Lt<=le;Lt++,Ce+=te,Fe+=k,bt++){if(Ce<-2e-4||Fe<-2e-4||Ce+Fe>1.0002)continue;let yt=Ee+Ce*Le+Fe*we;yt>a[bt]||yt<-1||(a[bt]=yt,n[bt]=R,o[bt]=I)}}}function b(L,R){let I=L.material,D=L.geometry,P=I.uniforms;if(!I.visible||I.opacity===0||L.isSprite||P?.slope||P?.power||I.map||L.frustumCulled&&!f.intersectsObject(L))return;let F=P?.foam;F&&(l=P?.poolMoon?.value);let V=D.attributes.position.array,j=D.attributes.normal?.array,Q=D.attributes.color?.array;if(!Q&&!F)return;let ne=d.getNormalMatrix(L.matrixWorld).elements,le=u.multiplyMatrices(c,L.matrixWorld).elements,se=D.index?.array,de=Math.min(D.drawRange.count,se?se.length:V.length/3),O=I.isMeshBasicMaterial;for(let G=0;G<de;G+=3){let $=se?se[G]*3:G*3,B=!0;for(let we=0;we<3;we++){let ge=se?se[G+we]*3:$+we*3,Ce=V[ge],Fe=V[ge+1],bt=V[ge+2],Lt=Ce*le[3]+Fe*le[7]+bt*le[11]+le[15];if(Lt<.015){B=!1;break}S[we*3]=(1+(le[0]*Ce+le[4]*Fe+le[8]*bt+le[12])/Lt)*i*.5,S[we*3+1]=(1-(le[1]*Ce+le[5]*Fe+le[9]*bt+le[13])/Lt)*r*.5,S[we*3+2]=(le[2]*Ce+le[6]*Fe+le[10]*bt+le[14])/Lt}if(!B)continue;if(F){M(S,R===0?4285026585:R===1?4283646227:4282855964,1);continue}if(S[0]<0&&S[3]<0&&S[6]<0||S[0]>i&&S[3]>i&&S[6]>i)continue;let W=j[$],te=j[$+1],ae=j[$+2],k=W*ne[0]+te*ne[3]+ae*ne[6],Se=W*ne[1]+te*ne[4]+ae*ne[7],Ee=W*ne[2]+te*ne[5]+ae*ne[8],Le=O?1:.485+.49*Math.max(0,(-.55*k+.77*Se+.31*Ee)/Math.max(1e-4,Math.hypot(k,Se,Ee)));M(S,d0(Q[$]*Le+.01,Q[$+1]*Le+.012,Q[$+2]*Le+.026),0)}}function w(L,R){if(!L.isSprite&&!L.material?.map||(L.getWorldPosition(m),v.copy(m).project(R),Math.abs(v.x)>1.05||Math.abs(v.y)>1.05||v.z>1||v.z<-1))return;let I=(v.x+1)*i/2,D=(1-v.y)*r/2,P=L.material.opacity;if(P<.016||L.isSprite&&v.z>a[Math.floor(D)*i+Math.floor(I)]+.009)return;let F=m.clone().add(_).project(R),j=Math.hypot(F.x-v.x,(F.y-v.y)*r/i)*i*.5*L.scale.x*.5;if(j<.3||j>i)return;let Q=L.material.blending===Yi,ne="#"+L.material.color.getHexString();t.save(),t.translate(I,D),t.scale(1,L.isSprite?1:.54),t.globalCompositeOperation=Q?"lighter":"multiply",t.globalAlpha=Uo(P*(Q?.38:.72));let le=t.createRadialGradient(0,0,0,0,0,j);le.addColorStop(0,ne),le.addColorStop(.34,ne+"55"),le.addColorStop(1,ne+"00"),t.fillStyle=le,t.fillRect(-j,-j,j*2,j*2),t.restore()}function A(L){let R=(se,de)=>{let O=v.set(se,-.54,de).applyMatrix4(c);return{x:(O.x+1)*i/2,y:(1-O.y)*r/2}};if(!l||l.w<.03)return;let I=R(l.x,l.y),D=R(l.x+l.z,l.y),P=R(l.x,l.y+l.z/.81),F=D.x-I.x,V=D.y-I.y,j=P.x-I.x,Q=P.y-I.y,ne=F*Q-V*j;if(Math.abs(ne)<1)return;let le=Math.ceil(Math.max(Math.hypot(F,V),Math.hypot(j,Q))*1.5);for(let se=Math.max(0,Math.floor(I.y-le));se<Math.min(r,I.y+le);se++){let de=.093*Math.sin(se*.65+1.65*L);for(let O=Math.max(0,Math.floor(I.x-le));O<Math.min(i,I.x+le);O++){let G=se*i+O;if(!o[G])continue;let $=O-I.x,B=se-I.y,W=($*Q-B*j)/ne+de,te=(B*F-$*V)/ne;if(W*W+te*te<1){let ae=(.59+.32*Math.sin(se*1.75+L))*l.w;n[G]=d0(ae*(.37+de-te*.092),ae*(.62+.81*de),ae*(.57+.53*de))}}}}function T(L){if(!L.isLineSegments||!L.material.opacity)return;let R=L.geometry.attributes.position,I=u.multiplyMatrices(c,L.matrixWorld).elements,D=R.count<200;t.save(),t.globalAlpha=L.material.opacity*(D?.86:.41),t.strokeStyle=D?"#deebff":"#85aadb",t.lineWidth=D?1.42:.84,t.beginPath();for(let P=0;P<R.count;P+=D?2:4){let F=V=>{let j=R.getX(V),Q=R.getY(V),ne=R.getZ(V),le=j*I[3]+Q*I[7]+ne*I[11]+I[15];if(le<=0)return!1;let se=(1+(I[0]*j+I[4]*Q+I[8]*ne+I[12])/le)*i*.5,de=(1-(I[1]*j+I[5]*Q+I[9]*ne+I[13])/le)*r*.5;if(V===P){if(se<0||de<0||se>=i||de>=r||(j*I[2]+Q*I[6]+ne*I[10]+I[14])/le>a[Math.floor(de)*i+Math.floor(se)])return!1;t.moveTo(se,de)}else t.lineTo(se,de);return!0};F(P)&&F(P+1)}t.stroke(),t.restore()}function E(L){let R=L.material?.uniforms,I=L.geometry?.parameters;if(!L.isMesh||!R?.power||!I?.radiusBottom||R.power.value<.015)return;let D=(O,G)=>{let $=v.set(0,O,0).applyMatrix4(L.matrixWorld),B=$.clone().applyMatrix4(c),W=$.addScaledVector(_,G).applyMatrix4(c);return{x:(1+B.x)*i*.5,y:(1-B.y)*r*.5,r:Math.max(1,Math.abs(W.x-B.x)*i*.5)}},P=D(.5,I.radiusTop),F=D(-.5,I.radiusBottom),V=F.x-P.x,j=F.y-P.y,Q=Math.hypot(V,j);if(Q<2)return;let ne=-j/Q,le=V/Q,se=I.radiusBottom<1?"156,211,255":"255,211,136",de=t.createLinearGradient(P.x,P.y,F.x,F.y);de.addColorStop(0,"rgba("+se+",.82)"),de.addColorStop(.84,"rgba("+se+",.24)"),de.addColorStop(1,"rgba("+se+",.08)"),t.save(),t.globalAlpha=Uo(R.power.value),t.globalCompositeOperation="lighter",t.fillStyle=de,t.beginPath(),t.moveTo(P.x+ne*P.r,P.y+le*P.r),t.lineTo(F.x+ne*F.r,F.y+le*F.r),t.lineTo(F.x-ne*F.r,F.y-le*F.r),t.lineTo(P.x-ne*P.r,P.y-le*P.r),t.closePath(),t.fill(),t.restore()}function C(L,R,I,D,P,F,V=0){if(!h||y!==I){let j=t.createLinearGradient(0,0,0,r);kb[I].forEach((Q,ne)=>j.addColorStop(ne*.445,Q)),t.fillStyle=j,t.fillRect(0,0,i,r),s=t.getImageData(0,0,i,r),n=new Uint32Array(s.data.buffer),h=n.slice(),y=I}n.set(h),a.fill(2),o.fill(0),L.updateMatrixWorld(!0),c.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),f.setFromProjectionMatrix(c),_.setFromMatrixColumn(R.matrixWorld,0).normalize(),L.traverseVisible(j=>{j.isMesh&&b(j,I)});for(let j=1;j<r;j+=2){let Q=1.7*D+j*.411;for(let ne=Math.abs(Math.floor(Math.sin(Q)*34));ne<i;ne+=61){let le=j*i+ne;o[le]&&(n[le]=4287788368),o[le+1]&&(n[le+1]=4287788368)}}I===1&&A(D),t.putImageData(s,0,0),L.traverseVisible(j=>{(j.isMesh||j.isSprite)&&w(j,R)}),I===2&&(L.traverseVisible(E),L.traverseVisible(T),V>0&&(t.fillStyle="rgba(115,167,245,"+V*.29+")",t.fillRect(0,0,i,r))),h0(t,R,P,i,r)}return[x,C]}function Sn(e,t=""){if(!e?.seats||e.phase==="settlement")return[];let i=e.seats,r=e.duel,a=[];for(let n=0;n<i.length;n++){let s=i[n];if(s.out||!s.id)continue;let o=r?.from===s.id,l=o?r.to:s.markId;if(!l||l===s.id)continue;let c=i.findIndex(_=>_.id===l&&!_.out);if(c<0)continue;let u=t===s.id,f=t===l,d=n+1+" 号指向 "+(c+1)+" 号";a.push({from:n+1,to:c+1,live:o,mine:u,incoming:f,label:d,priority:o?0:u?1:f?2:s.id===e.actorId?3:4})}return a.sort((n,s)=>n.priority-s.priority||n.from-s.from)}function p0(e,t,i,r){if(!["take","aim","fire"].includes(i)||!e?.seats)return null;let a=e.seats.findIndex(c=>c.id===t&&!c.out)+1,n=e.seats.findIndex(c=>c.id===r&&!c.out)+1;if(!a||!n||a===n)return null;let s=Sn(e,t).find(c=>c.mine)?.to||0,o=s===n,l=i==="fire"?"发起对峙":i==="take"?"拿牌并指向":o?"保持指向":"改指";return{from:a,to:n,before:s,verb:l,caption:i==="fire"?"本次对峙":i==="take"?"即将指向":o?"保持原指向":"即将改指",confirm:l+" "+n+" 号",text:a+" 号 → "+n+" 号"}}function zo(e){return!Array.isArray(e)||e.length!==3||!e.every(t=>["loyal","crooked","chief","boss"].includes(t))?"":e.includes("boss")?e.includes("chief")?"":"blocked":e.includes("chief")||e.filter(t=>t==="loyal").length>=2?"clear":"blocked"}function m0(e){let t=e.game,i=t?e.players.length:e.capacity,r=s=>s?e.players.findIndex(o=>o.id===s)+1:0,a=s=>(s||[]).reduce((o,l)=>l>0&&l<=i?o|1<<l-1:o,0),n={n:i,round:t?.round||0,sequence:t?.phaseSeq||0};if(!t)return{...n,done:a(e.players.map((s,o)=>s.ready?o+1:0))};if(t.gameType==="undercover"){let s=t.lastVote,o=t.eliminated||[],l=s&&!s.tied&&r(s.eliminatedId);return{...n,done:a(t.spokenNumbers),out:a(o.map(c=>r(c.playerId))),shut:a(o.filter(c=>c.alignment==="undercover").map(c=>r(c.playerId))),event:t.voteResults?.length||0,spot:l||0,verdict:l&&s.eliminatedAlignment==="undercover"?"caught":l&&s.eliminatedAlignment==="civilian"?"miss":s?.tied?"tie":""}}if(t.gameType==="avalon"){let s=a(t.speechNumbers),o=r(t.captainId),c=["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?(t.selectedIds||[]).map(r).filter(Boolean):[],u=t.phase==="speech"?r(t.currentSpeakerId):0;if(!e.settings?.speechMode&&t.phase==="speech"&&t.speechDoneCount<i&&o)for(let f=0;f<i;f++){let d=(o-1+f)%i;if(!(s&1<<d)){u=d+1;break}}return{...n,done:s,lead:u,team:c,captain:o,event:t.missionResults?.length||0,verdict:t.missionResults?.length?t.missionResults[t.missionResults.length-1].success?"won":"lost":""}}if(t.gameType==="cipher"){let s=t.events?.[t.events.length-1],o=a(t.seats.filter(f=>f.locked).map(f=>r(f.id))),l=a(t.seats.filter(f=>f.out).map(f=>r(f.id))),c=f=>t.phase==="settlement"&&!f.out&&!f.wounded?"":zo(f.face),u=f=>a(t.seats.filter(d=>c(d)===f).map(d=>r(d.id)));return{...n,done:o,out:l,shut:u("blocked"),clear:u("clear"),event:s?.number||0,recent:(t.events||[]).slice(-8).map(f=>[f.number,r(f.by)]),passed:a(t.duel?.passed?.map(r))}}return n}var g0=["avalon","undercover","cipher"];function Fb(e,t){let i=t?3.78:5.25,r=t?3.38:5.84,a=t?2.34:3.46,n=[{x:-i,z:-2.39},{x:i,z:-2.42}],s=(u,f)=>[{x:-u,z:f+.05},{x:u,z:f+.17}],o=(u,f,d=.4)=>[{x:-u,z:f+.08},{x:0,z:f+d},{x:u,z:f+.05}],l=t?8.13:7.39;return{5:[...o(r*.83,1.86,1.26),...s(a,l-.45)],6:[...n,...s(r*.81,2.39),...s(a,l-.48)],7:[...n,...o(r,2.52,-1.21),...s(a,l-.34)],8:[...n,...o(r,1.44,.49),...o(r*.82,l-.42,.58)],9:[...n,...s(a,1.02),...o(r,4.15,.13),...s(a,l)],10:[...n,...o(r,1.25,.39),...s(t?1.78:2.93,4.39),...o(r,l,.33)]}[e]}function Ob(e,t,i){let r=Math.ceil(e/2),a=e-r;return Array.from({length:e},(n,s)=>{let o=s<r?-1:1,l=s<r?s:e-1-s,c=o<0?r:a,u=c===1?3:c===2?[-.04,5.22][l]:c===3?[-.87,2.94,6.63][l]:[-1.66,1.29,4.35,7.28][l];return{x:o*((t?i===1?2.36:2.85:i===1?3.64:4.63)+(i===1?l%2?.28:-.25:-.24*Math.sin(l*2.12))),z:u*(t?1.128:1.037),side:o}})}function v0(e,t,i){return e===0?Fb(t,i):Ob(t,i,e)}function x0(e,t){let i=e>=4?t?1.24:1.57:t?1.5:1.65;return Array.from({length:e},(r,a)=>{let n=a-(e-1)*.5;return{x:n*i,z:-2.55+Math.abs(n)*(e>=4?.21:.12)}})}var yd=(e,t)=>(e.z<0?2:1)*e.x-(t.z<0?2:1)*t.x,bd=e=>e<0?.165+Math.min(3.4,-e)*.074:.154,_0=(e,t,i)=>i?t>8?.89:.965:e===0?1.12:1.019;function y0(e,t){let i=t<670,r=e/t<.815;return e/t>=.815&&e/t<1.22?Math.min(e/18,t/19.85):Math.min(e/(r?10.15:19.8),t/(r?i?25.3:23.35:i?21.3:20.1))}function fc(e,t=""){let i=e.game,r=e.settings.gameType,a=g0.indexOf(r),n=i?e.players.length:e.capacity,s=M=>M?e.players.findIndex(b=>b.id===M):-1,o=i?.phase||"waiting",l=M=>i?.seats?.[M],c=o==="speech"||o==="speaking"||o==="discussion",u=c?(i.spokenNumbers||i.speechNumbers||[]).map(M=>M-1):[],f=a===0&&["speech","vote","vote_result","mission","mission_result"].includes(o)?(i.selectedIds||[]).map(s).filter(M=>M>=0):[],d=o==="round_result"||o==="settlement",v=(a===1&&i?i.eliminated||[]:[]).filter(M=>M.alignment==="undercover").map(M=>s(M.playerId)),m=i?c?s(i.currentSpeakerId):a===2&&o!=="brief"?s(i.keeperId||i.actorId):a===0&&o==="select"?s(i.captainId):-1:-1,p=u.slice(),h=Array.from({length:n},(M,b)=>{let w=e.players[b],A=l(b);if(!w)return{name:"空位",avatar:-1,tag:"",out:!1};let T=!!A?.out||!!i?.aliveIds&&!i.aliveIds.includes(w.id);(i?o==="brief"&&A?.locked:w.ready)&&p.push(b);let C=w.disconnected?"离线":i?T?"出局":w.id===i.captainId&&o!=="assassination"?"队长":A?.wounded?"受伤":i.nextId===w.id?"下位":o==="vote"&&i.ballot>1&&i.eligibleVoteIds?.includes(w.id)?"候选":"":w.isHost?"房主":w.bot?"桌友":w.ready?"就绪":"",L=A&&o!=="settlement"?A.face.map(R=>({chief:"探",boss:"主",loyal:"忠",crooked:"变"})[R]||""):[];return{name:w.nickname,avatar:Mn(w.avatar)?w.avatar:0,tag:C,out:T,me:w.id===t,face:L.some(Boolean)?L:[],confirmed:L.length?zo(A.face):""}}),y=Sn(i).map(M=>({from:M.from-1,to:M.to-1})).sort((M,b)=>M.from-b.from),x=a===2&&i?.events?.[i.events.length-1],S=a===1&&d&&!i.lastVote?.tied?s(i.lastVote?.eliminatedId):-1;return{id:a,n,phase:o,round:i?.round||0,seq:i?.phaseSeq||0,ordered:e.settings.speechMode==="ordered"||!e.settings.speechMode&&a===1,seats:h,team:f,done:p,caught:v,focus:m,route:y,result:S,verdict:S>=0?v.includes(S)?"caught":"miss":o==="mission_result"?i.lastMission?.success?"win":"lose":"",departure:a===0&&(o==="mission"||o==="mission_result"||o==="vote_result"&&i.lastVote?.approved===!0),action:x?{no:x.number,kind:x.code,by:s(x.by)}:null,duel:o==="duel"?[s(i.duel.from),s(i.duel.to)]:null,total:i?.missionSubmittedCount&&o==="mission"?i.missionSubmittedCount:o==="vote"&&i.voteSubmittedCount||0}}function b0(e,t,i=0){let r=Array.from({length:t},(a,n)=>({id:String(n+1),nickname:n?"桌友":"本人",avatar:n?(i+n)%10:i}));return fc({capacity:t,settings:{gameType:e},players:r})}function M0(e,t,i){return["team","vote","target"].includes(i)?(t?.players||[]).map(r=>e.players.findIndex(a=>a.id===r)).filter(r=>r>=0):[]}function pc(e){return e.verdict?e.verdict:e.departure?"ready":["speech","speaking","discussion"].includes(e.phase)?"speak":e.phase==="vote"?"ballot":e.duel?"armed":e.phase}var Hb=["#ffd579","#91f0d9","#ffb180"],Cs=(e,t,i)=>Math.max(t,Math.min(i,e));function w0(e,t,i){let r=null,a=1/0;for(let n of e){if(!n||!n.visible)continue;if(t>=n.left-2&&t<=n.right+2&&i>=n.top-3&&i<=n.bottom+3)return{index:n.i,label:!0};if(t<n.x||i<n.y||t>n.x+n.w||i>n.y+n.h)continue;let s=Math.abs((t-n.cx)/(n.w/2))+Math.abs((i-n.cy)/(n.h/2));s<a&&(a=s,r={index:n.i,label:!1})}return r}function S0(e,t,i,r,a,n){e.beginPath(),e.moveTo(t+n,i),e.lineTo(t+r-n,i),e.quadraticCurveTo(t+r,i,t+r,i+n),e.lineTo(t+r,i+a-n),e.quadraticCurveTo(t+r,i+a,t+r-n,i+a),e.lineTo(t+n,i+a),e.quadraticCurveTo(t,i+a,t,i+a-n),e.lineTo(t,i+n),e.quadraticCurveTo(t,i,t+n,i),e.closePath()}function T0(){let e=new Map;function t(a,n,s){let o=s+"-"+n;return e.has(o)||(e.size>280&&e.clear(),e.set(o,Math.ceil(a.measureText(n).width))),e.get(o)}function i(a,n,s,o,l,c){let{w:u,h:f,bottom:d,head:_,scale:v,zoom:m,narrow:p,id:h}=c,{foot:y,tip:x,down:S,alpha:M,close:b,hidden:w,compact:A,walk:T}=l,E=s.seats[n],C=E.avatar<0,L=Cs(y.y-x.y,20,f*.6),R=d-_<315||p&&(f<700&&s.n>=7||u<368),I=b?14:R?10.5:p?11.6:u<700?11.5:13,D=Math.round(I*1.81),P=h?Math.sign(y.x-u/2):0,F=C?"":o.picked||o.team&&s.phase!=="speech"||o.done?"✓":E.me?"我":"",V=C?"":E.tag==="队长"?"队长":E.out?"出局":E.tag,j=!!E.face?.length,Q=V==="桌友"?"":V==="下位"?"下位":V,ne=A&&!b?Math.max(25,v*1.15):R?Math.min(u*.245,73):p?Math.min(u*.265,96):Math.min(u*.16,116),le=A&&v<44&&!b,se=le?"":Array.from(E.name||"").slice(0,p?3:5).join(""),de=String(n+1),O=le?"":Q||(E.me&&F==="✓"?"我✓":F);a.font="bold "+I+"px sans-serif";let G=Math.max(37,Math.min(L*.83,106)),$=t(a,de,I)+t(a,O,I)+14+(O?4:0);for(;se&&t(a,se,I)+$>ne;)se=Array.from(se).slice(0,-1).join("");let B=Math.max(25,$+t(a,se,I)-(se?0:4)),W=Cs(L*.48,15,u*.3)+4,te=y.x+P*(W+B*.5),ae=te>B/2+3&&te+B/2<u-3,k=P&&!b&&m<.28&&ae&&(R||!p||S||s.route.length||j||s.n>=7),Se=j?10:0,Ee=B/2,Le=C?y.y-L*.43:y.y+3;k?Le=y.y-L*.41-D/2:S&&x.y>_+D+Se+8&&(Le=x.y-D-Se-5);let we=(k?te:y.x)-Ee,ge=Math.round(Cs(Le,_+1,d-D-Se-2)),Ce=Math.round(Cs(we,2,u-B-2)),Fe=M>.04&&!w&&!T&&x.y>_-9&&y.y<d+1&&y.x>8&&y.x<u-8&&(!b||Math.abs(we-Ce)<4);return{i:n,visible:Fe,left:Ce,right:Ce+B,top:ge,bottom:ge+D+Se,width:B,height:D,x:y.x-G*.5,y:x.y-4,w:G,h:L+8,cx:y.x,cy:y.y-L*.5,size:I,number:de,nick:se,suffix:O,seat:E,mark:o,alpha:M,empty:C,files:j,accent:Hb[h]}}function r(a,n,s){if(!n.visible)return;let{left:o,top:l,width:c,height:u,mark:f,seat:d,size:_,accent:v}=n;a.save(),a.globalAlpha=n.alpha*(f.dim?.62:1)*(f.focus?1:1-.64*s),a.font="bold "+_+"px sans-serif",a.textBaseline="middle",a.textAlign="left";let m=(f.picked||f.focus||f.team)&&!d.out,p=d.me||f.done||f.candidate||f.team;S0(a,o+.5,l+.5,c-1,u-1,Math.min(7,u*.32)),a.fillStyle=m?v:d.out?"rgba(13,21,36,.82)":"rgba(8,16,32,.93)",a.fill(),a.lineWidth=p?1.3:.83,a.strokeStyle=m?"#ffeac5":p?v:"rgba(229,211,184,.56)",(n.empty||f.candidate)&&a.setLineDash([3,2]),a.stroke(),a.setLineDash([]);let h=l+u*.53,y=Math.round(h),x=m?"#171927":d.out?"#bac7d2":"#fffbef",S=m?"#292132":f.done?"#96f1d5":v;if(a.fillStyle=S,a.fillText(n.number,o+5,y),n.nick&&(a.fillStyle=x,a.fillText(n.nick,o+9+t(a,n.number,_),y)),n.suffix&&(a.textAlign="right",a.fillStyle=d.confirmed==="blocked"||d.wounded?"#ffb29b":S,a.fillText(n.suffix,o+c-5,y)),n.files){a.textAlign="center",a.font="bold 9px sans-serif";let M=o+c/2,b=l+u+4;for(let w=0;w<3;w++){let A=d.face[w];a.fillStyle=A==="主"||A==="变"?"#fba88e":A?"#94edd9":"#243345",S0(a,M+(w-1)*14-6,b-5,12,11,2),a.fill(),a.fillStyle=A?"#0b1826":"#a0b6c7",a.fillText(A||"·",M+(w-1)*14,b+.5)}}a.restore()}return{block:i,draw:r}}function E0(e,t,i,r){let a=e.filter(l=>l&&!l.empty),n=[],s=(l,c)=>Math.max(0,Math.min(l.right,c.right)-Math.max(l.left,c.left))*Math.max(0,Math.min(l.bottom,c.bottom)-Math.max(l.top,c.top)),o=a.map(l=>{let c=(l.h-8)*.29+1;return{left:l.cx-c,right:l.cx+c,top:l.y+2,bottom:l.y+l.h-2}});for(let l of e){if(!l||!l.visible)continue;let c=l.bottom-l.top,u=l.cx>t/2?1:-1,f=l.y+l.h-4,d=l.y+4,_=(l.h-8)*.32+3,v,m=1/0;for(let p of[l.width,Math.min(l.width,Math.ceil(l.size*(l.suffix?4:2.5)+7)),27]){let h=_+p/2,y=[[l.left+l.width/2,l.top],[l.cx,f+3],[l.cx+u*h,l.cy-c/2],[l.cx-u*h,l.cy-c/2],[l.cx,d-c-3],[l.cx+u*h,f-c],[l.cx-u*h,f-c],[l.cx+u*h,d],[l.cx-u*h,d],[l.cx+p*.28,f+3],[l.cx-p*.28,f+3]];for(let[x,S]of y){let M=Cs(Math.round(x-p*.5),2,t-p-2),b=Cs(Math.round(S),Math.ceil(i+1),Math.floor(r-c-2)),w={left:M,top:b,right:M+p,bottom:b+c,width:p},A=0;for(let T of o)A+=s(w,T)*3;for(let T of n)A+=s(w,T)*2;if(A<m&&(v=w,m=A),!m)break}if(!m)break}v.width<l.width&&(l.nick="",v.width===27&&(l.suffix="")),Object.assign(l,v),n.push({left:l.left-2,right:l.right+2,top:l.top-2,bottom:l.bottom+2})}}function Vb(e){if(e<0||e>=1.39)return null;let t=Je(e/.296)*(1-Je((e-.924)/.466)),i=Je((e-.101)/.307)*(1-Je((e-.804)/.391)),r=Je((e-.301)/.59)*Math.PI*2.8;return{look:t,arm:i,bend:i*(2.261+.238*Math.sin(r-.66)),nod:t*(.049*Math.sin((e-.095)*6.4)),turn:i*(.29+.113*Math.cos(r))}}function A0(e,t,i,r){let a=Vb(i-e.hello);if(!a)return;let n=e.root.position,s=t.tx-n.x+t.depth*Math.cos(t.pitch)*Math.sin(t.angle),o=t.ty-n.y-1.13+t.depth*Math.sin(t.pitch),l=t.tz-n.z+t.depth*Math.cos(t.pitch)*Math.cos(t.angle),c=qt(t.angle,Math.atan2(s,l),t.blend),u=qt(t.pitch,Math.atan2(o,Math.hypot(s,l)),t.blend),f=c-e.facing,_=Oi(Math.atan2(Math.sin(f),Math.cos(f)),-1.07,1.07)*a.look;if(e.body.rotation.y=_*.31,e.head.rotation.y=e.head.rotation.y*(1-a.look)+_*.69,e.head.rotation.x=qt(e.head.rotation.x,-Oi(u*.72,.04,.51),a.look)+a.nod,e.head.rotation.z=.052*a.look,r)return;let v=e.gun||n.x>0?-1:1,m=v===1?e.right:e.left;m.rotation.z=m.rotation.z*(1-a.arm)+v*a.bend,m.rotation.y=-v*a.turn,m.rotation.x=qt(m.rotation.x,.073,a.arm)}function R0(e,t,i,r=!1){let a=t.x-e.x,n=t.y-e.y,s=Math.hypot(a,n);if(s<.25)return null;let o=a/s,l=n/s,c=r?Math.min(3.25,s*.08):Math.min(.95,s*.06),u=r?c:Math.min(i,s*.56),f=d=>({x:e.x+d*o,y:e.y+d*l});return{start:f(c),end:f(s-u),ux:o,uy:l,length:s-c-u,angle:Math.atan2(n,a),mutual:r}}function Bb(e,t){let{start:i,ux:r,uy:a,length:n}=e,s=[];for(let{left:c,right:u,top:f,bottom:d}of t){let _=0,v=n;if(Math.abs(r)<1e-6){if(i.x<c||i.x>u)continue}else{let m=(c-i.x)/r,p=(u-i.x)/r;_=Math.max(_,Math.min(m,p)),v=Math.min(v,Math.max(m,p))}if(Math.abs(a)<1e-6){if(i.y<f||i.y>d)continue}else{let m=(f-i.y)/a,p=(d-i.y)/a;_=Math.max(_,Math.min(m,p)),v=Math.min(v,Math.max(m,p))}v>_&&s.push([_,v])}let o=[],l=0;for(let[c,u]of s.sort((f,d)=>f[0]-d[0]))c>l+.25&&o.push([l,c]),l=Math.max(l,u);return l<n-.25&&o.push([l,n]),o}function C0(e,t,i,r,a){if(!t||r<.015)return;let{start:n,length:s,angle:o,mutual:l}=t,c=Bb(t,i);if(!c.length)return;e.save(),e.globalAlpha=r,e.translate(n.x,n.y),e.rotate(o),e.lineCap="round",e.lineJoin="round";let u=Math.min(a?4.6:5.85,s*(l?.231:.47)),f=s<38?[2.5,3.3]:a?[4,5]:[6,7];function d(_,v){e.strokeStyle=v,e.lineWidth=_,e.setLineDash(f);for(let[y,x]of c)e.lineDashOffset=y,e.beginPath(),e.moveTo(y,0),e.lineTo(x,0),e.stroke();e.setLineDash([]),e.lineDashOffset=0;let m=(y,x,S)=>{let M=Math.min(u,S*.69);M<.65||(e.beginPath(),e.moveTo(y-x*M*1.2,M*.83),e.lineTo(y,0),e.lineTo(y-x*M*1.2,-M*.83),e.stroke())},[p,h]=c[c.length-1];h===s&&m(s,1,h-p),l&&c[0][0]===0&&m(0,-1,c[0][1])}d(a?3.6:4.2,"rgba(9,17,30,.85)"),d(a?1.8:2.04,"#cdd1d6"),e.restore()}var sr=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Zr=(e,t,i)=>Mt(e.x+(t.x-e.x)*i,0,e.z+(t.z-e.z)*i);function I0(e,t,i){let r=Math.abs(e);return t<-2.97||t>(i?9.68:8.72)?!1:t<-1.83?r<(i?4.42:6.12):t<.55?r<=2.1:r<(i?4.17:7.29)}function L0(e,t,i,r){let a=sr(e,t),n=t.x-e.x,s=t.z-e.z;if(a<1e-4)return!1;for(let l of r){let c=Zr(e,t,Oi(((l.x-e.x)*n+(l.z-e.z)*s)/(a*a)));if(sr(l,c)<1.075)return!1}let o=Math.ceil(a/.068);for(let l=1;l<o;l++){let c=Zr(e,t,l/o);if(!I0(c.x,c.z,i)||c.z<.64&&c.z>-1.95&&Math.abs(c.x)>1.94)return!1}return!0}function Gb(e,t,i,r){if(L0(e,t,i,r))return[e,t];let a=[],n=u=>{I0(u.x,u.z,i)&&r.every(f=>sr(f,u)>1.08)&&a.push(u)};for(let u of[-1.84,-1.22,0,1.22,1.84])for(let f of[-2.03,-1.23,.71,1.7])n(Mt(u,0,f));for(let u of r)if(!(u.z<0))for(let f=0;f<12;f++){let d=2*Math.PI*f/12;n(Mt(u.x+1.25*Math.cos(d),0,u.z+1.25*Math.sin(d)))}let s=[e,t,...a],o=new Map([[0,0]]),l=new Map,c=new Set;for(;o.size;){let u=-1,f=1/0;for(let[_,v]of o){let m=v+sr(s[_],t);m<f&&(f=m,u=_)}if(u===1){let _=[t];for(;u!==0;)u=l.get(u),_.unshift(s[u]);return _}let d=o.get(u);o.delete(u),c.add(u);for(let _=1;_<s.length;_++){if(c.has(_))continue;let v=d+sr(s[u],s[_])+.018;v>=(o.get(_)??1/0)||!L0(s[u],s[_],i,r)||(l.set(_,u),o.set(_,v))}}throw Error("No safe crossing")}function $b(e){let t=[e[0]];for(let n=1;n<e.length-1;n++){let s=e[n],o=Zr(s,e[n-1],.088),l=Zr(s,e[n+1],.088),c=.166;sr(o,s)>c&&o.copy(Zr(s,o,c/sr(s,o))),sr(l,s)>c&&l.copy(Zr(s,l,c/sr(s,l)));for(let u=0;u<=4;u++){let f=u/4;t.push(Zr(Zr(o,s,f),Zr(s,l,f),f))}}t.push(e[e.length-1]);let i=0,r=[0];for(let n=1;n<t.length;n++)i+=sr(t[n-1],t[n]),r.push(i);function a(n){let s=i*Oi(n),o=1;for(;o<r.length-1&&r[o]<s;)o++;return Zr(t[o-1],t[o],(s-r[o-1])/(r[o]-r[o-1]||1))}return{sample:a,length:i}}function Md(e,t){return Je((t-e.delay)/e.duration)}function No(e,t){return e.sample(Md(e,t))}function Sd(e,t,i,r){if(i.some(o=>o.z>-.33)&&t.every(o=>e[o].z<-.33)){let o=e.map((u,f)=>t.includes(f)?i[t.indexOf(f)]:u),l=Sd(o,t,t.map(u=>e[u]),r),c=Math.max(...[...l.values()].map(u=>u.duration+u.delay));return new Map([...l].map(([u,f])=>[u,{...f,delay:c-f.duration-f.delay,sample:d=>f.sample(1-d)}]))}let a=t.map((o,l)=>({i:o,start:e[o],end:i[l]}));a.sort((o,l)=>(t.length>3?Math.abs(l.end.x)-Math.abs(o.end.x):0)||sr(o.start,o.end)-sr(l.start,l.end));let n=new Map,s=(o,l)=>{for(let c=0;c<Math.max(o.delay+o.duration,l.delay+l.duration);c+=1/27)if(sr(No(o,c),No(l,c))<1.02)return!0;return!1};for(let{i:o,start:l,end:c}of a){let u=e.map((d,_)=>n.has(_)?n.get(_).end:d).filter((d,_)=>_!==o),f=$b(Gb(l,c,r,u));f.end=c,f.delay=.105*n.size,f.duration=.53+f.length*.149;for(let d of n.values()){let _=0;for(;s(f,d)&&_++<54;)f.delay+=.095}n.set(o,f)}return n}var Wb=e=>Math.max(0,Math.min(1,e)),Ei=(e,t,i)=>e+(t-e)*i,mc=e=>{let t=Wb(e);return t*t*(3-2*t)*.35+.325*(1-Math.cos(Math.PI*t))};function P0(e,t,i,r,a,n,s,o){let l=e/t,c=t/i,u=r?.716:l>1.6?.69:.705,f=r?a?.505:.525:t<=490?.481:n===0?.536:.549,d=Math.min(.28,(r?132:85)/t),_=1-Math.min(.305,(r?a?150:168:t<=490?84:a?114:139)/t),v=Math.max(1.73,...s.map(w=>w.height)),m=Math.max(2,...s.map(w=>2*(Math.abs(w.x)+w.radius))),p=Math.max(m/(r?.804:.737),s.length===2?4.71:5.69),h=Math.max(p/l,(v+.14)/Math.min(.41,(_-d)*.69)),y=.365+v*.5,x=(d+_)*.5+(r?.084:.039),S=h*l,M=s.length===2?.085:.06,b=Math.max(6.38,S*.89,h*.62);return{w:e,h:t,ratio:l,scale:i,overhead:c,pitch:u,horizon:f,yaw:o,focusY:y,targetH:h,distance:b,screenFocus:x,shotAngle:M,top:d,bottom:_}}function Td(e,t,i=0,r=0,a=0){let n=e,s=n.overhead*Math.pow(n.targetH/n.overhead,t)/(1+a),o=1-(1-t)**1.44,l=n.distance+(45-n.distance)*(1-t)**1.7,c=Ei(n.yaw,n.shotAngle,t),u=Ei(n.pitch,.086,t)+.036*Math.sin(Math.PI*t),f=-2.49*o+r;return{pitch:u,angle:c,depth:l,ratio:n.ratio,height:s,blend:t*.92,tx:i,ty:n.focusY*o,tz:f,offset:Ei(n.horizon,n.screenFocus,t)}}function D0(e,t,i){return{yaw:(i?.134:.172)*Math.tanh(3.15*e),tilt:.079*Math.tanh(3.45*t)}}function U0(e,t,i=!1,r=0,a=!0){let n=e.angle,s=(a?3.02:2.36)*Math.sin(t);e.tx-=s*Math.cos(n),e.tz+=s*Math.sin(n),e.height*=1+(a?i?2.25:1.22:.32)*t*t+.88*r*r;let o=e.pitch;return e.pitch+=r,e.offset-=3.45*(Math.sin(e.pitch)-Math.sin(o))/e.height,e}function wd(e,t,i,r){let a=t-e.tx,n=i-e.ty,s=r-e.tz,o=Math.cos(e.angle),l=Math.sin(e.angle),c=Math.cos(e.pitch),u=Math.sin(e.pitch),f=a*l+s*o,d=n*u+f*c,_=1-e.blend*d/e.depth,v=_*e.height;return{x:.5+(a*o-s*l)/(v*e.ratio),y:e.offset-(n*c-f*u)/v,scale:_}}function z0(e,t){let{tx:i,ty:r,tz:a,angle:n,pitch:s,offset:o,depth:l,ratio:c,height:u,blend:f}=t;e.position.set(i+Math.sin(n)*l*Math.cos(s),r+Math.sin(s)*l,a+Math.cos(n)*l*Math.cos(s)),e.lookAt(i,r,a),e.updateMatrixWorld(),e.left=-c*u*.5,e.right=-e.left,e.top=u*.5,e.bottom=-e.top;let d=.135,_=l+79,v=-f/l,m=1-f,p=1-2*o,h=m-v*d,y=m-v*_,x=-(h+y)/(_-d),S=x*d-h;e.projectionMatrix.set(2/(c*u),0,0,0,0,2/u,p*v,p*m,0,0,x,S,0,0,v,m),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function N0(e,t,i,r,a){let n=Math.max(1.5,Math.min(2.25,1.18+i*.37)),s=.17,o=()=>{for(let l=1;l<=48;l++){let c=l/48,u=s+n*c,f=Td(e,mc(c));for(let d of t){let _=r(d,u),v=a(_.z,_.x),m=wd(f,_.x,v,_.z),p=wd(f,_.x,v+d.height+.065,_.z),h=d.radius/(f.height*f.ratio*p.scale);if(m.y>e.bottom-.009||p.y<e.top+.02||Math.min(p.x,m.x)<.045+h||Math.max(p.x,m.x)>.955-h)return!1}}return!0};for(;s<i&&!o();)s+=.0825;return{delay:s,span:n}}function k0(e,t,i){let r=i[0],a=i[i.length-1],n=i.length===1,s=t===1,o=e.ratio<.815,l=Math.sign(r.x),c=(r.x+a.x)*.5,u=(r.z+a.z)*.5,f=-l*[.235,.619,.37][t],d=a.x-r.x,_=a.z-r.z,v=!n&&Math.abs(_)>5.39;if(!n)if(Math.abs(d)<1.35)f=-l*(o?v?.484:1.14:1.115);else{let T=Math.atan2(_*Math.sign(d),Math.abs(d));if(o&&v){let E=Math.acos(Math.min(.89,4.22/Math.hypot(d,_)));f=Math.sign(T)*E-T}else f=-Math.max(-.94,Math.min(.94,T))*(o?.51:.84)}let m=n?[.279,.206,.289][t]:o?v?.708:.4:v?.369:.283,p=s?c+l*.09:c,h=s?u-.09:u,y=Math.max(...i.map(T=>T.height)),x=s?1.126:t===0?1.21:1.177,S=(e.top+e.bottom)/2+(o?v?.013:.046:.04),M=Math.hypot(a.x-r.x,a.z-r.z),b=n?5.33:Math.max(6.35,(o&&v?2.34:1.47)*M),w={pitch:m,angle:f,depth:b,ratio:e.ratio,height:1,blend:o&&v?.44:.76,tx:p,ty:x,tz:h,offset:S},A=n?Math.max(3.62/e.ratio,4.72):Math.max(y/.419,4.65);for(let T of i)for(let E of[.09,T.height+.27])for(let C of[-1,1]){let L=Math.max(T.radius,.51),R=wd(w,T.x+L*C*Math.cos(f),E,T.z-L*C*Math.sin(f));A=Math.max(A,Math.abs(R.x-.5)/(o?.405:.383),(R.y-S)/Math.max(.128,e.bottom-S-.022),(S-R.y)/Math.max(.128,S-e.top-.018))}return w.height=A,w.ids=i.map(T=>T.i),w}function F0(e,t){let i=Math.hypot(t.tx-e.tx,t.tz-e.tz);return Math.min(.89,.39+.028*i+.145*Math.abs(e.angle-t.angle)+.16*Math.abs(Math.log(t.height/e.height)))}function Ed(e,t,i){let r=Math.max(0,Math.min(1,i)),a=Math.hypot(t.tx-e.tx,t.tz-e.tz),n=4*r*(1-r)*Math.min(1,a/7.7);return{pitch:Ei(e.pitch,t.pitch,r)+.115*n,angle:Ei(e.angle,t.angle,r),depth:Ei(e.depth,t.depth,r)+1.45*n,ratio:t.ratio,height:e.height*Math.pow(t.height/e.height,r)*(1+.169*n),blend:Ei(e.blend,t.blend,r)-.13*n,tx:Ei(e.tx,t.tx,r),ty:Ei(e.ty,t.ty,r),tz:Ei(e.tz,t.tz,r),offset:Ei(e.offset,t.offset,r)}}function O0(e,t,i){let r=1-(1-i)**2.03;return{pitch:Ei(e.pitch,t.pitch,i),angle:Ei(e.angle,t.angle,i),depth:t.depth+(e.depth-t.depth)*(1-i)**1.53,ratio:e.ratio,height:e.height*Math.pow(t.height/e.height,i),blend:Ei(e.blend,t.blend,i),tx:Ei(e.tx,t.tx,r),ty:Ei(e.ty,t.ty,r),tz:Ei(e.tz,t.tz,r),offset:Ei(e.offset,t.offset,i)}}var jb=[[1185838,7891332,16427688],[332072,479339,4700339],[133148,729414,3691380]];function qb(e,t){let i=jb[t],r={top:{value:new Ye(i[0])},middle:{value:new Ye(i[1])},rim:{value:new Ye(i[2])},time:{value:0},storm:{value:0},slope:{value:.68},power:{value:t===0?1:t===1?0:2}},a=new wi({side:Fi,depthWrite:!1,uniforms:r,vertexShader:`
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
      }`}),n=new Ht(new Cm(61,40,22),a);return n.renderOrder=-100,e.add(n),(s,o,l=0)=>{a.uniforms.time.value=s,a.uniforms.slope.value=o,a.uniforms.storm.value=l}}function Xb(e,t){let i=nt(e),r=Tt(i),a=Ci(183),{block:n,roof:s,drum:o}=r,l=t===2;for(let c=0;c<3;c++){let u=(l?[-10.43,-17.95,-28.52]:[-20.53,-25.92,-35.71])[c],f=l?[1.47,4.05,7.76]:[.75,2.72,4.65],d=c===2?1449275:c?1580599:l?1451580:1388868;n(0,-4.6,u,65,4.02,3.04,1513521);for(let _=-27;_<27;){let v=.82+a()*(.745+c*.39),m=u-a()*1.24,p=(.7+a()*.82)*f[c],h=hi(d,.73+a()*.61),y=l&&c>0&&a()>.53,x=1/(1+c*.2);if(n(_,-.69,m,v,p+.63,v*.78,h),l){n(_,p-.17,m,v*1.03,.127,v*.83,3752025);let M=y?p*.29:.24+a()*.42;if(n(_,p-.05,m,v*.71,M,v*.62,h),y){n(_,p+M-.08,m,v*.45,.47,v*.36,h),o(_,p+M+.35,m,.068,.86,5067623,5,.019),o(_,p+M+1.2,m,.052,.067,16738871,6,.03,!0);for(let b of[-1,1])n(_+b*v*.296,p-.01,m+v*.316,.04,M*.91,.036,16749906,0,!0)}}else s(_,p-.09,m,v+.11,.47,v*.85,v*.53,.091,2183786),c&&a()>.51&&o(_,p+.23,m,.19,.8,2314857,6,0);let S=Math.max(1,Math.floor(p/.39));for(let M of[0,1,-1]){if(!c&&M)continue;let b=(w,A,T,E,C,L,R=!1)=>{let I=M?_+M*(v*.501+T):_+w,D=M?m+w*.78:m+v*.391+T;n(I,A,D,M?.035:E,C,M?E*.74:.038,L,0,R)};for(let w=-1;w<=1;w++){let A=w*v*.255;b(A,.03,.015,v*.18,p-.18,989486);for(let T=0;T<S;T++)a()<(l?.62:.4)||b(A,.076+T*(p-.15)/S,.045,l?.099:.133,l?.088:.172,l&&a()>.23?7978205:a()>.33?16492650:16767620,!0);y&&w&&b(A+.126*v,.06,.032,.033,p-.2,7360595)}}_+=v+.12+a()*.42}}r.flush(!1),i.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.fog=!1,c.material.isMeshBasicMaterial&&c.material.color.set(l?7508924:13411211))})}function H0(e,t,i){let r=nt(e),a=qb(r,t);return t>0&&Xb(r,t),a}function V0(e){let t=nt(e.body,0,.736,.52),i=Tt(t);i.block(0,-.203,0,.856,.418,.035,16764803);for(let l of[-.348,-.18,.064,.2]){let c=l<0?.073:-.15;i.tri([[l,c,.02],[l+.07,c+.103,.023],[l+.156,c,.026]],l>0?5011022:10384462)}i.block(.327,.089,.056,.052,.035,.023,11351600);for(let l of[-1,1])i.drum(l*.429,-.247,0,.041,.506,16767889,9),i.drum(l*.429,-.192,0,.046,.034,9517097,9),i.drum(l*.429,.168,0,.046,.034,9517097,9),i.block(0,.172*l,.024,.8,.012,.013,11430972);for(let l=0;l<11;l++){let c=-.35+l*.067,u=.074*Math.sin(l*.91);i.block(c,u,.034,.042,.024,.014,8861995)}i.block(.31,.012,.03,.075,.081,.025,6505536);for(let l of[-1,1])i.block(.31+.039*l,.07,.03,.034,.074,.034,6898232);i.flush(!1);let r=nt(e.body),a=Tt(r);a.drum(0,-.165,0,.034,.63,6897706,8),a.drum(0,.22,0,.05,.041,14921045,8),a.drum(0,.34,0,.096,.116,11036990,8,.133),a.drum(0,.431,0,.124,.03,16764519,8,.166),a.flush(!1);let n=nt(r,0,.46,0),s=Tt(n);s.drum(0,0,0,.113,.122,16751650,6,.142,!0),s.drum(0,.122,0,.14,.233,16760115,6,.024,!0),s.drum(.014,.04,.074,.078,.217,16774576,6,.009,!0),s.flush(!1);let o=Qt(n,0,.17,0,1.64,16753717,.66);return t.visible=r.visible=!1,(l,c,u,f,d,_)=>{let v=u===Math.floor((f-1)*.5);if(t.visible=c>.01&&v,r.visible=c>.01&&!v&&(u===0||u===f-1),!r.visible&&!t.visible)return;let m=u<f/2?-1:1,p=v?[e.left,e.right]:[m<0?e.left:e.right];for(let h of p)h.rotation.z=qt(h.rotation.z,v?0:m*(.65+_*.1),c),h.rotation.x=qt(h.rotation.x,-1.32-_*.18+d*.69,c);e.head.rotation.x+=c*(.14+d*.17-_*.17),v?(t.scale.setScalar(c),t.rotation.x=-.22+.018*Math.cos(l*1.4)-d*.23,t.position.y=.64+.077*_-.194*d):(r.position.set(m*(.61+.038*_),.749+_*.06-.206*d,.34-.101*d),r.rotation.z=-m*(.195+.263*d),r.scale.setScalar(c),n.scale.y=(.91+.107*Math.cos(l*11.25+u))*(1-d),n.visible=d<.985,n.rotation.z=.109*Math.sin(l*5.53+u),o.material.opacity=(.73+.067*Math.cos(l*8.8))*(1-d))}}function Zb(e,{period:t,offset:i,on:r,dusk:a,idle:n}){let s=(e+i)%t;return n+(1-n)*Je(s/a)*(1-Je((s-r)/a))}function Ad(e,t){let i=nt(e),r=Tt(i),a=[],n=Ci(t);function s(l,c,u,f,d,_,v,m=0,p=!1){let h=10.7+n()*12.5,y={period:h,offset:n()*h,on:h*(.57+n()*.25),dusk:.78+n()*.85,idle:p?1:.009+n()*.016,last:-1};a.push(y),r.block(l,c,u,f,d,_,v,m,!0)}function o(){r.flush(!1);let l=i.children[0].geometry.getAttribute("color"),c=l.array.slice(),u=c.length/a.length;return f=>{let d=!1;for(let _=0;_<a.length;_++){let v=a[_],m=Zb(f,v);if(Math.abs(v.last-m)<.0016)continue;let p=u*_;for(let h=p;h<p+u;h+=3)l.array[h]=.0028+c[h]*m,l.array[h+1]=.0051+c[h+1]*m,l.array[h+2]=.016+c[h+2]*m;d=!0,v.last=m}d&&(l.needsUpdate=!0)}}return{add:s,finish:o}}var W0=11098935,Li=15181137,Yb=1658214,Kb=2329479,Jb=16755782,Ur=14333829,Ls=1581369,B0=[12876883,13471837,10506832,12230789,9987429,13204575,13282705];function G0(e,t,i,r,a,n,s,o,l=0){let{block:c,roof:u,drum:f}=e;c(i,r,a,n,s,n*.69,o);let d=a+n*.345;c(i,r+s-.28,a,n+.13,.11,n*.69+.1,Ur),c(i,r+s-.15,a,n+.21,.18,n*.69+.23,Ls),u(i,r+s,a,n+.32,.64,n*.69+.29,n*.61,.13,l%3===0?Kb:8404786),c(i,r+s+.59,a,n*.65,.11,.16,Li);let _=Math.max(2,Math.floor(n/.62)),v=n/_,m=Math.max(1,Math.floor((s-.16)/1.03));for(let p=0;p<m;p++){let h=r+.31+(s-.15)*p/m;for(let y=0;y<_;y++){let x=i-n*.5+(y+.5)*v;c(x,h,d+.018,v*.57,.62,.056,Ls),(p+2*y+l)%5!==0&&(t.add(x,h+.045,d+.052,v*.4,.51,.034,(y+p)%2===0?16758619:16765828,0,p===0&&y===1),c(x,h,d+.082,.032,.61,.025,5451561)),c(x,h-.093,d+.084,v*.72,.12,.14,Ur),y%2&&p===m-1&&Rs(e,x,h+.46,d+.06,v*.235,.06,.1,Ur,7)}}l%2&&c(i+n*.32,r+s+.12,a,.33,.73,.42,10376249)}function Qb(e,t,i,r){let{block:a,drum:n,beam:s}=t,o=1.2,l=-7.78,c=(v,m,p,h)=>{n(v,m,p,h*.92,.93*h,14396787,16),n(v,m+h*.91,p,h*1.03,.13,Li,16);let y=[[0,1],[.23,.98],[.54,.81],[.73,.55],[.89,.18]];for(let x=0;x<y.length-1;x++){let[S,M]=y[x],[b,w]=y[x+1];n(v,m+h+.06+S*h,p,M*h,(b-S)*h,2128773,16,w*h);for(let A=0;A<16;A+=2){let T=(E,C)=>[v+Math.cos(Vt*A/16)*h*C,m+h+.065+E*h,p+Math.sin(Vt*A/16)*h*C];s(T(S,M),T(b,w),.023,14987367)}}n(v,m+1.88*h,p,.175*h,.21,Li,8,.1*h),n(v,m+1.96*h,p,.061,.39,Li,6,.02);for(let x=0;x<12;x++){let S=x*Vt/12,M=h*.92*Math.sin(S),b=h*.92*Math.cos(S);a(v+M,m+.16,p+b,h*.16,h*.46,.042,16761449,S,!0)}};a(o,.24,l,5.2,2.63,3.25,14855538),a(o,2.79,l,5.38,.21,3.47,Li);for(let v=-3;v<=3;v++){let m=o+v*.712;a(m,.36,l+1.65,.53,1.94,.11,2701132),i.add(m,.56,l+1.72,.287,1.38,.08,v%2?16758886:16765580,0,v===0),a(m,1.41,l+1.772,.295,.04,.02,7817290),a(m+.32,.32,l+1.87,.112,2.24,.25,16179106),Rs(t,m,2.08,l+1.79,.268,.074,.28,Ur,9)}c(o,2.96,l,1.6),c(o-1.99,2.91,l-.06,.777),c(o+1.92,2.91,l-.09,.769);let u=-2.66,f=-7.65;a(u,.21,f,1.51,5.42,1.59,11298129);for(let v of[-1,1])a(u+v*.69,.32,f+.79,.17,4.43,.16,Ur);for(let v=0;v<4;v++)a(u,.98+v*.78,f+.8,.24,.49,.063,Ls),i.add(u,.99+v*.78,f+.84,.108,.43,.024,Jb,0,v===3);a(u,4.33,f,1.7,.21,1.73,Ur),a(u,4.54,f,1.51,1.17,1.69,Yb);for(let v of[-1,1])for(let m=-1;m<2;m++)a(u+m*.61,4.58,f+v*.79,.116,1.17,.162,Ur);a(u,5.61,f,1.66,.16,1.85,Ur),t.roof(u,5.77,f,2.04,1.52,2.15,.087,.087,1143413),n(u,7.26,f,.035,.44,Li,6);let d=nt(e,u,5.5,f+.7),_=Tt(d);_.drum(0,-.58,0,.298,.115,Li,12,.28),_.drum(0,-.48,0,.267,.39,16760152,12,.135),_.drum(0,-.65,0,.075,.12,16764261,6),_.flush(),r.push((v,m)=>d.rotation.z=Math.sin(v*9)*m*.46)}function $0(e,t,i=!1){let{block:r,beam:a}=e,n=i?11569775:14199160,s=i?.42:.13;for(let o=-10;o<=10;o++){let l=o*.215,c=s+Math.cos(o*Jt/21)*.522;r(l,c-.34,t,.226,.34,1.32,hi(n,o%2?.96:.89));for(let u of[-1,1])r(l,c-.09,t+u*.6,.223,.146,.225,Ur),o%2||r(l,c+.053,t+u*.6,.112,.33,.097,12290907),r(l,c+.367,t+u*.6,.217,.093,.155,Li)}}function eM(e,t){let i=nt(e,-.15,-.47,4.71),r=Tt(i);for(let a=-8;a<=8;a++){let n=Math.abs(a)/8,s=Math.sin(a*.31)*.09;r.block(s,.11*n,0+a*.201,.87-.61*n*n,.19+.18*n**4,.21,Ls);for(let o of[-1,1])r.block(s+o*(.397-.298*n*n),.19+.11*n+.18*n**4,a*.201,.07,.097,.205,Li)}r.block(0,.26,0,.62,.099,.6,10237760),r.beam([-.24,.28,-.5],[.33,1,-.5],.039,Li),r.beam([.34,1,-.5],[.36,-.19,1],.034,W0),r.beam([.05,.24,1.58],[.18,.83,1.71],.046,Li),r.beam([.05,.24,-1.58],[-.18,.92,-1.71],.052,Li),qa(i,r,0,.32,-.89,.53,16762218,!0),r.flush(),t.push(a=>{i.rotation.y=.143+Math.cos(a*.29)*.074,i.rotation.z=.044*Math.sin(a*.89),i.position.y=-.53+.046*Math.sin(a*1.43),i.position.z=4.81+.37*Math.cos(a*.41)})}function tM(e,t,i,r,a,n){let s=[14189366,2918301,10046557,3507828,9716298,2396297,13994056,5596067][n],o=nt(e,i,.124,r-.47);o.rotation.y=-a*.87;let l=Tt(o);l.block(0,.03,-.27,1.76,2.01,.56,9326903),l.block(0,.14,.04,1.54,1.71,.06,5713206),l.block(0,.49,.074,1.45,1.17,.039,16758602,0,!0);for(let d=-2;d<=2;d++)l.block(.263*d,.39,.124,.055,1.39,.079,Ls);for(let d=0;d<4;d++)l.block(0,.41+.29*d,.113,1.44,.043,.07,W0);for(let d of[-1,1])l.block(d*.83,.04,.12,.117,1.97,.18,5647409);l.block(0,.18,.29,1.84,.54,.59,7026480),l.block(0,.67,.36,1.96,.11,.72,Ur);for(let d=-3;d<=3;d++){let _=d%2?s:16764816;l.block(d*.296,1.91,.28,.296,.086,1.33,_,[.34,0,0]),l.block(d*.296,1.54,.89,.298,.25,.093,_),l.stone(d*.22,.87,.42,.125,.128,.13,15897385,d)}for(let d of[-1,0,1]){let _=d*.426;n%4===1?(l.block(_,.75,.51,.379,.118,.34,9521220),l.block(_,.875,.52,.334,.129,.31,15978644),l.block(_,.998,.5,.355,.09,.355,3552333)):n%4===2?(l.drum(_,.789,.417,.14,.209,10044458,6,.172),l.stone(_,.971,.4,.153,.21,.141,4626798,d),l.stone(_+.055,1.087,.415,.075,.111,.091,15716699,d)):n%4===3&&(l.block(_,.792,.411,.272,.31,.25,11826492),l.block(_,.8,.54,.055,.31,.019,16765044))}l.flush();let c=nt(o,0,1.81,.178),u=Tt(c);for(let d=0;d<9;d++)u.block(0,-.121*(d+1),0,1.51,.108,.053,d%2?9064505:5779770);for(let d of[-1,1])u.block(d*.54,-1.04,.067,.09,.97,.08,Li);u.block(0,-.68,.08,1.54,.113,.08,15381094),u.block(0,-.69,.159,.221,.266,.06,15313987),u.block(0,-.685,.194,.071,.115,.023,4993076),u.flush(!1);let f=Qt(o,0,1.22,.39,2.6,16757592,.46);return d=>{c.scale.y=Math.max(.011,d),f.material.opacity=.44*(1-d)}}function j0(e,t,i){let r=Tt(e),a=Ci(293),n=[],s=As(e,405575,1277569,16759371,-.54,-14,!1,!0),o=t?4.77:6.74,{block:l,beam:c}=r,u=nt(e,0,.135,-1.03);u.scale.set(1,.61,.766);let f=Tt(u),d=Ad(u,248),_=Ad(e,895);Qb(u,f,d,n);for(let m of[-1,1]){for(let y=0;y<7;y++){let x=m*(4.56+y*2.31),S=-7.44-a()*1.27;G0(f,d,x,.21,S,2.26,1.94+a()*2.82,B0[(y+(m>0?1:3))%7],y+3)}f.block(m*9,-1,-7.38,18,1.22,3.8,5388106);for(let y=0;y<23;y++)f.block(m*(.4+y*.81),-.49,-5.45,.79,.75,.31,y%2?7889240:9990753),y%3===0&&qa(u,f,m*(.4+y*.81),.24,-5.45,.72,16757581);for(let y=0;y<10;y++){let x=m*(o+1.55+.23*Math.sin(y)),S=-4.58+y*2.19,M=2+a()*.54;G0(r,_,x,.09,S,M,1.88+a()*2.06,B0[(y+(m>0?5:2))%7],y+2)}let p=1.135,h=o+1.55;l(m*(p+h)*.5,-1.3,4.33,h-p,1.38,17.6,7689050);for(let y=0;y<36;y++){let x=-4.17+y*.495,S=m*1.23;l(S,-.36,x,.23,.54,.495,y%2?Ur:12423788);for(let M=0;M<9;M++){let b=1.67+.6*M;if(b>h-.25)continue;let w=b<o-.32;l(b*m,.074,x,.598,.052,.49,hi(w?4351095:6569289,.75+.39*a())),M===0&&l(b*m,.129,x,.058,.01,.49,12682825),M===4&&y%2===0&&l(b*m,.13,x,.12,.01,.12,13474402,.78)}y%6===1&&(r.drum(S,-.81,x,.086,1.21,Ls,8),r.drum(S,.31,x,.1,.083,Li,8))}}n.push(d.finish(),_.finish()),f.flush(),$0(r,-3.82,!0),$0(r,1.42),eM(e,n);for(let m of[-1,1]){for(let p=0;p<4;p++){let h=m*(4.78+p*2.26);Qt(e,h,1.08,-5.52,2.9,16756810,.45)}for(let p=0;p<13;p++){let h=m*(o+.2),y=-3.2+p*1.13;r.drum(h,.12,y,.24,.34,11362120,7,.29);for(let x=0;x<5;x++)r.stone(h+(a()-.5)*.54,.54+a()*.29,y+(a()-.5)*.52,.22,.24,.18,x%2?5150310:3636572,x)}}let v=i.map(({x:m,z:p,side:h},y)=>{let x=h*(t?4.42:5.98),S=tM(e,r,x,p,h,y);Ti(e,x-h*.95,.161,p,3.1,2.71,16750142,.55);let M=m-h*(t?.79:1.18),b=p-.51,w=nt(e,M,.11,b),A=Tt(w);A.drum(0,0,0,.055,1.51,4271153,6),A.beam([0,1.51,0],[-h*.41,1.51,0],.041,Li),A.flush(!1);let T=nt(w,-h*.31,1.5,0),E=Tt(T);E.drum(0,-.623,0,.165,.082,8474928,8),E.drum(0,-.546,0,.194,.331,y%2?16760153:16750918,8,.2,!0),E.drum(0,-.212,0,.16,.055,Li,8),E.drum(0,-.16,0,.026,.16,Li);for(let D=0;D<3;D++)E.drum(0,-.51+D*.124,0,.202,.018,13327134,8);E.drum(0,-.695,0,.032,.098,9317422,6),E.flush();let C=Qt(T,0,-.36,.15,1.99,16756808,.42),L=Ti(e,m,.155,p,3.28,3.82,16695139,.11),R=Qt(e,m,.59,p-.48,2.72,7798753,0),I=0;return(D,P)=>{let F=P.focus===y&&P.state==="speak",V=P.gone.has(y),j=V&&P.history.includes(y),Q=P.active===y&&["caught","miss"].includes(P.state),ne=F?.68+.26*(1-Je(P.age/1.3)):0;I=P.still||P.dt===0?ne:qt(I,ne,1-Math.exp(-(F?32:12)*P.dt));let le=I,se=P.subjects.length&&!P.subjects.includes(y)?Je((P.shot-.17)/.55):0;w.position.y=.11-se*1.89,T.rotation.z=.112*Math.sin(D*1.8+1.1*y),C.material.opacity=V?.05:Math.min(1,(P.spoken.has(y)?.42:.24)+le+.07*Math.sin(D*2+y)),C.scale.setScalar(1.5+le*1.9),L.material.opacity=V?.09:.12+le,R.material.opacity=F?le*.44:0,S(j?Q?Je((P.age-(P.fixed?.23:1.51))/.42):1:0)}});for(let m=0;m<19;m++){let p=m/18,h=(m+1)/18,y=A=>[(A-.5)*14,2.26+5.34*(A-.5)**2,-4.72-.2*Math.cos(A*Vt)];if(r.beam(y(p),y(h),.017,3680056),m%2!==1)continue;let[x,S,M]=y(p),b=nt(e,x,S,M),w=Tt(b);qa(b,w,0,-.49,0,.76,16757590,!1),w.flush(!1),n.push(A=>b.rotation.z=.133*Math.sin(A*1.59+m))}return r.flush(),{floor:()=>.149,step(m,p){s(m,0,p),n.forEach(h=>h(m,p.state==="speak"?1-Je(p.age):0)),v.forEach(h=>h(m,p))}}}var Rd=[6.08,26.76,52.55,75.22,96.15];function iM(e,t=!1){if(t)return{power:0,rumble:-1};let i=Math.floor(e/119),r=e-i*119,a=Rd.findLastIndex(l=>l<=r);if(a<0)return{power:0,rumble:-1};let n=r-Rd[a],s=i*Rd.length+a;return{power:n>=1.37?0:Je(n/.17)*(1-Je((n-.17)/1.2))**2,age:n,event:s,rumble:n>.83&&n<1.58?s:-1}}function rM(e){let t=Ci(1204),i=[0,1,2].map(r=>{let a=[],n=(u,f,d,_,v)=>{let m=[[u,f,d]];for(let p=0;p<_;p++){let h=m[m.length-1];m.push([h[0]+(t()-.5)*v+.097,h[1]-.27-.36*t(),h[2]+t()*.072]),a.push(...h,...m[m.length-1])}return m},s=n(0,8,0,16,1.22);for(let u of[4,8,11])n(...s[u],4,1.54);let o=new ci;o.setAttribute("position",new jt(a,3));let l=new ec({color:12970751,transparent:!0,opacity:0,depthWrite:!1,blending:Yi,fog:!1}),c=new Ju(o,l);return c.position.set([1.73,-3.76,.06][r],.05,-9.07),e.add(c),c});return r=>{i.forEach((a,n)=>{a.visible=r.power>.01&&r.event%3===n,a.visible&&(a.material.opacity=r.power*.84*(1-Je((r.age-.23)/.35)))})}}function aM(e,t,i,r,a,n){let l=[],c=[],u=[],f=nt(e,t,r,i),d=new Ye(15058069),_=new Ye(a),v=new ci;for(let h=0;h<=5;h++)for(let y=0;y<=11;y++){let x=y/11,S=h/5;l.push(0,0,0);let M=y<1||y===3||y===4&&h===2?d:_;if(c.push(M.r,M.g,M.b),y&&h){let b=h*12+y,w=b-1,A=w-11-1,T=A+1;u.push(b,w,A,b,A,T)}}v.setIndex(u);let m=new jt(l,3);m.setUsage(ma),v.setAttribute("position",m),v.setAttribute("color",new jt(c,3));let p=new Ht(v,new Ro({side:ai,vertexColors:!0,flatShading:!0}));return p.frustumCulled=!1,f.add(p),h=>{let y=.54+.22*Math.sin(.93*h+n)+.19*Math.sin(1.85*h-.4*n);for(let x=0;x<=5;x++)for(let S=0;S<=11;S++){let M=S/11,b=x/5,w=1.47-.32*Math.sin(Math.PI*b),A=6.9*M-4.9*h+.33*b+n+.86*Math.sin(1.1*h);m.setXYZ(x*12+S,-M*(w-.079*Math.sin(A)-.04*b),-.633*b-.23*M*(.98-y)+M*.066*Math.cos(A),M*(.07+Math.sin(A)*.23+y*Math.cos(A*1.42)*.049))}m.needsUpdate=!0,v.computeVertexNormals()}}function q0(e,t,i){let r=[];for(let a of[-1,1]){let n=a*(i+1.04),s=-4.16+(a>0?.26:.05),o=a>0?2.72:2.51;t.drum(n,.14,s,.101,.29,1057075,8),t.drum(n,.41,s,.032,o-.29,11637090,7,.023),t.drum(n,o+.08,s,.063,.096,16767866,7,.039,!0),r.push(aM(e,n,s,o,a>0?14242109:13519422,a*3.66))}return a=>r.forEach(n=>n(a))}function nM(e,t){let i=Ci(1326),r=t?910:1420,a=t?19:33,n=Array.from({length:r},()=>[(i()-.5)*a,i()*26-12.26,i()*13.4,8.1+3.7*i(),.082+i()*.257,i()]),s=new ci,o=new li(new Float32Array(r*6),3).setUsage(ma);s.setAttribute("position",o);let l=[];for(let f of n){let d=.11+.69*f[5];l.push(d*.31,d*.49,d*.7,d*.07,d*.11,d*.19)}s.setAttribute("color",new jt(l,3));let c=new ec({vertexColors:!0,transparent:!0,opacity:.54,blending:Yi,fog:!1,depthWrite:!1}),u=new Ju(s,c);return u.frustumCulled=!1,u.renderOrder=5,e.add(u),(f,d,_)=>{if(u.visible=!d.still,!u.visible)return;let v=.24+.063*Math.sin(f*.91)+.031*Math.cos(f*.43);for(let m=0;m<r;m++){let[p,h,y,x,S]=n[m],M=(y+f*x)%13.4,b=12.64-M,w=p-v*(M-7),A=h+M*.047;o.setXYZ(m*2,w,b,A),o.setXYZ(m*2+1,w+v*S,b+S,A-.047*S)}o.needsUpdate=!0,c.opacity=(.53+_.power*.14)*(1-.34*d.shot)}}function X0(e,t){let i=nM(e,t),r=rM(e),a=null,n=-1;return(s,o)=>{a===null&&(a=s);let l=iM(s-a,o.still);return i(s,o,l),r(l),l.rumble>=0&&l.rumble!==n&&(n=l.rumble,o.onThunder?.()),l.power}}function sM(e,t,i){let r=e[t],a=e[i];if(!r)return{x:0,z:3.14,yaw:-.17,post:null};let n=a?.32:0;return{x:r.side*(.32-n*.6),z:3.14+Oi(((1-n)*r.z+n*(a?.z||0)-3.14)*.362,-1.558,1.613),yaw:r.side*.236,post:a||r}}function oM(e){let t=new xn(.069,.497,1,24,1,!0),i=new wi({transparent:!0,depthWrite:!1,side:ai,blending:Yi,uniforms:{power:{value:0}},vertexShader:`varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;
      uniform float power;
      void main(){
        float fall=.13+.43*q.y*q.y;
        gl_FragColor=vec4(.46,.84,1.,fall*power*smoothstep(0.,.16,q.y));
      }`}),r=new Ht(t,i);r.renderOrder=2,e.add(r);let a=Mt(0,1,0),n=Mt();return(s,o,l)=>{r.visible=l>.009,r.visible&&(n.copy(s).sub(o),r.scale.y=n.length(),r.quaternion.setFromUnitVectors(a,n.normalize()),r.position.copy(s).lerp(o,.5),i.uniforms.power.value=l)}}function Z0(e,t,i){let r=nt(e,0,-.58,3.14),a=Tt(r),{block:n,drum:s,beam:o,tri:l}=a,c=727600,u=1520719,f=4747402,d=13420973,_=1651527,v=4092804,m=7637664,p=15311191,h=[[-1.95,.548,.38],[-1.33,.694,.41],[.65,.676,.45],[1.36,.46,.506],[1.93,.138,.599],[2.1,.018,.613]];for(let se=1;se<h.length;se++){let[de,O,G]=h[se-1],[$,B,W]=h[se],te=(ae,k,Se,Ee,Le,we,ge)=>{l([[ae*(O+k)*Le,G+Se,de],[ae*(B+k)*Le,W+Se,$],[ae*(B+k)*we,W+Ee,$],[ae*(O+k)*we,G+Ee,de]],ge)};for(let ae of[-1,1]){te(ae,0,-.58,-.21,.67,.98,u),te(ae,.008,-.21,-.125,.98,1,d),te(ae,.025,-.125,0,1,1,c),te(ae,.008,0,.066,1,1,m);let k=(Se,Ee,Le,we)=>[ae*Se*we,Ee+.069,Le];l([k(O,G,de,.906),k(B,W,$,.906),k(B,W,$,1.046),k(O,G,de,1.046)],f),se>=3&&(o(k(O,G+.17,de,.89),k(B,W+.17,$,.89),.022,m),o(k(O,G,de,.89),k(O,G+.17,de,.89),.021,m))}l([[-O,G+.008,de],[O,G+.008,de],[B,W+.008,$],[-B,W+.008,$]],se<3?u:f)}n(0,.06,-1.928,1.09,.38,.092,c);for(let se of[-1,1]){n(se*.278,.021,-2.021,.371,.562,.448,c),n(se*.278,.561,-2.031,.359,.043,.43,f),n(se*.278,.595,-2.057,.254,.018,.054,d);for(let de=0;de<3;de++)n(se*.54,.506,-1.49+de*.229,.1,.095,.044,p);n(se*.553,.481,-.094,.118,.291,1.401,u),n(se*.468,.807,-.092,.046,.255,.861,v),n(se*.496,.814,-.123,.022,.214,.235,_),n(se*.486,.879,.161,.032,.032,.32,16756819,0,!0),n(se*.51,.81,-.027,.02,.289,.042,m);for(let de of[-1.01,-.54,.21,.702])n(se*.683,.248,de,.119,.24,.126,c)}n(0,.411,-.048,1.017,.41,1.385,4612218),n(0,.495,.608,1.016,.132,.154,d),n(0,.814,-.09,.919,.229,.92,_);for(let se of[-1,1])n(se*.224,.772,.395,.4,.235,.101,15899215,[-.38,0,0],!0),n(se*.224,.944,.39,.412,.076,.136,_,[-.38,0,0]);n(0,.802,.457,.03,.288,.074,u),n(0,1.049,-.139,1.05,.095,1.014,d),n(0,1.142,-.139,.964,.042,.906,f),n(0,1.182,-.418,.749,.079,.16,u);for(let se of[-1,1])n(se*.246,1.254,-.418,.212,.055,.134,se>0?4886976:14779462,0,!0);let y=se=>[.257*Math.cos(se),.473,-1.31+.272*Math.sin(se)];for(let se=0;se<12;se++)o(y(se*Vt/12),y((se+1)*Vt/12),.061,se%3?14113323:d);for(let se=0;se<4;se++)n(0,.484,.858+.118*se,.405,.044,.066,u);s(0,.593,1.627,.104,.14,u,8),s(0,.731,1.627,.057,.058,16761723,8,.057,!0),a.flush(!1);let x=nt(r,0,1.21,.123),S=Tt(x);S.drum(0,-.022,0,.18,.088,c,10),S.block(0,.067,.014,.232,.176,.309,u),S.block(0,.09,.177,.172,.123,.04,16770468,0,!0),S.flush(!1),x.rotation.order="YXZ";let M=nt(x,0,.15,.22),b=Qt(M,0,0,0,1.414,10148863,.63),w=Ti(e,0,-.529,3.13,2.77,5.76,267559,.56,!0),A=Ti(e,0,-.527,3.13,2.26,1.29,7922943,.34),T=Qt(e,0,.4,0,1.62,7522047,0),E=Ti(e,0,.194,0,2.19,1.64,9230335,0),C=oM(e),L=Mt(),R=Mt(),I=Mt(),D=Mt(),P=nt(e),F=[];for(let se of[-1,1])for(let de=0;de<8;de++){let O=nt(P),G=Tt(O);G.block(0,0,0,.036,.012,.115+de%3*.086,6331061,0,!0),G.flush(!1),F.push({groupAt:O,i:de,side:se})}let V=0,j=0,Q=null,ne=!0,le=0;return r.scale.setScalar(t?.98:1.092),(se,{focus:de,publicAim:O,state:G,still:$,age:B,dt:W,shot:te})=>{let ae=G==="armed"&&O!=null,k=G==="noted",{x:Se,z:Ee,post:Le,yaw:we}=sM(i,de,ae?O:null),ge=r.position;if($)ge.x=Se,ge.z=Ee,le=we,V=j=0;else{let U=Math.exp(-4.4*W),J=V+4.4*(ge.x-Se),ue=j+4.4*(ge.z-Ee);ge.x=Se+(ge.x-Se+J*W)*U,ge.z=Ee+(ge.z-Ee+ue*W)*U,V=(V-4.4*J*W)*U,j=(j-4.4*ue*W)*U,le+=(we-le)*(1-U)}let Ce=Oi(Math.hypot(V,j)*.51);r.rotation.y=le+.021*Math.sin(.54*se),r.rotation.z=.032*Math.cos(1.48*se+.38)-Oi(V*.06,-.067,.067),r.rotation.x=.013*Math.sin(1.183*se)+Oi(-j*.021,-.043,.043),ge.y=-.587+.031*Math.sin(1.43*se+.35),w.position.set(ge.x,-.528,ge.z),w.rotation.z=r.rotation.y,P.position.set(ge.x,-.523,ge.z),P.rotation.y=r.rotation.y,P.visible=Ce>.045&&!$;for(let{groupAt:H,i:U,side:J}of F){let ue=(se*1.24+U*.143+J*.32+3)%1;H.position.set(J*(.714+.25*ue),0,(j>0?-1:1)*(.25+ue*2.316)),H.scale.setScalar(Ce*Math.sin(Jt*ue))}if(Le){D.set(Le.x-Le.side*.89,.533,Le.z+.22);let H=$||ne?1:1-Math.exp(-13*W);L.lerp(D,H),x.getWorldPosition(R);let U=Math.atan2(L.x-R.x,L.z-R.z)-r.rotation.y;x.rotation.y=U,x.rotation.x=Math.atan2(R.y+.15-L.y,Math.hypot(L.x-R.x,L.z-R.z)),M.getWorldPosition(I)}let Fe=ae?Je(B/.174):k?Je(B/.18)*(1-Je((B-.54)/.65)):0,bt=Le?$?ae?.57:0:Fe*(.53+.52*(1-Je((B-.16)/1.38))):0,Lt=bt*(1-.85*Je((te-.15)/.69));Le&&(Q=L),Q&&(C(I,L,Lt),T.position.copy(L),E.position.set(L.x,.198,L.z)),b.material.opacity=(.34+.54*bt)*(1-.58*te),T.material.opacity=.85*Lt,E.material.opacity=.88*Lt;let yt=r.rotation.y+x.rotation.y;A.position.set(ge.x+Math.sin(yt)*1.02,-.528,ge.z+Math.cos(yt)*1.02),A.rotation.z=Jt*.5+yt,A.material.opacity=(.129+.23*Lt)*(1-.83*te),ne=!1}}var Hi=1515573,wn=3359573,vc=9978426,_a=13469516;var Is=16762216,Y0=12749918;function K0(e,t,i,r=1){let{beam:a,block:n}=e;for(let o of[-1,1]){let l=t+1.06*o;a([l,.27,i],[t+.31*o,3.05,i],.14,12278070,!1,!0),a([l,.27,i-.7],[t+.31*o,3.05,i-.7],.14,12278070,!1,!0),a([t-.9,.8,i],[t+.42,2.64,i],.055,wn)}n(t,3,i-.36,1.95,.18,1.46,Hi),n(t-.64*r,3.18,i-.41,.61,.74,1.1,10240303),n(t-.64*r,3.37,i+.17,.37,.35,.05,16758602,0,!0);let s=(o,l=0)=>[t+r*(o*5.41-.62),3.38+o*2.4+l,i];for(let o of[0,.36])a(s(0,o),s(1,o),.071,_a,!1,!0);for(let o=0;o<11;o++)a(s(o/11,o%2?.36:0),s((o+1)/11,o%2?0:.36),.046,vc);a(s(.08,.33),[t,5.6,i],.091,vc),a([t,5.6,i],s(.9,.38),.018,Hi),a(s(.98,.25),[t+r*4.68,4.1,i],.018,Hi),n(t+r*4.68,3.86,i,.19,.27,.16,_a)}function lM(e,t){let{drum:a,block:n,beam:s}=t;a(-1.18,0,-6.23,1.7,.36,wn,14),a(-1.18,.36,-6.23,1.32,.52,7693157,12,1.22);for(let v=0;v<4;v++){let m=1.13-v*.102;a(-1.18,.88+v*.86,-6.23,m,.86,v%2?11877171:13686483,14,m-.1);let p=.91+v*.86;for(let h of[.05,1.28,-1.27]){let y=-1.18+m*Math.sin(h),x=-6.23+m*Math.cos(h);n(y,p+.18,x,.18,.45,.064,Hi,h),n(y+.04*Math.sin(h),p+.23,x+.04*Math.cos(h),.095,.31,.03,Is,h,!0)}}a(-1.18,4.32,-6.23,.77,.26,Hi,14,1.27),a(-1.18,4.58,-6.23,1.27,.09,14787412,14),a(-1.18,4.67,-6.23,.768,.89,15308343,16,.768,!0);for(let v=0;v<14;v++){let m=Vt*v/14,p=Vt*(v+1)/14,h=(y,x,S)=>[-1.18+S*Math.sin(y),x,-6.23+S*Math.cos(y)];s(h(m,4.88,1.13),h(p,4.88,1.13),.018,Hi),s(h(m,4.64,1.13),h(m,4.88,1.13),.023,Hi),v%2||s(h(m,4.68,.79),h(m,5.63,.79),.063,Hi)}a(-1.18,5.55,-6.23,1.06,.16,Hi,14),a(-1.18,5.71,-6.23,1.07,.82,vc,14,.16),a(-1.18,6.48,-6.23,.091,.4,_a,7,.03);let o=nt(e,-1.18,5.135,-6.23),l=nt(o,0,0,.969),c=Tt(l);c.block(0,-.247,-.085,.644,.49,.335,wn),c.block(0,-.216,.094,.526,.43,.047,_a),c.block(0,-.164,.13,.432,.328,.029,16775116,0,!0),c.flush(!1);let u=nt(l,0,0,.15),f=Qt(u,0,0,.017,3.83,16767124,.96),d=Mt(),_=Mt();return{source:d,halo:f,aim(v){e.worldToLocal(_.copy(v)),o.rotation.y=Math.atan2(_.x- -1.18,_.z- -6.23);let m=Math.hypot(_.x- -1.18,_.z- -6.23)-l.position.z;return l.rotation.x=Math.atan2(o.position.y-_.y,m),u.getWorldPosition(d),d}}}function Cd(e,t,i,r,a,n){let{block:s,roof:o,beam:l}=e;s(t,0,i,r,a,2.75,n);for(let c=-2;c<=2;c++){let u=t+c*.17*r;s(u,.09,i+1.38,.058,a*.91,.096,7943983),s(u+.03,a+.03,i+.84,.039,.47,1.35,5465210,[.53,0,0])}s(t,.24,i+1.53,r+.12,.16,.17,7816515),s(t,.15,i+1.38,r+.07,.27,.14,wn),s(t,a-.2,i,r+.05,.21,2.83,Hi);for(let c=0;c<5;c++){let u=t+(c-2)*r*.19;s(u,.59,i+1.422,r*.138,a-.97,.094,Hi),c%3!==0&&(s(u,.73,i+1.478,r*.094,a-1.24,.039,Is,0,!0),s(u,a*.52,i+1.517,r*.097,.082,.037,wn))}o(t,a,i,r+.31,.85,3.19,r+.29,.21,3621979),s(t,a+.81,i,r+.43,.12,.26,_a);for(let c=0;c<8;c++){let u=t+r*(c-3.5)/8;l([u,a,i+1.59],[u,a+.83,i+.11],.026,wn)}s(t+.23*r,a+.39,i-.2,.36,.94,.41,6895928)}function cM(e,t,i){let r=nt(e,t,-.61,i),a=Tt(r);for(let n=-7;n<=7;n++){let s=Math.abs(n)/7,o=1.59-s**3*.89;a.block(0,0,.296*n,o,.43+.28*s,.302,Hi),a.block(0,.4+.28*s,.296*n,o,.12,.304,11817520),a.block(0,.52+.28*s,.296*n,o,.07,.304,13276506)}return a.block(0,.54,0,1.23,.76,1.46,8933444),a.block(0,.87,0,1.25,.31,1.48,Is,0,!0),a.block(0,1.19,0,1.43,.17,1.71,wn),a.block(.12,1.35,-.18,.43,.45,.47,11875636),a.beam([0,.64,1.06],[0,2.3,1.06],.039,13737570),a.beam([0,2.21,1.08],[0,.79,-1.83],.014,Hi),qa(r,a,0,1.95,1.08,.44,Is,!1),a.flush(),n=>{r.rotation.y=-.46+Math.cos(n*.32)*.046,r.rotation.z=Math.sin(n*1.42)*.043,r.position.y=-.62+.049*Math.sin(n*1.84)}}function gc(e,t,i,r,a){e.block(t,i,r,a,a,a,10048306);for(let n of[-1,1])e.block(t+n*a*.41,i,r+a*.52,.081,a,.07,13079383),e.block(t,i+a*(.5+.39*n),r+a*.52,a,.089,.07,13603412);e.beam([t-a*.34,i+.07,r+a*.54],[t+a*.34,i+a-.07,r+a*.54],.071,15510883,!1,!0);for(let n=-1;n<2;n++)e.block(t+n*a*.33,i+a,r,a*.302,.023,a*.98,11892040)}function hM(e,t){let i=new xn(.12,1.45,1,26,1,!0),r=new wi({transparent:!0,depthWrite:!1,side:ai,blending:Yi,uniforms:{power:{value:.35}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float power;varying vec2 st;void main(){
  float a=(.062+.33*pow(st.y,1.92))*(.88+.12*cos(st.x*6.28))*smoothstep(.0,.125,st.y);
  gl_FragColor=vec4(.99,.85,.565,a*power);
  }`}),a=new Ht(i,r),n=Mt(0,1,0);return e.add(a),(s,o)=>{let l=t.clone().sub(s);a.quaternion.setFromUnitVectors(n,l.clone().normalize()),a.scale.y=l.length(),a.position.copy(s).lerp(t,.5),r.uniforms.power.value=o,a.visible=o>.001}}function J0(e,t,i){let r=Ci(901),a=Tt(e),n=As(e,464171,2711685,16756582,-.56,-13.5,!0),s=X0(e,t),o=Z0(e,t,i),l=t?2.89:4.69,{beam:c,block:u,drum:f}=a,d=q0(e,a,l);u(0,-1,-6.8,36,1.15,4.44,1976634),u(0,.09,-6.8,36,.18,4.56,3293261);for(let M=0;M<45;M++)u(M*.8-17.6,0,-4.52,.49,.23,.18,M%2?_a:Hi);let _=nt(e,0,.08,-1.91);_.scale.set(1,.798,.652);let v=Tt(_),m=lM(_,v);Cd(v,1.96,-6.78,3.78,1.99,vc),Cd(v,-5.51,-6.86,4.44,2.25,6374231),Cd(v,10.08,-7.47,4.8,1.75,5325139),K0(v,6,-6.46,-1),K0(v,-9.36,-6.4,1);for(let M=-7;M<=7;M++){let b=M*1.77;M%3===0&&qa(_,v,b,.28,-4.69,.81,16763494,!0),Math.abs(M)>3&&(gc(v,b,.269,-5.05,.81),M%3===0&&gc(v,b,1.08,-5.05,.71)),Qt(_,b,.72,-4.36,2.62,16742461,.29)}v.flush();let p=[];for(let M of[-1,1]){u(M*l,-.254,3.62,2.47,.29,16.95,4074293);for(let b=0;b<47;b++){let w=-4.65+.36*b;u(M*l,.001,w,2.54,.156,.354,hi(b%2?7164512:8610134,.82+r()*.24));for(let A of[-1,1]){let T=M*l+A*1.11;u(T,.156,w,.028,.011,.041,_a),b%5===1&&(f(T,-.9,w,.128,1.51,4730422,9),f(T,.44,w,.142,.097,12552791,9),f(T,.56,w,.133,.06,13146986,9))}if(b%5===1&&b<46){let A=M*(l+1.11),T=.459,E=[A,T-.26,w+.9];c([A,T,w],E,.029,Y0),c(E,[A,T,w+1.8],.029,Y0)}}for(let b=0;b<7;b++){let w=M*(l+1.62+r()*.45),A=1.4*b-1.45;b===3||b===4||(u(w,-.34,A,1.44,.46,1.35,7818040),gc(a,w,.13,A,.88),b===2&&gc(a,w,1.04,A,.64))}for(let b of[-3.7,3.17,9.31]){let w=M*(l+1.09);qa(e,a,w,.21,b,.87,Is,!0),Ti(e,w-M*.39,.183,b,2.83,3.74,16756553,.49)}t||p.push(cM(e,8.9*M,2.25+M*1.3))}for(let M of[-2.79,9.37]){u(0,-.315,M,l*2,.36,1.48,5388354);let b=2*l-2.61,w=Math.round(b/.36);for(let A=0;A<w;A++)u((A-(w-1)/2)*b/w,.041,M,b/w-.009,.117,1.52,A%2?7492966:5588054);for(let A of[-1,1])for(let T=0;T<10;T++){let E=(T-4.5)*b/10;u(E,.167,M+A*.69,b/10,.048,.1,T%2?15643481:3880768)}}let h=i.map(M=>{let b=M.x-.89*M.side,w=M.z+.22;a.block(b,.16,w,.169,.24,.28,Hi);let A=nt(e,b,.4,w),T=Tt(A);T.block(0,0,0,.14,.16,.24,Is,0,!0),T.flush(!1);let E=Qt(A,0,.16,0,2,16763248,.5),C=Ti(e,M.x,.186,M.z,3.28,3.08,16758357,.54);return{hot:E,mark:C}});a.flush();let y=Mt(i[0].x,.23,i[0].z),x=hM(e,m.source),S=Qt(e,0,0,0,2.41,16759654,.43);return{floor:()=>.188,step(M,b){let w=s(M,b);d(M),n(M,w,b),p.forEach(C=>C(M)),o(M,b);let A=i[b.focus]||i[0],T=Mt(A.x,.38,A.z);y.lerp(T,b.still?1:1-Math.exp(-6.6*b.dt));let E=1-Je(b.age/1.27);return m.aim(y),x(y,(.61+E*.32)*(1-b.shot*.38)),S.position.copy(y),S.material.opacity=.29+E*.23,m.halo.material.opacity=(.63+.066*Math.sin(M*1.22)+E*.12)*(1-b.shot*.54),h.forEach((C,L)=>{let R=L===b.focus;C.hot.material.opacity=R?.77:.05,C.mark.material.opacity=R?.66+E*.31:.02}),w}}}function Q0(e){let t=nt(e.right,0,-.427,.028),i=nt(t),r=Tt(i);r.block(0,-.087,.12,.148,.151,.52,3158335),r.block(0,.044,.166,.164,.125,.69,14082787),r.block(0,.072,.49,.142,.084,.134,5595770),r.block(0,.079,.57,.087,.072,.025,2303546),r.block(0,-.241,-.02,.118,.25,.151,6895149),r.block(0,-.153,.177,.063,.082,.11,_a),r.block(0,.17,.426,.053,.036,.035,Hi),r.block(0,-.011,.055,.17,.061,.381,_a),r.flush();for(let n of i.children)n.material=e.right.material;i.scale.setScalar(1.23),t.visible=!1;let a=nt(i,0,.084,.61);return{wrist:t,hand:i,tip:a}}function e1(e,t){let i=[];function s(x){t.block(x,.202+1.02,-3.13,.195,.55,.076,3351347);for(let T of[.202+1.071,.202+1.49])t.block(x,T,-3.13+.046,.091,.046,.027,12880970);t.beam([x,.202+1.16,-3.13],[x,.202+1.35,-3.13+.3],.046,3351347),t.beam([x,.202+1.31,-3.13],[x,.202+1.35,-3.13+.3],.037,3351347),t.beam([x,.202+.94,-3.13+.19],[x,.202+1.73,-3.13+.378],.058,7880755,!1,!0),t.drum(x,.202+1.285,-3.13+.272,.096,.106,3351347,8),t.drum(x,.202+1.58,-3.13+.353,.085,.197,3351347,8,.161),t.drum(x,.202+1.636,-3.13+.354,.126,.046,12880970,8,.142),t.drum(x,.202+1.764,-3.13+.365,.162,.069,3351347,8,.176);for(let T=0;T<5;T++){let E=T*Vt/5,C=.133*Math.cos(E),L=.133*Math.sin(E);t.drum(x+C,.202+1.791,-3.13+.36+L,.026,.109,12880970,5,.011)}let b=1.809+.202,w=Qt(e,x,b+.239,-3.13+.418,2.52,16747301,.68),A=Qt(e,x,b+.03,-3.13+.246,2.94,16349212,.31);i.push({x,y:b,z:-3.13+.356,halo:w,light:A,seed:i.length*2.37,power:1})}let o=new ci,l=new li(new Float32Array(1080),3).setUsage(ma),c=new li(new Float32Array(l.array.length),3).setUsage(ma);o.setAttribute("position",l),o.setAttribute("color",c),o.setAttribute("normal",new li(new Float32Array(l.array.length),3));let u=new Ht(o,new ga({vertexColors:!0,side:ai}));u.frustumCulled=!1,e.add(u);let f=new Ye(16732950),d=new Ye(16755995),_=new Ye(16766023),v=new Ye(16774318),m=0,p=(x,S,M,b)=>{l.setXYZ(m,x,S,M),c.setXYZ(m,b.r,b.g,b.b),m++};function h(x,S,M,b,w,A,T,E){for(let L=0;L<5;L++){let R=Vt*L/5,I=Vt*(L+1)/5,D=x+w*Math.sin(R),P=M+w*Math.cos(R),F=x+w*Math.sin(I),V=M+w*Math.cos(I),j=S+.32*b,Q=A*.23;p(D,S,P,T),p(F,S,V,T),p(D+Q,j,P,T),p(D+Q,j,P,T),p(F,S,V,T),p(F+Q,j,V,T),p(D+Q,j,P,T),p(F+Q,j,V,T),p(x+A,S+b,M-.031,E)}}function y(x,S){m=0;for(let M of i){let{x:b,y:w,z:A,seed:T}=M,E=S.still?1:Je((S.age-.118)/.315);S.state==="lose"?M.power=1-E:S.still||S.dt===0?M.power=1-S.loss:M.power+=(1-M.power)*(1-Math.exp(-7*S.dt));let C=.082*Math.sin(x*9.22+T)+.064*Math.sin(x*14.7+.71*T),L=Math.sin(2.36*x+.37*A)*.071+.049*Math.sin(x*6.34+T),R=M.power*1.055,I=R*(.558+C+S.march*.081),D=R*.129;M.halo.material.opacity=M.power*(.72+C+S.march*.15),M.light.material.opacity=M.power*(.29+C*.39),!(R<.008)&&(h(b,w,A,I,D,R*(.084+L),f,d),h(b-D*.695,w,A+.018,I*(.67-.96*C),D*.56,R*(-.071+L),d,f),h(b+D*.792,w,A+.041,I*(.49+.81*C),D*.47,R*(.086+L),_,d),h(b,w+.013,A+D*.74,I*.682,D*.608,R*(.032+L*.61),v,_))}u.visible=m>0,o.setDrawRange(0,m),m&&(l.needsUpdate=!0,c.needsUpdate=!0)}return{sconce:s,update:y}}function t1(e,t,i){let r=new ci,a=new Float32Array(t*56*9),n=new Float32Array(a.length),s=new li(a,3).setUsage(ma),o=new li(n,3).setUsage(ma),l=new li(new Float32Array(a.length),3);r.setAttribute("position",s),r.setAttribute("color",o),r.setAttribute("normal",l);let c=new Ht(r,new ga({vertexColors:!0,side:ai}));c.frustumCulled=!1,e.add(c);let u=(i?[1183266,3019819,4594486,8793155,2496565,12272208]:[3156803,16048036,16773327,12695731,6842757,16755516]).map(v=>new Ye(v)),f=0;function d(v,m,p,h){let y=u[h];for(let x of[v,m,p])s.setXYZ(f,x.x,x.y,x.z),o.setXYZ(f,y.r,y.g,y.b),f++}function _({x:v,y:m,z:p,yaw:h,bank:y,scale:x,beat:S,fold:M}){let b=Math.cos(h),w=Math.sin(h),A=Math.cos(y),T=Math.sin(y),E=(V,j,Q)=>{let ne=A*V-T*j;return{x:v+x*(b*ne+w*Q),y:m+x*(T*V+A*j),z:p+x*(b*Q-w*ne)}},C=E(0,.099,.241),L=E(0,-.141,.034),R=E(0,.129,-.073),I=E(0,.016,-.412),D=Math.sin(S),P=Math.cos(S-.43),F=1-M;for(let V of[-1,1]){let j=(k,Se,Ee)=>E(V*k,Se,Ee),Q=j(.129,.01,.035),ne=j(i?.125:.188,-.064,i?-.4:-.57);d(L,C,Q,0),d(Q,C,R,1),d(L,Q,ne,i?0:3),d(R,Q,ne,i?4:1),d(I,ne,R,0),i?(d(j(.101,.048,.132),C,j(.119,.259,.092),0),d(j(.101,.052,.119),j(.115,.231,.106),R,2)):(d(j(.065,.066,.19),C,E(0,.046,.39),5),d(L,j(.061,-.205,0),j(.108,-.207,.065),0));let le=(k,Se,Ee)=>j(qt(.09+(k-.1)*.086,k,F),qt(.05-k*.106,Se+(.26+.71*k)*D*k*.64,F),qt(.08-k*.546,Ee+.11*k*P,F)),se=le(.36,.204,.065),de=le(.596,.29,.179),O=le(1.04,i?.051:.172,-.269),G=le(.824,i?.033:.08,-.195),$=le(.72,i?-.123:.043,-.348),B=le(.534,i?-.039:.013,-.213),W=le(.421,i?-.174:.014,-.357),te=le(.285,-.091,-.224);d(Q,se,te,1),d(te,se,de,i?1:2),d(te,de,W,i?0:3),d(W,de,B,i?1:3),d(de,B,$,i?2:4),d(de,$,G,i?1:0),d(de,G,O,i?0:4);let ae=le(.592,.248,.126);d(Q,se,ae,2),d(se,de,ae,i?3:1),d(de,O,ae,i?3:4)}}return v=>{f=0;for(let m of v)m&&m.scale>.003&&_(m);c.visible=f>0,r.setDrawRange(0,f),f&&(s.needsUpdate=!0,o.needsUpdate=!0)}}var zr=Ci(143705),r1=Array.from({length:32},(e,t)=>({start:.46+t*.047+zr()*.109,life:1.14+.41*zr(),x:(zr()-.5)*.51,y:1.886+.193*zr(),z:-3.98-.14*zr(),arc:2.81+zr()*4.97,rise:.61+zr()*2.48,side:t%2?-1:1,depth:4.38+zr()*1.31,seed:zr()*Vt,speed:21+zr()*10,size:.167+zr()*.119+(t%7===4?.076:0)}));function uM(e){let t=[];for(let i of r1){let r=(e-i.start)/i.life;if(r<0||r>1)continue;let a=Math.sin(r*9+i.seed),n=Je((r-.06)/.69),s=i.size*(.68+.81*n)*Je(r/.09)*(1-Je((r-.813)/.187)),o=i.x+i.side*(i.arc*r**1.62+a*.17*n),l=i.y+1.39*r+i.rise*r**1.71+.133*n*Math.sin(14*r+i.seed),c=i.z+r*i.depth;t.push({x:o,y:l,z:c,scale:s,beat:r*i.speed+i.seed,fold:0,yaw:i.side*(.078+.47*n),bank:i.side*(.14+.29*a)})}return t}var i1=[[-1.65,3.32,-3.65],[1.65,3.32,-3.65],[-3.55,2.65,-5.61],[3.55,2.65,-5.61],[-.55,3.32,-3.65],[1.1,3.32,-3.65]];function dM(e){return[0,1,2,3].map(t=>{let i=11.6+t*.95,r=e/i+[.095,.017,.578,.857][t],a=Math.floor(r),n=(r-a)*i,s=t<2?t:4+t%2,o=t<2?3-t:2+t%2,l=i1[a%2?o:s],c=i1[a%2?s:o],u=3.11+t*.18,f=Math.min(1,n/u),d=Je(f),_=Math.sin(f*Jt),v=Je(f*8)*(1-Je((f-.81)/.19)),m=_*(1.35+t*.22)+v*.072*Math.sin(e*10.4+t),p=Math.sign(c[0]-l[0]);return{x:qt(l[0],c[0],d),y:qt(l[1],c[1],d)+m+.075,z:qt(l[2],c[2],d)+_*(1.69+.22*t),yaw:p*(.72+v*.52)+.13*Math.sin(e*1.84+t),bank:v*Math.cos(Jt*f)*.246,scale:.368+t*.021,beat:e*(11.38+t*.47)+t*.531,fold:1-v}})}function a1(e){let t=t1(e,r1.length,!0),i=t1(e,4,!1);return(r,a)=>{let s=(a.still?0:1-Je(a.shot*2.2))*(1-Je(a.loss*2));i(s>0?dM(r).map(o=>({...o,scale:o.scale*s})):[]),t(!a.still&&a.state==="lose"?uM(a.age):[])}}function n1(e,t){let i=-t-8;return-.28+Math.min(4,i*.206)+.56*Math.sin(e*.39+t*.33)+.26*Math.sin(e*.82-t*.27)+.33*Math.cos(e*.24-t*.69)}function s1(e){let t=nt(e),i=Ci(2702),r=Tt(t),{drum:a,beam:n,stone:s,tri:o}=r,l=(f,d,_,v,m)=>{a(f,d-.38*v,_,.081*v,1.19*v,3157303,5,.047*v);let p=4;for(let h=0;h<p;h++){let y=(.56-.083*h)*v,x=d+(.18+.38*h)*v,S=i()*Jt;a(f,x,_,y,v*(.81-.031*h),hi(m,.82+h*.136),7,y*.09,!1,S),a(f,x-.07*v,_,y*.65,v*.11,hi(m,.57),7,y*.97,!1,S)}},c=(f,d,_,v,m)=>{a(f,d-.37,_,.136*v,1.48*v,4928561,5,.073*v);for(let p=0;p<5;p++){let h=p*Vt/5,y=f+Math.cos(h)*v*.41,x=_+Math.sin(h)*v*.44;n([f,d+.36*v,_],[y,d+.87*v,x],.041*v,3681589),s(y,d+(1.06+i()*.31)*v,x,.54*v,.65*v,.61*v,hi(m,.82+i()*.42),h)}s(f,d+1.52*v,_,.724*v,.72*v,.71*v,hi(m,1.38),.29)};for(let f=-30;f<30;f++)for(let d=0;d<21;d++){let _=(m,p)=>[m*1.55,n1(m*1.55,-7.3-p*1.36),-7.3-p*1.36],v=hi(d<3?4607285:1851205,.8+i()*.4);o([_(f,d),_(f+1,d),_(f+1,d+1)],v),o([_(f+1,d+1),_(f,d+1),_(f,d)],v)}let u=[{z:-22,h:2.19,t:[2504275,2570581,3230050],step:2.25},{z:-18.4,h:2.08,t:[2374222,2048075,3560298],step:1.87},{z:-15.45,h:1.85,t:[1786184,1261123,2511708],step:1.37},{z:-13.12,h:1.72,t:[2115396,3434078,1851717],step:1.14},{z:-11.28,h:1.51,t:[2318667,2314572,2643027],step:1.05},{z:-9.55,h:1.23,t:[3428161,4285255,6321990],step:1.18}];for(let[f,d]of u.entries())for(let _=-28;_<28;_+=d.step*(i()*.43+.78)){let v=d.z+i()*1.33-.5,m=n1(_,v)-.15,p=d.h*(.54+i()*.58+Math.abs(Math.sin(_*.47))*.3),h=d.t[Math.floor(i()*3)];f>2&&i()<.23&&Math.abs(_)>3.8?c(_,m,v,p*.92,i()>.5?10764330:11363113):l(_,m,v,p,h)}for(let f of[-1,1])for(let d=0;d<42;d++){let _=f*(11+i()*13),v=-7.5+i()*5.4,m=.69+i()*1.78;s(_,-.44,v,m*1.31,m*.96,m*1.34,4542794,d),d%6===0?c(_,.31,v,m*.72,12609585):l(_,.12,v,m*.78,d%2?2311236:3366226)}r.flush(!1)}var _c=11569266,Ps=16768930,l1=16761699,Mr=14660708,fM=2574195,c1=2303044,pM=3746881,mM=7970130,ko=[6247523,5785172,7953764,7692139,9663331];function Tn(e,t,i,r,a,n,s,o=!1){let{drum:l,box:c,block:u,beam:f}=e,d=10,_=i+n;l(t,i,r,a*1.12,.41,8938588,d,a),l(t,i+.4,r,a,n-.38,13872518,d,a*.91),l(t,_-.32,r,a*.96,.095,14922603,d,a*1.04),l(t,_-.1,r,a*1.05,.16,Ps,d,a*1.18),l(t,_+.06,r,a*1.19,.14,c1,d,a*1.26),l(t,_+.18,r,a*1.26,.09,Mr,d,a*1.25);for(let m=0;m<d;m++){let p=(m+.5)*Vt/d,h=Math.cos(p),y=Math.sin(p),x=t+a*.9*y,S=r+a*.9*h;u(x,_-a*1.38,S,a*.25,a*.88,a*.05,pM,p),(m%3||o)&&u(x+y*.027,_-a*1.29,S+h*.027,a*.13,a*.65,a*.052,l1,p,!0),n>2.55&&(u(x,_-a*2.5,S,a*.21,a*.47,a*.11,6047829,p),u(x+y*.065,_-a*2.5,S+h*.065,a*.08,a*.4,a*.03,16760938,p,!0))}for(let m=0;m<3;m++)l(t,i+.5+m*.27,r,a*(1.01-m*.008),.038,11831657,d);for(let m=0;m<d;m+=2){let p=Vt*m/d;u(t+a*.977*Math.sin(p),i+.06,r+a*.977*Math.cos(p),.12,n-.37,.16,14335125,p)}let v=_+.27;l(t,v,r,a*1.25,s*.26,fM,d,a*.77),l(t,v+.26*s,r,a*.79,s*.68,3101827,d,a*.11);for(let m=0;m<4;m++){let p=.29+m*.143,h=a*(.8-(p-.26)*1.016);l(t,v+p*s,r,h+.025,.057,4612487,d,h+.015)}l(t,v+.94*s,r,a*.145,.2,Mr,d,.01);for(let m=0;m<d;m+=2){let p=m*Vt/d,h=(y,x)=>[t+Math.sin(p)*a*x,y,r+Math.cos(p)*a*x];f(h(v,1.252),h(v+s*.26,.795),.018,Mr),f(h(v+s*.26,.795),h(v+s*.94,.11),.016,Mr)}return l(t,v+s,r,.025,o?.72:.29,16170337,6,.018),v+s}function gM(e,t,i,r,a,n){let{block:s}=e;s(t,r,n,i,a,1.44,_c),s(t,r+a-.18,n,i+.1,.15,1.54,Ps),s(t,r+a-.4,n,i+.11,.12,1.58,9267029);for(let l=0;l<6;l++)for(let c=0;c<12;c++){if((l+5)*(c+11)%4===0)continue;let u=t-i/2+(c+.5+l%2*.38)*i/12;s(u,r+.12+l*.34,n+.721,.46,.31,.022,hi(11834240,.81+(c+36)*l%13*.028))}let o=Math.max(1,Math.round(i/.64));for(let l=0;l<o;l++){let c=t-i/2+(l+.5)*i/o;s(c,r+a,n+.54,.36,.42,.46,14859405),l%2===1&&(s(c,r+.55,n+.735,.14,.68,.06,4666440),s(c,r+.68,n+.77,.066,.45,.04,16495441,0,!0),s(c-.54,r,n+.81,.18,a-.45,.29,13411451))}}function o1(e,t,i,r,a,n,s){e.block(t,i-n,r,a,n,.044,s),e.tri([[t-a*.5,i-n,r+.001],[t+a*.5,i-n,r+.001],[t,i-n-.35,r+.001]],s),e.block(t,i,r,a+.24,.08,.12,Mr);for(let l of[-1,1])e.block(t+l*(a*.5-.04),i-n,r+.031,.033,n,.023,Mr);let o=i-n*.49;e.tri([[t,o+.28,r+.034],[t-.129,o,r+.034],[t,o-.28,r+.034],[t+.129,o,r+.034]],Ps,!0),e.block(t,o-.02,r+.04,.43,.04,.025,Mr)}function vM(e,t,i){let{block:a,drum:n,beam:s}=t;for(let b of[-1,1]){gM(t,5.8*b,6,.33,2.66,-4.65-1.5),Tn(t,5.72*b,.24,-4.65-1.33,.88,3.26,1.46),Tn(t,9.83*b,.09,-4.65-1.98,1.1,3.14,2),Tn(t,3.5*b,.37,-4.65-2.37,.62,3.65,1.83),a(1.96*b,.31,-4.65,1.16,3.25,2.35,12884597),a(1.7*b,.33,-4.65+1.26,.32,2.14,.44,15710845),a(1.7*b,2.28,-4.65+1.25,.48,.18,.62,Ps),a(1.64*b,.28,-4.65+1.3,.47,.35,.61,_c);let w=Tn(t,2.58*b,.34,-4.65+.05,.72,3.12,1.67);i.push(gd(e,2.58*b,w+.32,-4.65,11872056,.76,.32,b)),o1(t,b*2.58,3.02,-4.65+.82,.65,1.17,9450308)}a(0,3.15,-4.65,3.8,.6,2.84,11831141),a(0,3.74,-4.65,4.52,.19,2.45,12292202),t.roof(0,3.92,-4.65-.1,4.19,1.21,1.85,3.51,.16,2111589),a(0,5.13,-4.65-.12,3.77,.08,.19,Mr);for(let b=-2;b<=2;b++){let w=b*.73;a(w,4.02,-4.65+.71,.38,.52,.21,13078627),a(w,4.14,-4.65+.84,.18,.29,.065,l1,0,!0),t.roof(w,4.54,-4.65+.68,.52,.26,.61,.12,.18,3161438)}for(let b of[-1,1])o1(t,b*1.85,3.78,-4.65+1.32,.54,1.31,10039602);t.tri([[-.25,3.55,-4.65+1.57],[0,3.81,-4.65+1.57],[.25,3.55,-4.65+1.57],[0,3.26,-4.65+1.57]],16764785,!0);for(let b=-3;b<=3;b++)a(b*.55,3.91,-4.65+1,.33,.32,.52,13014897);a(0,3.385,-4.65,3.04,.2,2.27,12028529);for(let b=0;b<21;b++){let w=Jt*b/21,A=Jt*(b+1)/21,T=(E,C)=>[C*Math.cos(E),2.02+C*Math.sin(E),-4.65+1.465];t.tri([T(w,1.36),T(w,1.6),T(A,1.6),T(A,1.36)],b%2?16305807:13931367)}Rs(t,0,1.99,-4.65+1.175,1.36,.28,.5,16306331,17);let o=nt(e),l=Tt(o),c=-4.65-.5;l.block(0,.21,c,2.78,3.09,.12,13525293,0,!0);for(let b=0;b<8;b++)l.block(0,.293+b*.075,-4.65+.82-b*.175,2.67,.091,.191,hi(16762485,.74+b*.045),0,!0),l.block(0,.369+b*.075,-4.65+.921-b*.175,2.5,.016,.015,16768920,0,!0);let u=[];for(let b=0;b<25;b++){let w=Jt*b/24;u.push([1.12*Math.cos(w),1.96+1.12*Math.sin(w),c+.08])}l.tri(u,16764006,!0),l.block(0,.86,c+.063,2.23,1.11,.04,16762213,0,!0);let f=[];for(let b of[-1,1]){for(let E=0;E<3;E++){let C=b*(.69+.237*E);l.block(C,.865,c+.147,.11,1.24-.053*E,.099,11818795),l.block(C,.87,c+.204,.027,1.18,.021,16771730,0,!0)}let w=nt(e,b*1.332,.285,-4.65+1.112);f.push({leaf:w,sign:b});let A=Tt(w),T=-b;for(let E=0;E<7;E++){let C=(E+.5)*.19,L=1.77+Math.sqrt(Math.max(.025,1.355**2-(1.332-C)**2));A.block(T*C,0,0,.19,L,.115,E%2?6896948:7685688),A.block(T*(C-.092),.002,.06,.009,L-.004,.011,4926514)}for(let E=0;E<3;E++){A.block(T*.664,.22+E*.72,.082,1.328,.103,.078,3220787);for(let C of[.185,.53,.89,1.18])A.block(T*C,.238+E*.72,.131,.064,.064,.035,Mr)}A.block(T*1.301,0,.08,.058,3.08,.071,Mr),A.drum(T*1.1,.897,.156,.086,.155,Mr,6),A.flush()}for(let b=0;b<8;b++){let w=b*Jt/4,A=(T,E)=>[E*Math.cos(T),1.95+E*Math.sin(T),c+.177];l.tri([A(w,0),A(w-.28,.253),A(w,b%2?.39:.606),A(w+.28,.253)],16773045,!0)}l.flush(!1);let d=o.children.map(({geometry:b,material:w})=>{let A=b.getAttribute("color"),T=A.array.slice(),E=new Float32Array(T.length);for(let C=0;C<T.length;C+=3){let L=T[C+1],R=b.getAttribute("position"),I=R.getY(C/3),D=R.getX(C/3),P=(1-.49*Math.min(1,Math.abs(D)/1.2))*(1-.21*Math.min(1,Math.abs(I-1.65))),F=L>.79,V=L>.68;E[C]=w.isMeshBasicMaterial?F?.045:V?.97:(.082+1.43*L*L)*P:.078,E[C+1]=F?.002:V?.089:.006+.016*L,E[C+2]=F?.018:V?.052:.031+.033*L}return{paint:A,gold:T,crimson:E}}),_=-1,v=new Ye(16719941),m=new Ye(16749363),p=Qt(e,0,2.52,-4.65+1.61,5.38,16713254,0),h=[-1,1].map(b=>Qt(e,b*1.17,1.77,-4.65+1.57,2.14,16714274,0));for(let b=0;b<11;b++){let w=Vt*b/11,A=Vt*(b+1)/11,T=(E,C)=>[Math.cos(E)*C,4.59+Math.sin(E)*C,-4.65+.98];t.tri([T(w,0),T(w,.42),T(A,.42)],b%2?14977848:16768124,!0),s(T(w,.43),T(A,.43),.047,Mr),s(T(w,.05),T(w,.4),.022,c1)}for(let b of[-1,1]){for(let w=0;w<4;w++){let A=b*(3.21+w*.62);a(A,.33,-4.65-.68,.42,1.71,.21,6768199),a(A,.58,-4.65-.56,.28,1.27,.1,3745081),a(A,.66,-4.65-.503,.17,1.07,.04,16757580,0,!0),a(A,1.15,-4.65-.473,.19,.061,.03,7422516),Rs(t,A,2.05,-4.65-.67,.18,.057,.25,Ps,7)}for(let w=0;w<23;w++){let A=b*(2.92+w*.19),T=1.81+.3*Math.sin(w*.73);w%4&&t.stone(A,T,-4.65-.71,.17,.42+.14*(w%3),.17,w%3?4544306:8623432,w*.41)}}let y=Qt(e,0,1.58,-4.65+1.63,5.1,16753203,.1),x=Ti(e,0,.39,-4.65+2.38,5,4,16756304,.24),S=new Um(16749363,4.5,6,1.35);e.add(S),S.position.set(0,1.9,-4.65+2.35),a(-.44,.44,-4.65-2.22,4.75,3.83,2.29,_c),t.roof(-.44,4.23,-4.65-2.22,4.92,.68,2.4,4.49,.1,3425643),Tn(t,1.22,.54,-4.65-2.57,.74,3.72,1.87);let M=Tn(t,-.74,.32,-4.65-1.8,.96,4.98,1.96,!0);return i.push(gd(e,-.74,M+.72,-4.65-1.8,12595768,1.27,.5)),Tn(t,-1.23,.31,-4.65-3.22,.52,3.8,1.24),(b,w,A,T,E)=>{if(A!==_){for(let{paint:R,gold:I,crimson:D}of d){for(let P=0;P<I.length;P++)R.array[P]=qt(I[P],D[P],A);R.needsUpdate=!0}_=A,S.color.copy(m).lerp(v,A),y.material.color.copy(S.color),x.material.color.copy(S.color)}for(let{leaf:R,sign:I}of f)R.rotation.y=-I*w*1.448;let C=E?0:Je((T-.14)/.61)*(1-Je((T-1.13)/1.47)),L=A*w*(.63+.33*C+(E?0:.04*Math.sin(b*5.4)));y.material.opacity=(.111+.37*w)*(1-.7*A),x.material.opacity=.16+w*.68,p.material.opacity=L*.35,h.forEach(R=>R.material.opacity=L*.3),S.intensity=2+w*(8.15-3.1*A)+L*4.4}}function xc(e,t,i,r,a,n){e.drum(t,i,r,.12*a,a*.7,4664628,6);let s=n(),o=s>.72?[1453628,1593420,2650196]:s>.26?[1455672,2122583,5870940]:[2702660,3234640,5864257];for(let l=0;l<3;l++)e.drum(t,i+(.29+l*.46)*a,r,(.65-.12*l)*a,(.99-.07*l)*a,o[l],7,0,!1,n()*.82)}function xM(e,t,i,r,a,n){e.drum(t,i,r,.19*a,a*1.46,7355698,6,.12*a);for(let s=0;s<5;s++){let o=s*Vt/5,l=Math.cos(o)*.51*a,c=Math.sin(o)*.52*a;e.beam([t,i+.66*a,r],[t+l,i+1.32*a,r+c],.074*a,6108463),e.stone(t+l,i+1.45*a,r+c,.71*a,.7*a,.74*a,s%2?12143661:14709293,o)}e.stone(t,i+1.94*a,r,a*.91,.79*a,a*.9,15834425,.22);for(let s=0;s<5;s++)e.stone(t+(n()-.5)*a*1.55,i+(1.82+n()*.4)*a,r+(n()-.5)*a*1.6,a*.39,a*.31,a*.45,16760149,s)}function h1(e,t){s1(e);let i=Tt(e),r=Ci(181),a=[],n=e1(e,i),{block:s,drum:o,beam:l}=i,c=As(e,869984,4230297,16562544,-.77,-9.95),u=nt(e,0,.07,0),f=Tt(u),d=vM(u,f,a),_=a1(e);for(let x of[-1,1])n.sconce(x*2.054);f.flush(),u.scale.set(1,.766,1),s(0,-2.3,-6.24,22,2.61,5.54,7821413),s(0,.24,-5.15,20,.09,4.2,10912103);for(let x=0;x<11;x++){let S=.34-x*.026;for(let M=-2;M<=2;M++)s(M*1.01,S-.15,-3.18+.34*x,.995,.15,.33,hi(14923136,.83+r()*.21));s(0,S+.012,-3.18+.34*x,2.69,.012,.338,8991549);for(let M of[-1,1])s(1.178*M,S+.026,-3.18+.34*x,.053,.012,.336,14987105);for(let M of[-1,1])x===2||x===3||(s(M*2.61,S-.38,-3.18+x*.34,.32,.63,.35,9925471),s(M*2.61,S+.23,-3.18+x*.34,.39,.12,.35,15118464))}for(let x of[-1,1]){let S=t?4.82:6.52,M=.5*(S+2.45);s(M*x,-.74,-2.55,S-2.4,.95,2.13,7229522);for(let b=0;b<5;b++){let w=-3.41+b*.416;s(x*M,.143,w,S-2.45,.14+(4-b)*.02,.403,b%2?11637880:11438196)}s(x*M,.126,-1.39,S-2.45,.27,.22,14267261);for(let b=0;b<5;b++){let w=x*(2.86+b*(S-3.26)/4);s(w,.32,-1.38,.22,.26,.21,13410418)}Ti(e,x*(S-.9),.357,-2.4,2.82,2.16,16760648,.22)}let v=t?4.94:8.44,m=t?11.35:9.3;s(0,-1.43,(m+.02)*.5,v*2,1.48,m+.18,7498072),s(0,.033,(m+.02)*.5,v*2,.046,m+.18,6516300);let p=Math.ceil(m/.58);for(let x=0;x<p;x++){let S=.18+x*.58;for(let M=-11;M<=11;M++){let b=(M+(x%2?.5:0))*.805;if(Math.abs(b)>v-.31)continue;let w=Math.abs(b),A=w<2.09||[.8,4.45,7.86].some(C=>Math.abs(S-C)<1.15),T=A?10649712:6709611,E=Math.abs(w-2.13)<.29;w>v-1.3&&!A&&r()<.43||s(b,.076,S,.804,.04+r()*.013,.578,hi(E?11769461:T,.86+r()*.24))}}for(let x=0;x<18;x++)for(let S of[-1,1]){let M=.34+x*.523;if(M>m)continue;let b=S*1.62;s(b,.132,M,.038,.008,.52,12883552),x%3===0&&s(b,.137,M,.144,.01,.144,14922852,.78539)}let h=t?4.3:3.83;for(let x=0;x<8;x++){let S=x*Jt/4,M=(w,A,T)=>[w*Math.sin(S+A),T,h+w*Math.cos(S+A)],b=x%2?1.31:1.89;i.tri([M(.09,0,.14),M(.62,-.4,.14),M(b,0,.14)],11175783),i.tri([M(.09,0,.14),M(b,0,.14),M(.62,.4,.14)],7624536)}for(let x of[-1,1]){for(let S=0;S<21;S++){let M=-6.95+S*.93,b=x*((M<-.4?10.4:v)+r()*.9),w=M<-.4?1.23:r()*.53;i.stone(b,w-1.7,M,1.6,1.82,1.9,ko[S%5],r()*Jt),i.stone(b,w-.06,M,1.15,.34,1.62,hi(mM,.77+r()*.28),S),(S+(x<0?1:0))%6===1?xM(i,b+x*.37,w,M,.89+r()*.46,r):S%4!==2&&xc(i,b+x*.31,w,M,.75+r()*.72,r)}for(let S=0;S<13;S++){let M=x*(3.3+S*.8);i.stone(M,-.58,-4.18,1.04,1.26,1.09,ko[S%ko.length],r()*3),S%3===1&&M*x>6&&xc(i,M,.49,-4.12,.6+r()*.48,r)}for(let S=0;S<11;S++){let M=.62+S*.89;if(M>m)continue;let b=x*(v-.19);if(s(b,.09,M,.31,.25,.83,8480340),s(b,.34,M,.36,.06,.85,13019e3),S%3===1)for(let w=0;w<8;w++){let A=r()*6.28,T=r()*.63;i.stone(b+Math.sin(A)*T,.26,M+Math.cos(A)*T,.24,.24,.2,hi(6920536,.7+r()*.5),A)}}for(let S of[.35,3.62,6.93,9.9]){if(S>m)continue;let M=x*(v-.38);s(M,.1,S,.47,.7,.48,_c),s(M,.8,S,.56,.11,.58,Ps)}for(let S=0;S<80;S++){let M=x*(v-1.07+r()*1.35),b=r()*m,w=.12+r()*.19;i.stone(M,.126,b,.085,w,.1,r()<.25?16169030:6782542,r()*Vt)}for(let S=0;S<24;S++){let M=x*(1+r()*12);if(i.stone(M,-.99,m+.1+r()*1.8,1.4,1.06+r(),1.79,ko[S%5],r()*Vt),S%6===0){let b=r()+.74,w=!t&&Math.abs(M)<v;xc(i,M,.06,m+1.22,w?.26*b:b,r)}}}for(let x=0;x<27;x++){let S=(r()>.5?1:-1)*(10.8+r()*11),M=r()*13-7;i.stone(S,-.59,M,2,1.3+r()*2,2.8,ko[x%4],r()*Vt),xc(i,S,1.4,M,.77+r()*1.1,r)}i.flush();let y=[];for(let x=0;x<10;x++){let S=(x%2?1:-1)*(.68+r()*.39);Ti(e,S,.27,-1.7+r()*.47,.49,.36,16764015,.14)}for(let x=0;x<8;x++){let S=-.16-x*.365,M=bd(S)+.048,b=Ti(e,0,M,S,1.5,.42,16760656,0);y.push(b)}return{floor:bd,step(x,S){c(x);let M=S.gate||0;d(x,M,S.loss,S.age,S.still),_(x,S),n.update(x,S),a.forEach(b=>b(x)),y.forEach((b,w)=>b.material.opacity=Je(S.march*1.6-w*.085)*(.46+M*.42)*(1-S.loss))}}}var Ds=[{sky:12111615,bounce:12940649,key:16765847,fog:12287364,accent:16761417,light:2.49,ambient:1.03},{sky:7916287,bounce:16755826,key:16766098,fog:480106,accent:6422495,light:1.91,ambient:1.27},{sky:9484525,bounce:6314640,key:10076668,fog:1585738,accent:16758113,light:1.31,ambient:1.08}];function u1(e,t){let i=new Ql,r=new ys(-12,12,8,-8,.05,120),a=new ed(16770748,2.2);a.position.set(-12,16,1),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:48}),a.shadow.bias=-36e-5,a.shadow.normalBias=.022;let n=new Pm(14939391,15438952,1.9),s=new ed(9364223,1.63);s.position.set(4,8,11),i.add(a,n,s);let o=0,l=0,c=0,u=0,f=1,d=!1,_=!1,v=0,m=null,p=0,h=0,y=null,x="",S,M,b,w,A=[],T=[],E=[],C="",L=0,R=-1,I=new Set,D=[],P=[],F=new Set,V=[],j=0,Q=0,ne=0,le=0,se=!1,de=0,O=null,G=null,$=!1,B=0,W=null,te=!1,ae=0,k=0,Se=0,Ee=0,Le,we=[],ge=null,Ce=-9,Fe=0,bt=null,Lt=-1,yt=[],H=null,U,J=T0(),ue=()=>d?.012:p===0?.097:.038,pe=[h1,j0,J0];function ce(q){let be=q.clone().project(r);return{x:(be.x+1)*o*.5,y:(1-be.y)*l*.5}}function Ve(){se=!1,Q=ue(),le=0}function Me(){we=E.map(ye=>({i:ye,x:A[ye].target.x,height:A[ye].height,radius:A[ye].radius})),Le=P0(o,l,f,d,_,p,we,j);let q=(c+7)/l,be=(u-24)/l,De=Math.max(...T.map(ye=>ye.z)),He=Math.sin(Le.pitch)*De*f/l;Le.horizon=Math.min(Le.horizon+.038,be-He-.012),Le.top=q,Le.bottom=be,Le.screenFocus=(q+be)*.5+.034,Le.targetH=Math.max(Le.targetH,2.55/Math.max(.36,(be-q)*.75)),ge&&(ge.eye=Ke(ge.ids))}function $e(q,be,De=0){if($||te){W=null,B=0;return}if(Math.abs(q-B)<1e-4){W=null,B=q;return}W={from:B,to:q,span:be,start:v+De}}function Ke(q){return k0(Le,p,q.map(be=>({i:be,...T[be],height:A[be].height,radius:A[be].radius})))}function ve(q){if($||te)return;if(!q){if(!ge)return;if(B<.001){B=0,ge=W=null;return}(W?.to!==0||W.start>v)&&($e(0,Math.max(.24,.48*B)),W&&(W.eye=O));return}Ve();let be=Ke(q.ids),De=!!(ge&&O&&B>5e-4),He=q.action==="speech",ye=De?F0(O,be):He?.92:Math.max(1.14,1.02+Math.abs(be.angle-Le.yaw)*.49);ge={...q,eye:be,span:He?1.02:ye},De?W={from:B,to:1,start:v,span:ye,eye:O}:(B=0,$e(1,ye,He?.045:.09))}function Ne(){if(!W||v<W.start)return;let q=Oi((v-W.start)/W.span);W.progress=mc(q),B=qt(W.from,W.to,W.progress),!(q<1)&&(W=null,B===0?ge=null:ge&&$e(0,ge.span+.135,ge.hold))}function rt(){Le.yaw=j;let q=Td(Le,p===0&&!ge?B:0);if(U0(q,(j-ue())*(1-B),p===0&&h>=6,ne*(1-B),d),p===0&&!ge&&k>0){let ye=k*ae*B;q.height*=1+(d?.047:.236)*ye,q.ty+=(d?.19:.405)*ye}let be=W?.eye,De=W?.recover,He=De&&v<De.start+.44?Ed(De.eye,q,mc((v-De.start)/.44)):be?Ed(be,W.to===1&&ge?ge.eye:q,W.progress||0):ge?O0(q,ge.eye,B):q;O=He,z0(r,He),i.fog&&(i.fog.color.set(p===0?7828106:Ds[p].fog),i.fog.near=He.depth+(p===0?1.7:1.84),i.fog.far=He.depth+(p===0?17:20))}function Ze(q,be,De=!0){let He=b.floor(be.z,be.x);q.root.position.set(be.x,He,be.z),q.home=Mt(be.x,He,be.z),q.face=-Math.atan2(be.x,8)*.74,q.facing=q.root.rotation.y=q.face,q.target=q.home.clone(),q.start=q.home.clone(),q.mark.position.set(0,.015,0),q.motion=null}function ke(){M&&vd(M),M=nt(i),S=xd();let q=Ds[p];n.color.set(q.sky),n.groundColor.set(q.bounce),n.intensity=q.ambient,a.color.set(q.key),a.intensity=q.light,a.position.set(p===1?9:-11,15,2.6),s.intensity=p===0?1.91:1.68,s.color.set(p===0?10220031:p===1?8899071:16765081),i.fog=new vm(q.fog,47.7,69.5),w=H0(M,p,d),T=v0(p,h,d),b=pe[p](M,d,T),A=T.map((be,De)=>{let He=y.seats[De].avatar>=0,ye=o0(M,y.seats[De].avatar,_0(p,h,d),p===2);ye.i=De,ye.vacant=!He;let mt=new gn().setFromObject(ye.body,!0);return ye.height=mt.max.y,ye.radius=Math.max(.526,(mt.max.x-mt.min.x)*.55),p===0&&(ye.props=V0(ye)),p===2&&(ye.gun=Q0(ye)),ye.shadow=Ti(ye.root,0,.012,0,1.34,.89,1839653,.64,!0),ye.mark=Ti(ye.root,0,.03,0,2.9,2.46,q.accent,0),Ze(ye,be),ye}),pt=Qt(M,0,p===0?1.18:1.37,p===0?-3.16:-3.85,5.34,q.accent,0),yt=[]}let pt;function X(q,be,De,He,ye=!1){if(!(q>0&&be>0))return;let mt=d;o=q,l=be,c=Math.max(0,De),u=l-Math.max(0,He);let ht=ye?l+Math.min(214,o*.54):l;d=o/ht<.815||o<535&&o<ht*1.03,_=l<665,f=Math.min(y0(o,ht),(u-c-29)/12.8),f=Math.max(8,f),y&&(mt!==d?(ke(),xe()):Me())}function ze(q,be=!1){let De=q?x0(E.length,d):E.map(ht=>A[ht].home),He=A.map(ht=>ht.root.position.clone()),ye=De.map(ht=>Mt(ht.x,b.floor(ht.z,ht.x),ht.z)),mt=be||$?null:Sd(He,E,ye,d);de=0,E.forEach((ht,ut)=>{let Pt=A[ht];if(Pt.start.copy(He[ht]),Pt.target.copy(ye[ut]),Pt.motion=null,Pt.hello=null,!mt)Pt.root.position.copy(Pt.target);else{let z=mt.get(ht);Pt.motion={trip:z,at:v},de=Math.max(de,z.delay+z.duration)}})}function Te(q=!1){E.sort((be,De)=>yd(T[be],T[De])),ze(!0,q)}function je(){Ve(),j=ue(),ne=B=0,W=ge=O=null,m=null}function xe(){je(),L=v-12,de=Fe=0,Ce=-9,bt=null;for(let q of A)Ze(q,T[q.i]),q.hello=q.ping=null,q.fadeLevel=0;S=xd(),C=pc(y),y.departure&&Te(!0),ae=Se=["win","lose"].includes(C)?1:0,k=Ee=C==="lose"?1:0,Me()}function fe(q){C=q,Ee=k,Se=ae,L=v}function Xe(){Ve();let q=!!ge&&B>.001;if(Te($),Me(),fe("march"),ge=null,$||te)return;if(q){for(let De of E)A[De].motion.at+=.46;de+=.46}let be=N0(Le,we,de,(De,He)=>{let ye=A[De.i];return ye.motion?No(ye.motion.trip,Math.max(0,He+v-ye.motion.at)):ye.target},b.floor);q&&(B=0,W=null),$e(1,be.span,Math.max(q?.48:0,be.delay)),q&&(W.recover={eye:O,start:v}),de=Math.max(de,be.span+be.delay)+.08}function tt(q){let be=q.team.slice().sort((De,He)=>yd(T[De],T[He]));if(be.length&&be.every(De=>!A[De].motion)&&!$){let De=E;E=be,ze(!1),E=De}else for(let De of be)Ze(A[De],T[De])}function si(q,be={}){if(!q||q.n<1||q.id<0||q.id>2)return;let De=y,He=q.id+"|"+q.n+"|"+q.seats.map(_e=>_e.avatar).join("."),ye=x!==He;if(!ye&&!be.restore&&De&&q.seq<De.seq)return;let ht=ye||!De||De.phase==="waiting"&&q.phase!=="waiting"||be.restore;x=He,y=q,p=q.id,h=q.n;let ut=V;V=be.chosen||[],H=be.interactive||null;let Pt=!!be.still,z=!!be.lock,Z=Pt&&!$||z&&!te;if($=Pt,te=z,R=q.focus,I=new Set(q.seats.map((_e,Ie)=>_e.out?Ie:-1).filter(_e=>_e>=0)),P=q.route,F=new Set(q.done),D=q.caught,E=q.team.slice(),G=q.result<0?null:q.result,ye&&ke(),ht){xe();return}Z&&(je(),$&&q.departure&&Te(!0));let ie=De.phase!==q.phase||q.seq!==De.seq,ee=pc(q)==="speak",Y=q.done.filter(_e=>!De.done.includes(_e));for(let _e of Y)A[_e].ping=v,ee&&!q.ordered&&!$&&(A[_e].hello=v);if(q.phase==="select")for(let _e of V)ut.includes(_e)||(A[_e].ping=v,Nt(_e));q.total>De.total&&q.phase===De.phase&&(Ce=v);let me=q.action&&q.action.no!==De.action?.no;if(!ie&&!me&&q.focus===De.focus)return;if(Me(),q.departure){if(q.verdict)(!De.departure||C==="march")&&Te(!0),ge=null,Me(),fe(q.verdict),!$&&!te&&(B<.95?$e(1,.55):W=null);else if(!De.departure)try{Xe()}catch{Te(!0),fe("ready"),je()}return}De.departure&&(!$&&!te&&B>.001&&$e(0,Math.max(.24,.56*B)),tt(De));let Re=pc(q);if(fe(Re),ee&&q.ordered&&R>=0&&!be.aiming)ve({ids:[R],hold:1.72,action:"speech"});else if(p===1&&q.verdict&&G!=null)ve({ids:[G],hold:1.3,action:q.verdict});else if(p===2&&q.duel&&q.duel.every(_e=>_e>=0))(!De.duel||q.duel.join()!=De.duel.join())&&ve({ids:q.duel,hold:1.25,action:"pair"});else if(p===2&&me){let _e=q.action.by;_e>=0&&(A[_e].ping=v);let Ie=P.find(Qe=>Qe.from===_e);Lt=_e,bt=null,Fe=v+1.04,Ie&&["take","aim","taser"].includes(q.action.kind)?(bt=Ie.to,Fe=v+2.32,ve({ids:[Ie.from,Ie.to],hold:.86,action:"pair"})):ve(null)}else ve(null)}function Nt(q){let be=A[q];be&&!be.vacant&&!$&&!I.has(q)&&!be.motion&&(be.hello==null||v-be.hello>=1.36)&&(be.hello=v)}function ur(q,be){if(te||$||C==="march")return;if(B>.001||ge){ve(null);return}se=!0;let De=D0(q,be,d);Q=ue()+De.yaw,le=De.tilt}function dr(){(ge||B>0)&&ve(null)}function ra(q){if(!ge)return!1;if(q.gun&&P.some(ut=>ut.from===q.i))return!0;let be=r.top-r.bottom,De=ut=>ce(ut.root.position.clone().add(Mt(0,ut.height*.55,0))),He=De(q),ye=l/be,mt=ce(q.root.position).y-ce(q.root.position.clone().add(Mt(0,q.height,0))).y,ht=ge.ids.map(ut=>De(A[ut]));if(ge.action==="speech"){let ut=A[ge.ids[0]],Pt=ce(ut.root.position),z=ce(ut.root.position.clone().add(Mt(0,ut.height,0)));if((He.x<mt*.33||He.x>o-mt*.33)&&mt>(Pt.y-z.y)*.865)return!0}if(ht.length===2){let[ut,Pt]=ht,z=Pt.x-ut.x,Z=Pt.y-ut.y,ie=Oi(((He.x-ut.x)*z+(He.y-ut.y)*Z)/(z*z+Z*Z||1)),ee=Math.hypot(He.x-ut.x-ie*z,He.y-ut.y-ie*Z),Y=T[ge.ids[0]].side===T[ge.ids[1]].side,me=T[ge.ids[0]].z,Re=T[ge.ids[1]].z;if(Y&&T[q.i].side===T[ge.ids[0]].side&&T[q.i].z>Math.min(me,Re)&&T[q.i].z<Math.max(me,Re)||ee<Math.max(ye*1.43,mt*.76+10)||mt>ye*1.98||He.y>l*.63||Math.abs(me-Re)>5.5)return!0}return He.y+mt*.45>l*.78||mt>l*.52?!0:ht.some(ut=>Math.abs(ut.x-He.x)<ye*1.61&&Math.abs(ut.y-He.y)<ye*2.16)}function oo(q,be,De,He){let ye=q.i,mt=q.root.position,ht=E.includes(ye)||p===0&&C==="select"&&V.includes(ye),ut=ye===R,Pt=p===0&&!ge&&["march","ready","win","lose","back"].includes(C),z=Pt?ht:!!ge?.ids.includes(ye),Z=z?0:Je((B-.18)/.46),ie=B>.055&&ge,ee=!z&&ie&&ra(q),Y=Pt||ee?Z:0,Re=ge?.action==="speech"&&B>.18&&!$?qt(q.fadeLevel||0,Y,1-Math.exp(-De*(z?27:19))):Y,_e=q.fadeLevel=Re>.994?1:Re<.006?0:Re,Ie=_e>=1;q.root.visible=!Ie&&!q.vacant;let Qe=z?0:Je((B-.024)/.164);if(q.shadow.material.opacity=.64*(1-_e),q.fade&&q.fade(1-_e),Ie){yt[ye]=null,q.cover=null;return}let et=p===2&&P.find(wt=>wt.from===ye),at=et&&A[et.to].root.position,gt=0,Et=q.face;if(q.motion){let{trip:wt,at:Zi}=q.motion,zi=be-Zi,ri=Md(wt,zi);if(mt.copy(No(wt,zi)),zi>=wt.delay&&ri<1){gt=Math.sin(ri*wt.length*5.17)*Math.min(1,Math.sin(Jt*ri)*4);let Gn=wt.sample(ri-.018),Or=wt.sample(ri+.018);Et=Math.atan2(Or.x-Gn.x,Or.z-Gn.z)}mt.y=b.floor(mt.z,mt.x)+.069*Math.abs(gt),(ri>=1||$)&&(q.motion=null,mt.copy(q.target))}else Pt&&ht&&C!=="back"&&(Et=-q.target.x*.27);p===1&&(Et=q.face*1.6,z&&(Et=qt(Et,-Math.sign(mt.x)*.92,B))),p!==1&&ge?.action==="speech"&&z&&(Et=qt(q.face,ge.eye.angle,B)),et&&(Et=Math.atan2(at.x-mt.x,at.z-mt.z));let Bt=Et-q.facing;q.facing+=Math.atan2(Math.sin(Bt),Math.cos(Bt))*($?1:1-Math.exp(-11*De)),q.root.rotation.y=q.facing;let Xt=$?0:Math.sin(be*1.59+ye*1.72),Gt=q.ping!=null&&be-q.ping<.89&&!$?Math.pow(1-(be-q.ping)/.89,2):0,qe=I.has(ye);if(q.head.rotation.z=q.body.rotation.y=q.left.rotation.y=q.right.rotation.y=0,q.head.rotation.y=qe?-.42:Xt*.065,q.head.rotation.x=qe?.29:Xt*.025,q.body.position.y=qe?-.028:Xt*.009,q.left.rotation.z=-.115-(C==="speak"&&ut?.19:0),C==="speak"&&ut&&!$&&(q.left.rotation.z-=B*(.216+.082*Math.sin(3.8*be))),q.right.rotation.z=.13,q.left.rotation.x=gt*.62,q.right.rotation.x=-gt*.62,q.gun){let wt=et?1:0;q.cock=$?wt:qt(q.cock||0,wt,1-Math.exp(-11*De)),q.right.rotation.z=.15*(1-q.cock),q.right.rotation.x=-q.cock*Jt*.492,q.gun.wrist.visible=!!et}if(!$&&!qe&&q.hello!=null&&!q.motion&&(be-q.hello>=1.39?q.hello=null:A0(q,O,be,ht&&Pt)),q.props){let wt=Pt&&ht&&!q.motion&&C!=="back"?Je((B-.62)/.29):0;q.props($?0:be,wt,E.indexOf(ye),E.length,k,ae*(1-k))}q.footA.rotation.x=-gt*.71,q.footB.rotation.x=gt*.71,q.mark.material.opacity=qe?0:(ht||ut?.71:0)+Gt*.43;let ii=ce(mt),tr=ce(mt.clone().add(Mt(0,q.height+.03,0))),ir=et&&ce(at.clone().add(Mt(0,.86,0))).y>ii.y-2,aa=Math.max(9,(ii.y-tr.y)*.395)+2;q.cover=q.root.visible?{left:ii.x-aa,right:ii.x+aa,top:tr.y-3,bottom:ii.y+2}:null;let Bi={picked:V.includes(ye),team:E.includes(ye),focus:ut||z&&B>.81,candidate:y.seats[ye].tag==="候选",done:F.has(ye),dim:!!H&&!H.includes(ye)},rn=B>.82&&z;yt[ye]=J.block(U,ye,y,Bi,{foot:ii,tip:tr,down:ir,alpha:1-Qe,close:rn,hidden:Qe>=1,compact:Pt&&ht,walk:!!q.motion},{w:o,h:l,bottom:u,head:c,scale:f,zoom:B,narrow:d,id:p})}function lo(q=!1){if(p!==2||!P.length)return;M.updateMatrixWorld(!0);let be=new Map;for(let He of P){let ye=A[He.from],mt=A[He.to],ht=ye.gun;if(!ye?.root.visible||!mt)continue;let ut=P.some(Qe=>Qe.to===He.from&&Qe.from===He.to),Pt=ht.wrist.getWorldPosition(Mt()),z=ut?mt.gun.wrist.getWorldPosition(Mt()):mt.root.position.clone().add(Mt(0,.873,0)),Z=z.clone().sub(Pt).normalize(),ie=Mt(0,1,0).cross(Z).normalize(),ee=Z.clone().cross(ie),Y=new Ot().makeBasis(ie,ee,Z);if(ht.hand.quaternion.setFromRotationMatrix(Y).premultiply(ht.wrist.getWorldQuaternion(new Ir).invert()),ht.hand.updateMatrixWorld(!0),!mt.root.visible)continue;let me=ce(ht.tip.getWorldPosition(Mt())),Re=ce(z),_e=Mt().setFromMatrixColumn(r.matrixWorld,0).multiplyScalar(.56),Ie=ce(z.clone().add(_e));be.set(He.from,{a:me,b:Re,reciprocal:ut,inset:Math.hypot(Re.x-Ie.x,Re.y-Ie.y)+1.4})}if(q)return;let De=yt.map(He=>He?.visible?{left:He.left-2,right:He.right+2,top:He.top-2,bottom:He.bottom+2}:null);for(let He of P){let ye=be.get(He.from);if(!ye||ye.reciprocal&&He.from>He.to)continue;let mt=ge&&ge.ids.includes(He.from)&&ge.ids.includes(He.to),ht=He.from===R||ye.reciprocal&&He.to===R,ut=(mt?1:1-Je(B/.44))*(P.length>2&&!ht?.75:1);if(ut<.015)continue;let Pt=ye.reciprocal?be.get(He.to)?.a:ye.b;if(!Pt)continue;let z=[];for(let Z of A)Z.i!==He.from&&Z.i!==He.to&&Z.root.visible&&Z.cover&&z.push(Z.cover),De[Z.i]&&z.push(De[Z.i]);C0(U,R0(ye.a,Pt,ye.inset,ye.reciprocal),z,ut,d)}}function cl(q,be){if(!y||!be||!o||!l)return[];U=be;let De=m==null?0:Oi((q-m)/1e3,0,.175);v+=De,m=q;let He=v,ye=v-L;Ne(),C==="march"&&ye>=de&&(fe("ready"),ye=0),(C==="win"||C==="lose")&&ye>1.81&&B>.001&&!W&&$e(0,1.01);let mt=1-Math.exp(-(se?13:8.4)*De);if(j+=mt*(Q-j),ne+=mt*(le-ne),p===0){let ee=C==="win"||C==="lose";ae=qt(Se,ee?1:0,$?1:Je(ye/(ee?1.06:.66))),k=qt(Ee,C==="lose"?1:0,$?1:Je(ye/(ee?.46:.73)))}if(p===0){let ee=k*ae;n.intensity=Ds[0].ambient*(1-.49*ee),a.intensity=Ds[0].light*(1-.42*ee),s.intensity=1.91*(1-.17*ee)}rt();let ht=C==="march"?Je(ye/Math.max(.1,de)):["ready","win","lose"].includes(C)?1:0,ut=!$&&p===2&&v<Fe,Pt=b.step($?0:v,{shot:B,eye:O,w:o,h:l,header:c,gate:ae,publicAim:ut?bt:null,march:ht,loss:k,focus:ut?Lt:R,selected:E,gone:I,state:ut?bt==null?"noted":"armed":C,history:D,age:ye,active:G,spoken:F,still:$||De===0,dt:De,subjects:ge?.ids||[],fixed:$||te,onThunder:t});if(w&&w($?0:v,O.pitch,Pt),p===2){let ee=Pt*(1-.33*B);n.intensity=Ds[2].ambient+ee*.87,a.intensity=Ds[2].light+ee*1.51,s.intensity=1.044+ee*.067}pt.material.opacity=p<2&&!$&&v-Ce<1.04?.84*(1-Je((v-Ce)/1.04)):0;for(let ee of A)oo(ee,He,De,ye);E0(yt,o,c,u);let z=p===1&&ye<4.4&&G!=null&&(C==="caught"||C==="miss"),Z=S(He,z,z?A[G].root.position:null,$,te),ie=()=>{lo();for(let ee of yt)ee&&J.draw(U,ee,Z?.power||0)};return p===2&&P.length&&lo(!0),e(i,r,p,He,Z,B,Pt),ie(),yt}function Bn(){m=null,Ve()}function hl(){M&&vd(M),M=null,A=[],y=null,yt=[],U=null,a.shadow.dispose?.()}return{accept:si,resize:X,frame:cl,wave:Nt,pan:ur,release:Ve,pause:Bn,overview:dr,dispose:hl,hit:(q,be)=>w0(yt,q,be),zoom:()=>B,active:()=>!$&&(!!W||!!ge||C==="march"||!!se||A.some(q=>q.motion||q.hello!=null)||v-L<2.5),view:()=>({phase:C,zoom:B,focus:R,gate:ae,loss:k,actors:A.map(q=>[q.root.position.x,q.root.position.z])})}}function Ld(e,{paused:t,thunder:i,preview:r=!1}={}){let a=e.parentElement,n=e.closest(".parlor"),s=document.createElement("canvas"),o=document.createElement("canvas"),l=o.getContext("2d");e.replaceChildren(s,o);let c=null,u,f,d,_=!0,v=!1,m=0,p=0,h=!0,y=null,x=null,S=[],M,b=0,w=0,A=0,T=0,E=0,C=!0,L=!1,R=1,I=[];function D(W,te,ae,k){W.addEventListener(te,ae,k),I.push(()=>W.removeEventListener(te,ae,k))}function P(W){if(c){try{u.dispose?.(),c.dispose()}catch{}c=null}if(W){let te=document.createElement("canvas");e.replaceChildren(te,o),[f,u]=f0(te)}else{let te={alpha:!0,antialias:!0,powerPreference:"high-performance"},ae=s.getContext("webgl2",te);if(!ae)throw Error("Use software surface");c=f=new Hm({canvas:s,context:ae,...te}),c.shadowMap.enabled=!0,c.shadowMap.type=Bu,c.outputColorSpace=Si,c.setClearColor(0,0),u=u0(c)}e.dataset.surface=c?"gl":"cpu",w=0,A=0,h=!0}try{P(!1)}catch{P(!0)}d=u1((...W)=>u(...W),i);function F(){let W=e.getBoundingClientRect(),te=Math.round(W.width),ae=Math.round(W.height);if(!ae||!te)return!1;let k=r?null:a.querySelector(".board-inner");if(!r&&!k)return!1;let Se=k?.getBoundingClientRect()||W;return T=Math.max(0,Se.top-W.top),E=Math.max(0,W.bottom-Se.bottom),R=Math.min(devicePixelRatio||1,2,1700/Math.max(te,ae)),(w!==te||A!==ae)&&(w=te,A=ae,f.setPixelRatio(c?Math.min(R,1.75):R),f.setSize(te,ae,!1),o.width=Math.round(R*te),o.height=Math.round(R*ae)),d.resize(te,ae,T,E),x&&(x.style.cssText="left:"+(W.left-Se.left)+"px;top:"+(W.top-Se.top)+"px;width:"+te+"px;height:"+ae+"px"),h=!1,!0}function V(W){for(let[te,ae]of S.entries()){let k=W[te],Se=!!k?.visible;if(ae.hidden===Se&&(ae.hidden=!Se),!Se)continue;let Ee=Math.floor(Math.min(k.left,k.x)),Le=Math.floor(Math.min(k.top,k.y)),we=Math.ceil(Math.max(k.right,k.x+k.w)),ge=Math.ceil(Math.max(k.bottom,k.y+k.h)),Ce="left:"+Ee+"px;top:"+Le+"px;width:"+(we-Ee)+"px;height:"+(ge-Le)+"px";ae._bounds!==Ce&&(ae._bounds=Ce,ae.style.cssText=Ce)}}function j(){m&&cancelAnimationFrame(m),m=0,C=!1,d.pause(),M=null}function Q(){return document.hidden||t?.()||!e.isConnected}function ne(){if(_){if(c)try{P(!0),le(performance.now());return}catch{}j(),v=!0,e.hidden=!0,a.classList.remove("painted");for(let W of S)W.hidden=!1,W.style.cssText=""}}function le(W){if(h&&!F())return;l.setTransform(R,0,0,R,0,0),l.clearRect(0,0,w,A);let te=d.frame(W,l);r||V(te),a.classList.add("painted"),e.dataset.camera=d.zoom()>.06?"focus":"overview",p=W}function se(W){if(m=0,!_||v)return;if(Q())return j();let te=y?.options.still?6:c?d.active()?40:24:12;if(h||W-p>=1e3/te)try{le(W)}catch(ae){console.warn("Scene fallback",ae.name),ne()}!v&&!y?.options.still&&de()}function de(){!_||v||!y||Q()||(C||(C=!0,h=!0),m||(m=requestAnimationFrame(se)))}let O=typeof ResizeObserver<"u"?new ResizeObserver(()=>{h=!0,de()}):null;O?.observe(e);function G(W,te={}){if(!_)return;let ae=a.querySelector(".scene-keys");if(x!==ae&&(O?.disconnect(),O?.observe(e),x=ae,x&&O?.observe(x.parentElement),S=x?[...x.children]:[],h=!0),!v){y={view:W,options:te};try{if(h&&!F())return;d.accept(W,{...te,restore:te.restore||L}),L=!1,Q()||le(performance.now())}catch(k){console.warn("Scene update fallback",k.name),ne()}de()}}function $(W){let te=e.getBoundingClientRect();return[W.clientX-te.left,W.clientY-te.top]}D(a,"pointerdown",W=>{!W.isPrimary||W.button!==0||W.target.closest(".seat")||!r&&!W.target.closest(".board-inner")||(M={x:W.clientX,y:W.clientY,k:W.pointerId})}),D(a,"pointermove",W=>{if(!M||W.pointerId!==M.k)return;let te=W.clientX-M.x,ae=W.clientY-M.y;Math.hypot(te,ae)<5&&!M.gesture||(M.gesture||a.setPointerCapture?.(W.pointerId),M.gesture=!0,d.pan(te/w,ae/A))});let B=()=>{M&&(M.gesture&&(b=performance.now()+308),M=null,d.release())};return D(a,"pointercancel",B),D(a,"pointerup",B),D(a,"lostpointercapture",B),D(a,"click",W=>{if(v||Q()||W.detail===0||!r&&!W.target.closest(".board-inner"))return;if(performance.now()<b){W.stopPropagation();return}let te=S.indexOf(W.target.closest(".seat")),ae=d.hit(...$(W))||(te<0?null:{index:te,label:!1});if(!ae){d.zoom()>.01&&d.overview(),W.stopPropagation();return}let k=S[ae.index];if(r||!ae.label&&!y.options.aiming&&(k?.dataset.act==="guestInfo"||k?.dataset.act==="seat"||!k?.dataset.act)){d.wave(ae.index),W.stopPropagation(),de();return}if(!k||k.tagName!=="BUTTON"||k.disabled){W.stopPropagation();return}W.target.closest(".seat")!==k&&(W.stopPropagation(),k.click())},!0),D(s,"webglcontextlost",W=>{W.preventDefault(),_&&c&&ne()}),D(document,"visibilitychange",()=>{document.hidden?(L=!0,j()):(y&&G(y.view,{...y.options,restore:!0}),de())}),D(window,"resize",()=>{h=!0,de()}),{update:G,overview:d.overview,refresh(){Q()?j():de()},dispose(){_&&(_=!1,j(),O?.disconnect(),I.forEach(W=>W()),d.dispose(),u.dispose?.(),c&&(c.dispose(),c.forceContextLoss?.()),e.replaceChildren(),a.classList.remove("painted"))}}}var yc=[[0,"night","今夜玩哪一局？"],[5,"dawn","早安，开一局？"],[10,"day","今天玩哪一局？"],[17,"dusk","傍晚，来一局？"],[20,"night","今晚玩哪一局？"]];function Fo(e=new Date){let t=e.getHours(),i=yc.length-1;for(;i&&t<yc[i][0];)i--;let[,r,a]=yc[i];return{id:r,title:a,file:(r==="night"?"wintergarden":r)+".webp"}}function d1(e,t=()=>new Date){let i=null;function r(){i!==null&&clearTimeout(i),i=null}function a(){r();let n=t(),s=new Date(n.getTime()),o=yc.find(([l])=>l>n.getHours());s.setHours(o?o[0]:24,0,0,0),i=setTimeout(a,Math.max(50,s.getTime()-n.getTime()+25)),typeof i?.unref=="function"&&i.unref(),e(Fo(n))}return{start:a,stop:r}}var f1={pawn:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM8 4h4v4H8zM4 8h4v4H4zm4 4h4v4H8zm-4 4h4v4H4zM16 4h4v4h-4zm-4 4h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4z"/>',cube:'<path d="M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z"/>  <path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"/>',photo:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/>  <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>',expand:'<path d="M4 13h16v-2H4zm7-8h2V3h-2zM9 7h4V5H9zm4 0h2V5h-2zm2 2h2V7h-2zM7 9h8V7H7zm4 10h2v2h-2zm-2-2h4v2H9zm4 0h2v2h-2zm2-2h2v2h-2zm-8 0h8v2H7z"/>',pivot:'<path d="M17 5h2v2h-2zM5 17h2v2H5zm6-14h2v6h-2zM9 1h2v8H9zm0 8h2v2H9zm10 8H9v2h10zM5 7H3v10h2z"/>  <path d="M13 15h-2v6h2zm2-2h-2v8h2zm0 8h-2v2h2zM5 5h10v2H5zm14 12h2V7h-2z"/>',people:'<path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"/>',clock:'<path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"/>',history:'<path d="M6 2h14v2H6zm0 18h14v2H6zM20 4h2v16h-2zM4 4h2v16H4z"/>  <path d="M2 7h6v2H2zm0 4h6v2H2zm0 4h6v2H2zM16 4h2v16h-2z"/>',speaker:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>',mute:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>',book:'<path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"/>',arrow:'<path d="M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z"/>  <path d="M14 15V7h2v8zm-2 2V5h2v12z"/>',right:'<path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"/>',down:'<path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"/>',back:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/>  <path d="M10 15V7H8v8zm2 2V5h-2v12z"/>',close:'<path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/>',key:'<path d="M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"/>',ticket:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"/>',person:'<path d="M9 2h6v2H9zm0 8h6v2H9zm6-6h2v6h-2zM7 4h2v6H7zM4 18h2v4H4zm14 0h2v4h-2zM8 14h8v2H8zm-2 2h2v2H6zm10 0h2v2h-2z"/>',check:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>',plus:'<path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>',minus:'<path d="M4 11h16v2H4z"/>',copy:'<path d="M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"/>',chat:'<path d="M20 2H4v2h16zm0 14H6v2h14zm2-12h-2v12h2zM4 4H2v18h2zm2 14H4v2h2zm0-6h4v2H6zm0-4h8v2H6z"/>',send:'<path d="M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z"/>',star:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4z"/>',cards:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>',eye:'<path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>',lock:'<path d="M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"/>',replay:'<path d="M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"/>',flag:'<path d="M4 2h2v20H4z"/>  <path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>',pin:'<path d="M7 2h10v2H7zM5 4h2v2H5zm14 0h-2v2h2zM7 17h2v2H7zm2 2h2v2H9zm6-2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-6-7h2v3H5zm12 0h2v3h-2zM3 6h2v8H3zm18 0h-2v8h2zM10 6h4v2h-4zM8 8h2v4H8zm2 4h4v2h-4zm4-4h2v4h-2z"/>',play:'<path d="M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"/>',crown:'<path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/>  <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/>',edit:'<path d="M4 16H6V18H8V20H10V22H2V14H4V16ZM12 20H10V18H12V20ZM14 18H12V16H14V18ZM10 16H8V14H10V16ZM16 16H14V14H16V16ZM6 14H4V12H6V14ZM12 14H10V12H12V14ZM18 14H16V12H18V14ZM8 12H6V10H8V12ZM14 12H12V10H14V12ZM20 12H18V10H20V12ZM10 10H8V8H10V10ZM18 10H16V8H18V10ZM22 10H20V8H22V10ZM12 8H10V6H12V8ZM16 8H14V6H16V8ZM20 8H18V6H20V8ZM14 6H12V4H14V6ZM18 6H16V4H18V6ZM16 4H14V2H16V4Z"/>',shuffle:'<path d="M10 19H2v-2h8v2Zm12 0h-8v-2h8v2Zm-10-2h-2v-6h2v6Zm6-10h2v2h2v2h-2v2h-2v2h-2v-4h-4V9h4V5h2v2ZM8 11H2V9h6v2Z"/>',spy:'<path d="M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z"/>',shield:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>',mask:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',dossier:'<path d="M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"/>',glass:'<path d="M22 22h-2v-2h2v2Zm-2-2h-2v-2h2v2Zm-6-2H6v-2h8v2Zm4 0h-2v-2h2v2ZM6 16H4v-2h2v2Zm10 0h-2v-2h2v2ZM4 14H2V6h2v8Zm14 0h-2V6h2v8ZM6 6H4V4h2v2Zm10 0h-2V4h2v2Zm-2-2H6V2h8v2Z"/>',case:'<path d="M2 8h2v12H2zm18 0h2v12h-2zM4 6h16v2H4zm0 14h16v2H4zM8 4h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2z"/>',focus:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',fork:'<path d="M11 21H9v-2h2v2Zm10 0h-2v-2h2v2ZM9 19H7V9h2v10Zm10-4h-2v2h-2v2h-2v-6h6v2Zm0 4h-2v-2h2v2ZM5 17H3v-2h2v2Zm0-4H3v-2h2v2Zm16-2h-2V9h2v2ZM5 9H3V7h2v2Zm14 0H9V7h10v2ZM5 5H3V3h2v2Zm4 0H7V3h2v2Zm4 0h-2V3h2v2Zm4 0h-2V3h2v2Z"/>',exit:'<path d="M8 11h12v2H8zm8-2h2v2h-2z"/>  <path d="M14 7h2v10h-2zm2 6h2v2h-2zM6 2h12v2H6zm0 18h12v2H6zM4 4h2v16H4zm14 0h2v3h-2zm0 13h2v3h-2z"/>',menu:'<path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"/>',target:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',magic:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4zm0-12h2v6h-2z"/>  <path d="M17 3h6v2h-6zM3 17h2v2H3zm-2 2h2v2H1zm2 2h2v2H3zm2-2h2v2H5z"/>',pair:'<path d="M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"/>',previous:'<path d="M8 13v-2h2v2H8Zm2-2V9h2v2h-2Zm0 4v-2h2v2h-2Zm2-6V7h2v2h-2Zm0 8v-2h2v2h-2Zm2-10V5h2v2h-2Zm0 12v-2h2v2h-2Z"/>',hand:'<path d="M21 7h2v5h-2zm-4-2h2v7h-2zm-4-2h2v8h-2zM9 3h2v8H9zM5 5h2v8H5zm14 0h2v2h-2zm-4-2h2v2h-2zm-4-2h2v2h-2zM7 3h2v2H7zm-4 8h2v2H3zm-2 2h2v2H1zm0 2h2v2H1zm2 2h2v2H3zm2 2h2v2H5zm2 2h12v2H7zm12-2h2v2h-2zm2-7h2v7h-2zM5 13h2v2H5zm2 2h2v2H7z"/>',options:'<path d="M8 14H7v6H5v-6H2v-2h6v2Zm5 6h-2V10h2v10Zm9-2h-3v2h-2v-2h-1v-2h6v2Zm-3-4h-2V4h2v10ZM7 10H5V4h2v6Zm6-4h2v2H9V6h2V4h2v2Z"/>',ring:'<path d="M13 22h-2v-3h2v3Zm-6-3H5v-2h2v2Zm12 0h-2v-2h2v2Zm-4-2H9v-2h6v2Zm-6-2H7V9h2v6Zm8 0h-2V9h2v6ZM5 13H2v-2h3v2Zm17 0h-3v-2h3v2Zm-7-4H9V7h6v2ZM7 7H5V5h2v2Zm12 0h-2V5h2v2Zm-6-2h-2V2h2v3Z"/>',moon:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',rain:'<path d="M14 22H4v-2h10v2ZM4 20H2v-4h2v4Zm12 0h-2v-4h2v4Zm-6-2H8v-2h2v2Zm-2-2H4v-2h4v2Zm6 0h-2v-2h2v2Zm6 0h-2v-2h2v2Zm-8-2H8v-2h4v2Zm10 0h-2v-4h-2V8h2V6h2v8Zm-4-2h-4v-2h4v2ZM8 10H6V6h2v4Zm6 0h-2V6h2v4Zm-4-4H8V4h2v2Zm8-2h-2v2h-2V4h-4V2h8v2Z"/>',info:'<path d="M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2V6H4V18ZM22 18H20V6H22V18ZM13 17H11V11H13V17ZM13 9H11V7H13V9ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4H6V2H18V4Z"/>',smile:'<path d="M6 2h12v2H6zm0 18h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zM6 18h2v2H6zm10 0h2v2h-2zm2-14h2v2h-2zM4 4h2v2H4zm0 14h2v2H4zm14 0h2v2h-2zM8 16h8v2H8zm2-4h4v2h-4zM8 8h2v4H8zm2-2h4v2h-4zm4 2h2v4h-2z"/>',undo:'<path d="M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"/>',bag:'<path d="M4 6h16v2H4zM2 8h2v4H2zm2 4h16v2H4zm16-4h2v4h-2zM6 4h2v2H6zm2-2h3v2H8zm3 2h2v2h-2zm2-2h3v2h-3zm3 2h2v2h-2zM4 14h2v6H4zm2 6h12v2H6zm12-6h2v6h-2zm-7-6h2v4h-2zm0 6h2v6h-2z"/>',trophy:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>',deck:'<path d="M3 4h2v17H3zm4 4h2v13H7zm4-2h2v15h-2zm4 0h2v5h-2zm2 5h2v5h-2zm2 5h2v5h-2z"/>',lane:'<path d="M4 2h16v2H4zM2 4h2v16H2zm2 7h16v2H4zm16-7h2v16h-2z"/>  <path d="M11 4h2v18h-2z"/>  <path d="M4 20h16v2H4z"/>',record:'<path d="M20 12h2v8h-2zm-8-2h8v2h-8zm0 10h8v2h-8zm-2-8h2v8h-2zM6 2h8v2H6zm0 4h8v2H6zm0-2h2v2H6zm6 0h2v2h-2zm2 0h2v2h-2z"/>  <path d="M16 6h2v5h-2zM4 4h2v2H4zM2 6h2v12H2zm2 12h6v2H4zm2-8h4v2H6zm0 4h2v2H6zm11 2h5v2h-5z"/>  <path d="M16 16h2v6h-2z"/>',note:'<path d="M2 4h2v16H2zm18 0h2v12h-2zM4 2h16v2H4zm14 14h2v2h-2zm-2 2h2v2h-2zM4 20h12v2H4zm10-8h6v2h-6zm-2 2h2v6h-2z"/>',spot:'<path d="M19 2H5v2h14V2Zm0 18H5v2h14v-2ZM5 4H3v16h2V4Zm16 0h-2v16h2V4Zm-8 2H7v2h6V6Zm-4 4H7v8h2v-8Zm8 0h-2v8h2v-8Zm-8 0h6v2H9zm0 6h6v2H9z"/>',game:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM8 9h2v6H8z"/>  <path d="M6 11h6v2H6zm8-2h2v2h-2zm2 4h2v2h-2z"/>',time:'<path d="M21 23h-8v-2h8v2ZM9 21H3v-2h6v2Zm4 0h-2v-8h2v8Zm10 0h-2v-8h2v8ZM3 7h14V5h2v4H3v10H1V5h2v2Zm15 10h2v2h-2v-1h-2v-4h2v3Zm3-4h-8v-2h8v2ZM7 3h6V1h2v2h2v2H3V3h2V1h2v2Z"/>'};var It={avalon:{name:"阿瓦隆",type:"阵营推理",time:"30–60",min:5,max:10,intro:"三次远征成功，守住梅林。",steps:[["秘密身份","好人要完成三次任务，邪恶阵营要破坏三次。梅林认得大部分坏人，却不能暴露自己。"],["组队与投票","队长点棋子选人，讨论后分别点「发言完毕」，再投票。同意过半才出发。连续三次否决后，下一支队伍讨论完直接出发。"],["执行任务","队员秘密出牌。好人只能出成功，坏人可选失败。通常有一张失败牌就失败，7 人及以上的第四轮需要两张。"],["最后的机会","好人完成三次任务后，刺客还有一次机会指出梅林。命中则邪恶阵营翻盘，猜错则好人获胜。"]],hint:"第一次玩？当好人就观察投票，当坏人也可以先帮忙完成任务。"},undercover:{name:"谁是卧底",type:"语言推理",time:"10–20",min:3,max:8,intro:"说出线索，找出拿到不同词的人。",steps:[["看自己的暗号","多数人拿到同一个词，卧底拿到另一个相近的词。只有暗号是确定的，谁都可能是卧底。"],["描述暗号","每人说一个特征，不要直接说出暗号。说完请点「发言完毕」。线上依次发言，线下自行决定先后。"],["投出怀疑对象","点一位玩家，再确认投票。最高票出局，平票时只在并列玩家中重投。出局后可以旁观。"],["揭晓胜负","找出所有卧底，平民获胜。场上卧底人数达到平民人数，卧底获胜。"]],hint:"第一句可以从使用场景说起，给自己留一点余地。"},cipher:{name:"无间风云",type:"警匪对峙",time:"15–30",min:4,max:8,intro:"查清身份，保住己方首领。",steps:[["确认阵营","每人三张底牌。探长带领忠警，主谋带领黑警，首领牌优先。没有首领牌，就看忠诚与变节哪种更多。"],["轮到你做一件事","调查一张暗牌，或领一件装备，或抢枪牌并指向另一人。领装备和抢枪牌都要亮一张自己的暗牌，全部已亮则免。也可先点「讨论」，说完请点「发言完毕」。"],["争取信任","持枪牌者轮到时可以开枪。若改做调查或领装备，行动后可以换目标。对峙留出 24 秒，旁人可亮一张暗牌担保，发起人也能撤回。每人整局只能担保一次、被担保一次。"],["保护首领","没有人阻止时，目标亮出全部底牌。普通成员出局，首领第一次受伤并补装备，第二次出局。对方首领出局即胜。一人集齐两张首领牌则独赢。"],["装备可以插手","雾港局有 16 种装备，每人只留一件。普通装备在行动阶段使用，对峙装备要在表态前使用。"],["咖啡接手","在别人的回合打出咖啡，等对方结束后轮到你，再从你的位置继续。"]],hint:"初次试玩先查一张牌。看见一张忠诚不等于对方一定是忠警，留意谁在替谁担保。"}},Ai={good:"好人",evil:"邪恶",civilian:"平民",undercover:"卧底",honest:"忠警",crooked:"黑警",solo:"双面人"},oe=(e,t=20)=>`<svg class="glyph" aria-hidden="true" width="${t}" height="${t}" fill="currentColor" viewBox="0 0 24 24">${f1[e]||""}</svg>`,Ae=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function pi(e,t=""){let i=_i(e);return`<span aria-hidden="true" class="portrait ${t}" data-animal="${i.name}"><img class="portrait-strip${i.masked?" masked-strip":""}" alt="" draggable="false" src="${i.masked?"./art/cast-venice.jpg":"./art/guests.jpg"}" style="left:-${i.x}%;top:-${i.y}%"></span>`}var En=e=>`<span aria-hidden="true" class="illustration ${e}"></span>`,bc=e=>`<span class="metadata">${oe("people",17)} ${e.min}–${e.max} 人<i></i>${oe("clock",16)} ${e.time} 分钟</span>`,Oo=()=>'<span class="trim" aria-hidden="true"></span>';function p1(e){let t=It[e];return`<div class="guide ${e}"><div class="guide-banner"><div class="minor-heading">${oe("book")} 游戏规则</div>
    <h2 id="dialog-title">${t.name}${e==="cipher"?" · 雾港对峙":""}</h2>${bc(t)}
    <p>${t.intro}</p></div>
    <ol>${t.steps.map(([i,r])=>`<li><div><strong>${i}</strong><p>${r}</p></div></li>`).join("")}</ol>
    <aside>${oe("star",16)}${t.hint}</aside></div>`}var re=(e,t,i="plain",r=!1,a="")=>`<button type="button" class="${i}" data-act="${e}" ${r?"disabled":""} ${a}>${t}</button>`,An=(e,t,i,r="")=>re(e,oe(t),"tool",!1,`aria-label="${i}" title="${i}" ${r}`);function Ho(e,t=!1){return`<canvas ${t?"data-ensemble ":""}width="640" height="548" data-realm="${e}" class="miniature" aria-hidden="true"></canvas>`}var _M=(e,t)=>typeof e=="string"&&e.startsWith(t)&&/^[A-Za-z0-9_-]{32}$/.test(e.slice(t.length));function yM(e){let t=crypto.getRandomValues(new Uint8Array(24));return e+btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}function Id(e,t,i){let r=["avalon","undercover","cipher"].includes(i)?"invite-"+i+".html":"",a=new URL("./"+r,e);return a.searchParams.set("room",String(t)),a.href}async function Mc(e,t,i=""){let r=new AbortController,a=setTimeout(()=>r.abort(),i?15e3:8500);try{let n={"Content-Type":"application/json"};i&&(n["X-Roundtable-Book"]=i);let s=await fetch(e,{method:"POST",headers:n,body:JSON.stringify(t),signal:r.signal,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"}),o=await s.json();if(s.status>=500)throw Error("暂时无法连接房间服务。");if(!s.ok||!o.ok)throw Object.assign(new Error(o.error||"操作没有完成，请重试"),{code:o.errorCode||"REQUEST",active:o.active});return o}finally{clearTimeout(a)}}function Us(e){return Object.assign(new Error(e),{code:"STORAGE"})}function m1(e,t){if(!e)return null;let i=new URL(e),r=["127.0.0.1","localhost"].includes(i.hostname);if(i.protocol!=="https:"&&!r)throw Error("请使用安全的连接。");let a="WX1.",n=p=>_M(p,a),s=i.href,o="roundtable.wechat.v1";function l(){try{let p=t().getItem(o);return n(p)?p:null}catch{return null}}function c(p){if(!n(p))throw Us("存档码格式不正确。");try{if(t().setItem(o,p),l()===p)return}catch{}throw Us("请允许当前浏览器保存网站数据，再使用云存档。")}let u=l();function f(){if(!u){let p=l()||yM(a);c(p),u=p}if(l()!==u)throw Us("此设备已切换存档，请刷新页面。");return u}async function d(p){let h=f(),y=await Mc(s,p,h);if(u!==h||l()!==h)throw Us("此设备已切换存档，请刷新页面。");return y}async function _(p){let h=p.trim();if(!n(h))throw Us("请输入以 "+a+" 开头的完整个人存档码。");let y=await Mc(s,{op:"book"},h);if(!y.profile)throw Us("找不到这份存档，请核对后重试。");return{key:h,profile:y.profile,active:y.active}}function v(p){c(p),u=p}function m(){u&&u===l()&&t().removeItem(o),u=null}return{call:d,preview:_,use:v,forget:m,storageName:o,exists:()=>!!u,key:()=>u&&l()===u?u:null}}function Sc(){let e=crypto.getRandomValues(new Uint8Array(1))[0]%Dr.length;return{avatar:e,nickname:Dr[e]}}function g1(){return'<span class="edition" title="微信和网页共用同一张桌">微信同桌</span>'}function Pd(e){return!e||!It[e.id]?"":re("resume",oe("replay",16)+"继续"+It[e.id].name+" · "+Ae(e.code),"resume-room")}function v1(e){return`<div class="archive-bar"><div class="archive-note">${oe(e?"check":"key",17)}
    <span>${e?"已连接云存档":"保存名片或开局时建立云存档"}</span></div>
    ${re("archive",e?"备份与恢复":"找回存档","inline")}</div>`}function x1(e,t){return`<div class="sheet archive">
    <div class="minor-heading">${oe("lock",17)} 仅自己可见</div><h2 id="dialog-title">个人云存档</h2>
    <p class="note">微信与网页共用同一份 WX1 存档。</p>
    ${t?`<div class="archive-person">${pi(e.avatar)}
      <div><b>${Ae(e.nickname)}</b><small>个人资料和已结束的对局自动保存</small></div></div>
      <p>换设备前请备份个人存档码。凭它就能找回名片和战绩，这也是唯一的恢复凭证。</p>
      <div class="archive-warning">${oe("lock",18)}<span>请保存在安全的地方。邀请朋友只需要房间号，别把存档码发给任何人。</span></div>
      ${re("copyBook",oe("copy",18)+"复制个人存档码","primary")}
      ${re("revealBook",oe("eye",16)+"显示存档码","secondary",!1,'aria-pressed="false"')}
      <div class="secret-output" hidden><input id="backup-value" aria-label="我的个人存档码" readonly autocomplete="off" spellcheck="false"></div>`:"<p>已经玩过？输入之前备份的个人存档码，在这里继续使用自己的头像、昵称和对局记录。</p>"}
    ${re("restoreBook",oe("key",17)+(t?"使用其他存档":"输入个人存档码"),t?"secondary":"primary")}
    <p class="privacy-note">无需注册。昵称和头像会显示给同桌玩家。个人记录保存游戏、时间、人数、自己的身份和赛果，不保存聊天内容与他人身份。房间闲置约四小时后失效。</p>
    <div class="archive-actions">
       ${re("editCard","返回名片","inline")}
       ${t?re("bookOptions","存档管理","inline"):""}
    </div></div>`}function _1(e){return`<form class="sheet archive" id="restore-book">
    <div class="minor-heading">${oe("key",17)} 跨设备恢复</div><h2 id="dialog-title">找回个人存档</h2>
    <p>请在原设备上点右上角头像，打开「备份与恢复」并复制存档码。</p>
    <label for="restore-value">个人存档码</label>
    <input id="restore-value" type="password" class="field" name="pass" maxlength="90" placeholder="WX1. …" autocomplete="off" autocapitalize="none" spellcheck="false" required>
    ${e?"<small>这会切换本机的存档。请先备份当前存档码，原记录会保留在云端。</small>":""}
    <button class="primary">核对存档</button>${re("archive","返回","secondary")}</form>`}function y1(e){return`<div class="sheet archive"><h2 id="dialog-title">使用这份存档？</h2>
    <div class="archive-person">${pi(e.avatar)}<strong>${Ae(e.nickname)}</strong></div>
    <p>确认后，本设备将同步这份名片和对局记录。</p>
    ${re("useBook","确认使用","primary")}${re("archive","取消","secondary")}</div>`}function b1(){return`<div class="sheet archive"><h2 id="dialog-title">存档管理</h2>
    <p>退出后本机将不再关联这份云存档。请先备份存档码，否则无法找回。</p>
    ${re("archive","返回备份","primary")}
    ${re("forgetBook","仅在本机退出","secondary")}
    ${re("erasePrompt","删除我的云存档","danger")}</div>`}function M1(){return`<form class="sheet archive" id="erase-book">
    <h2 id="dialog-title">删除云存档？</h2>
    <p>删除后，所有设备上的这份名片、战绩和存档码都将失效。此操作无法撤销。</p>
    <label for="confirm-erase">请输入「删除」以确认</label>
    <input id="confirm-erase" name="confirm" class="field" required autocomplete="off" pattern="删除" maxlength="2">
    <button class="danger" disabled>永久删除</button>
    ${re("archive","取消","secondary")}</form>`}function S1(e){return`<div class="sheet archive"><h2 id="dialog-title">已在另一张桌边</h2>
    <p>${Ae(It[e.id]?.name)} · ${Ae(e.code)}。一份存档只能占一个座位，回到原桌后可以继续或离开。</p>
    ${re("resume","回到原桌","primary")}${re("close","返回大厅","secondary")}</div>`}var bM=e=>new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1});function Dd(e,t,i=1){let{wins:r,total:a,entries:n,before:s}=t,o=n.map(l=>{let c=It[l.id],u=l.role||Ai[l.side];if(!c)return"";let f=Ae(l.count)+" 人",d=l.seconds<60?"不到 1 分钟":Math.max(1,Math.round(l.seconds/60))+" 分钟",_=l.id==="avalon"?"任务 "+l.trace.filter(v=>v==="win").length+" 成 "+l.trace.filter(v=>v==="loss").length+" 败":"共 "+l.rounds+(l.id==="cipher"?" 回合":" 轮");return`<details class="past-game ${l.id}">
      <summary>
        <span class="mini-art">${En(l.id)}</span>
        <span class="past-name"><b>${c.name}</b><small>${bM(l.at)} · ${f}</small></span>
        <span class="past-label ${l.won?"victory":""}">${l.won?"胜利":"落败"}<small>${Ae(u)}</small></span>
        ${oe("down",15)}
      </summary>
      <div class="past-result">${Ae(Ai[l.winner])}胜利 · ${_}<small>${d}${l.practice?" · 单人试玩":""}${l.reason?" · "+Ae(l.reason):""}</small></div>
    </details>`}).join("");return`<div class="sheet archive results">
    <h2 id="dialog-title">对局记录</h2>
    <div class="stats">
      ${pi(e.avatar)}
      <div><b>${Ae(e.nickname)}</b><small>${a?"云端记录":"个人名片"}</small></div>
      <span><strong>${a}</strong>总局数</span><span><strong>${r}</strong>获胜</span>
    </div>
    ${a?`<div class="past-list">${o}</div>`:`<div class="empty">${oe("history",37)}<p>还没有完成的对局</p><small>每次结算都会自动记录你的身份和赛果。</small>${re("close","去选一局","secondary")}</div>`}
    ${i>1||s?`<div class="book-pages">${re("newer","上一页","inline",i===1)}<span>${i}</span>${re("older","下一页","inline",!s)}</div>`:""}
    ${re("archive",oe("key",16)+"存档备份与恢复","inline archive-link")}</div>`}function wc(e=0){let t=null,i=e;return{advance(r){return t!==null&&(i+=Math.max(0,Math.min(160,r-t))),t=r,i},read(){return i},pause(){t=null}}}function Ft(e,t){let i=Math.min(1,Math.max(0,e/t));return i*i*(3-2*i)}function Tc(e=0){let t=wc(e),i=wc(e),r=t;return{focus(a){let n=a?i:t;return n===r?!1:(r.pause(),r=n,r.pause(),!0)},read:()=>r.read(),pause:()=>r.pause(),advance:a=>r.advance(a)}}function w1(e,t,i="",r=!1){if(e&&e.posture===t&&e.mark===i)return e;let a={posture:t,mark:i,pose:null,lighting:[0,0,0,0],move:null};if(!e?.pose||r||i==="private"||e.mark==="private"||e.mark==="nominated"&&i!=="voting"||e.mark==="voting"&&!i)return a;let n=i==="joining"||i==="nominated",s=i==="runoff"&&e.mark!=="runoff";return!n&&!s&&e.posture===t&&!e.move||(a.move={from:e.pose.slice(),glow:e.lighting[3],raised:n,candidate:s,start:null}),a}function T1(e,t,i,r){let a=e.move;a&&a.start==null&&(a.start=i);let n=a?Math.max(0,i-a.start):0;if(!a||r||n>=(a.raised||a.candidate?660:230))return e.pose=t,e.move=null,e.lighting[3]=0,t;let s=Ft(n,220),o=t.map((u,f)=>a.from[f]+(u-a.from[f])*s),l=a.raised?.92:a.candidate?.48:0,c=n<85?a.glow+(l-a.glow)*Ft(n,85):l*(1-Ft(n-85,575));return e.lighting[3]=c,a.raised&&(o[2]+=.32*Math.sin(Math.PI*Ft(n,395))),e.pose=o,o}var zs=[{id:"lens",title:"显影镜",effect:"查验另一人的一张暗牌，不消耗本轮行动。",when:"任意行动阶段"},{id:"press",title:"记者证",effect:"选一张你亲自查过、仍然有效的暗牌，向全桌公开。",when:"任意行动阶段"},{id:"veil",title:"化名册",effect:"收回你的一张普通明牌，重新混排自己的暗牌。已受伤时不可用。",when:"任意行动阶段"},{id:"swap",title:"调包信",effect:"交换自己与另一人各一张暗牌。可能更换阵营，集齐两张首领牌可独赢。",when:"任意行动阶段"},{id:"seal",title:"封存令",effect:"让另一位持牌者交回枪牌，解除其指向。",when:"任意行动阶段"},{id:"witness",title:"证人保护",effect:"解除本次对峙，发起者交回枪牌。已表态后不能再用。",when:"对峙时"},{id:"shift",title:"换班表",effect:"改变轮转方向，此后按新方向行动。",when:"任意行动阶段"},{id:"aid",title:"急救箱",effect:"移除一名在场首领的受伤标记。已经亮出的牌仍然公开。",when:"任意行动阶段"},{id:"return",title:"接应车",effect:"令一名出局的普通成员以公开身份回到桌边。",when:"任意行动阶段"},{id:"mirror",title:"替身通行证",effect:"仅旁观者可在表态前替代目标。每次对峙限改一次，倒计时继续。",when:"对峙时"},{id:"split",title:"密令改签",effect:"把自己的一张普通暗牌在忠诚与变节间翻转，可能换队。首领牌不能改签。",when:"任意行动阶段"},{id:"coffee",title:"咖啡",effect:"当前回合结束后由你行动，再从你的位置按当前方向轮转。已有接手人时不能用。",when:"其他玩家的回合"},{id:"bag",title:"证物袋",effect:"把一位桌友的装备交给另一位桌友，不能交给自己。收到第二件时由接收者选留一件。",when:"任意行动阶段"},{id:"polygraph",title:"测谎仪",effect:"与另一人互查全部暗牌。双方只在各自的私人笔记里看到结果。",when:"任意行动阶段"},{id:"serum",title:"吐真剂",effect:"指定一位还有暗牌的玩家，由对方自己选一张公开。可以指定自己。",when:"任意行动阶段"},{id:"taser",title:"电击器",effect:"自己行动且没有枪牌时，从另一人接手枪牌并立即选定指向。本回合不能发起对峙。",when:"自己的行动阶段"}];var Bo=zs.map(e=>e.id),Go=["quest","sunstone","bloodstone","approve","reject","mark","chest","crown","ballot","lantern"],MM=new Set(Bo.concat(Go)),Ud=new Map,it=14723153,ei=11366206,ui=16771258,ti=1974580,Vo=4605272,Ec=7484711,ks=1209198,zd=7662559,Fs=16742739,Rn=9644353,Ns=2181233,SM=5517387;function R1(e){return MM.has(e)?(Ud.has(e)||Ud.set(e,_r(e,t=>wM(t,e))),Ud.get(e)):null}function wM(e,t){let{drum:i,box:r,beam:a,face:n,joint:s,at:o}=e,l=(v,m,p,h,y,x,S,M=0)=>r(v,m-y*.5,p,h,y,x,S,M),c=(v,m,p,h,y=0)=>a(v,m,p,h,8,y),u=(v,m,p,h,y,x,S=0,M=24)=>a([v,m,p],[v,m,p+y],h,x,M,S),f=(v,m,p,h,y,x)=>{let S=[[v-h,m,p],[v,m+y,p],[v+h,m,p],[v,m-y,p]];for(let M=0;M<4;M++)n([S[M],S[(M+1)%4],[v,m,p+h*.6]],x,M===0?We:ni)};function d(v,m,p,h){for(let y of[-1,1])for(let x of[-1,1])l(y*(v-12),m+x*(h-6),p,25,9,9,it,N),l(y*(v-6),m+x*(h-13),p,9,25,9,it,N)}function _(v,m,p,h=it){l(v,m,p,26,35,10,h,N),l(v,m,p+6,13,16,4,ti),l(v,m+5,p+10,7,17,4,it)}if(t==="lens"){c([-134,-80,0],[-15,68,0],21,ei,N),c([-133,-81,0],[-64,6,0],23,Ec),c([-144,-95,0],[-133,-81,0],26,it,N),c([-71,-3,0],[-61,10,0],28,it,N),u(41,119,-19,107,37,it,N),u(41,119,18,95,5,ti),u(41,119,23,85,6,2777963,ni),u(41,119,29,77,4,4697780,ni),u(41,119,-23,89,6,3843763,ni);for(let v=0;v<3;v++)c([8+v*18,171-v*6,36],[-11+v*16,143-v*11,36],5-v,12386292,We);f(93,69,32,7,11,ui)}else if(t==="press"){l(0,56,0,254,166,97,ti),l(0,129,1,258,36,100,9603207,N),l(0,-24,0,256,16,100,ei,N),l(-61,169,4,78,63,58,Vo),l(-61,173,34,54,26,7,ui,We),l(61,129,52,42,26,12,Ns,ni),i(87,146,2,19,18,Rn,12,19,N);for(let v=0;v<4;v++)u(10,49,40+v*21,76-v*5,22,[ei,Vo,it,ti][v],N);u(10,49,126,44,7,Ns,ni),u(10,49,135,32,4,2700627,ni),u(-2,66,139,10,2,9556450,We);for(let v=0;v<3;v++)l(-97+v*9,36,52,4,91,6,5327186);for(let v=0;v<4;v++)l(-68+v*39,44,-51,25,37,9,Vo)}else if(t==="veil"){l(0,67,0,191,254,51,ti),l(4,70,0,192,243,44,ui);for(let v of[-27,27])l(0,70,v,208,262,13,Ns);l(-89,70,0,31,260,74,4470098);for(let v of[-40,-18,155,176])l(-89,v,0,34,8,77,it,N);d(98,70,36,125);for(let v of[-1,1]){c([8,44,38],[v*67,112,38],11,it,N);for(let m=0;m<3;m++)l(7+v*(35+12*m),83-m*17,39,28,7,9,it,N)}f(8,66,48,19,40,ui),l(27,-56,1,19,49,6,Rn)}else if(t==="swap"){l(0,60,0,299,187,28,14067058),l(0,61,10,288,180,20,ui),n([[-146,149,25],[146,149,25],[0,34,32]],16500621);for(let v of[-1,1])c([v*143,151,26],[0,34,34],3,ei),c([v*141,-24,26],[v*36,57,25],2,ei);u(0,43,27,39,12,Rn,0,13),u(0,43,40,30,8,12399928,N,12),f(0,43,50,13,21,ui),l(0,60,-18,266,159,4,13469532),l(0,61,-22,255,149,4,ui)}else if(t==="seal")l(0,-42,0,211,55,138,ei,N),l(0,-60,0,218,15,146,5317420),l(0,-12,0,196,17,129,it,N),i(0,-5,0,60,27,it,12,39,N),i(0,22,0,43,42,Ec,12,27),i(0,64,0,27,64,9650476,12,60),i(0,127,0,60,45,10570036,12,48),i(0,172,0,48,15,it,12,33,N),i(0,59,0,34,8,it,12,33,N),f(0,-37,71,16,22,ui);else if(t==="witness"){for(let v=0;v<3;v++){let m=126-14*v,p=v*13;l(0,120,p,2*m,129-v*15,19,[ei,ui,Ns][v],v<2?N:0),n([[-m,66+v*2,p+10],[m,66+v*2,p+10],[0,-86+14*v,p+10]],[ei,ui,Ns][v])}u(0,82,37,54,13,1583428);for(let v=0;v<5;v++){let m=Be*v/5,p=h=>[Math.sin(h)*77,82+Math.cos(h)*77,54];n([[0,82,64],p(m),p(m+2*Be/5)],v%2?it:ui,N)}f(0,82,63,25,30,it);for(let v of[-1,1])for(let m=0;m<3;m++)l(v*(84-m*12),96-m*26,41,8,21,6,it,N)}else if(t==="shift"){u(0,207,-10,28,17,it,N),u(0,207,8,15,4,ti),l(0,176,1,36,26,41,ei,N),u(0,55,-22,124,48,ei,N),u(0,55,27,121,9,it,N),u(0,55,37,107,8,1452089);for(let v=0;v<12;v++){let m=Math.sin(v*Be/12),p=Math.cos(v*Be/12);c([m*80,55+p*80,49],[m*97,55+p*97,49],4,ui,N)}s(4,0,55,57,()=>c([0,55,57],[4,120,57],4,16412756,We)),c([4,55,54],[-42,78,54],5,it,N),u(0,55,58,13,8,it,N)}else if(t==="bag"){l(0,43,0,218,204,64,7553066),l(0,54,5,228,173,69,13210712),l(0,85,40,222,116,9,9786423),n([[-111,134,47],[111,134,47],[94,87,47],[0,31,48],[-94,87,47]],15910797);for(let v of[-1,1])c([0,33,50],[v*96,90,50],3,ei,N),l(v*79,39,1,15,198,79,6173994),_(v*79,12,45),l(v*50,161,0,14,52,20,ti),l(v*50,144,0,24,18,24,it,N);l(0,188,0,110,18,22,Ec),l(0,192,0,74,18,26,6765610),u(0,43,48,36,9,8659254,0,12),u(0,43,58,29,5,13579584,0,12),f(0,43,64,12,16,it)}else if(t==="polygraph"){l(0,56,-5,262,220,94,ti),l(0,56,42,245,200,12,ei,N),l(0,56,50,237,192,11,4281957),l(0,86,55,211,111,13,ti),l(0,86,63,194,96,5,931899);for(let m=-3;m<=3;m++)l(m*24,86,67,1.6,93,2,2909027);for(let m=-1;m<=1;m++)l(0,86+m*25,67,192,1.6,2,2909027);let v=[[-95,80],[-64,80],[-47,103],[-31,80],[-15,80],[2,125],[20,49],[36,94],[52,80],[93,80]];v.slice(1).forEach(([m,p],h)=>c([...v[h],71],[m,p,71],3.4,8323019,We));for(let m of[-80,80])u(m,-4,56,21,16,ti,N),u(m,-4,72,16,3,it,N),l(m,-4,77,4,16,3,ti);for(let m of[-1,0,1])l(m*23,-5,60,14,11,6,m?ks:Fs,We);for(let m of[-89,89])l(m,-61,0,41,14,71,ei,N)}else if(t==="serum"){i(0,-74,0,66,17,ei,12,77,N),i(0,-57,0,76,127,3771804,12,83,ni),i(0,70,0,83,49,9629413,12,35,ni),i(0,119,0,34,48,3771804,12,34,ni),i(0,160,0,43,17,it,12,43,N),i(0,177,0,27,31,11890492,10,33),i(0,207,0,34,5,15316860,10),i(0,-19,0,81,61,16768949,12,84),f(0,10,86,18,25,1794662);for(let p of[-36,-22])c([p,58,74],[p,72,74],3,ui,We);for(let p of[-.4,2.9])o(0,0,0,p,()=>l(-52,-39,58,6,17,6,9629413,We))}else if(t==="taser"){l(0,53,0,168,268,67,ti),l(0,60,0,184,220,79,13991465),l(0,69,41,152,172,13,3419448);for(let v of[-1,1])l(84*v,70,45,9,180,6,it,N),l(53*v,188,0,33,25,45,ei,N),l(53*v,205,0,22,12,33,9761773,We);for(let v=-2;v<=2;v++)l(v*22,-50,37,10,28,7,Vo);n([[6,144,50],[-51,55,50],[-6,55,50],[41,144,50]],16764214,We),n([[-8,83,51],[50,83,51],[-26,-5,51]],16771695,We),l(0,72,-43,111,120,8,Vo);for(let v=-2;v<=2;v++)l(0,72+v*18,-49,90,6,6,ti)}else if(t==="coffee"){for(let[h,y,x,S,M]of[[-92,119,10,2311766,139],[-82,139,9,it,141],[-73,141,5,16770490,134]])i(-13,h,0,y,x,S,24,M,S===it?N:0);i(-19,-68,0,58,13,ei,16,63,N),i(-19,-55,0,63,107,16770490,16,91),i(-19,-29,0,71,51,2311766,16,84);for(let[h,y]of[[-31,71],[22,85]])i(-19,h,0,y,5,it,16,y+1,N);i(-19,52,0,93,10,ei,16,93,N),i(-19,62,0,93,4,ui,16,91),i(-19,66,0,79,1,4858905,20),i(-19,67,0,71,1,9585442,20),i(-21,68,-3,61,1,4857877,20);let p=[[61,42,0],[111,44,0],[127,24,0],[126,-6,0],[105,-25,0],[45,-38,0]];p.slice(1).forEach((h,y)=>c(p[y],h,12,16770490,N)),e.at(-19,-2,80,0,()=>f(0,0,0,17,20,it));for(let[h,y]of[[-46,118],[10,159]]){let x=[[h,82,2],[h-10,99,2],[h+10,116,1],[h+11,y+6,1],[h-8,y+23,0]];x.slice(1).forEach((S,M)=>c(x[M],S,5-M*.65,16768949,We))}}else if(t==="aid"||t==="chest"){let v=t==="aid";l(0,46,0,242,177,125,v?ks:Ec),l(0,93,0,245,8,127,ti),l(0,-42,0,242,12,125,ei,N);for(let p of[-1,1])l(p*46,147,0,13,36,26,it,N),l(p*95,49,0,13,185,132,v?8830130:TM),_(p*79,87,68);l(0,169,0,103,23,28,ti),v?(l(0,25,68,115,32,9,E1),l(0,25,68,32,115,9,E1)):(l(0,30,66,90,73,12,ei,N),l(0,30,73,71,53,6,ti),f(0,30,77,16,22,it))}else if(t==="return"){l(0,24,0,320,88,146,15635526,N),l(0,1,0,326,25,156,ti),l(-8,96,0,185,71,118,3560040,ni),l(-8,135,0,201,13,127,it,N),l(-8,152,0,51,21,27,C1,We);for(let v of[-1,1]){for(let m of[-1,1])u(m*99,0,v===1?72:-93,45,21,ti),u(m*99,0,v===1?94:-101,28,9,ei,N),u(m*99,0,v===1?103:-106,12,4,9082531,N),l(v*160,39,m*49,7,21,28,v>0?ui:Fs,We);l(-6,103,v*60,11,62,8,it,N);for(let m=0;m<9;m++)l(m*17-74,51+m%2*10,v*73,16,10,5,ti)}}else if(t==="mirror"){u(0,62,-18,121,36,ei,N,12),u(0,62,20,114,7,Ns,ni,12);for(let v of[-1,1])l(v*53,86,36,90,87,20,ui),l(v*48,81,49,48,26,9,ti),l(v*72,136,43,63,17,14,it,N),l(v*40,37,42,47,23,15,A1),l(v*83,158,40,14,51,13,it,N);l(0,60,45,36,112,33,A1),f(0,118,55,18,31,zd),l(0,-64,-8,26,56,26,it,N)}else if(t==="split")for(let v of[-1,1])o(v*53,v*18,v*29,v*.32,()=>{l(0,67,0,156,232,18,it,N),l(0,67,0,140,216,21,v===1?Rn:ks),f(0,67,14,37,57,v===1?Fs:zd),d(65,67,14,97)});else EM(e,t,l,u,f,c)}var TM=5385522,E1=15988970,C1=16768642,A1=14259532;function EM(e,t,i,r,a,n){let{drum:s,at:o,beam:l}=e;if(t==="quest"){i(0,60,0,191,210,12,15911303);for(let c of[-1,1]){n([-114,63+c*110,0],[114,63+c*110,0],22,15314284);for(let u of[-1,1])n([u*108,63+c*110,0],[u*129,63+c*110,0],27,it,N)}for(let c=0;c<3;c++)i(-11,139-c*17,8,122-c*31,6,7,11627078);r(10,28,9,40,13,Rn),a(10,28,24,18,26,it)}else if(t==="sunstone"||t==="bloodstone"){let c=t==="sunstone",u=c?4514765:16734277;s(0,-74,0,110,22,ti,10,113),s(0,-52,0,115,14,it,10,103,N),s(0,-38,0,95,17,c?ks:Rn,10,80,N),s(0,-26,0,36,104,c?2139034:13186881,6,83,ni),s(0,78,0,83,148,u,6,0,ni);for(let f=0;f<5;f++)o(0,0,0,f*Be/5,()=>{s(0,-26,86,26,69,it,4,0,N),a(0,-40,108,10,13,u)})}else if(["approve","reject","mark"].includes(t)){let c=t==="approve"?ks:t==="reject"?Rn:SM;if(r(0,62,-22,131,47,ei,N),r(0,62,25,132,8,it,N),r(0,62,34,115,6,c),t==="approve")n([-64,63,52],[-15,12,52],15,ui,N),n([-15,12,52],[71,112,52],15,ui,N);else if(t==="reject")for(let u of[-1,1])n([-59*u,124,51],[59*u,1,51],15,ui,N);else{r(0,62,41,76,6,Fs,We),r(0,62,47,61,6,c),a(0,62,55,18,22,Fs);for(let u=0;u<4;u++){let f=Be*u/4;n([Math.cos(f)*49,62+Math.sin(f)*49,57],[Math.cos(f)*95,62+Math.sin(f)*95,57],6,it,N)}}}else if(t==="crown"){s(0,-33,0,112,61,ei,12,121,N),s(0,-20,0,121,33,it,12,121,N);for(let c=0;c<8;c++)o(0,0,0,Be*c/8,()=>{e.roof(0,20,107,96,c%2?100:146,39,9,13,it,N),s(0,c%2?115:160,107,13,18,ui,6,9,N),a(0,56,127,16,22,c%2?zd:Fs)})}else if(t==="ballot")i(0,23,0,211,133,146,ks),i(0,82,0,227,23,159,ei,N),i(0,94,0,139,7,22,ti),i(0,129,0,109,111,9,ui),i(0,171,0,114,9,10,it),a(0,18,75,20,27,it);else if(t==="lantern"){s(0,-64,0,91,33,ti,8,79),s(0,-33,0,84,14,it,8,85,N),s(0,-17,0,62,146,C1,8,61,We);for(let c=0;c<8;c++)o(0,0,0,c*Be/8,()=>i(0,48,67,10,171,10,ei,N));s(0,122,0,95,52,it,8,41,N),s(0,174,0,42,16,ti,8,38),r(0,209,-6,26,13,it,N),r(0,209,7,16,4,ti)}}var Rc=10380867,Sr=15841890,Vi=16767627,Wo=1842476,Ki=16764530,Cn=8384228,Ac=16734012,AM={avalon:{rock:5588545,stone:15055475,base:3616836,edge:16300370,water:4032143,bright:16767866},undercover:{rock:2114635,stone:7391930,base:1125434,edge:14791533,water:1402741,bright:9764850},cipher:{rock:2434619,stone:13396818,base:2236727,edge:13533271,water:3159628,bright:16740430}},wr={avalon:{title:"日蚀王庭",name:"阿瓦隆",yaw:-.42,pitch:.4,sky:"#ffb44b",light:"#ffdc85",dark:"#54251b"},undercover:{title:"假面之夜",name:"谁是卧底",yaw:-.35,pitch:.37,sky:"#46dfd3",light:"#b2fff5",dark:"#0a464e"},cipher:{title:"雾港警署",name:"无间风云",yaw:.38,pitch:.38,sky:"#ff5049",light:"#ffd7a2",dark:"#641525"}};function RM(e,t){let{drum:i,at:r,box:a}=e,n=AM[t];i(0,-57,0,123,13,Rc,24,153,N),i(0,-44,0,156,7,n.base,24,158),i(0,-37,0,160,4,Sr,32,171,N),i(0,-33,0,171,20,n.base,32,187),i(0,-16,0,185,4,n.edge,32,190,N),i(0,-12,0,189,10,Wo,40,189),i(0,-3,0,190,3,Vi,48,188,N),i(0,0,0,184,1,n.water,48,184,xr);let s=Wa(208),o={avalon:[8436653,2910580,3571856,16109193],undercover:[3185049,1261399,1997184,16502149],cipher:[6699077,1910585,8533048,16747097]}[t];for(let l=0;l<320;l++){let c=s()*Be,u=60+s()*112,f=Math.cos(c)*u,d=Math.sin(c)*u,_=2+s()*14,v=.5+s()*1.6,m=o[l%13===0?3:l%3];e.face([[f-_,1.2,d],[f,1.2,d+v],[f+_,1.2,d],[f,1.2,d-v]],m,l%13===0?We:0)}for(let l=0;l<36;l++)r(0,0,0,Be*l/36,()=>{let c=l%3===0;a(0,c?-11:-9,189,c?5:2,c?7:3,2,c?n.bright:n.edge,c?We:N),c&&a(0,-29,180,17,8,3,n.edge,N)})}function Os(e,t,i,r,a,n=3233600){let{drum:s}=e;s(t,i,r,a*.05,a*.45,5718832,5);for(let o=0;o<3;o++)s(t,i+a*(.18+o*.2),r,a*(.23-o*.035),a*.42,o===2?n+791046:n,7,0)}function ya(e,t,i,r,a=1,n=Ki){let{drum:s,glow:o}=e;s(t,i,r,3*a,20*a,Rc,6,1.4*a,N),s(t,i+18*a,r,3*a,8*a,n,6,4*a,We),s(t,i+26*a,r,5*a,5*a,Sr,6,0,N),o(t,i+22*a,r,24*a,n,.77)}function $o(e,t,i,r,a,n,s,o,l=!1){for(let c=0;c<a;c++)e.at(0,0,0,Be*c/a,()=>{e.pane(0,t,i,n+3,s+2,Wo,0),e.pane(0,t+1,i+.6,n,s,o),l&&e.face([[-n/2,t+s,i+.6],[n/2,t+s,i+.6],[0,t+s+6,i+.6]],o,We),c%2===0&&e.glow(0,t+s*.5,r,n*2.3,o,.42)})}function CM(e,t){let{at:i,drum:r,box:a,glow:n,beam:s,flag:o,accent:l}=e,c=Wa(781),u=3360090,f=14069369,d=15648130;r(0,1,-13,127,43,6837579,14,114,0,9275991);for(let v=0;v<18;v++){let m=v*Be/18,p=112+c()*19,h=15+c()*28,y=Math.cos(m)*p,x=Math.sin(m)*p-13;x>58&&Math.abs(y)<42||(r(y,1,x,24+c()*10,h,c()>.4?10188628:7561547,6,18+c()*11,0,8881736,m),v%3!==1&&Os(e,y,h,x,27+c()*24))}r(0,42,-14,108,5,d,12,106,N),r(0,47,-14,100,4,8546379,12,99,0,13738352);function _(v,m,p,h,y,x,S=Ki,M=!1){i(v,p,m,0,()=>{let b=h>=20?10:8;r(0,0,0,h+4,7,Rc,b,h+2,N),r(0,7,0,h,y-7,f,b,h*.88),r(0,y-8,0,h,4,Vi,b,h,N),r(0,y-4,0,h,5,6638404,b,h+3),r(0,y,0,h+4,4,d,b,h+3,N),$o(e,y-27,h*.93,h,b,h*.19,12,S,!0),y>80&&(r(0,y-50,0,h,3,Sr,b,h,N),$o(e,y-81,h*.94,h,b,h*.17,17,16689225,!0)),r(0,y+4,0,h+6,x*.78,u,b,h*.21),r(0,y+4+x*.78,0,h*.27,x*.22,Sr,b,0,N);for(let w=0;w<b;w+=2){let A=Be*w/b;s([Math.sin(A)*(h+5),y+5,Math.cos(A)*(h+5)],[0,y+x+5,0],.95,Vi,3,N)}r(0,y+x+3,0,1.3,M?24:8,Vi,5,1,N),M?o(0,y+x+26,0,36,"#c23c28"):n(0,y+x+11,0,8,Vi,.53)})}r(-7,50,-34,56,56,9855821,8,51),r(-7,106,-34,54,6,Vi,8,55,N),_(-7,-34,109,30,75,59,Ki,!0);for(let v=0;v<10;v++)i(-7,0,-34,v*Be/10,()=>{a(0,109,28,4,46,4,15122291,N),a(0,51,54,6,58,6,14724200),e.pane(7,65,54,4,25,16767857)});_(46,-48,52,16,92,44),_(-58,-31,50,19,77,48),_(12,-80,52,15,85,46),_(-87,10,42,14,53,36),_(76,16,47,20,63,54);for(let v=-3;v<=3;v++)v&&i(0,0,-11,v*.355,()=>{a(0,49,82,30,26,12,f),a(0,74,82,32,3,15,Sr,N);for(let m=-1;m<=1;m++)a(m*10,77,83,5,6,11,d);e.pane(0,56,88.4,4,12,16752190)});for(let v of[-1,1])_(25*v,61,49,14,45,31);a(0,50,55,29,40,17,10972479),a(0,87,55,30,4,19,Sr,N),e.pane(0,50,64,17,25,16756032),e.face([[-8.5,75,64],[8.5,75,64],[0,83,64]],Ki,We),n(0,65,68,47,16757572,.92),t?.gate&&t.gate(e);for(let v=0;v<11;v++)a(0,42-v*3.5,76+8.4*v,28,7,9,10519392,0,15715205);for(let v of[-17,17])if(s([v,55,75],[v,20,163],2.4,Sr,5,N),!t?.gate)for(let m=0;m<4;m++)ya(e,v,48-m*11,81+25*m,.64);for(let[v,m,p]of[[-99,47,41],[85,57,42],[-58,62,50],[26,84,34],[-95,-60,45]])Os(e,v,43,m,p),Os(e,v-12,44,m+4,p*.7,4744522);for(let v=0;v<8;v++){let m=v*2.41;r(160*Math.cos(m),.8,160*Math.sin(m),9+v%3,7,6447187,5,4)}l("birds",0,0,0,{count:5})}function LM(e,t){let{at:i,drum:r,box:a,roof:n,beam:s,pane:o,flag:l,glow:c,accent:u}=e,f=15190943,d=3310983,_=9684910,v=1324617;function m(y,x,S,M,b,w){a(y,x,S,M,b,w,v),a(y,x+b,S,M+4,4,w+5,Sr,N,_)}function p(y,x,S,M){let b=0;for(let w=1;w<=5;w++){let A=w*Math.PI/10,T=M*(Math.sin(A)-Math.sin(b));r(y,x+M*Math.sin(b),S,M*Math.cos(b),T,d,16,w===5?0:M*Math.cos(A),ni);for(let E=0;E<8;E++){let C=E*Be/8,L=R=>[y+(M+1)*Math.cos(C)*Math.cos(R),x+(M+1)*Math.sin(R),S+(M+1)*Math.sin(C)*Math.cos(R)];s(L(b),L(A),1.15,Vi,4,N)}b=A}r(y,x+M,S,M*.22,4,Sr,10,M*.24,N),r(y,x+M+4,S,M*.15,10,Cn,8,M*.13,We),r(y,x+M+14,S,M*.18,13,Vi,8,0,N),c(y,x+M+10,S,22,Cn,.75)}function h(y,x,S,M,b,w){for(let A=0;A<=M;A++){let T=y+b*A;r(T,x,S,3,w,f,8,2.7),a(T,x+w-6,S,8,6,8,Vi,N),A<M&&(s([T,x+w-6,S],[T+b*.5,x+w+1,S],2,f),s([T+b*.5,x+w+1,S],[T+b,x+w-6,S],2,f),o(T+b/2,x+4,S-5,7,w*.54,Ki),c(T+b/2,x+11,S,17,Ki,.64))}a(y+M*b/2,x+w,S,M*b+8,5,8,f,N)}m(0,1,-36,209,15,131),m(-74,1,11,88,9,74),m(93,1,5,58,9,61),r(8,20,-42,64,65,v,12,62),r(8,82,-42,65,6,f,16,65,N),r(8,88,-42,58,29,6068114,16,57),i(8,88,-42,0,()=>$o(e,4,58,58,16,7,17,Cn,!0)),r(8,115,-42,61,6,Vi,16,61,N),p(8,121,-42,57),a(2,19,6,118,46,54,v),a(2,63,6,128,7,61,f),n(2,70,6,122,25,59,27,8,d,ni),h(-50,20,42,6,18,38);for(let y of[-46,54])r(y,62,16,22,31,v,12,21),i(y,62,16,0,()=>$o(e,7,22,22,8,5,15,Ki)),r(y,90,16,24,5,Vi,12,24,N),p(y,95,16,22);i(-81,13,4,0,()=>{a(0,0,0,31,138,31,10450519);for(let y of[-15,15])for(let x of[-15,15])a(y,0,x,4,140,4,f);for(let y=0;y<4;y++)i(0,0,0,y*Be/4,()=>{for(let x=0;x<3;x++)o(0,35+27*x,15.7,5,12,3288120,0);o(0,109,15.7,14,14,Cn)});a(0,135,0,40,7,40,Vi,N),t?.bell?t.bell(e):a(0,142,0,22,37,22,Ki,We);for(let y of[-13,13])for(let x of[-13,13])a(y,141,x,5,34,5,f);a(0,174,0,38,6,38,Vi,N),n(0,180,0,43,56,43,0,0,2653053,ni),s([0,236,0],[0,254,0],1.5,Vi,5,N),l(0,253,0,27,"#50dfbc"),c(0,156,0,54,Ki,.86)}),i(83,19,-39,0,()=>{a(0,0,0,36,58,55,v),h(-14,0,33,2,14,34),p(0,58,0,27)}),i(8,0,-42,Math.PI,()=>{$o(e,33,63,64,16,7,27,Ki,!0);for(let y=0;y<16;y++)i(0,0,0,(y+.5)*Be/16,()=>{a(0,20,63,4,62,4,f),a(0,66,63,7,9,7,Sr,N)})});for(let y of[-112,-124,-135])ya(e,-42,1,y,.95,Cn);for(let y of[-77,-50,32,58])Os(e,y,9,-99,31+Math.abs(y)/4,1527372);for(let y=-6;y<=6;y++){let x=14+28*Math.cos(y/6*Math.PI/2),S=y*15;a(S,x-5,75,15.5,6,28,7180162,0,f),y%3===0&&a(S,1,75,11,x-5,22,4681841);for(let M of[62,88])a(S,x,M,2.7,9,2.7,Sr,N),y<6&&s([S,x+9,M],[S+15,23+28*Math.cos((y+1)/6*Math.PI/2),M],1.7,Sr,4,N);y%4===0&&ya(e,S,x,88,.72,Cn)}for(let y=0;y<5;y++)Os(e,115+y*6,1,45-y*20,37+y%2*17,1267546),Os(e,-128+y*5,1,-45-y*13,28+y*4,2313549);for(let y of[-120,125]){let x=()=>{let S=[[-48,20,0],[-38,7,0],[-19,5,0],[19,5,0],[38,8,0],[47,19,0]];for(let M=0;M<S.length-1;M++){let[b,w]=S[M],[A,T]=S[M+1];a((b+A)/2,0,0,A-b,Math.min(w,T),10,Wo);for(let E of[-1,1])s([b,w,E*5],[A,T,E*5],1.4,Vi,4,N)}a(0,5,0,18,6,12,10631232),ya(e,27,8,0,.62)};y===125&&t?.gondola?t.gondola(e,x):i(y===125?10:0,1,y,.12,x)}for(let y=0;y<5;y++)ya(e,Math.cos(y*1.25)*149,2,Math.sin(y*1.25)*147,.77,y%2?Ki:Cn);u("lanterns",0,0,0,{count:12})}function IM(e,t){let{at:i,drum:r,box:a,beam:n,roof:s,pane:o,face:l,glow:c,accent:u}=e,f=4666949,d=2639448,_=2368314,v=Wa(218),m=16733006;function p(h,y,x,S,M,b,w,A=0){i(h,0,y,0,()=>{if(a(0,6,0,x,M-6,S,b,0,6636372),a(0,M-5,0,x+1.6,4,S+1.6,Wo),a(0,M,0,x*.74,5,S*.78,4999256),A===1){for(let T=0;T<3;T++)a(0,M+T*8,0,x*(.8-.18*T),9,S*(.8-.18*T),8606036);n([0,M+20,0],[0,M+48,0],1.1,Rc,5,N),r(0,M+45,0,2.3,4,m,5,1,We),c(0,M+47,0,19,Ac,.85)}else if(A===2){a(0,M-.4,0,x+1.2,2,S+1.2,m,We);for(let T of[-1,1])a(T*x*.47,13,S*.501,1.5,M-12,2,m,We)}for(let T=0;T<4;T++)i(0,0,0,Be*T/4,()=>{let E=T%2===0?x:S,C=(T%2===0?S:x)/2+.28;for(let L=0;L<w;L++){let R=(L-(w-1)/2)*(E-6)/w;o(R,12,C-.18,(E-8)/w*.76,M-18,1515055,0);for(let I=19;I<M-9;I+=11){if(v()<.51)continue;let D=v();o(R,I,C,(E-6)/w*.59,4.5,D<.56?16757607:D<.8?m:7061217,We)}}if(A===3)for(let L=0;L<2;L++){let R=L*M*.41+11,I=(L+1)*M*.41+11;for(let D of[-1,1])n([-D*E*.49,R,C+1],[D*E*.49,I,C+1],1.17,16762020,4,We)}})})}r(0,1,-52,112,9,f,14,111),a(0,1,-9,254,12,84,d),a(0,11,-9,253,2.6,84,15114861,N);for(let h of[[-101,-42,28,33,107,d,3,1],[-68,-82,31,30,161,f,4,2],[-31,-56,37,37,210,_,4,3],[7,-95,24,28,134,d,3,0],[51,-64,46,43,221,f,5,1],[94,-42,29,32,150,_,3,2],[2,-38,33,39,103,f,4,0],[-75,-20,34,30,72,f,3,0],[61,-14,35,36,94,d,4,2],[112,-11,26,35,63,f,3,0],[-100,15,22,21,44,d,3,2],[22,1,33,28,61,Wo,3,1]])p(...h);for(let h=-5;h<=5;h+=2)ya(e,h*22,13,33,.69,16760691);a(0,13,28,247,3,3,m,We),i(-33,13,8,0,()=>{r(0,0,0,16,63,11301203,8,11);for(let h=0;h<3;h++)r(0,15+h*17,0,15-h,4,Ac,8,14-h,We);r(0,61,0,15,6,_,10),r(0,67,0,9,14,16768151,10,10,We),r(0,81,0,15,17,8731445,8,0),c(0,74,0,50,16760696,.96),u("beacon",0,75,0),t?.lens&&t.lens(e)}),i(-16,1,98,-.09,()=>{let h=[[-55,0,-9],[46,0,-9],[51,0,0],[46,0,9],[-55,0,9],[-58,0,0]],y=[[-72,15,-15],[58,15,-15],[71,15,0],[58,15,15],[-72,15,15],[-78,15,0]];e.loft(h,y,5317677,0,13398336),a(26,15,0,38,13,21,8860466),a(26,28,0,46,4,25,2367795);for(let S=0;S<6;S++)o(S*6+11,19,11,3.8,5,Ki,We);function x(S,M,b,w){n([S,14,0],[S,M+7,0],1.8,3941669,6);let A=6;for(let T=0;T<A;T++){let E=(D,P)=>{let F=D/A;return[S+(P?1:-.21)*b*(1-.62*F)+Math.sin(F*3.14)*6,w+F*(M-w)+(P?-10:2),5+Math.sin(F*3.14)*4]},C=E(T,!1),L=E(T,!0),R=E(T+1,!0),I=E(T+1,!1);l([C,L,R,I],T%2?15418932:16738112,_n),n(C,L,1.25,8267811,4),n(C,I,1,Vi,4,N),n(L,R,.9,Ki,4,N)}c(S,M+5,0,12,Ki,.72)}x(-45,94,24,34),x(-13,131,35,38),ya(e,-62,16,4,.72,Ac),ya(e,51,16,1,.68)});for(let h=0;h<4;h++){let y=121+h*10,x=77-h*16;t?.dock?t.dock(e,y,x,h):ya(e,y,1,x,.67,Ac)}u("storm",0,0,0)}var L1={avalon:CM,undercover:LM,cipher:IM},Nd=new Map;function PM(e,t){if(!Object.hasOwn(L1,e))throw Error("Unknown miniature");return _r(e,i=>{RM(i,e),L1[e](i,t)})}function jo(e){return Nd.has(e)||Nd.set(e,PM(e)),Nd.get(e)}function qo(e){let t=e[0],i=e[1],r=e[2];return Math.sqrt(t*t+i*i+r*r)}function Vd(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function DM(e,t,i,r){return e[0]=t,e[1]=i,e[2]=r,e}function I1(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e}function P1(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e}function UM(e,t,i){return e[0]=t[0]*i[0],e[1]=t[1]*i[1],e[2]=t[2]*i[2],e}function zM(e,t,i){return e[0]=t[0]/i[0],e[1]=t[1]/i[1],e[2]=t[2]/i[2],e}function kd(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e}function NM(e,t){let i=t[0]-e[0],r=t[1]-e[1],a=t[2]-e[2];return Math.sqrt(i*i+r*r+a*a)}function kM(e,t){let i=t[0]-e[0],r=t[1]-e[1],a=t[2]-e[2];return i*i+r*r+a*a}function D1(e){let t=e[0],i=e[1],r=e[2];return t*t+i*i+r*r}function FM(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function OM(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}function Bd(e,t){let i=t[0],r=t[1],a=t[2],n=i*i+r*r+a*a;return n>0&&(n=1/Math.sqrt(n)),e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e}function j1(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function U1(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[0],o=i[1],l=i[2];return e[0]=a*l-n*o,e[1]=n*s-r*l,e[2]=r*o-a*s,e}function HM(e,t,i,r){let a=t[0],n=t[1],s=t[2];return e[0]=a+r*(i[0]-a),e[1]=n+r*(i[1]-n),e[2]=s+r*(i[2]-s),e}function VM(e,t,i,r,a){let n=Math.exp(-r*a),s=t[0],o=t[1],l=t[2];return e[0]=i[0]+(s-i[0])*n,e[1]=i[1]+(o-i[1])*n,e[2]=i[2]+(l-i[2])*n,e}function BM(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[3]*r+i[7]*a+i[11]*n+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*a+i[8]*n+i[12])/s,e[1]=(i[1]*r+i[5]*a+i[9]*n+i[13])/s,e[2]=(i[2]*r+i[6]*a+i[10]*n+i[14])/s,e}function GM(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[3]*r+i[7]*a+i[11]*n+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*a+i[8]*n)/s,e[1]=(i[1]*r+i[5]*a+i[9]*n)/s,e[2]=(i[2]*r+i[6]*a+i[10]*n)/s,e}function $M(e,t,i){let r=t[0],a=t[1],n=t[2];return e[0]=r*i[0]+a*i[3]+n*i[6],e[1]=r*i[1]+a*i[4]+n*i[7],e[2]=r*i[2]+a*i[5]+n*i[8],e}function WM(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[0],o=i[1],l=i[2],c=i[3],u=o*n-l*a,f=l*r-s*n,d=s*a-o*r,_=o*d-l*f,v=l*u-s*d,m=s*f-o*u,p=c*2;return u*=p,f*=p,d*=p,_*=2,v*=2,m*=2,e[0]=r+u+_,e[1]=a+f+v,e[2]=n+d+m,e}var jM=(function(){let e=[0,0,0],t=[0,0,0];return function(i,r){Vd(e,i),Vd(t,r),Bd(e,e),Bd(t,t);let a=j1(e,t);return a>1?0:a<-1?Math.PI:Math.acos(a)}})();function qM(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}var ba=class q1 extends Array{constructor(t=0,i=t,r=t){return super(t,i,r),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,i=t,r=t){return t.length?this.copy(t):(DM(this,t,i,r),this)}copy(t){return Vd(this,t),this}add(t,i){return i?I1(this,t,i):I1(this,this,t),this}sub(t,i){return i?P1(this,t,i):P1(this,this,t),this}multiply(t){return t.length?UM(this,this,t):kd(this,this,t),this}divide(t){return t.length?zM(this,this,t):kd(this,this,1/t),this}inverse(t=this){return OM(this,t),this}len(){return qo(this)}distance(t){return t?NM(this,t):qo(this)}squaredLen(){return D1(this)}squaredDistance(t){return t?kM(this,t):D1(this)}negate(t=this){return FM(this,t),this}cross(t,i){return i?U1(this,t,i):U1(this,this,t),this}scale(t){return kd(this,this,t),this}normalize(){return Bd(this,this),this}dot(t){return j1(this,t)}equals(t){return qM(this,t)}applyMatrix3(t){return $M(this,this,t),this}applyMatrix4(t){return BM(this,this,t),this}scaleRotateMatrix4(t){return GM(this,this,t),this}applyQuaternion(t){return WM(this,this,t),this}angle(t){return jM(this,t)}lerp(t,i){return HM(this,this,t,i),this}smoothLerp(t,i,r){return VM(this,this,t,i,r),this}clone(){return new q1(this[0],this[1],this[2])}fromArray(t,i=0){return this[0]=t[i],this[1]=t[i+1],this[2]=t[i+2],this}toArray(t=[],i=0){return t[i]=this[0],t[i+1]=this[1],t[i+2]=this[2],t}transformDirection(t){let i=this[0],r=this[1],a=this[2];return this[0]=t[0]*i+t[4]*r+t[8]*a,this[1]=t[1]*i+t[5]*r+t[9]*a,this[2]=t[2]*i+t[6]*r+t[10]*a,this.normalize()}},z1=new ba,XM=1,ZM=1,N1=!1,X1=class{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=XM++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let i in t)this.addAttribute(i,t[i])}addAttribute(e,t){if(this.attributes[e]=t,t.id=ZM++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){let t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:i,type:r})=>{if(!this.attributes[i]){console.warn(`active attribute ${i} not being supplied`);return}let a=this.attributes[i];this.gl.bindBuffer(a.target,a.buffer),this.glState.boundBuffer=a.buffer;let n=1;r===35674&&(n=2),r===35675&&(n=3),r===35676&&(n=4);let s=a.size/n,o=n===1?0:n*n*4,l=n===1?0:n*4;for(let c=0;c<n;c++)this.gl.vertexAttribPointer(t+c,s,a.type,a.normalized,a.stride+o,a.offset+c*l),this.gl.enableVertexAttribArray(t+c),this.gl.renderer.vertexAttribDivisor(t+c,a.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((r,{name:a})=>{let n=this.attributes[a];n.needsUpdate&&this.updateAttribute(n)});let i=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(i=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){let e=this.attributes.position;if(e.data)return e;if(!N1)return console.warn("No position buffer data found to compute bounds"),N1=!0}computeBoundingBox(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||(this.bounds={min:new ba,max:new ba,center:new ba,scale:new ba,radius:1/0});let r=this.bounds.min,a=this.bounds.max,n=this.bounds.center,s=this.bounds.scale;r.set(1/0),a.set(-1/0);for(let o=0,l=t.length;o<l;o+=i){let c=t[o],u=t[o+1],f=t[o+2];r.x=Math.min(c,r.x),r.y=Math.min(u,r.y),r.z=Math.min(f,r.z),a.x=Math.max(c,a.x),a.y=Math.max(u,a.y),a.z=Math.max(f,a.z)}s.sub(a,r),n.add(r,a).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||this.computeBoundingBox(e);let r=0;for(let a=0,n=t.length;a<n;a+=i)z1.fromArray(t,a),r=Math.max(r,this.bounds.center.squaredDistance(z1));this.bounds.radius=Math.sqrt(r)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}},YM=1,k1={},Z1=class{constructor(e,{vertex:t,fragment:i,uniforms:r={},transparent:a=!1,cullFace:n=e.BACK,frontFace:s=e.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=r,this.id=YM++,t||console.warn("vertex shader not supplied"),i||console.warn("fragment shader not supplied"),this.transparent=a,this.cullFace=n,this.frontFace=s,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:i})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${F1(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${F1(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let i=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let n=0;n<i;n++){let s=this.gl.getActiveUniform(this.program,n);this.uniformLocations.set(s,this.gl.getUniformLocation(this.program,s.name));let o=s.name.match(/(\w+)/g);s.uniformName=o[0],s.nameComponents=o.slice(1)}this.attributeLocations=new Map;let r=[],a=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let n=0;n<a;n++){let s=this.gl.getActiveAttrib(this.program,n),o=this.gl.getAttribLocation(this.program,s.name);o!==-1&&(r[o]=s.name,this.attributeLocations.set(s,o))}this.attributeOrder=r.join("")}setBlendFunc(e,t,i,r){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=i,this.blendFunc.dstAlpha=r,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,i){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=i}setStencilOp(e,t,i){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=i}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((i,r)=>{let a=this.uniforms[r.uniformName];for(let n of r.nameComponents){if(!a)break;if(n in a)a=a[n];else{if(Array.isArray(a.value))break;a=void 0;break}}if(!a)return O1(`Active uniform ${r.name} has not been supplied`);if(a&&a.value===void 0)return O1(`${r.name} uniform is missing a value parameter`);if(a.value.texture)return t=t+1,a.value.update(t),Fd(this.gl,r.type,i,t);if(a.value.length&&a.value[0].texture){let n=[];return a.value.forEach(s=>{t=t+1,s.update(t),n.push(t)}),Fd(this.gl,r.type,i,n)}Fd(this.gl,r.type,i,a.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function Fd(e,t,i,r){r=r.length?KM(r):r;let a=e.renderer.state.uniformLocations.get(i);if(r.length)if(a===void 0||a.length!==r.length)e.renderer.state.uniformLocations.set(i,r.slice(0));else{if(JM(a,r))return;a.set?a.set(r):QM(a,r),e.renderer.state.uniformLocations.set(i,a)}else{if(a===r)return;e.renderer.state.uniformLocations.set(i,r)}switch(t){case 5126:return r.length?e.uniform1fv(i,r):e.uniform1f(i,r);case 35664:return e.uniform2fv(i,r);case 35665:return e.uniform3fv(i,r);case 35666:return e.uniform4fv(i,r);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return r.length?e.uniform1iv(i,r):e.uniform1i(i,r);case 35671:case 35667:return e.uniform2iv(i,r);case 35672:case 35668:return e.uniform3iv(i,r);case 35673:case 35669:return e.uniform4iv(i,r);case 35674:return e.uniformMatrix2fv(i,!1,r);case 35675:return e.uniformMatrix3fv(i,!1,r);case 35676:return e.uniformMatrix4fv(i,!1,r)}}function F1(e){let t=e.split(`
`);for(let i=0;i<t.length;i++)t[i]=i+1+": "+t[i];return t.join(`
`)}function KM(e){let t=e.length,i=e[0].length;if(i===void 0)return e;let r=t*i,a=k1[r];a||(k1[r]=a=new Float32Array(r));for(let n=0;n<t;n++)a.set(e[n],n*i);return a}function JM(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function QM(e,t){for(let i=0,r=e.length;i<r;i++)e[i]=t[i]}var Od=0;function O1(e){Od>100||(console.warn(e),Od++,Od>100&&console.warn("More than 100 program warnings - stopping logs."))}var Hd=new ba,e5=1,Y1=class{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:i=150,dpr:r=1,alpha:a=!1,depth:n=!0,stencil:s=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:u="default",autoClear:f=!0,webgl:d=2}={}){let _={alpha:a,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u};this.dpr=r,this.alpha=a,this.color=!0,this.depth=n,this.stencil=s,this.premultipliedAlpha=l,this.autoClear=f,this.id=e5++,d===2&&(this.gl=e.getContext("webgl2",_)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",_)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,i),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,i=0,r=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=i,this.state.viewport.y=r,this.gl.viewport(i,r,e,t))}setScissor(e,t,i=0,r=0){this.gl.scissor(i,r,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,i,r){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===i&&this.state.blendFunc.dstAlpha===r||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=i,this.state.blendFunc.dstAlpha=r,i!==void 0?this.gl.blendFuncSeparate(e,t,i,r):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,i){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===i||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=i||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,i||0))}setStencilOp(e,t,i){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===i||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=i,this.gl.stencilOp(e,t,i))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,i){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][i].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:i,sort:r}){let a=[];if(t&&i&&t.updateFrustum(),e.traverse(n=>{if(!n.visible)return!0;n.draw&&(i&&n.frustumCulled&&t&&!t.frustumIntersectsMesh(n)||a.push(n))}),r){let n=[],s=[],o=[];a.forEach(l=>{l.program.transparent?l.program.depthTest?s.push(l):o.push(l):n.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!t)&&(l.worldMatrix.getTranslation(Hd),Hd.applyMatrix4(t.projectionViewMatrix),l.zDepth=Hd.z)}),n.sort(this.sortOpaque),s.sort(this.sortTransparent),o.sort(this.sortUI),a=n.concat(s,o)}return a}render({scene:e,camera:t,target:i=null,update:r=!0,sort:a=!0,frustumCull:n=!0,clear:s}){i===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(i),this.setViewport(i.width,i.height)),(s||this.autoClear&&s!==!1)&&(this.depth&&(!i||i.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!i||i.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),r&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:n,sort:a}).forEach(o=>{o.draw({camera:t})})}};function t5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function i5(e,t,i,r,a){return e[0]=t,e[1]=i,e[2]=r,e[3]=a,e}function r5(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i*i+r*r+a*a+n*n;return s>0&&(s=1/Math.sqrt(s)),e[0]=i*s,e[1]=r*s,e[2]=a*s,e[3]=n*s,e}function a5(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function n5(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e}function s5(e,t,i){i=i*.5;let r=Math.sin(i);return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=Math.cos(i),e}function H1(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=i[0],l=i[1],c=i[2],u=i[3];return e[0]=r*u+s*o+a*c-n*l,e[1]=a*u+s*l+n*o-r*c,e[2]=n*u+s*c+r*l-a*o,e[3]=s*u-r*o-a*l-n*c,e}function o5(e,t,i){i*=.5;let r=t[0],a=t[1],n=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+s*o,e[1]=a*l+n*o,e[2]=n*l-a*o,e[3]=s*l-r*o,e}function l5(e,t,i){i*=.5;let r=t[0],a=t[1],n=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l-n*o,e[1]=a*l+s*o,e[2]=n*l+r*o,e[3]=s*l-a*o,e}function c5(e,t,i){i*=.5;let r=t[0],a=t[1],n=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+a*o,e[1]=a*l-r*o,e[2]=n*l+s*o,e[3]=s*l-n*o,e}function h5(e,t,i,r){let a=t[0],n=t[1],s=t[2],o=t[3],l=i[0],c=i[1],u=i[2],f=i[3],d,_,v,m,p;return _=a*l+n*c+s*u+o*f,_<0&&(_=-_,l=-l,c=-c,u=-u,f=-f),1-_>1e-6?(d=Math.acos(_),v=Math.sin(d),m=Math.sin((1-r)*d)/v,p=Math.sin(r*d)/v):(m=1-r,p=r),e[0]=m*a+p*l,e[1]=m*n+p*c,e[2]=m*s+p*u,e[3]=m*o+p*f,e}function u5(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i*i+r*r+a*a+n*n,o=s?1/s:0;return e[0]=-i*o,e[1]=-r*o,e[2]=-a*o,e[3]=n*o,e}function d5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e}function f5(e,t){let i=t[0]+t[4]+t[8],r;if(i>0)r=Math.sqrt(i+1),e[3]=.5*r,r=.5/r,e[0]=(t[5]-t[7])*r,e[1]=(t[6]-t[2])*r,e[2]=(t[1]-t[3])*r;else{let a=0;t[4]>t[0]&&(a=1),t[8]>t[a*3+a]&&(a=2);let n=(a+1)%3,s=(a+2)%3;r=Math.sqrt(t[a*3+a]-t[n*3+n]-t[s*3+s]+1),e[a]=.5*r,r=.5/r,e[3]=(t[n*3+s]-t[s*3+n])*r,e[n]=(t[n*3+a]+t[a*3+n])*r,e[s]=(t[s*3+a]+t[a*3+s])*r}return e}function p5(e,t,i="YXZ"){let r=Math.sin(t[0]*.5),a=Math.cos(t[0]*.5),n=Math.sin(t[1]*.5),s=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return i==="XYZ"?(e[0]=r*s*l+a*n*o,e[1]=a*n*l-r*s*o,e[2]=a*s*o+r*n*l,e[3]=a*s*l-r*n*o):i==="YXZ"?(e[0]=r*s*l+a*n*o,e[1]=a*n*l-r*s*o,e[2]=a*s*o-r*n*l,e[3]=a*s*l+r*n*o):i==="ZXY"?(e[0]=r*s*l-a*n*o,e[1]=a*n*l+r*s*o,e[2]=a*s*o+r*n*l,e[3]=a*s*l-r*n*o):i==="ZYX"?(e[0]=r*s*l-a*n*o,e[1]=a*n*l+r*s*o,e[2]=a*s*o-r*n*l,e[3]=a*s*l+r*n*o):i==="YZX"?(e[0]=r*s*l+a*n*o,e[1]=a*n*l+r*s*o,e[2]=a*s*o-r*n*l,e[3]=a*s*l-r*n*o):i==="XZY"&&(e[0]=r*s*l-a*n*o,e[1]=a*n*l-r*s*o,e[2]=a*s*o+r*n*l,e[3]=a*s*l+r*n*o),e}var m5=t5,g5=i5,v5=a5,x5=r5,_5=class extends Array{constructor(e=0,t=0,i=0,r=1){super(e,t,i,r),this.onChange=()=>{},this._target=this;let a=["0","1","2","3"];return new Proxy(this,{set(n,s){let o=Reflect.set(...arguments);return o&&a.includes(s)&&n.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return n5(this._target),this.onChange(),this}set(e,t,i,r){return e.length?this.copy(e):(g5(this._target,e,t,i,r),this.onChange(),this)}rotateX(e){return o5(this._target,this._target,e),this.onChange(),this}rotateY(e){return l5(this._target,this._target,e),this.onChange(),this}rotateZ(e){return c5(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return u5(this._target,e),this.onChange(),this}conjugate(e=this._target){return d5(this._target,e),this.onChange(),this}copy(e){return m5(this._target,e),this.onChange(),this}normalize(e=this._target){return x5(this._target,e),this.onChange(),this}multiply(e,t){return t?H1(this._target,e,t):H1(this._target,this._target,e),this.onChange(),this}dot(e){return v5(this._target,e)}fromMatrix3(e){return f5(this._target,e),this.onChange(),this}fromEuler(e,t){return p5(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return s5(this._target,e,t),this.onChange(),this}slerp(e,t){return h5(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}},y5=1e-6;function b5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function M5(e,t,i,r,a,n,s,o,l,c,u,f,d,_,v,m,p){return e[0]=t,e[1]=i,e[2]=r,e[3]=a,e[4]=n,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e[9]=u,e[10]=f,e[11]=d,e[12]=_,e[13]=v,e[14]=m,e[15]=p,e}function S5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function w5(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],_=t[11],v=t[12],m=t[13],p=t[14],h=t[15],y=i*o-r*s,x=i*l-a*s,S=i*c-n*s,M=r*l-a*o,b=r*c-n*o,w=a*c-n*l,A=u*m-f*v,T=u*p-d*v,E=u*h-_*v,C=f*p-d*m,L=f*h-_*m,R=d*h-_*p,I=y*R-x*L+S*C+M*E-b*T+w*A;return I?(I=1/I,e[0]=(o*R-l*L+c*C)*I,e[1]=(a*L-r*R-n*C)*I,e[2]=(m*w-p*b+h*M)*I,e[3]=(d*b-f*w-_*M)*I,e[4]=(l*E-s*R-c*T)*I,e[5]=(i*R-a*E+n*T)*I,e[6]=(p*S-v*w-h*x)*I,e[7]=(u*w-d*S+_*x)*I,e[8]=(s*L-o*E+c*A)*I,e[9]=(r*E-i*L-n*A)*I,e[10]=(v*b-m*S+h*y)*I,e[11]=(f*S-u*b-_*y)*I,e[12]=(o*T-s*C-l*A)*I,e[13]=(i*C-r*T+a*A)*I,e[14]=(m*x-v*M-p*y)*I,e[15]=(u*M-f*x+d*y)*I,e):null}function K1(e){let t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8],u=e[9],f=e[10],d=e[11],_=e[12],v=e[13],m=e[14],p=e[15],h=t*s-i*n,y=t*o-r*n,x=t*l-a*n,S=i*o-r*s,M=i*l-a*s,b=r*l-a*o,w=c*v-u*_,A=c*m-f*_,T=c*p-d*_,E=u*m-f*v,C=u*p-d*v,L=f*p-d*m;return h*L-y*C+x*E+S*T-M*A+b*w}function V1(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],d=t[9],_=t[10],v=t[11],m=t[12],p=t[13],h=t[14],y=t[15],x=i[0],S=i[1],M=i[2],b=i[3];return e[0]=x*r+S*o+M*f+b*m,e[1]=x*a+S*l+M*d+b*p,e[2]=x*n+S*c+M*_+b*h,e[3]=x*s+S*u+M*v+b*y,x=i[4],S=i[5],M=i[6],b=i[7],e[4]=x*r+S*o+M*f+b*m,e[5]=x*a+S*l+M*d+b*p,e[6]=x*n+S*c+M*_+b*h,e[7]=x*s+S*u+M*v+b*y,x=i[8],S=i[9],M=i[10],b=i[11],e[8]=x*r+S*o+M*f+b*m,e[9]=x*a+S*l+M*d+b*p,e[10]=x*n+S*c+M*_+b*h,e[11]=x*s+S*u+M*v+b*y,x=i[12],S=i[13],M=i[14],b=i[15],e[12]=x*r+S*o+M*f+b*m,e[13]=x*a+S*l+M*d+b*p,e[14]=x*n+S*c+M*_+b*h,e[15]=x*s+S*u+M*v+b*y,e}function T5(e,t,i){let r=i[0],a=i[1],n=i[2],s,o,l,c,u,f,d,_,v,m,p,h;return t===e?(e[12]=t[0]*r+t[4]*a+t[8]*n+t[12],e[13]=t[1]*r+t[5]*a+t[9]*n+t[13],e[14]=t[2]*r+t[6]*a+t[10]*n+t[14],e[15]=t[3]*r+t[7]*a+t[11]*n+t[15]):(s=t[0],o=t[1],l=t[2],c=t[3],u=t[4],f=t[5],d=t[6],_=t[7],v=t[8],m=t[9],p=t[10],h=t[11],e[0]=s,e[1]=o,e[2]=l,e[3]=c,e[4]=u,e[5]=f,e[6]=d,e[7]=_,e[8]=v,e[9]=m,e[10]=p,e[11]=h,e[12]=s*r+u*a+v*n+t[12],e[13]=o*r+f*a+m*n+t[13],e[14]=l*r+d*a+p*n+t[14],e[15]=c*r+_*a+h*n+t[15]),e}function E5(e,t,i){let r=i[0],a=i[1],n=i[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*a,e[5]=t[5]*a,e[6]=t[6]*a,e[7]=t[7]*a,e[8]=t[8]*n,e[9]=t[9]*n,e[10]=t[10]*n,e[11]=t[11]*n,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function A5(e,t,i,r){let a=r[0],n=r[1],s=r[2],o=Math.hypot(a,n,s),l,c,u,f,d,_,v,m,p,h,y,x,S,M,b,w,A,T,E,C,L,R,I,D;return Math.abs(o)<y5?null:(o=1/o,a*=o,n*=o,s*=o,l=Math.sin(i),c=Math.cos(i),u=1-c,f=t[0],d=t[1],_=t[2],v=t[3],m=t[4],p=t[5],h=t[6],y=t[7],x=t[8],S=t[9],M=t[10],b=t[11],w=a*a*u+c,A=n*a*u+s*l,T=s*a*u-n*l,E=a*n*u-s*l,C=n*n*u+c,L=s*n*u+a*l,R=a*s*u+n*l,I=n*s*u-a*l,D=s*s*u+c,e[0]=f*w+m*A+x*T,e[1]=d*w+p*A+S*T,e[2]=_*w+h*A+M*T,e[3]=v*w+y*A+b*T,e[4]=f*E+m*C+x*L,e[5]=d*E+p*C+S*L,e[6]=_*E+h*C+M*L,e[7]=v*E+y*C+b*L,e[8]=f*R+m*I+x*D,e[9]=d*R+p*I+S*D,e[10]=_*R+h*I+M*D,e[11]=v*R+y*I+b*D,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function R5(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function J1(e,t){let i=t[0],r=t[1],a=t[2],n=t[4],s=t[5],o=t[6],l=t[8],c=t[9],u=t[10];return e[0]=Math.hypot(i,r,a),e[1]=Math.hypot(n,s,o),e[2]=Math.hypot(l,c,u),e}function C5(e){let t=e[0],i=e[1],r=e[2],a=e[4],n=e[5],s=e[6],o=e[8],l=e[9],c=e[10],u=t*t+i*i+r*r,f=a*a+n*n+s*s,d=o*o+l*l+c*c;return Math.sqrt(Math.max(u,f,d))}var Q1=(function(){let e=[1,1,1];return function(t,i){let r=e;J1(r,i);let a=1/r[0],n=1/r[1],s=1/r[2],o=i[0]*a,l=i[1]*n,c=i[2]*s,u=i[4]*a,f=i[5]*n,d=i[6]*s,_=i[8]*a,v=i[9]*n,m=i[10]*s,p=o+f+m,h=0;return p>0?(h=Math.sqrt(p+1)*2,t[3]=.25*h,t[0]=(d-v)/h,t[1]=(_-c)/h,t[2]=(l-u)/h):o>f&&o>m?(h=Math.sqrt(1+o-f-m)*2,t[3]=(d-v)/h,t[0]=.25*h,t[1]=(l+u)/h,t[2]=(_+c)/h):f>m?(h=Math.sqrt(1+f-o-m)*2,t[3]=(_-c)/h,t[0]=(l+u)/h,t[1]=.25*h,t[2]=(d+v)/h):(h=Math.sqrt(1+m-o-f)*2,t[3]=(l-u)/h,t[0]=(_+c)/h,t[1]=(d+v)/h,t[2]=.25*h),t}})();function L5(e,t,i,r){let a=qo([e[0],e[1],e[2]]),n=qo([e[4],e[5],e[6]]),s=qo([e[8],e[9],e[10]]);K1(e)<0&&(a=-a),i[0]=e[12],i[1]=e[13],i[2]=e[14];let o=e.slice(),l=1/a,c=1/n,u=1/s;o[0]*=l,o[1]*=l,o[2]*=l,o[4]*=c,o[5]*=c,o[6]*=c,o[8]*=u,o[9]*=u,o[10]*=u,Q1(t,o),r[0]=a,r[1]=n,r[2]=s}function I5(e,t,i,r){let a=e,n=t[0],s=t[1],o=t[2],l=t[3],c=n+n,u=s+s,f=o+o,d=n*c,_=n*u,v=n*f,m=s*u,p=s*f,h=o*f,y=l*c,x=l*u,S=l*f,M=r[0],b=r[1],w=r[2];return a[0]=(1-(m+h))*M,a[1]=(_+S)*M,a[2]=(v-x)*M,a[3]=0,a[4]=(_-S)*b,a[5]=(1-(d+h))*b,a[6]=(p+y)*b,a[7]=0,a[8]=(v+x)*w,a[9]=(p-y)*w,a[10]=(1-(d+m))*w,a[11]=0,a[12]=i[0],a[13]=i[1],a[14]=i[2],a[15]=1,a}function P5(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i+i,o=r+r,l=a+a,c=i*s,u=r*s,f=r*o,d=a*s,_=a*o,v=a*l,m=n*s,p=n*o,h=n*l;return e[0]=1-f-v,e[1]=u+h,e[2]=d-p,e[3]=0,e[4]=u-h,e[5]=1-c-v,e[6]=_+m,e[7]=0,e[8]=d+p,e[9]=_-m,e[10]=1-c-f,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function D5(e,t,i,r,a){let n=1/Math.tan(t/2),s=1/(r-a);return e[0]=n/i,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=n,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(a+r)*s,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*a*r*s,e[15]=0,e}function U5(e,t,i,r,a,n,s){let o=1/(t-i),l=1/(r-a),c=1/(n-s);return e[0]=-2*o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+i)*o,e[13]=(a+r)*l,e[14]=(s+n)*c,e[15]=1,e}function z5(e,t,i,r){let a=t[0],n=t[1],s=t[2],o=r[0],l=r[1],c=r[2],u=a-i[0],f=n-i[1],d=s-i[2],_=u*u+f*f+d*d;_===0?d=1:(_=1/Math.sqrt(_),u*=_,f*=_,d*=_);let v=l*d-c*f,m=c*u-o*d,p=o*f-l*u;return _=v*v+m*m+p*p,_===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,v=l*d-c*f,m=c*u-o*d,p=o*f-l*u,_=v*v+m*m+p*p),_=1/Math.sqrt(_),v*=_,m*=_,p*=_,e[0]=v,e[1]=m,e[2]=p,e[3]=0,e[4]=f*p-d*m,e[5]=d*v-u*p,e[6]=u*m-f*v,e[7]=0,e[8]=u,e[9]=f,e[10]=d,e[11]=0,e[12]=a,e[13]=n,e[14]=s,e[15]=1,e}function B1(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e[3]=t[3]+i[3],e[4]=t[4]+i[4],e[5]=t[5]+i[5],e[6]=t[6]+i[6],e[7]=t[7]+i[7],e[8]=t[8]+i[8],e[9]=t[9]+i[9],e[10]=t[10]+i[10],e[11]=t[11]+i[11],e[12]=t[12]+i[12],e[13]=t[13]+i[13],e[14]=t[14]+i[14],e[15]=t[15]+i[15],e}function G1(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e[3]=t[3]-i[3],e[4]=t[4]-i[4],e[5]=t[5]-i[5],e[6]=t[6]-i[6],e[7]=t[7]-i[7],e[8]=t[8]-i[8],e[9]=t[9]-i[9],e[10]=t[10]-i[10],e[11]=t[11]-i[11],e[12]=t[12]-i[12],e[13]=t[13]-i[13],e[14]=t[14]-i[14],e[15]=t[15]-i[15],e}function N5(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*i,e[9]=t[9]*i,e[10]=t[10]*i,e[11]=t[11]*i,e[12]=t[12]*i,e[13]=t[13]*i,e[14]=t[14]*i,e[15]=t[15]*i,e}var Cc=class extends Array{constructor(e=1,t=0,i=0,r=0,a=0,n=1,s=0,o=0,l=0,c=0,u=1,f=0,d=0,_=0,v=0,m=1){return super(e,t,i,r,a,n,s,o,l,c,u,f,d,_,v,m),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,i,r,a,n,s,o,l,c,u,f,d,_,v,m){return e.length?this.copy(e):(M5(this,e,t,i,r,a,n,s,o,l,c,u,f,d,_,v,m),this)}translate(e,t=this){return T5(this,t,e),this}rotate(e,t,i=this){return A5(this,i,e,t),this}scale(e,t=this){return E5(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?B1(this,e,t):B1(this,this,e),this}sub(e,t){return t?G1(this,e,t):G1(this,this,e),this}multiply(e,t){return e.length?t?V1(this,e,t):V1(this,this,e):N5(this,this,e),this}identity(){return S5(this),this}copy(e){return b5(this,e),this}fromPerspective({fov:e,aspect:t,near:i,far:r}={}){return D5(this,e,t,i,r),this}fromOrthogonal({left:e,right:t,bottom:i,top:r,near:a,far:n}){return U5(this,e,t,i,r,a,n),this}fromQuaternion(e){return P5(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return w5(this,e),this}compose(e,t,i){return I5(this,e,t,i),this}decompose(e,t,i){return L5(this,e,t,i),this}getRotation(e){return Q1(e,this),this}getTranslation(e){return R5(e,this),this}getScaling(e){return J1(e,this),this}getMaxScaleOnAxis(){return C5(this)}lookAt(e,t,i){return z5(this,e,t,i),this}determinant(){return K1(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}};function k5(e,t,i="YXZ"){return i==="XYZ"?(e[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(e[0]=Math.atan2(-t[9],t[10]),e[2]=Math.atan2(-t[4],t[0])):(e[0]=Math.atan2(t[6],t[5]),e[2]=0)):i==="YXZ"?(e[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(e[1]=Math.atan2(t[8],t[10]),e[2]=Math.atan2(t[1],t[5])):(e[1]=Math.atan2(-t[2],t[0]),e[2]=0)):i==="ZXY"?(e[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(e[1]=Math.atan2(-t[2],t[10]),e[2]=Math.atan2(-t[4],t[5])):(e[1]=0,e[2]=Math.atan2(t[1],t[0]))):i==="ZYX"?(e[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(e[0]=Math.atan2(t[6],t[10]),e[2]=Math.atan2(t[1],t[0])):(e[0]=0,e[2]=Math.atan2(-t[4],t[5]))):i==="YZX"?(e[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(e[0]=Math.atan2(-t[9],t[5]),e[1]=Math.atan2(-t[2],t[0])):(e[0]=0,e[1]=Math.atan2(t[8],t[10]))):i==="XZY"&&(e[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(e[0]=Math.atan2(t[6],t[5]),e[1]=Math.atan2(t[8],t[0])):(e[0]=Math.atan2(-t[9],t[10]),e[1]=0)),e}var $1=new Cc,F5=class extends Array{constructor(e=0,t=e,i=e,r="YXZ"){super(e,t,i),this.order=r,this.onChange=()=>{},this._target=this;let a=["0","1","2"];return new Proxy(this,{set(n,s){let o=Reflect.set(...arguments);return o&&a.includes(s)&&n.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,i=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=i,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return k5(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,i){return $1.fromQuaternion(e),this._target.fromRotationMatrix($1,t),i||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}},O5=class{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new Cc,this.worldMatrix=new Cc,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new ba,this.quaternion=new _5,this.scale=new ba(1),this.rotation=new F5,this.up=new ba(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,i=this.children.length;t<i;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,i=this.children.length;t<i;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}};function H5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}function V5(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i+i,o=r+r,l=a+a,c=i*s,u=r*s,f=r*o,d=a*s,_=a*o,v=a*l,m=n*s,p=n*o,h=n*l;return e[0]=1-f-v,e[3]=u-h,e[6]=d+p,e[1]=u+h,e[4]=1-c-v,e[7]=_-m,e[2]=d-p,e[5]=_+m,e[8]=1-c-f,e}function B5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function G5(e,t,i,r,a,n,s,o,l,c){return e[0]=t,e[1]=i,e[2]=r,e[3]=a,e[4]=n,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e}function $5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}function W5(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*s-o*c,d=-u*n+o*l,_=c*n-s*l,v=i*f+r*d+a*_;return v?(v=1/v,e[0]=f*v,e[1]=(-u*r+a*c)*v,e[2]=(o*r-a*s)*v,e[3]=d*v,e[4]=(u*i-a*l)*v,e[5]=(-o*i+a*n)*v,e[6]=_*v,e[7]=(-c*i+r*l)*v,e[8]=(s*i-r*n)*v,e):null}function W1(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],d=i[0],_=i[1],v=i[2],m=i[3],p=i[4],h=i[5],y=i[6],x=i[7],S=i[8];return e[0]=d*r+_*s+v*c,e[1]=d*a+_*o+v*u,e[2]=d*n+_*l+v*f,e[3]=m*r+p*s+h*c,e[4]=m*a+p*o+h*u,e[5]=m*n+p*l+h*f,e[6]=y*r+x*s+S*c,e[7]=y*a+x*o+S*u,e[8]=y*n+x*l+S*f,e}function j5(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],d=i[0],_=i[1];return e[0]=r,e[1]=a,e[2]=n,e[3]=s,e[4]=o,e[5]=l,e[6]=d*r+_*s+c,e[7]=d*a+_*o+u,e[8]=d*n+_*l+f,e}function q5(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],d=Math.sin(i),_=Math.cos(i);return e[0]=_*r+d*s,e[1]=_*a+d*o,e[2]=_*n+d*l,e[3]=_*s-d*r,e[4]=_*o-d*a,e[5]=_*l-d*n,e[6]=c,e[7]=u,e[8]=f,e}function X5(e,t,i){let r=i[0],a=i[1];return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=a*t[3],e[4]=a*t[4],e[5]=a*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function Z5(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],_=t[11],v=t[12],m=t[13],p=t[14],h=t[15],y=i*o-r*s,x=i*l-a*s,S=i*c-n*s,M=r*l-a*o,b=r*c-n*o,w=a*c-n*l,A=u*m-f*v,T=u*p-d*v,E=u*h-_*v,C=f*p-d*m,L=f*h-_*m,R=d*h-_*p,I=y*R-x*L+S*C+M*E-b*T+w*A;return I?(I=1/I,e[0]=(o*R-l*L+c*C)*I,e[1]=(l*E-s*R-c*T)*I,e[2]=(s*L-o*E+c*A)*I,e[3]=(a*L-r*R-n*C)*I,e[4]=(i*R-a*E+n*T)*I,e[5]=(r*E-i*L-n*A)*I,e[6]=(m*w-p*b+h*M)*I,e[7]=(p*S-v*w-h*x)*I,e[8]=(v*b-m*S+h*y)*I,e):null}var Y5=class extends Array{constructor(e=1,t=0,i=0,r=0,a=1,n=0,s=0,o=0,l=1){return super(e,t,i,r,a,n,s,o,l),this}set(e,t,i,r,a,n,s,o,l){return e.length?this.copy(e):(G5(this,e,t,i,r,a,n,s,o,l),this)}translate(e,t=this){return j5(this,t,e),this}rotate(e,t=this){return q5(this,t,e),this}scale(e,t=this){return X5(this,t,e),this}multiply(e,t){return t?W1(this,e,t):W1(this,this,e),this}identity(){return $5(this),this}copy(e){return B5(this,e),this}fromMatrix4(e){return H5(this,e),this}fromQuaternion(e){return V5(this,e),this}fromBasis(e,t,i){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],i[0],i[1],i[2]),this}inverse(e=this){return W5(this,e),this}getNormalMatrix(e){return Z5(this,e),this}},K5=0,eg=class extends O5{constructor(e,{geometry:t,program:i,mode:r=e.TRIANGLES,frustumCulled:a=!0,renderOrder:n=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=K5++,this.geometry=t,this.program=i,this.mode=r,this.frustumCulled=a,this.renderOrder=n,this.modelViewMatrix=new Cc,this.normalMatrix=new Y5,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}))}};var Yt=640,mi=548,Ic=360,Lc=1.21;function Xa(e,t){return[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)]}function Tr([e,t,i],[r,a,n,s]){let o=e*a+i*r;return[Yt/2+(e*r-i*a)*Lc,Ic-(t*n-o*s)*Lc,t*s+o*n]}var J5=`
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
}`,Q5=`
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
}`;function ig(e,t){let i={alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"},r=e.getContext("webgl2",i)||e.getContext("webgl",i);if(!r)return null;let a=new Y1({...i,canvas:e,width:Yt,height:mi}),n=new Z1(r,{vertex:J5,fragment:Q5,cullFace:null,uniforms:{orbit:{value:[1,0,1,0]},pose:{value:yn},lighting:{value:yn}}});if(!r.getProgramParameter(n.program,r.LINK_STATUS))return null;let s=new Map;function o(l){s.get(l).geometry.remove(),s.delete(l)}return e.addEventListener("webglcontextlost",l=>{l.preventDefault(),t()},{once:!0}),(l,c,u=yn,f=yn)=>{if(r.isContextLost())return null;if(!s.has(l)){if(l.transient)for(let _ of s.keys())_.transient&&o(_);s.size>=24&&o(s.keys().next().value);let d=new X1(r,Wm(l));s.set(l,new eg(r,{geometry:d,program:n,frustumCulled:!1}))}return n.uniforms.orbit.value=c,n.uniforms.pose.value=u,n.uniforms.lighting.value=f,a.render({scene:s.get(l),sort:!1,frustumCull:!1,update:!1}),e}}var Hs=e=>Math.max(0,Math.min(255,e+.5))|0,eS=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function tg(e,t,i){return eS?4278190080|Hs(i)<<16|Hs(t)<<8|Hs(e):Hs(e)<<24|Hs(t)<<16|Hs(i)<<8|255}function tS(e,t,i,r){let[a,n,s]=i,[o,l,c,u]=t,f=a*l+s*o,d=a*o-s*l,_=n*c-f*u,v=n*u+f*c,m=Math.max(0,-d*.56+_*.74+v*.36),p=.53+.45*m+.16*Math.max(n,0),h=9*(1-m),y=h,x=h*1.48,[S,M,b]=e.rgb,w=e.material;if(r&&(!e.bone||e.bone[3]<3)){let[A,T,E,C]=r,L=w===We;S+=A*(L?255-S:.1*S+22)+T*(L?255-S:12-.4*S)+E*(L?147-S:-.34*S),M+=A*(L?244-M:17)+T*(L?87-M:3-.52*M)+E*(L?221-M:-.19*M),b+=A*(L?162-b:-.1*b)+T*(L?53-b:26-.28*b)+E*(L?242-b:37);let R=C*(L?.64:w===xr?.2:.36);S+=R*(S+66),M+=R*(M+48),b+=R*(b+24)}if(w===We||w===xr)return tg(S,M,b);if(w===_n&&(p=.87+.2*m,h=y=x=0),w===N||w===ni){let A=Math.pow(Math.max(0,-d*.29+_*.39+v*.875),14);if(w===N)p*=1.12,h+=173*A,y+=117*A,x+=79*A;else{let T=A+.12*Math.max(0,1-v);h+=76*T,y+=161*T,x+=178*T}}if(e.bone){let A=Math.max(0,d*.83+_*.55+v*.03)*(1-Math.max(S,M,b)/255);h+=18*A,y+=23.5*A,x+=35*A}return tg(S*p+h,M*p+y,b*p+x)}function rg(e,t=.8){let i=e.width=Math.round(Yt*t),r=e.height=Math.round(mi*t),a=e.getContext("2d"),n=a.createImageData(i,r),s=new Uint32Array(n.data.buffer),o=new Float32Array(i*r);function l(u,f,d,_){let v=u[0],m=f[0],p=d[0],h=u[1],y=f[1],x=d[1],S=Math.max(0,Math.ceil(Math.min(v,m,p))),M=Math.min(i-1,Math.floor(Math.max(v,m,p))),b=Math.max(0,Math.ceil(Math.min(h,y,x))),w=Math.min(r-1,Math.floor(Math.max(h,y,x)));if(S>M||b>w)return;let A=(m-v)*(x-h)-(y-h)*(p-v);if(Math.abs(A)<.001)return;let T=(x-h)/A,E=(v-p)/A,C=(h-y)/A,L=(m-v)/A,R=f[2]-u[2],I=d[2]-u[2];for(let D=b;D<=w;D++){let P=(S-v)*T+(D-h)*E,F=(S-v)*C+(D-h)*L,V=D*i+S;for(let j=S;j<=M;j++,P+=T,F+=C,V++){if(P<-1e-5||F<-1e-5||P+F>1.00001)continue;let Q=u[2]+P*R+F*I;Q>=o[V]&&(o[V]=Q,s[V]=_)}}}let c=[];return(u,f,d=yn,_=null)=>{let[v,m,p,h]=f;s.fill(0),o.fill(-1e5);for(let y of u.faces){let x=Ms(y.normal,y.bone,d,!0);if(!y.double&&x[1]*h+(x[0]*m+x[2]*v)*p<-1e-4)continue;let S=tS(y,f,x,_);for(let M=0;M<y.vertices.length;M++){let[b,w,A]=Ms(y.vertices[M],y.bone,d),T=b*m+A*v,E=c[M]||(c[M]=[0,0,0]);E[0]=(Yt/2+(b*v-A*m)*Lc)*t,E[1]=(Ic-(w*p-T*h)*Lc)*t,E[2]=w*h+T*p}for(let M=1;M<y.vertices.length-1;M++)l(c[0],c[M],c[M+1],S)}return a.putImageData(n,0,0),e}}function ag(e,t,i,r,a){let n=t.signal,s=m=>Ft(t.age-m,400),o=n.verdict==="miss"&&t.resolving?4*s(440)*(1-s(1280)):0,l=t.ambient||0,c=t.pulse,u=(m,p,h,y,x)=>{e.fillStyle=x,e.fillRect(m,p,h*r,y*r)},f=i([0,204,0]),d=(m,p,h,y,x,S)=>u(m-y*r*.5,p+r*h,y,x,S),_=t.model.accents,v=_.find(m=>m.type==="front"&&m.i+1===n.spot);if(v&&t.resolving){let[m,p]=i(v.at),h=n.verdict==="caught",y=h?0:28*(Ft(t.age,1050)*2-1),x=m+r*y,S=h?"255,206,85":"164,231,255",M=Ft(t.age,145)*(1-Ft(t.age-(h?1030:690),650)),b=Math.min(f[1]-14*r,p-49*r),w=m+r*12;e.fillStyle="rgba("+S+","+M*.4+")",e.beginPath(),e.moveTo(w-2*r,b),e.lineTo(w+2*r,b),e.lineTo(x+15*r,p+4*r),e.lineTo(x-15*r,p+4*r),e.closePath(),e.fill(),a(e,x,p,29*r,S,M*.95)}for(let m of _){let[p,h]=i(m.at),y=1<<m.i,x=!!(n.shut&y),S=!!(n.out&y),M=m.i+1===n.focus,b=!!(n.done&y);if(m.type==="dial")a(e,p,h,r*(15+8*c),"255,189,102",.25+c*.45);else if(m.type==="front")if(S||x){if(d(p,h,-8,13,14,"#152836"),x){let w=t.resolving&&m.i+1===n.spot?Ft(t.age-230,340):1;for(let A=-1;A<=1;A++)d(p+A*3*r,h,-5,1.6,10,"#766055");d(p,h,-2,17*w,3,"#ffe28a"),d(p,h,-4,7*w,8,"#ffde70"),d(p,h,-2,w*2.4,3.2,"#6c3220"),w>.8&&a(e,p,h,19*r,"255,174,51",.32+c*.45)}}else{let w=t.arrival&y?c:0;a(e,p,h,r*((M?23:b?9:6)+15*w),M?"112,255,219":"255,186,78",M?.86:.32+w*.65),M&&d(p,h,6,16,2.1,"#bbfff2")}else if(m.type==="lantern"){let w=r*1.05*Math.sin(l*.00155+m.i*2),A=p+w,T=h+7*r,E=t.arrival&y?c:0,C=S?0:M?.9:b?.57:.24;d(p,h,0,.9,5,"#372e33"),a(e,A,T,r*(9+8*E+7*C),M?"89,255,213":"255,178,62",C+E*.52),d(A,T,-3,3.7,7,"#734332"),d(A,T,-2,5.4,4.7,S?"#2a4652":M?"#5dfce6":b?"#ffcc70":"#e58441"),S||d(A,T,-1.7,2.3,4,M?"#f5fff8":"#fff0b9")}}for(let m=0;m<3;m++){let p=Math.sin(l*32e-5+2.4*m)*28+(m-1)*o*4,[h,y]=i([(m-1)*106+p,86,57+m%2*47]);for(let x=-1;x<=1;x++)a(e,h+x*13*r,y,r*(15+o*2.8),"202,236,238",.063+o*.044)}}var Vs="255,183,61",iS="127,237,242",Bs="255,250,191",ng="255,94,56",Pc=e=>Math.max(0,Math.min(1,e));function Xo(e,t,i,r,a,n){if(r<=0||n<=0)return;let s=e.createRadialGradient(t,i,0,t,i,r);s.addColorStop(0,"rgba("+a+","+Pc(n)+")"),s.addColorStop(1,"rgba("+a+",0)"),e.fillStyle=s,e.fillRect(t-r,i-r,r*2,r*2)}function sg(e,t,i,r,a,n){let[s,o]=t,l=i[0]-s,c=i[1]-o,u=Math.hypot(l,c);if(!u||a<=0)return;let f=-c/u,d=l/u;for(let _ of[12,5]){let v=r*_,m=e.createLinearGradient(s,o,...i);m.addColorStop(0,"rgba("+n+","+Pc(.6*a)+")"),m.addColorStop(.79,"rgba("+n+","+Pc(.26*a)+")"),m.addColorStop(1,"rgba("+n+","+Pc(.09*a)+")"),e.fillStyle=m,e.beginPath(),e.moveTo(s+f*r,o+d*r),e.lineTo(i[0]+f*v,i[1]+d*v),e.lineTo(i[0]-f*v,i[1]-d*v),e.lineTo(s-f*r,o-d*r),e.closePath(),e.fill()}}function rS(e,t,i,r){let{signal:a,age:n,pulse:s,ambient:o,arrival:l}=t,c=t.model.accents,u=i(c.find(p=>p.type==="gate").at),f=a.phase==="mission_result"&&a.tone==="light",d=a.phase==="mission_result"&&a.tone==="shade",_=a.phase==="mission",v=a.team||[],m=(p,h,y,x,S)=>Xo(e,p,h,r*y,x,S);if(!t.motion){let[p,h]=i([124*Math.sin(o*19e-5),96,55]);m(p,h,47,"29,38,74",.22)}for(let p of c){let[h,y]=i(p.at);if(p.type==="watch"){let x=1<<p.i,S=a.phase==="speech"&&a.done&x,M=a.phase==="speech"&&p.i+1===a.lead,b=v.indexOf(p.i+1),w=b>=0&&(_||f||a.phase==="speech"||a.phase==="vote"||a.phase==="vote_result"&&a.tone==="light"),A=.94+.06*Math.cos(o*.004+p.i*3.7),T=l&x?s:0,E=M?1:w?.5:S?.46:a.phase==="select"&&a.captain===p.i+1?.55:.09;if(m(h,y,10+13*(T+E),Vs,(M?1:E)+T),m(h,y,6+6*(T+E),Bs,E+T),M||S||w||T){let C=A*(M?7:3.5)+T*3;e.fillStyle=M?"#fffed0":w?"#ffce70":"#ff9b43",e.fillRect(h-1.7*r,y-C*r,3.4*r,(C+2)*r)}if(_&&b>=0&&t.motion?.depart){let C=Ft(n-110*b,490);if(C>0){let L=[h+(u[0]-h)*C,y+(u[1]-y)*C],R=1-Ft(n-560-b*110,400);sg(e,[h,y],L,r*.52,R,Vs),m(...L,8,Bs,R)}}}else if(p.type==="step"){let x=d?t.motion?1-Ft(n-27*p.i,230):0:f||_?t.motion?.depart||t.motion?.finish?Ft(n-38*p.i,200):1:0;if(x){let S=f?1+s:1;m(h,y,7*S,f?Bs:Vs,x*.76),e.fillStyle="rgba(255,239,161,"+x+")",e.fillRect(h-(f?4:2)*r,y-1.3*r,(f?8:4)*r,2.8*r)}}else if(p.type==="gate"||p.type==="gateLamp"){let x=p.type==="gateLamp",S=t.pose[3]/33,M=(x?.56:1)*(.1+S*.52+s*.85);m(h,y,(x?17:28)+s*8,d?ng:Vs,M),m(h,y,9,Bs,M*S)}else p.type==="spire"&&f&&m(h,y,18+14*s,Vs,.5+s*.5)}}function aS(e,t,i,r){let{signal:a,age:n,pulse:s,ambient:o,arrival:l}=t,c=t.model.accents,u=i(c.find(p=>p.type==="beacon").at),f=c.find(p=>p.type==="berth"&&p.i+1===a.focus),d=f&&i(f.at),_=a.routes?.28:.49,v=Vs,m=t.motion?.exposed;if(m){let p=!!(a.shut&m),h=c.find(b=>b.type==="berth"&&m&1<<b.i),[y,x]=i(h.at),S=Ft(n-(p?1120:700),480),M=p?0:(Ft(n,880)-.5)*46*r;d=[y+M+(d?d[0]-y-M:0)*S,x+(d?d[1]-x:0)*S],_=(1-S)*.94+_*S,v=p?ng:iS,Xo(e,y+M,x,26*r,v,1-S)}else t.motion?.cross&&(_*=Ft(n,300));d&&sg(e,u,d,r,_,v),Xo(e,...u,r*(14+8*s),Bs,.57+.13*Math.sin(o*.0012)+s*.22);for(let p of c){if(p.type!=="berth")continue;let[h,y]=i(p.at),x=1<<p.i,S=l&x?s:0,M=p.i+1===a.focus,b=M||a.phase==="brief"&&a.done&x;if(a.shut&x){let w=!m||!(x&m)?1:Ft(n-265,360);e.fillStyle="#371f34",e.fillRect(h-9*r*w,y-4*r,18*r*w,8*r),e.fillStyle="#f47355",e.fillRect(h-8*r*w,y-3*r,16*r*w,6*r),e.fillStyle="#ffedc8";for(let A=-1;A<2;A++)e.fillRect(h+(5*A-1.5)*r*w,y-2.5*r,3*r*w,5*r)}else(!(a.out&x)||S>0)&&(Xo(e,h,y,r*(b?18:8)+11*S*r,Bs,(b?.94:.15)+S*.59),(b||S>0)&&(e.fillStyle=b?"#fff4af":"#fffcea",e.fillRect(h-2*r,y-2*r,4*r,4*r)))}for(let p=0;p<12;p++){let[h,y]=i([(p%2?1:-1)*(74+p*3+8*Math.sin(o*8e-4+p)),67,-54+p*11]);e.fillStyle="rgba(140,212,226,"+(.24+.15*Math.sin(o*.001+p*1.8))+")",e.fillRect(h,y,(4+p%4*1.7)*r,Math.max(.6,r*.77))}}function og(e,t,i,r){return t.key==="undercover"?ag(e,t,i,r,Xo):t.key==="avalon"?rS(e,t,i,r):aS(e,t,i,r)}var Za=11897426,nS=3429733,Nr=14007177,Zo=1123896,Gs=5386034,sS=[2655628,12082503,3506309,12809286,2650232,9589079,4226698,11688769];function lg(e,t){let{box:i,drum:r,roof:a,at:n,pane:s,beam:o,accent:l}=e;r(0,44,0,224,13,Zo,40,233),r(0,57,0,233,3,Za,40,234,N),r(0,60,0,233,4,1470586,40,231,xr),r(0,63,0,205,9,nS,40,201),r(0,72,0,203,4,Nr,40,201),r(0,76,0,196,1,3426139,40,196),r(0,77,0,123,1,Nr,36),r(0,78,0,118,2,2308427,36),r(0,80,0,82,2,12294510,24),r(0,82,0,78,2,4478557,24);for(let c=0;c<40;c++)n(0,0,0,Be*c/40,()=>{i(0,76.4,194,29,1.5,5,c%3?8426123:12170138),i(0,78,109,13,2,4,c%2?7964544:6452345)});n(55,77,-158,.19,()=>{i(0,0,0,35,72,34,11036749);for(let c of[-14,14])i(c,10,17,4,57,4,Nr);i(0,60,0,42,4,40,Nr),i(0,64,0,32,18,32,Zo);for(let c of[-1,0,1])s(9*c,66,16.4,5,14,16760160);i(0,82,0,42,4,43,Za,N),a(0,86,0,45,31,45,5,6,2200198,N),r(0,117,0,3.5,11,Nr,6,1,N),i(0,28,18,23,26,3,Zo),s(0,31,20,18,20,16767893),s(0,39,21,2,10,Gs,0),s(4,39,21,9,2,Gs,0),l("dial",0,40,21)}),n(0,84,7,.26,()=>{r(0,0,0,74,5,9468259,12,74),r(0,5,0,67,4,12952178,12,67),r(0,9,0,60,4,5325896,12,60),r(0,13,0,45,33,2373441,8,45);for(let c=0;c<8;c++)n(0,0,0,c*Be/8,()=>{i(0,14,48,6,36,6,Nr),i(17,17,41,18,24,4,16757849,We),i(17,29,44,22,3,3,Gs),i(17,16,44,2,26,3,Gs)});r(0,47,0,66,4,Za,8,66,N),r(0,51,0,67,18,1666417,8,38,N),r(0,68,0,44,4,Za,8,44,N),r(0,72,0,43,18,2267290,8,12,N),r(0,90,0,12,7,Nr,8,4,N),r(0,97,0,4,10,Nr,6,1,N);for(let c=0;c<8;c++)n(0,0,0,c*Be/8,()=>{o([0,52,67],[0,71,38],1.1,Nr,4,N),o([0,73,43],[0,93,8],1.25,Nr,4,N)});l("dial",0,40,52)});for(let c=0;c<32;c++)n(0,0,0,c*Be/32,()=>{i(0,77,-180,37,17,20,9332297),i(0,94,-180,38,4,24,3301737),i(0,98,-180,37,2,5,Za,N),s(0,81,-169,19,10,15506512),i(0,80,-168,2,13,3,5781805)});for(let c=0;c<t;c++){let u=Be*c/t,f=164*Math.sin(u),d=-164*Math.cos(u),_=41+c%3*4+Math.round(6*Math.cos(u)),v=t<6?74:66,m=sS[c];n(f,78,d,.16*Math.sin(u),()=>{i(0,0,0,v,4,44,9598550),i(0,4,-3,v-6,_-4,37,c%2?12812634:12820595),i(0,8,16,v-10,23,5,Gs);for(let p of[-1,1]){let h=p*(v*.5-11);i(h,6,18,7,24,5,Zo),s(h,10,21,4,16,16364628),i(h,16,21,7,2,2,Gs),i(p*13,4,19,4,25,6,Za)}i(0,5,19,21,23,5,1386808),s(0,6,22,14,20,14059847),i(0,_-4,-3,v+2,5,46,Zo),a(0,_,-3,v+6,21,50,v-16,5,m),i(0,_+20,-3,v-12,3,6,Za,N),i(0,_,22,v+6,2,3,Za,N);for(let p of[-1,1])o([p*(v/2+3),_,22],[p*(v/2-8),_+21,0],1.5,Nr,4,N);c%3===1&&i(16,_+4,-13,8,21,9,7492177);for(let p=-2;p<=2;p++){let h=(v-4)/5,y=p%2?15846801:m,x=h*p-h/2,S=h*p+h/2;e.face([[x,26,35],[S,26,35],[S,35,14],[x,35,14]],y,_n),i(p*h,22,34,h,5,3,y,_n)}l("front",0,14,27,{i:c}),l("lantern",-11,31,37,{i:c})})}}var Yo=2367541,Ln=12486751,Ji=16043658,$s=12486475,cg=2900061,hg=16756817;function ug(e,t){let{drum:i,box:r,at:a,beam:n,pane:s,accent:o}=e;i(0,42,0,220,14,Yo,48,233),i(0,56,0,232,4,$s,48,234,N),i(0,60,0,231,4,2445920,48,230,xr),i(0,64,0,207,8,6504512,48,202),i(0,72,0,202,4,$s,48),i(0,76,0,192,1,4477511,48),i(0,77,0,144,1,9729620,40),i(0,78,0,136,1,3624515,40);for(let c=0;c<4;c++)a(0,0,0,Math.PI*c/2,()=>{r(0,79,-137,23,1,78,10847580);for(let u=0;u<5;u++)r(0,80,-108-13*u,23,.7,1.6,7492421)});for(let c=0;c<48;c++)a(0,0,0,c*Be/48,()=>{r(0,72,-187,25.2,16,15,Ln),r(0,88,-187,25.6,3,18,Ji),r(0,91,-187,11,6,13,Ln),r(0,74,-196,4,11,4,Yo)});for(let c=0;c<t;c++)a(0,0,0,Be*c/t,()=>{i(0,69,-186,20,28,9594184,8,16),i(0,97,-186,20,6,Ji,8,20),i(0,103,-186,16,5,Yo,8,14),i(0,108,-186,10,4,$s,8,13,N),i(0,112,-186,10,2,8601129,8,8),o("watch",0,116,-186,{i:c})});i(0,78,0,105,10,9398599,16,99),i(0,88,0,100,5,Ji,16,99),i(0,93,0,97,5,Ln,16);let l=(c,u,f,d,_,v=!1)=>a(c,94,u,.1,()=>{i(0,0,0,f,d,Ln,10,f*.91,0,Ji),i(0,3,0,f+3,6,Ji,10,f+2),i(0,d-7,0,f+2,5,Ji,10,f+2),i(0,d,0,f+6,4,$s,10,f+7,N),i(0,d+4,0,f+7,_,cg,10,1);for(let m=0;m<6;m++)a(0,0,0,m*Be/6,()=>{n([0,d+4,f+7],[0,d+4+_,0],1,Ji,4,N),r(0,d-24,f*.951,6,14,2,Yo),s(0,d-22,f*.951+1.1,3.2,10,hg)});i(0,d+_+4,0,2,v?15:7,Ji,6,1,N),v&&o("spire",0,d+_+10,0)});i(0,95,-19,71,44,9462089,10,64),i(0,139,-19,66,4,Ji,10),l(-27,-19,29,87,47,!0),l(38,-32,20,67,41),l(-74,4,15,41,30),l(74,10,17,47,35),r(0,96,31,103,35,44,Ln),r(0,129,31,108,4,48,Ji);for(let c=-3;c<=3;c++)r(c*14,133,48,7,7,8,Ji);for(let c of[-1,1])l(34*c,53,17,51,34),n([c*18,83,144],[c*18,103,66],2.5,Ji,6,N);for(let c=0;c<9;c++)r(0,94-c*2,61+c*10,36,6,11,Ln,0,Ji),o("step",0,101-c*2,61+c*10,{i:8-c});r(0,98,55,37,39,14,7685170),s(0,99,62.5,29,32,16755778),e.joint(5,0,0,0,()=>{for(let c=-2;c<=2;c++)r(c*6,99,64,4,31,3,Yo);for(let c of[100,113,126])r(0,c,65,29,4,3,$s,N)}),r(0,131,64,36,34,10,Ln),r(0,131,69,37,4,5,Ji),r(0,159,64,41,5,16,$s,N),e.roof(0,164,61,46,22,31,24,4,cg),s(0,141,70,6,14,hg),o("gate",0,113,69);for(let c of[-34,34])o("gateLamp",c,121,71)}var Ii=2370626,dg=5465209,Dc=12680792,Ko=14920819,oS=16760951;function fg(e,t){let{at:i,drum:r,box:a,pane:n,accent:s,beam:o,roof:l}=e;r(0,42,0,217,12,Ii,48,230),r(0,54,0,230,4,Dc,48,234,N),r(0,58,0,234,8,1128522,48,231,xr),r(0,66,0,222,1,1590102,48,221,xr);for(let c=0;c<72;c++)i(0,0,0,c*Be/72,()=>{a(0,75,-172,17,7,47,Ii),a(0,82,-172,16.2,3,45,c%3?9528658:11959128),a(0,85,-191,17.8,2,4,Ko),a(0,85,-153,14.2,2,4,6441025),c%4===0&&a(0,65,-193,7,26,7,Ii)});for(let c=54;c<163;c+=9)a(0,77,c,37,9,8.6,c%2?10186320:13141849);for(let c of[-18,18])a(c,80,112,4,11,106,Ii);for(let c=0;c<t;c++)i(0,0,0,c*Be/t,()=>{a(0,75,-183,38,11,69,7557192);for(let u=0;u<5;u++)a(0,86,-155-13*u,37,3,12,13735528);for(let u of[-1,1])a(u*15,64,-214,6,34,7,Ii),a(u*15,98,-214,6,3,7,Ko);a(0,87,-191,10,20,11,Ii),a(0,106,-191,16,4,16,Dc,N),a(0,110,-191,11,9,11,12367766),a(0,119,-191,16,3,16,Ii),s("berth",0,115,-191,{i:c})});a(0,66,1,171,13,102,Ii),a(0,79,1,177,8,108,dg),a(0,87,1,172,3,105,8087396),i(18,90,1,.15,()=>{a(0,0,0,105,43,61,9915198),a(0,0,0,111,8,65,dg);for(let c=-2;c<=2;c++)a(c*20,7,31,14,25,3,Ii),n(c*20,14,33,10,14,oS),a(c*20,19,34,12,2,2,Ii);l(0,44,0,116,31,71,103,4,3425368);for(let c=-3;c<=3;c++)o([c*15,44,35.8],[c*15,75,2.5],1.15,7373721,4);a(0,43,35,117,4,3,13923152);for(let c of[-47,47])a(c,6,33,4,37,3,11690566);a(0,74,0,108,3,5,Dc,N);for(let c of[-16,17])a(c,61,-14,11,28,11,7225409);s("station",0,28,36)}),i(-46,90,-7,0,()=>{r(0,0,0,35,11,Ii,12,32),r(0,11,0,30,29,15778956,12,25),r(0,40,0,25,25,11881785,12,21),r(0,65,0,21,25,15913634,12,19),r(0,90,0,28,7,Ii,12,29),r(0,97,0,18,23,16767365,12,18,We);for(let c=0;c<8;c++)i(0,0,0,c*Be/8,()=>a(0,97,18,3,24,3,Ii));r(0,120,0,24,5,Ii,12),r(0,125,0,24,24,11947065,12,2,N),r(0,148,0,2,14,Ko,6,1),e.joint(1,0,109,0,()=>{a(0,101,19,17,16,12,Ii),n(0,103,25.2,14,12,16771994)}),s("beacon",0,109,0)}),i(73,90,-26,0,()=>{r(0,0,0,10,63,Ii,6,7),o([-20,59,0],[41,92,0],4,Ko,5,N),o([0,48,0],[16,78,0],3,Dc,5),o([40,92,0],[40,57,0],1.4,Ii,4),a(40,52,0,6,7,6,Ko)})}function lS(e){let t=e.game,i=e.players.length,r=(a,n,s)=>({lit:a,total:n,focus:s?e.players.findIndex(o=>o.id===s)+1:0});if(!t)return r(i,e.capacity);switch(t.phase){case"select":return r(0,t.required);case"speech":return{...r(t.speechDoneCount,i),crew:t.required};case"speaking":return r(t.spokenCount,t.aliveIds.length,t.currentSpeakerId);case"vote":return{...r(t.voteSubmittedCount,t.aliveIds?t.aliveIds.length:i),crew:t.required||0};case"mission":return{...r(t.missionSubmittedCount,t.required),crew:t.required};case"vote_result":return{tone:t.lastVote.approved?"light":"shade",crew:t.required};case"mission_result":return{tone:t.lastMission.success?"light":"shade",crew:t.required};case"round_result":return{tone:t.lastVote.tied?"mist":"dusk"};case"brief":return r(t.seats.filter(a=>a.locked).length,i);case"turn":case"aim":case"keep":case"disclose":return{...r(t.supply,t.capacity,t.keeperId||t.actorId),routes:t.seats.some(a=>a.markId&&!a.out),receipt:t.events?.[t.events.length-1]?.number||0};case"duel":return{routes:!0};case"settlement":return{tone:{good:"light",evil:"shade",civilian:"light",undercover:"shade",honest:"light",crooked:"shade",solo:"mist"}[t.winner]};default:return{}}}function Nc(e){return{phase:e.game?.phase||"waiting",...lS(e),...m0(e)}}var zc=[0,1];function pg(e){let t=Xa(0,e);return{middle:Tr([0,94,0],t),edge:Tr([223,94,223],t)}}var cS=pg(zc[1]);function mg(e,t){return e>500&&e>t*1.16?Math.asin(t*.875/(e*.915)):zc[1]}function gg(e,t,i=zc[1]){let r=i!==zc[1],{middle:a,edge:n}=r?pg(i):cS,s=Math.min(e*.915,t*.875),o=(r?e*.915:s)/(2*(n[0]-a[0])),l=s/(2*(n[1]-a[1]));return[Math.round(e/2-a[0]*o),Math.round(t*.5-a[1]*l),Math.round(640*o),Math.round(548*l)]}function vg(e,t,i=!1,r=null){if(i){let o=Math.min(e,t*640/548);return[Math.round((e-o)/2),Math.round((t-o*548/640)/2),Math.round(o),Math.round(o*548/640)]}let a=r?.key==="cipher",n=t<330,s=Math.min(e*(a?.66:.685),t*(n?.604:a?.645:.658));return[Math.round((e-s)/2),Math.round(t*(a?.496:.443)-s*285/640),Math.round(s),Math.round(s*548/640)]}var hS={avalon:ug,undercover:lg,cipher:fg},uS={avalon:[5,10],undercover:[3,8],cipher:[4,8]},dS={light:[1,0,0],shade:[0,1,0],mist:[0,0,1]},xg=e=>Math.min(1,Math.max(0,e)),Gd;function fS(e,t){let[i,r]=uS[e],a=Number.isInteger(t)&&t>=i&&t<=r?t:i,n=e+"/"+a;if(Gd?.tag!==n){let s=_r(e,o=>hS[e](o,a));s.transient=!0,Gd={tag:n,model:s}}return Gd.model}function kc(e,t={},i=null){let r=t,a=fS(e,r.n),n=Xa(0,e==="avalon"?.665:.63),o=e==="avalon"&&(r.phase==="mission"||(r.phase==="mission_result"||r.phase==="settlement")&&r.tone==="light")?33:0,l=r.phase==="settlement"||r.phase==="mission_result"?dS[r.tone]||[0,0,0]:[0,0,0],c=r.total?xg(r.lit/r.total):0,u={key:e,model:a,signal:r,seat:i,camera:n,gate:o,progress:c,colour:l,destination:0,pose:[0,0,0,o],lighting:[...l,0],windows:c,mix:1,pulse:0,age:0,ambient:0,arrival:0};return $d(u),u}function $d(e){if(e?.key!=="cipher")return;let t=e.model.accents.find(o=>o.type==="beacon").at,i=e.model.accents.find(o=>o.type==="berth"&&o.i+1===e.signal.focus)?.at;if(!i)return;let[r,a]=Tr(t,e.camera),[n,s]=Tr(i,e.camera);e.destination=Math.atan2(r-n,(s-a)/e.camera[3]),e.motion||(e.pose[0]=e.destination)}function _g(e,t,i=!1){if(!e||!t||e.key!==t.key||i)return;let r=e.signal,a=t.signal;if(r.n!==a.n)return;if(JSON.stringify(r)===JSON.stringify(a)){e.motion=t.motion,e.still=t.still;return}let n=!!(r.event&&r.event!==a.event),s=e.key==="undercover"&&n&&!!r.spot,o=e.key==="cipher"?r.shut&~a.shut|r.clear&~a.clear:0,l=r.phase==="mission"&&a.phase!=="mission",c=e.key==="avalon"&&n,u=r.done&~a.done|r.passed&~a.passed;if(e.key==="cipher"&&n)for(let[_,v]of r.recent||[])_>a.event&&v&&(u|=1<<v-1);e.key==="avalon"&&a.phase==="select"&&r.phase==="speech"&&r.captain&&(u|=1<<r.captain-1);let f=t.pose[0]-e.destination,d=s||o?1820:l||c||r.tone?1680:1320;e.motion={from:t.pose.slice(),colour:t.lighting.slice(0,3),power:t.pulse,windows:t.windows,arrival:u,cross:r.focus!==a.focus,reveal:s,depart:l,finish:c,exposed:o,span:d,arc:Math.atan2(Math.sin(f),Math.cos(f))}}var Uc=(e,t,i)=>e+(t-e)*i;function pS(e,t){if(t<85)return Uc(e.power,1,Ft(t,85));let i=xg((t-125)/(e.span-125));return(1-i)*(1-i)*(1+1.12*i)}function yg(e,t,i=!1){if(!e)return!1;let r=e.motion;r&&r.start==null&&(r.start=t);let a=r?Math.max(0,t-r.start):0,n=!!(r&&!i&&a<r.span),s=n?Ft(a,420):1;e.mix=s,e.age=a,e.ambient=i?0:t,e.arrival=n?r.arrival:0,e.resolving=!!(n&&r.reveal),e.pulse=n?pS(r,a):0,e.pose[0]=n?e.destination+r.arc*(1-s):e.destination,e.pose[3]=n?Uc(r.from[3],e.gate,Ft(a-(e.gate?0:130),500)):e.gate;let o=n?Ft(a,520):1;for(let c=0;c<3;c++)e.lighting[c]=n?Uc(r.colour[c],e.colour[c],o):e.colour[c];let l=e.signal.phase==="vote"||e.signal.phase==="mission";return e.lighting[3]=e.pulse*(l?.52:e.key==="avalon"?.31:.14),e.windows=n?Uc(r.windows,e.progress,o):e.progress,n||(e.motion=null),n}function bg(e,t,i,r,a,n){if(!t||!e.createRadialGradient)return;let[s,o,l,c]=r,u=f=>{let[d,_]=Tr(f,i);return[s+l*d/640,o+c*_/548]};e.save(),og(e,t,u,l/205),e.restore()}var qd={avalon:{edge:16306033,accent:16764004,rim:11759674,wood:6370857,felt:4731696,line:9987385,base:2627626},undercover:{edge:15385974,accent:7468231,rim:4427397,wood:2441028,felt:805196,line:3968899,base:1254197},cipher:{edge:15044967,accent:16740949,rim:10048836,wood:4665402,felt:3548215,line:9917006,base:2299946}};var mS=16769441,gS=1381417,In=new Map;function Mg(e,t,i,r,a){let n=qd[t],{drum:s,box:o,at:l,face:c}=e,u=t==="cipher"?32:48;function f(_,v,m,p,h,y,x=0){let S=(M,b)=>[M*Math.cos(b),r+h,M*Math.sin(b)];c([S(_,m),S(_,p),S(v,p),S(v,m)],y,x)}if(a)for(let _=0;_<8;_++)l(0,r,0,(_+.5)*Be/8,()=>{s(0,-93,153,20,9,n.rim,8,18,N),s(0,-84,153,14,30,n.wood,8,10),s(0,-57,153,17,9,n.edge,8,15,N),s(0,-49,153,12,24,n.wood,8,24)});s(0,r-43,0,173,9,n.rim,u,195,N),s(0,r-34,0,196,11,n.base,u,207),s(0,r-23,0,209,5,n.rim,u,218,N),s(0,r-18,0,220,17,n.wood,u,220),s(0,r-4,0,223,5,n.edge,u,223,N),s(0,r+.6,0,219,3,n.wood,u,215),s(0,r+3.5,0,211,2,n.rim,u,208,N),s(0,r+5.4,0,202,1,n.base,u,202),s(0,r+6.4,0,190,1.4,n.edge,u,191,N),s(0,r+7.7,0,187,1,n.felt,u);for(let _=0;_<u;_++){let v=_*Be/u,m=(_+1)*Be/u;f(193,199,v+.01,m-.01,6.7,_%3===0?n.edge:n.rim,N),f(170,172,v,m,9.2,n.line),f(111,112,v,m,9.3,n.line),_%2===0&&f(116,119,v,m,9.4,n.line),_%2===1&&l(0,r,0,v,()=>o(0,-17,219,6,13,3,n.edge,N))}let d=Be/72;for(let _=0;_<72;_++){let v=d*_,m=_%6===0;f(m?153:162,169,v-.008,v+.008,9.6,m?mS:n.line,m?N:0),m&&l(0,r,0,v,()=>{c([[0,10,126],[7,10,143],[0,10,149],[-7,10,143]],n.rim,N),c([[0,10,126],[0,10,149],[-7,10,143]],n.edge,N)})}if(i>0)for(let _=0;_<i;_++)l(0,r,0,Be*_/i,()=>{s(0,7,-186,25,4,n.wood,12,25),s(0,11,-186,23,2,n.edge,12,23,N),s(0,13,-186,19,2,gS,12,19),s(0,15,-186,9,3,n.accent,8,5,We)});s(0,r+9,0,105,2,n.rim,32,105,N),s(0,r+11,0,101,1,n.base,32),s(0,r+12,0,95,2,n.line,32,95),s(0,r+14,0,93,2,n.base,32,92);for(let _=0;_<16;_++)l(0,r,0,Be*_/16,()=>{c([[0,17,18],[9,17,40],[0,17,_%2?58:85],[-9,17,40]],n.line)})}function Sg(e,t){if(!Object.hasOwn(wr,e)||!Number.isInteger(t)||t<3||t>10)return null;let i=e+"-"+t;return In.size>=6&&!In.has(i)&&In.delete(In.keys().next().value),In.has(i)||In.set(i,_r(i,r=>Mg(r,e,0,93,!0))),In.get(i)}function wg(e,t,i=0){let r=Mn(i)?i:0,a=[r,...Array.from({length:10},(n,s)=>s).filter(n=>n!==r)];return{id:e,count:t,phase:"preview",milestones:[],supply:Math.ceil(t/2),players:a.slice(0,t).map((n,s)=>({index:s,avatar:n,active:s===0,out:!1,team:!1}))}}function Tg(e){let t=e.game,i=Nc(e),r=e.players.map((a,n)=>{let o=t?.seats?.find(u=>u.id===a.id)?.out||t?.aliveIds&&!t.aliveIds.includes(a.id),l=i.lead?i.lead===n+1:(t?.keeperId||t?.actorId||t?.currentSpeakerId||t?.captainId)===a.id,c=t?.selectedIds?.includes(a.id);return{index:n,avatar:a.avatar,out:!!o,active:!!l,team:!!c}});return{id:e.settings.gameType,count:t?r.length:e.capacity,players:r,milestones:t?.missionResults?.map(a=>a.success)||[],supply:t?.supply||0,phase:t?.phase||"waiting",signal:i}}function Eg(e){let{id:t,count:i,players:r}=e,a=qd[t];if(!a||!Number.isInteger(i)||i<3||i>10)return null;let n=_r(t,s=>{Mg(s,t,i,52,!0);let l=e.signal||{phase:"waiting",n:i},c=kc(t,l),u=.55,f=69-42*u;s.place(c.model,0,f,0,0,u,c.pose);for(let d of c.model.accents){if(!["watch","lantern","berth"].includes(d.type))continue;let[_,v,m]=d.at.map(M=>M*u),p=(l.lead||l.focus)===d.i+1,h=l.shut&1<<d.i,y=!(l.out&1<<d.i),x=d.type==="watch",S=x&&l.team?.includes(d.i+1)||l.done&1<<d.i;if(s.accent(d.type,_,f+v,m,{i:d.i}),h){let M=d.type==="lantern"?6:0;s.box(_+M,f+v-10,m,18,5,4,5843497),s.box(_+M,f+v-8,m,18,2,5,16760164,We)}else if(y&&(p||S||d.type==="lantern")){let M=p?a.accent:15707236;s.drum(_,f+v-2,m,p?5:3,p?10:6,M,6,x?1:3,We),s.glow(_,f+v,m,p?20:9,M,p?.95:.6)}}for(let d of r){let _=bn(_i(d.avatar).model);if(!_)continue;let v=Be*d.index/i,m=d.out?.19:Math.min(.345,1.05/i+.226),p=183*Math.sin(v),h=-183*Math.cos(v),y=69,x=d.out?[0,0,0,0]:[0,-.13,d.active?2.17:d.team?1.38:.14,0];(d.active||d.team)&&(s.drum(p,y-2,h,37,4,d.active?a.accent:vS,16,35,We),s.glow(p,y+1,h,28,a.accent,.5)),s.place(_,p,y+m*111,h,v+(d.out?Math.PI:0),m,x)}});return n.transient=!0,n}var vS=8513237,Wd={avalon:["merlin","mordred"],undercover:[],cipher:["chief","boss"]},jd=new Map;function Ag(e){if(!Object.hasOwn(Wd,e))return null;if(!Wd[e].length)return jo(e);if(!jd.has(e)){let t=jo(e),i=qd[e],r=_r(e,a=>{let n=wr[e].yaw;a.at(0,0,0,-n,()=>{for(let s of[-1,1]){let o=s*166,l=78,c=e==="avalon"?.442:.404;a.drum(o,-21,l,36,17,i.wood,16,47),a.drum(o,-4,l,48,7,i.edge,16,49,N),a.drum(o,3,l,47,8,i.base,16,45),e==="avalon"&&(a.drum(o,10.6,l,41,1.4,s<0?16765825:16744006,16,41,We),a.glow(o,15,l,33,s<0?16762462:16737329,.45));let u=e==="avalon"?[0,-.04,.04,0]:[0,-.14,.14,0];a.place(bn(Wd[e][s>0?1:0]),o,11+111*c,l,s*.32,c,u),a.glow(o,14,l,18,i.accent,.41)}})});jd.set(e,{...t,faces:t.faces.concat(r.faces),glows:t.glows.concat(r.glows)})}return jd.get(e)}var xS=new Set([...hc,...Bo,...Go]);function Ri(e,t="still",i=0,r="idle",a=""){return xS.has(e)?`<span class="piece-body ${t==="spin"?"portable":""}" aria-hidden="true" style="--still:url('./art/pieces/${e}.webp')">
    <canvas width="256" height="219" class="piece-mesh" data-piece="${e}" data-mode="${t}" data-side="${i}" data-pose="${r}"${a?' data-mark="'+a+'"':""}></canvas>
  </span>`:""}var Fc=(e,t,i)=>Math.max(t,Math.min(e,i)),_S=e=>e==="sunstone"||e==="bloodstone",yS=new Set(hc);function bS(e,t,i){let r=Math.sin(t);return e==="cheer"?[r*.19,-1.95+r*.18,2.1+r*.3,0]:e==="signal"?[r*.2,-.17,2.21+r*.27,0]:e==="ready"?[r*.14,-.18,1.36+r*.15,0]:e==="quiet"?[-.42,0,0,0]:[i?.18*r:0,-.12,.14+(i?.036*r:0),0]}function Rg(e,t){let i=Tc(),r=[],a=0,n=null,s=0,o=!1,l=null,c=new Map,u=new WeakMap;function f(M){let{canvas:b,mode:w}=M,T=w==="spin"?640:w==="moment"?410:w==="token"?244:w==="seat"?190:138;return b.width!==T&&(b.width=T,b.height=Math.round(T*mi/Yt)),M}function d(M){let b=M.dataset.piece,w=M.dataset.mode,A=Number(M.dataset.side),T=yS.has(b),E=w==="spin",C=w==="seat",[L,R]=T?e0(b):[0,_S(b)?.22:.13],I=C?A*.44:T?L:A||(["lens","press","return"].includes(b)?-.37:.29),D={canvas:M,ctx:M.getContext("2d"),id:b,mode:w,key:"",free:E,human:T,isSeat:C,posture:M.dataset.pose,begin:i.read(),home:I,restPitch:R,yaw:I,goal:I,pitch:R,tilt:R,hover:0,over:!1,velocity:0,model:T?bn(b):R1(b)};return u.set(M,D),f(D)}function _(M,b,w){let{canvas:A,id:T,human:E,mode:C,posture:L,free:R,model:I,ctx:D}=M,P=M===n?.slot;if(!I||!A.isConnected)return!1;let F=!t.matches;R&&o&&!P&&F&&(M.goal-=w*.53),!P&&Math.abs(M.velocity)>.01&&(M.goal+=M.velocity*w,M.velocity*=Math.exp(-5*w));let V=P||!F?1:1-Math.exp(-15*w);M.yaw+=(M.goal+M.hover-M.yaw)*V,M.pitch+=(M.tilt-M.pitch)*V;let j=Math.abs(M.goal+M.hover-M.yaw)>.002||Math.abs(M.tilt-M.pitch)>.002||Math.abs(M.velocity)>.01||P,Q=C==="moment"&&F,ne=F&&(Q||M.over||R||L==="signal"||L==="cheer"),le=ne?b*.0033:0,se=Fc((b-M.begin)/1480,0,1),de=M.yaw+(Q?Math.PI*2*(1-Math.pow(1-se,3)):0),O=Xa(de,M.pitch),G=E?bS(M.over&&M.isSeat?"signal":L,le,R):[0,0,0,T==="shift"?-le*.62:0];M.hand&&(G=T1(M.hand,G,b,!F)),yr[T]&&(G[0]*=.55,G[1]*=.27,G[2]*=.27);let $=[T,C,de.toFixed(3),M.pitch.toFixed(3),...G.map(ae=>ae.toFixed(2)),M.hand?.lighting[3].toFixed(3)].join("|");if($===M.key)return j||!!M.hand?.move;M.key=$;let B=!ne&&!j&&!R&&!M.hand?.move,W=B&&c.get($),te=W||e(I,O,G,M.hand?.lighting);if(D.clearRect(0,0,A.width,A.height),D.drawImage(te,0,0,A.width,A.height),!W&&yr[T]&&O[0]>.45)for(let ae of I.glows){let[k,Se]=Tr(ae.at,O),Ee=A.width/Yt,Le=D.createRadialGradient(k*Ee,Se*Ee,0,k*Ee,Se*Ee,ae.r*Ee*1.6),we="#"+ae.color.toString(16).padStart(6,"0");Le.addColorStop(0,we+"a6"),Le.addColorStop(1,we+"00"),D.save(),D.globalCompositeOperation="screen",D.fillStyle=Le,D.fillRect(k*Ee-ae.r*2*Ee,Se*Ee-ae.r*2*Ee,4*ae.r*Ee,4*ae.r*Ee),D.restore()}if(B&&!W){let ae=document.createElement("canvas");ae.width=A.width,ae.height=A.height,ae.getContext("2d").drawImage(A,0,0),c.size>=52&&c.delete(c.keys().next().value),c.set($,ae)}return A.classList.remove("unavailable"),A.classList.add("sculpted"),j||!!M.hand?.move}function v(M){if(a=0,document.hidden||!r.length)return;let b=n||o?17:33;if(s&&M-s<b-1){a=requestAnimationFrame(v);return}let w=Fc(s?(M-s)/1e3:.016,.001,.12),A=t.matches?i.read():i.advance(M),T=!1;s=M;for(let C of r)try{_(C,A,w)&&(T=!0)}catch{C.key="",C.canvas.classList.remove("sculpted"),C.canvas.classList.add("unavailable")}let E=r.some(C=>C.canvas.isConnected&&(C.human&&(C.free||C.over||C.posture==="signal"||C.posture==="cheer")||C.id==="shift"&&(C.free||C.over)||C.mode==="moment"&&A-C.begin<1520));!t.matches&&(T||o||n||E)?a=requestAnimationFrame(v):i.pause()}function m(){!a&&r.length&&!document.hidden&&(a=requestAnimationFrame(v))}function p(M){if(!M)return;let{board:b,count:w}=M.dataset,{clientWidth:A,clientHeight:T}=M.parentElement,E=mg(A,T),C=b+w+"_"+E;if(A&&T){let[R,I,D,P]=gg(A,T,E);Object.assign(M.style,{left:R+"px",top:I+"px",width:D+"px",height:P+"px"})}if(l?.key===C&&l.node===M)return;let L=M.getContext("2d");if(!l||l.key!==C){let R=Sg(b,Number(w));if(!R)return;let I=document.createElement("canvas");I.width=Yt,I.height=mi;let D=I.getContext("2d");D.drawImage(e(R,Xa(0,E)),0,0,Yt,mi);let P=D.createLinearGradient(0,60,0,480);P.addColorStop(0,"#0909195e"),P.addColorStop(.52,"#120f1814"),P.addColorStop(1,"#160b1566"),D.globalCompositeOperation="source-atop",D.fillStyle=P,D.fillRect(0,0,Yt,mi),l={key:C,bitmap:I}}l.node=M,L.clearRect(0,0,Yt,mi),L.drawImage(l.bitmap,0,0),M.classList.add("set")}function h(M,b=!1){i.focus(b),a&&cancelAnimationFrame(a),a=0;try{p(M.querySelector("canvas[data-board]"))}catch{l=null}let w=Array.from(M.querySelectorAll("canvas[data-piece]")).filter(A=>A.getClientRects().length);r=w.map(A=>{let T=u.get(A)||d(A);return T.isSeat&&(T.posture=A.dataset.pose,T.hand=w1(T.hand,T.posture,A.dataset.mark,t.matches||document.hidden)),T}),n&&!w.includes(n.canvas)&&(n=null),(t.matches||!r.some(A=>A.free))&&(o=!1),s=0,r.length?v(performance.now()):i.pause()}function y(M=0){for(let b of r.filter(w=>w.free))b.velocity=0,M?b.goal+=M:(b.goal=b.home+Math.round((b.yaw-b.home)/(Math.PI*2))*Math.PI*2,b.tilt=b.restPitch);m()}function x(M){return o=M&&!t.matches&&r.some(b=>b.free),m(),o}document.addEventListener("pointerdown",M=>{if(!M.isPrimary||M.button!==0||n)return;let b=M.target.closest("canvas[data-piece]"),w=u.get(b);if(!w?.free)return;let A=Math.max(100,b.getBoundingClientRect().width);n={slot:w,canvas:b,pointer:M.pointerId,x:M.clientX,y:M.clientY,angle:w.yaw,pitch:w.pitch,width:A,time:performance.now(),last:M.clientX,moved:!1,speed:0},w.velocity=0,w.goal=w.yaw}),document.addEventListener("pointermove",M=>{let b=n;if(!b||M.pointerId!==b.pointer){if(t.matches||M.pointerType!=="mouse")return;let T=M.target.closest(".seat,.cast-seat,.avatar-option,.actions button");for(let E of r){if(E.free)continue;let C=T&&T.contains(E.canvas);!!C!==E.over&&(E.over=!!C,E.hover=C?.37:0,m())}return}let w=M.clientX-b.x;if(Math.abs(w)<4&&!b.moved)return;if(!b.moved){try{b.canvas.setPointerCapture(b.pointer)}catch{n=null;return}b.canvas.classList.add("held"),b.moved=!0}let A=performance.now();b.speed=(M.clientX-b.last)*5500/(b.width*Math.max(8,A-b.time)),b.last=M.clientX,b.time=A,b.slot.goal=b.angle-w*5.5/b.width,b.slot.tilt=Fc(b.pitch+(M.clientY-b.y)*.8/b.width,-.14,.52),t.matches&&(s=0),m()},{passive:!0});function S(M){if(!n||M.pointerId!==n.pointer)return;let{slot:b,canvas:w,speed:A,moved:T}=n;n=null,w.classList.remove("held"),w.hasPointerCapture(M.pointerId)&&w.releasePointerCapture(M.pointerId),T&&M.type==="pointerup"&&!t.matches&&(b.velocity=Fc(-A,-5,5)),m()}for(let M of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(M,S);return document.addEventListener("visibilitychange",()=>{document.hidden&&(a&&cancelAnimationFrame(a),a=s=0,i.pause(),n?.canvas.classList.remove("held"),n=null)}),{sync:h,auto:x,turn:y}}var MS='<span class="brand"><img alt="" width="43" height="43" src="./art/mark.svg">圆桌密令</span>',Hc=e=>An("sound",e?"speaker":"mute",e?"关闭音效":"开启音效",`aria-pressed="${e}"`),Cg={avalon:"crown",undercover:"moon",cipher:"spy"};function Lg(e,t){let i=t?"<small>"+(t.linked?"云存档":"我的名片")+"</small>":"";return pi(e.avatar)+"<span>"+Ae(e.nickname)+i+"</span>"+oe("down",16)}function Ig(e,t,i,r){let a=e.querySelector("main.lobby.theatre");if(!a||a.classList.contains("miniatures")!==i)return!1;let n=e.querySelector(".masthead .profile"),s=a.querySelector(".lobby-foot");if(!n||!s)return!1;let o=Lg(t,r);n.dataset.identity!==o&&(n.innerHTML=o,n.dataset.identity=o);let l=s.querySelector(".resume-room"),c=r?.active;return c?(!l||!l.textContent.includes(c.code)||!l.textContent.includes(It[c.id]?.name))&&(l?.remove(),s.insertAdjacentHTML("afterbegin",Pd(c))):l?.remove(),!0}function Xd(e,t){let i=e?"人物海报":"立体场景",r=re("artMode",oe(e?"photo":"cube",18)+"<span>"+i+"</span>","art-mode",!1,'aria-label="切换到'+i+'" title="切换到'+i+'"');return`<section class="sheet hall-options"><h2 id="dialog-title">更多</h2>
    ${re("history",oe("history",20)+"对局记录","secondary")}
    ${re("models",oe("pawn",20)+"模型馆","secondary")}
    ${r}
    ${re("sound",oe(t?"speaker":"mute",19)+(t?"关闭音效":"开启音效"),"secondary")}</section>`}function Pg(e,t,i=!0,r=null,a=Fo()){return`<img class="hall-sky" alt="" aria-hidden="true" fetchpriority="high" data-sky="${a.id}" src="./art/night/${a.file}"><header class="masthead${r?" is-online":""}"><div class="bar"><div class="logo-line">${MS}${r?g1():""}</div>
    <nav aria-label="桌游工具">
      ${re("toolbox",oe("menu",20)+"更多","hall-more",!1,'aria-label="更多" title="对局记录、模型馆、外观与音效" aria-haspopup="dialog"')}
      ${re("profile",Lg(e,r),"profile",!1,'aria-label="编辑头像和昵称" title="编辑头像和昵称"')}
    </nav></div></header>
    <main class="lobby theatre ${i?"miniatures":"portraits"}">
      <div class="welcome"><span class="flourish"></span><h1>${a.title}</h1><span class="flourish"></span></div>
      <div class="posters">${Object.entries(It).map(([n,s])=>`
        <article class="poster ${n}">
          <button class="cover" type="button" data-act="choose" data-id="${n}" aria-label="选择${s.name}" aria-describedby="details-${n}">
            ${i?'<span class="vista"></span><span class="exhibit">'+Ho(n)+"</span>":En(n)}
            <span class="shade"></span><span class="foil"></span>${Oo()}
            <span class="genre">${oe(Cg[n],17)}${s.type}</span>

            <span class="cover-text" id="details-${n}">
              <strong>${s.name}</strong>${bc(s)}
              <span class="open-label">开桌 ${oe("arrow",17)}</span>
            </span>
          </button>

        </article>`).join("")}
      </div>
      <div class="lobby-foot">${r?.active?Pd(r.active):""}${re("join",oe("ticket",21)+"输入房间号加入"+oe("arrow",18),"join-entry")}</div>
    </main>`}function Oc(e,t,i,r){return`<label class="choice-row"><span><strong>${t}</strong><small>${i}</small></span>
    <input data-opt="${e}" type="checkbox" role="switch" ${r?"checked":""}></label>`}function Zd({id:e,count:t,options:i}){if(e==="avalon"){let r=t===10?4:t>=7?3:2,a=i.advanced&&r>2?r===4?"含莫德雷德和奥伯伦":"含莫德雷德":"经典阵容";return`好人 ${t-r} 人　邪恶 ${r} 人 <span>${a}</span>`}if(e==="undercover"){let r=t>=7&&i.double?2:1;return`平民 ${t-r} 人　卧底 ${r} 人 <span>${t>=7?"可选双卧底":"7 人起可选双卧底"}</span>`}return"每人 3 张底牌 <span>探长与主谋各 1 人</span>"}function Yd(e){let t=e?.gameType,i=e?.playerCount;if(!Object.hasOwn(It,t)||!Number.isInteger(i)||i<It[t].min||i>It[t].max)return null;let r=e.speechMode==="free"||e.speechMode==="ordered"?{speechMode:e.speechMode}:{};return t==="avalon"?{...r,gameType:t,playerCount:i,rolePreset:i>=7&&e.rolePreset==="advanced"?"advanced":"classic",hiddenVote:e.hiddenVote===!0,earlyAssassin:e.earlyAssassin===!0}:t==="undercover"?{...r,gameType:t,playerCount:i,undercoverCount:i>=7&&e.undercoverCount===2?2:1}:{...r,gameType:t,playerCount:i}}function Dg(e){let t=Yd(e);if(!t)return null;let{gameType:i,playerCount:r}=t;return{id:i,count:r,options:{free:t.speechMode==="free",advanced:t.rolePreset==="advanced",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,double:t.undercoverCount===2},expanded:!1}}function Ug(e){let t=e?It[e.id].name+" · "+e.count+" 人":"";return`<div class="sheet expired ${e?.id||""}">
    <div class="minor-heading">${oe("clock",16)} ${t||"重新入座"}</div>
    <h2 id="dialog-title">座位已失效</h2>
    <p>房间已关闭或座位已被替换。若朋友还在桌边，可以向房主确认最新房间号。</p>
    ${e?re("restoreTable",oe("cards",19)+"沿用设置开新桌","primary"):""}
    ${re("join",oe("ticket",19)+"输入房间号加入",e?"secondary":"primary")}
    ${re("close","返回大厅","inline")}
  </div>`}function Ma(e,t){let{id:i,count:r,options:a}=e,n=It[i],s=Array.from({length:n.max-n.min+1},(u,f)=>f+n.min),o={avalon:1,cipher:4}[i],l={avalon:"角色图鉴",cipher:"雾港装备 · 16"}[i],c=o==null?"":re("browse",oe(o===4?"case":"pair",17)+l,"inline",!1,'data-i="'+o+'"');return`<div class="configuration ${i}">
    <div class="config-art ${i}">
      <div class="setting"><h2 id="dialog-title">${n.name}</h2>${bc(n)}</div>
      <div class="party-preview">${Ho(i)}</div>
      ${re("world",oe("expand",16)+"看棋盘","zoom-art",!1,'aria-label="放大场景" data-id="'+i+'"')}
    </div>
    <div class="config-main">
      <div class="between"><span class="minor-heading">${oe(Cg[i])} ${i==="cipher"?"雾港对峙 · 独立玩法":"开桌准备"}</span>
        ${re("rules",oe("book",16)+" 玩法","inline")}</div>
      <h3>${n.intro}</h3>
      <div class="roster">
        <div class="between"><strong>本桌人数 <small>含自己</small></strong>${c}</div>
        <div class="count-chooser" role="group" aria-label="选择人数">
          ${s.map(u=>re("setCount",String(u),"",!1,`data-i="${u}" aria-label="${u} 人" aria-pressed="${u===r}"`)).join("")}
        </div>
        <small class="lineup" aria-live="polite">${Zd(e)}</small>
      </div>
      <div class="speech-options" role="group" aria-label="发言方式">
        ${re("speechMode","线上 · 依次发言","",!1,'data-id="ordered" aria-pressed="'+!a.free+'"')}
        ${re("speechMode","线下 · 自由发言","",!1,'data-id="free" aria-pressed="'+!!a.free+'"')}
      </div>
      ${i==="avalon"?`<details ${e.expanded?"open":""}><summary>进阶设置 ${oe("down",17)}</summary>
        ${r>=7?Oc("advanced","进阶角色","7 人起加入莫德雷德，10 人再加入奥伯伦",a.advanced):""}
        ${Oc("hiddenVote","隐藏投票","只显示票数，不公布个人选择",a.hiddenVote)}
        ${Oc("earlyAssassin","提前刺杀","猜错梅林则好人立即获胜",a.earlyAssassin)}
        </details>`:i==="undercover"&&r>=7?Oc("double","两名卧底","平民需找出两名卧底",a.double):""}

      <div class="config-buttons">
        ${re("create",oe("people",19)+"和朋友开桌","primary")}
        ${re("quick",oe("play",18)+"单人试玩","secondary")}
        <p class="note">试玩将自动加入 ${r-1} 位虚拟桌友</p>
        ${i==="cipher"?`<div class="guide-entry"><span>Good Cop Bad Cop 实体版</span>
          <div>${re("manual",oe("people",16)+"实体桌助手","inline")}${re("library",oe("book",15)+"16 张装备","inline")}</div></div>`:""}
      </div>
    </div></div>`}function Kd(e){return`<div class="pawn-preview">${Ri(_i(e).model,"spin",-.28)}</div>
    <span class="pawn-name">${br[e]} · 左右拖动可旋转</span>`}function Jd(e,t){return br.map((i,r)=>_i(r).masked===t?re("avatar",pi(r),"avatar-option",!1,`title="${i}" aria-label="${i}" aria-pressed="${r===e}" data-i="${r}"`):"").join("")}function zg(e,t=null){return`<form id="profile" class="sheet">
    <h2 id="dialog-title">你的桌边名片</h2>
    <div id="pawn-choice">${Kd(e.avatar)}</div>
    <div class="look-tabs" role="group" aria-label="头像系列">
      ${["动物","面具"].map((i,r)=>re("avatarGroup",i,"look-tab",!1,'data-i="'+r+'" aria-pressed="'+(Number(_i(e.avatar).masked)===r)+'"')).join("")}
    </div>
    <div class="avatars" id="looks">${Jd(e.avatar,_i(e.avatar).masked)}</div>
    <label for="nickname">昵称</label>
    <input class="field" id="nickname" name="nickname" maxlength="10" autocomplete="nickname" placeholder="输入昵称" value="${Ae(e.nickname)}" required>
    <button class="primary">保存名片</button>${t?v1(t.linked):""}</form>`}function Vc(e,t,i=!1){return`<form id="join" class="sheet"><div class="minor-heading">${oe("ticket")} 好友邀请</div>
    <h2 id="dialog-title">加入房间</h2>

    <p class="note">${i?t?"收到好友邀请。确认昵称后就能入座。":"输入朋友分享的六位房间号。微信和网页都能加入。":"请向房主索取这个网页版的 6 位房间号。"}</p>
    <input id="room-number" name="code" required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" class="field code" placeholder="000000" aria-label="6 位房间号" autocomplete="off" value="${Ae(t)}">
    <label for="nickname">我的昵称</label>
    <div class="identity-edit">${pi(e.avatar)}<input class="field" name="nickname" id="nickname" value="${Ae(e.nickname)}" required maxlength="10"></div>
    <button class="primary" ${t.length===6?"":"disabled"}>加入房间 ${oe("arrow",18)}</button>
  </form>`}function Ng(e){return`<div class="sheet"><h2 id="dialog-title">对局记录</h2><p class="note">仅保留本机最近 30 局的公开结果。</p>
    ${e.length?`<div class="history-list">${e.map(({id:t,at:i,score:r,count:a,winner:n,trace:s})=>`<div class="history-card ${t}">
       <span class="mini-art">${En(t)}</span>
       <div><strong>${It[t].name}</strong><small>${Ae(i)}　${Ae(a)} 人</small></div>
       <div><strong>${Ae(n)}</strong><small>${Ae(r)}</small>
         ${Array.isArray(s)&&s.length?'<div class="history-trace" aria-label="历轮任务">'+s.slice(0,5).map(o=>o==="win"?'<i title="成功">'+oe("check",12)+"</i>":'<i class="lost" title="失败">'+oe("close",12)+"</i>").join("")+"</div>":""}
       </div></div>`).join("")}</div>`:`<div class="empty">${oe("history",39)}<p>还没有完成的对局</p>${re("close","去选一局","secondary")}</div>`}
  </div>`}var Pi=Object.freeze({done:"发言完毕",end:"结束讨论",undo:"撤销确认",again:"再次点击可撤销选择",vote:"确认投票",revote:"重新投票",voted:"你已投票",free:"自由发言",ordered:"依次发言",turn:"轮到你发言",out:"你已出局"}),Qd="说完请点「"+Pi.done+"」",SS=e=>e==="speech"||e==="speaking"||e==="discussion";function kg(e,t){let i=e?.room,r=t?.room,a=r?.game,n=a?.lastVote;if(i?.status!=="playing"||r?.status!=="settled"||a?.gameType!=="undercover"||i.game?.gameId!==a.gameId||!n?.eliminatedId||n.tied)return null;let s=r.players.findIndex(l=>l.id===n.eliminatedId);if(s<0||!["undercover","civilian"].includes(n.eliminatedAlignment))return null;let o=n.eliminatedAlignment==="undercover";return{title:o?"抓到卧底":"未抓到卧底",detail:s+1+" 号 "+r.players[s].nickname+" 出局",type:"result",finding:o?"caught":"miss",label:"查看结果"}}function Ws(e){let{room:t,privateView:i,me:r}=e,a=t.game;if(!a||!SS(a.phase)||!i)return null;let n=i.alive!==!1&&(!a.aliveIds||a.aliveIds.includes(r)),s=!!i.speechDone,o=t.settings.speechMode==="free"||!t.settings.speechMode&&a.phase==="speech",c=(a.aliveIds?.length??a.seats?.filter(d=>!d.out).length??t.players.length)-(a.spokenCount??a.speechDoneCount??0),u=n&&!s&&(o||a.currentSpeakerId===r),f="还差 "+c+" 人发言";return{can:u,free:o,progress:f,undo:n&&s&&t.settings.speechMode==="free",finish:n&&a.phase==="discussion"&&!!i.actions?.endTalk,detail:n?u?Qd+" · "+f:s?"已确认 · "+f:f:Pi.out+" · "+f}}var Fg={select:"正在组队",speech:"队伍讨论",vote:"投票中",mission:"执行中",vote_result:"投票结束"};function Og(e,t=0,i=""){let r=e.game;if(r?.gameType!=="avalon"||!Number.isInteger(t)||t<0||t>5)return null;let a=e.players.length,n=e.status==="playing"&&!r.winner,s=f=>e.players.findIndex(d=>d.id===f)+1,o=f=>(f||[]).map(s).filter(Boolean).map(d=>({n:d,name:e.players[d-1].nickname})),l=r.missionResults||[],c=l.filter(f=>f.success).length,u=[];for(let f=5;f>0;f--){if(t?t!==f:f>r.round)continue;let d=l.find(E=>E.round===f),_=n&&f===r.round&&!!Fg[r.phase]&&!d,v=(r.voteResults||[]).filter(E=>E.round===f),m=v.find(E=>E.approved),p=_&&["speech","vote","mission"].includes(r.phase),h=o(d?.teamIds||m?.teamIds||(p?r.selectedIds:[])),y=s(d?.captainId||m?.captainId||(_?r.captainId:null)),x=d?!!d.direct:!!(p&&r.forceNext),S=r.missionSizes[f-1],M=d?.threshold||(f===4&&a>=7?2:1),b=d?d.success?"won":"lost":_?"live":"future",w=d?d.success?"任务成功":"任务失败":_?Fg[r.phase]:n&&r.phase!=="assassination"?"尚未开始":"未执行",A="";_&&(r.phase==="select"&&(A=r.forceNext?"本次直接出发":"已否决 "+(r.rejectCount||0)+" / 3"),r.phase==="speech"&&(A="已发言 "+r.speechDoneCount+" / "+a),r.phase==="vote"&&(A="已投票 "+r.voteSubmittedCount+" / "+a),r.phase==="mission"&&(A="已出牌 "+r.missionSubmittedCount+" / "+S),r.phase==="vote_result"&&v.length&&(w=m?"提名通过":"提名未通过"));let T=v.map((E,C)=>{let L=f+"-"+(C+1),R=!e.settings.hiddenVote&&Array.isArray(E.choices)&&E.choices.length>0,I=P=>R?o(E.choices.filter(F=>F.approved===P).map(F=>F.playerId)):[],D=E.approve+E.reject;return{key:L,number:C+1,approved:E.approved,approve:E.approve,reject:E.reject,captain:s(E.captainId),width:D?Math.round(100*E.approve/D):0,team:E.approved&&h.length?[]:o(E.teamIds),visible:R,yes:I(!0),no:I(!1),open:R&&i===L}}).reverse();u.push({k:f,round:f,title:w,state:b,current:_,progress:A,team:h,captain:y,direct:x,required:S,threshold:M,rule:M===2?"两张失败牌才会失败":"一张失败牌即失败",teamLabel:p&&!m&&!x?"提名队员":"出发队员",missing:!!d&&!h.length,completed:!!d,failCards:d?.failCards??0,reports:T})}return{expedition:!0,round:t,items:u,won:c,lost:l.length-c,opened:i,heading:r.winner?"本局结束":r.phase==="assassination"?"终局 · 寻找梅林":""}}var tf={select:"组队",speech:"讨论",discussion:"讨论",vote:"投票",vote_result:"投票结果",mission:"任务",mission_result:"任务结果",assassination:"终局",speaking:"描述",round_result:"揭晓",brief:"确认底牌",turn:"行动",aim:"调整指向",keep:"选择装备",disclose:"公开底牌",duel:"对峙",settlement:"终局"},Vg=(e,t)=>e.players.findIndex(i=>i.id===t)+1;function Di(e,t){let i=Vg(e,t);return i?i+" 号 "+Ae(e.players[i-1].nickname):"桌友"}var wS=(e,t)=>t.map(i=>Di(e,i)).join("、");function Bg(e,t=null){let i=e.game;if(!i||i.gameType!=="avalon")return"";let r=i.phase==="select"&&Array.isArray(t);if(!r&&!["speech","vote","vote_result","mission","mission_result"].includes(i.phase))return"";let a=r?t:i.selectedIds;if(!a.length&&!r)return"";let n=Array.from({length:i.required},(s,o)=>{let l=a[o],c=Vg(e,l);return c?`<span class="crew-seat" title="${Di(e,l)}"><i>${c}</i><b>${Ae(e.players[c-1].nickname)}</b></span>`:'<span class="slot-empty" aria-label="待选">'+oe("plus",14)+"</span>"});return`<div class="crew" aria-label="${r?"正在选择":"本轮队伍"}" data-slots="${i.required}">
    ${n.join("")}${r&&a.length?re("clearTeam",oe("undo",15)+"重选","redo-pick",!1,'aria-label="重新选择队员"'):""}</div>`}function Hg(e){let t=e.game;if(!t)return"已有 "+e.players.length+" 人入座";let i=(r,a,n)=>r+" "+a+" / "+n;switch(t.phase){case"select":return Di(e,t.captainId)+" 选择 "+t.required+" 名队员";case"speech":case"discussion":return i("已发言",t.speechDoneCount,t.seats?.filter(r=>!r.out).length??e.players.length);case"vote":return i("已投票",t.voteSubmittedCount,t.aliveIds?.length||e.players.length);case"mission":return i("已出牌",t.missionSubmittedCount,t.required);case"speaking":return t.currentSpeakerId?Di(e,t.currentSpeakerId)+" 发言中":i("已发言",t.spokenCount,t.aliveIds.length);case"assassination":return"等待刺客指出梅林";case"vote_result":return t.lastVote.approved?"提名通过":"提名未通过";case"mission_result":return t.lastMission.success?"远征成功":"远征失败";case"round_result":return t.lastVote.tied?"最高票并列":Di(e,t.lastVote.eliminatedId)+" 出局";case"settlement":return Ai[t.winner]+"胜利";case"duel":return Di(e,t.duel.from)+" 与 "+Di(e,t.duel.to)+" 对峙";case"disclose":return"等待"+Di(e,t.keeperId)+"选择公开牌";case"keep":return"等待"+Di(e,t.keeperId)+"保留装备";case"turn":case"aim":return"轮到 "+Di(e,t.actorId);default:return tf[t.phase]||"正在进行"}}function Gc(e,t=0){return e?.gameType!=="avalon"?"":`<div class="rounds" role="group" aria-label="远征记录">${e.missionSizes.map((i,r)=>{let a=e.missionResults[r],n=a?a.success?"sunstone":"bloodstone":"quest",s=!e.winner&&e.phase!=="assassination"&&e.round===r+1,o=a?a.success?"good":"bad":s?"current":"",l="第 "+(r+1)+" 轮 · "+i+" 人"+(a?a.success?" · 成功":" · 失败":s?" · 本轮":"");return re("round",Ri(n,"icon")+"<b>"+(a?oe(a.success?"check":"close",14):i)+"</b>","stamp "+o,!1,`data-i="${r+1}" title="${l}" aria-label="查看${l}"${t?' aria-pressed="'+(t===r+1)+'"':s?' aria-current="step"':""}`)}).join("")}</div>`}function rf(e){if(!e)return"";let t=e.gameType==="cipher",i=`<span class="progress-title">第<b>${t?e.turn:e.round}</b>${t?"回合":"轮"}<em>${tf[e.phase]||"揭晓"}</em></span>`,r=e.gameType==="avalon"?Gc(e):`<div class="score">${t&&e.phase!=="brief"&&!e.duel?`<span>${e.direction===1?"顺":"逆"}时针 · 公池 ${e.supply} / ${e.capacity}</span>`:oe("people",16)+" 在场 "+(t?e.seats.filter(a=>!a.out).length:e.aliveIds.length)+" 人"}</div>`;return`<div class="timeline">${i}${r}</div>`}var Bc=(e,t,i="")=>`<div class="record ${i}"><b>${e}</b><p>${t}</p></div>`;function ef(e,t){let i=e.map(r=>r.n+" 号 "+Ae(r.name)).join("、");return`<div class="quest-people" aria-label="${t}　${i}">${e.map(r=>`<span title="${r.n} 号 ${Ae(r.name)}"><i>${r.n}</i><b>${Ae(r.name)}</b></span>`).join("")}</div>`}function TS(e){let t=`<span class="vote-count" aria-label="同意 ${e.approve}　反对 ${e.reject}"><span class="agree">同意 <b>${e.approve}</b></span><span class="oppose">反对 <b>${e.reject}</b></span></span>`,r=`<span class="totals">${`<span class="balance" aria-hidden="true"><i style="width:${e.width}%"></i></span>`}${t}</span>`,a=(n,s)=>s.length?`<div class="ballot-side"><small>${n}</small>${ef(s,n)}</div>`:"";return`<section class="vote-line">
    <div class="report-heading"><strong>提名 ${e.number}</strong>${e.captain?`<small>${e.captain} 号队长</small>`:""}<span class="verdict ${e.approved?"agree":"oppose"}">${e.approved?"通过":"否决"}</span></div>
    ${e.team.length?ef(e.team,"提名"):""}
    ${e.visible?`<details data-report="${e.key}"><summary>${r}<span class="fold-votes">票型 ${oe("down",13)}</span></summary>
    ${a("同意",e.yes)}${a("反对",e.no)}</details>`:`<div class="hidden-tally">${r}<small>隐藏投票</small></div>`}
  </section>`}function Gg(e,t){let i=Og(e,t);if(!i)return"";let r=a=>a.team.length?`<div class="quest-team"><small>${a.teamLabel}</small>${ef(a.team,"队员")}</div>`:a.missing?'<small class="roster-gap">这轮未留存出发名单</small>':"";return`<div class="sheet journal avalon quest-log">
    <div class="minor-heading">${oe("flag",16)} 阿瓦隆 · ${e.players.length} 人</div>
    <div class="quest-heading"><h2 id="dialog-title">远征记录</h2><div class="quest-score"><span class="agree">成功 <b>${i.won}</b></span><span class="oppose">失败 <b>${i.lost}</b></span></div></div>
    <div class="quest-nav">${re("log","全部","all-rounds",!1,'aria-pressed="'+!t+'"')}${Gc(e.game,t)}</div>
    ${!t&&i.heading?`<p class="end-caption">${i.heading}</p>`:""}
    ${i.items.map(a=>`<article class="quest-block ${a.state}">
      <div class="quest-title"><small>第 ${a.round} 轮</small><strong>${a.title}</strong>
        ${a.completed?`<span class="quest-fails">失败牌 <b>${a.failCards}</b> 张</span>`:`<small class="quest-live">${a.progress}</small>`}</div>
      <div class="quest-rule">${a.captain?a.captain+" 号队长 · ":""}${a.required} 人 · ${a.rule}${a.direct?" · 直接出发":""}</div>
      ${r(a)}${a.reports.map(TS).join("")}
    </article>`).join("")}
    ${re("close",e.game.winner?"回到结算":"回到桌面","secondary")}
  </div>`}function ES(e){let t=e.game;if(!t)return Bc("等待开桌",Hg(e),"live");let i=t.gameType,r=e.status==="settled"?"本局结束":(i==="cipher"?"第 "+t.turn+" 回合":"第 "+t.round+" 轮")+" · "+tf[t.phase],a=i==="avalon"&&t.selectedIds.length&&["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?"<br>队员　"+wS(e,t.selectedIds):"";return Bc(r,Hg(e)+a,"live")}function $c({room:e},t){return t?Gg(e,t):""}function Wc({room:e}){let t=e.game,i=e.settings.gameType,r=[];return t?.gameType==="avalon"?Gg(e,0):(t?.gameType==="cipher"?t.events.forEach(a=>r.push(Bc("第 "+a.turn+" 回合",Ae(a.text)))):t&&t.voteResults.forEach(a=>r.push(Bc(`第 ${a.round} 轮${a.ballot>1?" · 重投":""} · ${a.tied?"平票重投":Di(e,a.eliminatedId)+" 出局"+(a.eliminatedAlignment?" · "+Ai[a.eliminatedAlignment]:"")}`,a.tally.map(n=>Di(e,n.playerId)+"　"+n.count+" 票").join("<br>")))),`<div class="sheet journal ${i}"><h2 id="dialog-title">本局记录</h2><p>${It[i].name} · ${e.players.length} 人在座</p>
    ${ES(e)}${r.reverse().join("")}${re("close",t?.winner?"回到结算":"回到桌面","secondary")}</div>`)}var AS={9:[[50,13.5],[71,18],[90.5,40],[84,70],[62,86],[38,86],[16,70],[9.5,40],[29,18]],10:[[50,13.5],[71,18],[90.5,35],[90.5,65],[71,82],[50,86.5],[29,82],[9.5,65],[9.5,35],[29,18]]},RS={7:[[50,14],[75,18],[90,51],[67,84],[33,84],[10,51],[25,18]],8:[[50,14],[72,17],[90.5,50],[72,83],[50,86],[28,83],[9.5,50],[28,17]]};function af(e,t,i=!1){let r=i?RS[t]:AS[t];if(r)return r[e];let a=2*Math.PI*e/t;return[50+41*Math.sin(a),50-(i?37:38)*Math.cos(a)]}var Pn={chief:"探长",boss:"主谋",loyal:"忠诚",crooked:"变节"},Yr="ABC",CS={chief:"你是忠警首领。让同伴信任你，一起找出主谋。",boss:"你是黑警首领。隐藏身份，找出对面的探长。",officer:"保护探长。查出主谋，让主谋出局。",insider:"保护主谋。找出探长，让探长出局。"};function jc(e,t="spin"){return Bo.indexOf(e)<0?"":`<span aria-hidden="true" class="prop-art">${Ri(e,t)}</span>`}function nf(e,t=""){return`<span class="actor actor-avalon" data-art="${e.key}"><img class="figure" draggable="false" alt="${Ae(t)}" src="${e.painting}"></span>`}function sf(e){return`<span class="court-seal" aria-hidden="true">
    <img class="personal-seal" draggable="false" alt="" src="${e.seal}">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" focusable="false">
      <path d="M-7-48a48.5 48.5 0 0 0-41 41m0 14a48.5 48.5 0 0 0 41 41m14 0a48.5 48.5 0 0 0 41-41m0-14a48.5 48.5 0 0 0-41-41"/>
      <path fill="currentColor" stroke="none" d="M0-59l3 10-3 6-3-6zM0 59l3-10-3-6-3 6zM-55 0l6-2 4 2-4 2zM55 0l-6-2-4 2 4 2z"/>
    </svg>
  </span>`}function js(e,t,i=0){if(e==="avalon"){let a=oc[t.role];return a?`<span class="print" aria-hidden="true">${nf(a)}</span>
      <span class="crest-light" aria-hidden="true">${sf(a)}</span>`:""}if(e==="cipher"&&t.roleKey==="double")return'<span class="actor two-faces" aria-hidden="true">'+js("cipher",{roleKey:"chief"})+js("cipher",{roleKey:"boss"})+"</span>";if(e!=="cipher")return"";let r=Xr[t.roleKey]?.[0]??0;return`<span class="actor actor-${e}" aria-hidden="true" style="--x:${r%4*100/3}%;--y:${Math.floor(r/4)*100}%"></span>`}function $g(e){return'<span class="actor mask-art" aria-hidden="true" style="--x:'+e%4*100/3+"%;--y:"+Math.floor(e/4)*100+'%"></span>'}function Dn(e,t,i=!1){return`<span class="file-chip ${e||"unknown"}"><b>${Yr[t]}</b><span>${Pn[e]||"未公开"}</span>${e?"<small>"+(i?"明牌":"暗牌")+"</small>":""}</span>`}function qc(e){return e==="avalon"?"我的身份":e==="undercover"?"我的暗号":"我的档案"}var LS={avalon:["日蚀王庭","圆桌已经集结，你的誓言只属于自己。"],undercover:["假面之夜","记住你的暗号，别让其他人看到。"],cipher:["雾港警署","翻开档案，确认你真正效忠的一方。"]};function IS(e,t,i="reveal"){return`<div class="sheet secret ${t}">
    <div class="minor-heading">${oe("lock",15)} 仅你可见</div>
    <button type="button" data-act="${i}" class="sealed card-back" aria-label="轻触卡背翻开">
      <span class="foil"></span>${Oo()}<span class="token">${oe({avalon:"shield",undercover:"mask",cipher:"spy"}[t],44)}</span>
      <span class="back-setting">${LS[t][0]}</span>
      <strong id="dialog-title">${e}</strong>
      <small>请避开他人视线</small>
      <span class="back-crown" aria-hidden="true">${oe("star",14)}${oe("star",22)}${oe("star",14)}</span>
    </button>
    ${re(i,oe("eye",18)+"翻开查看","primary")}
    <small class="peek-hint">回桌后长按「${e}」速览，松手即藏。</small>
  </div>`}function PS(e,t,i){let r=e.room.game.seats.find(s=>s.id===e.me),a=!!e.privateView.actions.lock;return`<div class="file-row">${[...t].map((s,o)=>{let l=e.privateView.files[Number(s)],c=r.face[Number(s)],u=Dn(l,o,c);return a?re("sortFile",u,i===o?"lifting":"",!1,`aria-label="交换 ${Yr[o]} ${Pn[l]}" data-i="${o}" aria-pressed="${i===o}"`):u}).join("")}</div>
    ${a?"<small>"+(i==null?"可点两张牌互换位置，确认后锁定。":"再点一张牌，与 "+Yr[i]+" 交换。")+"</small>":""}`}function or(e,t,i="012",r=null){let{room:a,privateView:n}=e,s=a.settings.gameType,o=a.game;if(!t)return IS(qc(s),s);let l=a.players.findIndex(h=>h.id===e.me);if(s==="undercover")return`<div class="sheet secret faceup undercover word-card">
    <div class="code-window">
      <span class="confidential">${oe("lock",14)}仅你可见</span>
      <span class="code-label">你的暗号</span>
      <h2 id="dialog-title" class="code-word">${Ae(n.word)}</h2>
      <span class="code-rule" aria-hidden="true"></span>
    </div>
    <div class="role-copy"><p>描述一个特征，别直接说出暗号。</p><small>你也可能是卧底。</small></div>
    ${re("close",oe("lock",18)+"收起，回到桌面","primary")}
  </div>`;let c=s==="avalon",u=s==="cipher",f=n.role,d=c?n.alignment+"阵营":Ai[n.alignment]+"阵营",_="";c?_=`<p class="calling">${Ae(n.summary)}</p><div class="knowledge">
      <b>${Ae(n.knowledgeTitle)}</b>
      ${n.knowledgePlayers.length?`<div class="knows">${n.knowledgePlayers.map(h=>`<span><em>${h.seatNumber}</em> ${Ae(h.nickname)}</span>`).join("")}</div>`:""}
      <small>${Ae(n.caveat)}</small></div>`:_=`<p>${CS[n.roleKey]||""}</p>${PS(e,i,r)}
      ${n.hand.length?`<div class="gear-line">${jc(n.hand[0].id,"icon")}<span><b>${Ae(n.hand[0].title)}</b> · ${Ae(n.hand[0].effect)}</span></div>`:""}`;let v=n.canAssassinate&&a.settings.earlyAssassin&&["select","speech","vote"].includes(o.phase),m=u&&n.actions.lock,p=c?n.alignment==="邪恶":u&&n.alignment==="crooked";return`<div class="sheet secret faceup ${s} ${p?"enemy":""}">
    <div class="role-window">
      ${of(s,n,l)}
      <div class="role-overlay" aria-hidden="true"></div><span class="foil"></span>${Oo()}
      <span class="confidential" title="离开窗口或 30 秒无操作时自动收起">${oe("lock",14)}仅你可见</span>
      <div class="role-live"><span class="affiliation">${d}</span><h2 id="dialog-title">${Ae(f)}</h2></div>
    </div>
    <div class="role-copy">${_}</div>
    ${re(m?"lock":"close",oe("lock",18)+(m?"确认底牌，入场":"收起，回到桌面"),"primary")}
    ${v?re("early","提前刺杀","danger"):""}
  </div>`}function of(e,t,i){let r=ud(e,t,i),a=js(e,t,i);return r?`${e==="avalon"?a:`<div class="print">${a}</div>`}
    <div class="figure-display">${Ri(r,"spin",-.32)}</div>
    <div class="face-controls">
      ${re("togglePrint",oe("photo",15)+"<span>原画</span>","print-toggle",!1,'aria-label="查看原画" aria-pressed="false"')}</div>`:a}function Wg(e,t,i,r){if(e==="undercover")return'<span class="final-portrait public-face">'+pi(r)+"</span>";let a=ud(e,t,i);return`<span class="final-portrait ${e}">${a?Ri(a,"token",-.19):js(e,t,i)}</span>`}var Xc={inspect:"调查",draw:"领装备",take:"拿枪牌",aim:"确认指向",fire:"发起对峙",showFile:"公开底牌",gear:"使用装备",withdraw:"撤回",pass:"不干预",vouch:"为他担保",keep:"保留装备"},Zc=(e,t)=>Ae(e.room.players.find(i=>i.id===t)?.nickname||"桌友"),Ya=(e,t)=>e.room.players.findIndex(i=>i.id===t)+1,wa=(e,t)=>Ya(e,t)+" 号 · "+Zc(e,t),Sa=(e,t,i="secondary",r="")=>{let a={inspect:"lens",draw:"chest",take:"mark",fire:"mark",vouch:"witness"}[e];return re("move",(a?Ri(a,"icon"):r?oe(r,17):"")+(t||Xc[e]),i,!1,'data-command="'+e+'"')},ji=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),jg=e=>`<div class="ack">${oe("check",16)}${e}</div>`,DS=e=>Math.max(0,Math.ceil((e.until-Date.now())/1e3)),XA=Object.fromEntries(zs.map(e=>[e.id,e.title]));function US(e,t,i){if(i.actions.gear)return"使用装备";let r=i.hand[0]?.id;if(r==="coffee"){if(e.nextId)return"已有下一位行动者";if(t===e.actorId)return"等其他人行动时使用"}return r==="taser"?e.actorId!==t?"限自己的行动阶段":e.seats.find(a=>a.id===t)?.markId?"已有枪牌，不能接手":"暂无可接手的枪牌":r==="bag"&&e.phase==="turn"?"需要两位其他在场玩家和一件装备":"暂无合适时机或目标"}function qg(e,t){let{room:i,privateView:r,me:a}=e,n=i.game,s=r.actions,o=t.mode&&s[t.mode];if(!r.alive)return ji("你已出局","留在桌边旁观，阵营获胜时你也能赢。");if(o&&o.some(d=>d.targetId)){let d={bag:"先点装备持有人，再选接收人。",taser:"先选一位持枪牌的玩家，再选新指向。",serum:"点选一人，由该玩家自行选牌公开。",polygraph:"选一位互查对象。结果只记入双方的私人笔记。"},_={inspect:"选一名玩家，私下查看一张暗牌。",take:o.some(v=>v.own!=null)?"点选亮起的座位，再选一张自己的牌公开。":"全部底牌已公开，选择一名在场玩家。",aim:"选新目标，确认前保持原指向。",gear:d[r.hand[0]?.id]||r.hand[0]?.effect};return ji(t.mode==="gear"?r.hand[0].title:t.mode==="take"?"枪牌要指向谁？":t.mode==="aim"?"改指哪一位？":Xc[t.mode]+" · 点选玩家",_[t.mode],re("cancelMove","取消选择","secondary"),"select-agent")}if(n.phase==="brief")return s.lock?ji("确认你的秘密身份","每人三张底牌，只有你能看到自己的完整档案。",re("private","查看档案","primary")):ji("等待其他人入场","向桌友隐藏你的身份，开局后不要展示自己的屏幕。",jg("已就绪"));let l=n.seats.find(d=>d.id===a);if(n.phase==="duel"){let d=n.duel,_=wa(e,d.to);if(s.withdraw)return ji("与"+_+"对峙","全员表态或时间到立即结算。此前可以撤回。",Sa("withdraw"));if(!s.pass)return ji("等待对峙结果","所有人表态或时间到，立即结算。",jg("已表态"));let v=s.gear?re("equipment","用装备","secondary"):"",m=s.vouch?"亮一张暗牌可以救下对方。每人仅能担保一次。":s.gear?"你有可以介入的装备，可先查看再决定。":d.to===a&&!l.protected?"可向桌友求援。全员表态或时间到立即结算。":"如果没有人干预，目标将亮出全部底牌。";return ji(d.to===a?"你正被指认":"是否保护"+_+"？",m,Sa("pass")+v+(s.vouch?Sa("vouch","替人担保","primary"):""))}if(n.phase==="disclose")return s.showFile?ji("吐真剂 · 轮到你亮牌","自行选择一张暗牌，确认后全桌可见。",Sa("showFile","选择公开的牌","primary","eye")):ji("等待"+wa(e,n.keeperId)+"亮牌","选牌公开后，继续当前回合。");if(n.phase==="keep")return s.keep?ji("两件装备只留一件","选好之前，其他行动暂时暂停。",re("equipment","选择保留","primary")):ji("等待"+Zc(e,n.keeperId)+"挑选装备","每人只能保留一件。");if(n.phase==="aim")return s.aim?ji("要更换指向吗？","当前指向 "+wa(e,l.markId),Sa("aim","更换目标")+re("sameAim","保持指向","primary")):ji("等待"+Zc(e,n.actorId)+"确认指向","确认后轮到下一位。");if(n.actorId!==a)return ji(wa(e,n.actorId)+" 行动中",l.markId?"你正指向 "+Ya(e,l.markId)+" 号。":"等待对方行动，可查看档案或装备。");let c=(s.inspect?Sa("inspect",null,"primary","glass"):"")+(s.draw?Sa("draw",null,"secondary","case"):"")+(s.take?Sa("take",null,"secondary","focus"):"")+(s.fire?Sa("fire","对峙 "+Ya(e,l.markId)+" 号","danger","focus"):""),u=Sn(n,a).filter(d=>d.incoming),f=n.borrowed?"已用电击器，本回合不能发起对峙。":u.length?u.map(d=>d.from).join("、")+" 号正指向你。":l.markId?"你正指向 "+Ya(e,l.markId)+" 号，调查或领装备后可以改指。":n.supply?"选一项行动。调查结果仅你可见。":"枪牌已领完，可以调查或领装备。";return ji("轮到你行动",f,c+(s.discuss?re("discuss","讨论","secondary"):""))}function Xg(e,t){if(e.phase==="duel"){let i=e.duel;return`<span>${i.passed.length} / ${e.seats.filter(r=>!r.out).length-1} 已表态</span><strong class="versus">${Ya(t,i.from)}号 <em>对峙</em> ${Ya(t,i.to)}号</strong>
      <span class="timer" data-until="${i.until}">${t.privateView?.remainingMs==null?DS(i):Math.ceil(t.privateView.remainingMs/1e3)} 秒</span>`}return e.phase==="brief"?`<span>档案确认</span><strong>${e.seats.filter(i=>i.locked).length} / ${e.seats.length}</strong><span>等待入场</span>`:`<span>${e.direction===1?"顺时针":"逆时针"} · 枪牌</span>
    <div class="pool">${Array.from({length:e.capacity},(i,r)=>`<i class="${r<e.supply?"available":""}">${oe("focus",17)}</i>`).join("")}</div>
    <span aria-label="公池剩余 ${e.supply} 枚，共 ${e.capacity} 枚">${e.supply} / ${e.capacity}</span>`}function Zg(e,t,i){let r=t.seats.find(c=>c.id===e.id);if(r.out)return{out:!0,tag:"出局"};let a=(t.keeperId||t.actorId)===e.id,n=t.phase==="brief"?r.locked?"已就绪":"":t.duel?.to===e.id?"被指认":a?t.phase==="keep"?"选装备":t.phase==="disclose"?"选明牌":"行动中":t.nextId===e.id?"下一位":r.wounded?"受伤":"",s=Sn(t,i.me),o=s.find(c=>c.from===Ya(i,e.id)),l=s.filter(c=>c.to===Ya(i,e.id));return{active:a,tag:n,mark:o?.to||0,incoming:l.map(c=>c.from),wounded:r.wounded,threatened:t.duel?.to===e.id}}function Yg(e,t){let i=e.seats.find(a=>a.id===t),r={chief:"探",boss:"主",loyal:"忠",crooked:"变"};return`<span class="strips" aria-label="公开底牌">${i.face.map((a,n)=>`<i class="${a||""}" title="${Yr[n]} ${Pn[a]||"未公开"}">${r[a]||Yr[n]}</i>`).join("")}</span>`}function Kg(e,t){let i=Sn(e,t);if(!i.length)return"";let r=i.map((a,n)=>`<span class="route-pair${n===0?" focus-route":""}${a.live?" showdown":a.mine?" own":a.incoming?" incoming":""}" aria-label="${a.label}"><b>${a.from}</b><i>→</i><b>${a.to}</b></span>`).join("");return`<div class="marker-ledger" role="group" aria-label="枪牌指向"><strong>${e.duel?"对峙中":"枪牌指向"}</strong>${r}</div>`}var zS=(e,t)=>e.privateView.actions[t]||[],lf=(e,t,i,r,a,n=!1)=>re(e,r,"slot-option"+(a?" chosen":""),n,`data-key="${t}" data-i="${i}" aria-pressed="${a}"`),NS=(e,t,i)=>`<p class="pick-title">${t[0]?.item==="veil"?"选一张自己的普通明牌":"选一张自己的暗牌"}</p><div class="file-row">${e.privateView.files.map((r,a)=>lf("pickFile","own",a,Dn(r,a,!!e.room.game.seats.find(n=>n.id===e.me).face[a]),i===a,!t.some(n=>n.own===a))).join("")}</div>`,kS={showFile:"吐真剂生效，请选择一张自己的暗牌公开。",inspect:"查验结果仅你可见，自动存进私人笔记。",draw:"如手中已有装备，抽完后必须二选一。",take:"此时只建立指向。下次轮到你时才能发起对峙。",fire:"其他人可以在 24 秒内表态。你可以在结算前撤回。",vouch:"消耗本局唯一的担保机会，保护对方并结束本次对峙。",aim:"确认后本回合结束。",withdraw:"回收枪牌，结束本次对峙。"};function Yc(e,t){let{mode:i,player:r,slot:a,own:n}=t,s=i==="gear",o=zS(e,i).filter(A=>!A.targetId||A.targetId===r),l=e.room.players[t.recipient]?.id,c=o.find(A=>(A.slot==null||A.slot===a)&&(A.own==null||A.own===n)&&(!A.recipientId||A.recipientId===l)),u=e.room.players.flatMap((A,T)=>o.some(E=>E.recipientId===A.id)?[{i:T,n:T+1,name:A.nickname}]:[]),f=o[0]?.item==="taser"?"接手后指向谁？":"转交给谁？",d=u.length?`<p class="pick-title">${f}</p>
    <div class="recipient-row">${u.map(A=>lf("pickFile","recipient",A.i,"<b>"+A.n+"</b> <span>"+Ae(A.name)+"</span>",t.recipient===A.i)).join("")}</div>`:"",_=r&&e.room.game.seats.find(A=>A.id===r),v=o.some(A=>A.own!=null),m=o.some(A=>A.slot!=null),p=v&&["vouch","draw","take","showFile"].includes(i),h=p0(e.room.game,e.me,i,r),y=h?`<div class="proposed-target"><small>${h.caption} · 确认后生效</small><strong>${h.from} 号　→　${h.to} 号</strong><span>${Zc(e,r)}</span></div>`:_?`<div class="suspect-line">${pi(e.room.players.find(A=>A.id===r).avatar)}<span>${wa(e,r)}</span></div>`:"",x=s?e.privateView.hand[0].effect:kS[i]||"",S=s?e.privateView.hand[0].title:Xc[i],M=m?`<p class="pick-title">点选对方一张暗牌</p>
    <div class="file-row">${_.face.map((A,T)=>{let E=e.privateView.notes.find(R=>R.targetId===r&&R.slot===T),C=E?E.value:A,L=`<span class="file-chip ${C||"unknown"}"><b>${Yr[T]}</b><span>${Pn[C]||"未查验"}</span>
        <small>${A?"公开":E?"你查过":"暗牌"}</small></span>`;return lf("pickFile","slot",T,L,T===a,!o.some(R=>R.slot===T))}).join("")}</div>`:"",b=p?"确认后全桌将看见"+(n==null?"你选的底牌":" "+Yr[n]+"「"+Pn[e.privateView.files[n]]+"」")+"。":"";return{html:`<div class="sheet action-sheet cipher">
    <div class="minor-heading">${oe("lock",15)} 仅你可见</div>
    <h2 id="dialog-title">${S}</h2>${s&&!m&&!v&&!u.length?'<div class="confirm-gear">'+jc(e.privateView.hand[0].id)+"</div>":""}<p>${x}</p>${y}${d}${M}
    ${v?NS(e,o,n):""}
    ${b?`<p class="alert-cost">${oe("eye",17)} <span data-cost>${b}</span></p>`:""}
    ${re("commit",h?h.confirm:"确认"+(s?"使用":Xc[i]),i==="fire"?"danger":"primary",!c)}
    ${re("cancelMove","取消","secondary")}</div>`,ready:c,plan:h,message:b,recipients:u,routeTitle:f}}function Jo(e,t=!1){let i=e.privateView,r=!!i.actions.keep,a=r?"二选一，未保留的装备放回牌库底。":"装备不占一次常规行动。用完即交回牌库。";return`<div class="sheet gear-sheet cipher">
    <div class="minor-heading">${oe("case",16)} 仅你可见</div>
    <h2 id="dialog-title">${r?"选择保留一件":"我的装备"}</h2>
    <p>${i.hand.length?a:"手中没有装备。轮到你时，可以选择领装备。"}</p>
    <div class="kit-list ${r?"two":""}">${i.hand.map((n,s)=>`<div class="${t&&s===i.hand.length-1?"just-drawn":""}">
      ${r?`<span class="kit-label">${s?e.room.game.received?"新收到":"新抽到":"原有"}</span>`:""}
      ${jc(n.id)}<h3>${Ae(n.title)}</h3><small>${Ae(n.when)}</small><p>${Ae(n.effect)}</p>
      ${r?re("keep","保留"+n.title,"primary",!1,`data-id="${n.id}"`):re("move",US(e.room.game,e.me,i),"primary",!i.actions.gear,'data-command="gear"')}
    </div>`).join("")}</div></div>`}function Jg(e,t){let r=(e.room.game.seats.find(n=>n.id===t)?.face||[]).map((n,s)=>n||e.privateView.notes.find(o=>o.targetId===t&&o.slot===s)?.value),a=zo(r);return a==="blocked"?"三张已核对 · 确认黑警阵营":a==="clear"?"三张已核对 · 未发现黑警":"线索不足，暂不能确认阵营"}function Kc(e){return`<div class="sheet cipher"><div class="minor-heading">${oe("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">查验笔记</h2>
    <p>只保留仍有效的线索。换牌、改签、重排或公开后，旧线索会移除。</p>
    ${e.privateView.notes.map((t,i,r)=>`<div class="record note-row"><div><b>${wa(e,t.targetId)}</b>
      ${r.findIndex(a=>a.targetId===t.targetId)===i?"<small>"+Jg(e,t.targetId)+"</small>":""}
      <small>第 ${t.turn} 回合 · ${Yr[t.slot]} 位</small></div>
      <strong class="label-${t.value}">${Pn[t.value]}</strong></div>`).join("")||"<p>还没有线索。选「调查」后，点一位玩家。</p>"}
    ${re("close","收好笔记","secondary")}</div>`}function Qg(e,t){return`<div class="sheet cipher find"><div class="minor-heading">${oe("lock",16)} 已记入私人笔记</div>
    <h2 id="dialog-title">查验结果</h2><p>${wa(e,t.targetId)} 的 ${Yr[t.slot]} 位</p>
    <div class="evidence-card slot-${t.slot}">${Dn(t.value,t.slot)}<i class="scan-line" aria-hidden="true"></i></div>
    <p>${Jg(e,t.targetId)}。请勿展示屏幕。</p>
    ${re("close","收起情报","primary")}</div>`}function e2(e,t){let i=e.room.game.seats.find(a=>a.id===t),r=e.privateView.actions.inspect?.some(a=>a.targetId===t);return`<div class="sheet cipher">
    <div class="guest-object suspect">${Ri(_i(e.room.players.find(a=>a.id===t).avatar).model,"spin",-.29)}</div>
    <h2 id="dialog-title">${wa(e,t)}</h2>
    <p>${i.out?"已出局":i.wounded?"首领受伤":"在场"}　·　${i.markId?"枪牌指向 "+wa(e,g.duel?.from===i.id?g.duel.to:i.markId):"没有枪牌"}</p>
    <div class="file-row">${i.face.map((a,n)=>Dn(a,n,!!a)).join("")}</div>
    <p>${i.vouched?"已经替人担保":"尚未担保"}　·　${i.protected?"已被担保过":"未被担保"}</p>
    ${r?re("checkSeat","调查该玩家","primary",!1,'data-id="'+t+'"'):re("close","回到桌边","secondary")}</div>`}function t2(){return`<div class="sheet cipher">
    <div class="minor-heading">${oe("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">继续选择装备</h2>
    <p>你有两件装备待取舍。避开他人视线，再打开装备箱。</p>
    ${re("equipment",oe("case",18)+"挑选装备","primary")}
  </div>`}var FS=(e,t)=>Ae(e.players.find(i=>i.id===t)?.nickname||"桌友"),OS=(e,t)=>t.map(i=>Di(e,i)).join("、"),Qi=(e,t,i="primary",r=!1)=>{let a={success:"sunstone",sabotage:"bloodstone",approve:"approve",reject:"reject",team:"quest",vote:"ballot"}[e];return re(e,(a?Ri(a,"icon"):"")+t,i,r)},yi=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),cf=e=>`<div class="ack">${oe("check",17)} ${e}</div>`;function HS(e,t){let{room:i}=e,r=i.game,a=t.free?Pi.free:t.can?Pi.turn:Di(i,r.currentSpeakerId)+" 发言",n=(t.finish?Qi("endTalk",Pi.end,"secondary"):"")+(t.can?Qi("speak",Pi.done):t.undo?Qi("undoSpeech",Pi.undo,"secondary"):"");return yi(a,t.detail,n,"discussion")}var VS=e=>Qi("target","确认刺杀","danger",!e),Ta=e=>e.room.players.find(t=>t.id===e.me);function BS({room:e,privateView:t,me:i},r){let a=e.game,n=o=>Di(e,o),s=r.players;if(r.early||a.phase==="assassination")return t.canAssassinate?yi("谁是梅林？",s[0]?"已选 "+n(s[0])+" · "+Pi.again:"点选一位玩家。猜错则好人立即获胜。",(r.early?Qi("cancelEarly","取消","secondary"):"")+VS(s.length),"target"):yi("刺客正在寻找梅林","等待刺杀结果，猜错则好人获胜。");switch(a.phase){case"select":return i===a.captainId?yi("选出 "+a.required+" 名远征队员",s.length?Pi.again:a.forceNext?"本次无需投票，发言后直接出发":"你是队长，也可以选自己。",Qi("team","确认队伍","primary",s.length!==a.required),"team"):yi("队长正在选人",n(a.captainId)+" 要选出 "+a.required+" 名队员");case"vote":{if(t.voted)return yi("等待其他人投票","已投票 "+a.voteSubmittedCount+" / "+e.players.length,cf(Pi.voted));let o=typeof r.approved=="boolean",l=(c,u)=>re(c?"approve":"reject",u,"secondary ballot-option"+(r.approved===c?" marked":""),!1,'aria-pressed="'+(r.approved===c)+'"');return yi("同意这支队伍吗？",o?Pi.again:(e.settings.hiddenVote?"匿名投票":"结束后公开票型")+"，"+(Math.floor(e.players.length/2)+1)+" 票同意即通过。",l(!1,"反对")+l(!0,"同意")+re("submitVote",Pi.vote,"primary",!o),"team-ballot")}case"vote_result":return yi(a.lastVote.approved?"提名通过":"提名未通过",`${a.lastVote.approve} 票同意 · ${a.lastVote.reject} 票反对`,"","result");case"mission":{let o=a.threshold===2?"本轮需要两张失败牌才失败。":"一张失败牌即可使任务失败。";return a.selectedIds.includes(i)?yi(t.missionSubmitted?"任务执行中":"秘密选择任务牌",o+"不公开出牌人。",t.missionSubmitted?cf("已提交任务牌"):(t.canFailMission?Qi("sabotage","失败","danger"):"")+Qi("success","成功")):yi("等待任务队员","你不在队伍中。"+o)}case"mission_result":return yi(a.lastMission.success?"任务成功":"任务失败",`失败牌 ${a.lastMission.failCards} 张 · 已成功 ${a.successCount} 次`,"","result")}return yi("正在入席","等待开局")}function GS({room:e,privateView:t,me:i},r){let a=e.game;if(a.phase==="vote"){if(!t.alive)return yi("等待在场玩家投票","你已出局，本轮仅可旁观。");if(t.voted)return yi("等待其他人投票","已投票 "+a.voteSubmittedCount+" / "+a.aliveIds.length,cf(Pi.voted));let s=r.players[0];return yi(a.ballot>1?"平票重投":"投给谁？",s?"已选 "+Di(e,s)+" · "+Pi.again:a.ballot>1?"只能投给 "+a.eligibleVoteIds.map(o=>e.players.findIndex(l=>l.id===o)+1).join("、")+" 号":"点选一名在场玩家，不能投给自己。",Qi("vote",a.ballot>1?Pi.revote:Pi.vote,"primary",!s),"vote")}let n=a.lastVote;return n.tied?yi("最高票并列",OS(e,n.tiedIds)+" 进入重投","","result"):{...yi(n.eliminatedAlignment==="undercover"?"抓到卧底":"未抓到卧底",FS(e,n.eliminatedId)+" 出局，继续下一轮。","","result"),finding:n.eliminatedAlignment==="undercover"?"caught":"miss"}}var $S=(e,t)=>`<canvas data-landmark="${t}" data-realm="${e}" class="living-scene" aria-hidden="true"></canvas>`;function WS(e,t,i){let{room:r,me:a}=e,n=r.game,s=!n,o=s?r.capacity:r.players.length,l=n&&r.settings.gameType==="cipher",c=Array.from({length:o},(u,f)=>{let[d,_]=af(f,o,l),v=`style="left:${d}%;top:${_}%"`,m=r.players[f];if(!m)return re("invite",'<span class="seat-face">'+(f+1)+"</span>空位","seat vacant",!1,v+' aria-label="'+(f+1)+' 号空位，邀请朋友"');let p=l?Zg(m,n,e):null,h=m.id===a,y=p?.out||n?.aliveIds&&!n.aliveIds.includes(m.id),x=y&&!l?Ai[n?.eliminated?.find(Q=>Q.playerId===m.id)?.alignment]:"",S=m.id===n?.currentSpeakerId,M=m.id===n?.captainId&&n.phase!=="assassination",b=["vote","team","target"].includes(i.type),w=b&&t.players.includes(m.id),A=l&&t.mode&&e.privateView.actions[t.mode]?.some(Q=>Q.targetId===m.id),T=n?.selectedIds?.includes(m.id)&&n.phase!=="select"&&!t.early&&n.phase!=="assassination",E=n?.phase==="vote"&&n.ballot>1&&n.eligibleVoteIds?.includes(m.id),C=l?!t.mode||A:i.type==="team"||i.type==="vote"&&!h&&n.eligibleVoteIds.includes(m.id)||i.type==="target"&&!h,L=l?p.tag:s?m.isHost?"房主":m.ready?"已准备":"未准备":y?x||"已出局":M?"队长":S?"发言中":E?"候选":"",R=!s&&!l&&!b&&!C,I=l?(p.mark?" · 指向"+p.mark+"号":"")+(p.incoming?.length?" · 被"+p.incoming.join("、")+"号指向":""):"",D=f+1+"号 "+Ae(m.nickname)+I+(h?"（我）":"")+(L?" · "+L:"")+(x?" · 已出局":"")+(T?" · 队员":""),P=s&&Ta(e).isHost&&m.bot,F='<i data-piece="'+_i(m.avatar).model+'"></i>',V=`<span class="seat-status">
        ${L?`<span class="seat-tag">${L}</span>`:""}
        ${w||T?'<span class="seat-mark" aria-hidden="true">'+oe("check",14)+"</span>":""}
        ${p?.wounded&&L!=="受伤"?'<span class="wound" aria-label="受伤">伤</span>':""}
        ${P?'<span class="remove-mark">'+oe("close",14)+"</span>":""}
      </span>
      <span class="seat-face">${F}</span>
      ${l?Yg(n,m.id):""}
      <span class="seat-caption"><span class="seat-number" aria-hidden="true">${f+1}</span><b>${Ae(m.nickname)}</b>${h?"<em>我</em>":""}</span>`,j=`seat ${p?.mark?"holder":""} ${C&&b?"selectable":""} ${p?.active?"acting":""} ${p?.incoming?.length?"has-incoming":""} ${p?.threatened?"threatened":""} ${A?"eligible":""} ${w||T?"picked":""} ${y?"out":""} ${S?"speaking":""} ${h?"mine":""} ${E?"candidate":""}`;return C||P||R?re(P?"removeBot":R?"guestInfo":"seat",V,j,!1,v+` data-id="${m.id}"${b?' aria-pressed="'+w+'"':""} aria-label="${P?"移除":R?"查看棋子 ":l&&!t.mode?"查看":w?"取消选择":"选择"}${D}"`):`<div class="${j}" ${v} title="${D}${m.bot?" · 虚拟桌友":""}">${V}</div>`});return`<div class="scene-keys" data-board="${r.settings.gameType}" aria-label="玩家座位">${c.join("")}</div>`}function jS(e){let{room:t}=e,i=Ta(e),a=(t.settings.undercoverCount===2?7:It[t.settings.gameType].min)-t.players.length,n=t.players.filter(s=>!s.ready).length;return i.isHost?yi(a>0?"还差 "+a+" 人可以开局":n?"还差 "+n+" 人准备":"全员就绪",t.settings.undercoverCount===2&&a>0?"双卧底至少需要 7 人。可以添加虚拟桌友。":"分享房间号，或添加虚拟桌友。点击虚拟桌友可以移除。",(t.players.length<t.capacity?Qi("addBot",oe("plus",17)+"虚拟桌友","secondary"):"")+Qi("start","开始对局","primary",a>0||!!n)):yi("等待房主开局",i.ready?"你已准备好，可以和桌友聊聊天。":"准备好后请点下方按钮。",Qi("ready",i.ready?"取消准备":"准备",i.ready?"secondary":"primary"))}function Qo(e,t){if(e.room.status==="waiting")return jS(e);let i=Ws(e);return i?HS(e,i):{avalon:BS,undercover:GS,cipher:qg}[e.room.settings.gameType](e,t)}function i2(e,t,i=null){if(i)return`<section class="stage final-moment">
    ${rf(e.room.game)}<div class="board-inner"></div>
    <div class="directive reveal"><div class="instruction" aria-live="polite"><h2 class="finding ${i.finding}">${i.title}</h2>
    <p>${Ae(i.detail)} · ${Jc(e).winner}</p></div>
    <div class="actions">${re("results",i.label,"primary")}</div></div>
  </section>`;if(e.room.status==="settled")return ZS(e);let{room:r}=e,a=r.game,n=r.settings.gameType,s=!a,o=Qo(e,t),l=`<div class="invite"><small>${r.settings.speechMode==="free"?"自由发言":r.settings.speechMode==="ordered"?"依次发言":"房间号"}</small>${re("copy",e.code+oe("copy",18),"room-code",!1,'aria-label="复制房间号 '+e.code+'"')}${re("invite","邀请","invite-friends")}</div>`,c=r.players.find(_=>_.disconnected&&!_.bot&&_.id!==e.me&&(Ta(e).isHost||_.isHost)),u=c?re("replacePrompt",Ae(c.nickname)+" 已离线 · "+(s?"移出座位":"交给虚拟桌友")+oe("right",14),"absent",!1,'data-id="'+c.id+'"'):"",f=n==="cipher"&&a?.events?.at(-1),d=n==="cipher"&&a?Kg(a,e.me):"";return`<section class="stage ${a?"":"waiting"} ${a?.phase==="duel"?"showdown":""} ${o.buttons&&!o.buttons.startsWith("<div")?"new-turn":""}">
    ${u}
    ${a?rf(a):l}${a?.duel?'<div class="scene-clock">'+Xg(a,e)+"</div>":""}${a?.duel?'<div class="deadline-line" aria-hidden="true"></div>':""}
    <div class="board-inner">${WS(e,t,o)}</div>
    ${d||(f?`<button class="radio-log" data-act="log">${oe("history",15)} <span>${Ae(f.text)}</span> ${oe("right",14)}</button>`:"")}
    <div class="directive ${o.type==="result"?"reveal":""}">
      <div class="instruction" aria-live="polite"><h2${o.finding?' class="finding '+o.finding+'"':""}>${o.title}</h2>${t.early?"":Bg(r,o.type==="team"?t.players:null)}<p>${o.detail}</p></div>
      <div class="actions">${o.buttons||'<div class="pending"><i></i><i></i><i></i></div>'}</div>
    </div>
  </section>`}function r2(e,t){let i=e.room.settings.gameType,r=It[i],a=(n,s,o)=>re(n,oe(s,18)+"<span>"+o+"</span>","tool labeled",!1,'aria-label="'+o+'" title="'+o+'"');return`<div class="parlor scene-room ${i}">
    <div class="world-stage" aria-hidden="true"></div>
    <header class="table-bar"><div>${An("exit","back","离开房间")}<h1>${r.name}</h1>
      <span class="table-id">${re("copy",oe("ticket",17)+e.code,"inline",!1,'title="复制房间号"')}</span></div>
      <nav>${re("camera",oe("cube",18),"tool scene-camera",!1,'aria-label="固定视角" title="固定视角" aria-pressed="false"')}${Hc(t)}${i==="cipher"&&e.room.status==="playing"?a("notes","dossier","查验笔记"):""}${a("rules","book","玩法说明")}${a("log","history","本局记录")}${re("discussion",oe("chat"),"tool mobile-chat",!1,'aria-label="查看讨论"')}</nav>
    </header>
    <main class="table-layout">
      <div class="play-surface"><div class="scenery" aria-hidden="true"></div><div id="game-area"></div></div>
      <aside class="sidebar">
        <div id="personal"></div>
        <button class="chat-shade" data-act="dismiss-chat" tabindex="-1" aria-label="回到牌桌"></button>
        <section class="conversation" aria-label="同桌讨论" tabindex="-1"><header><strong>${oe("chat",18)} 同桌讨论</strong><small id="roster"></small>${An("dismiss-chat","close","收起讨论")}</header>
          <button class="chat-context" type="button" data-act="dismiss-chat" hidden></button>
          <div id="messages" tabindex="0" role="log" aria-label="桌友消息"></div>
          <form id="talk"><input name="message" maxlength="100" placeholder="说点什么…" autocomplete="off" aria-label="讨论消息">
          <button aria-label="发送消息">${oe("send",18)}</button></form>
        </section>
        <button class="chat-preview" data-act="discussion"></button>
      </aside>
    </main>
  </div>`}function a2(e,t){let i=e.room.players.find(r=>r.id===t.playerId);return i?`<div class="message">${pi(i.avatar)}<div><small><em>${e.room.players.indexOf(i)+1}</em> ${Ae(i.nickname)}${i.id===e.me?" · 我":i.bot?" · 虚拟桌友":""}</small><p>${Ae(t.text)}</p></div></div>`:""}function Jc(e){let t=e.room.game,i=t.gameType==="avalon"?t.missionResults.map(r=>r.success?"win":"loss"):[];return{winner:Ai[t.winner]+"胜利",trace:i,score:t.gameType==="avalon"?`任务 ${t.successCount} 成 ${t.failCount} 败`:t.gameType==="cipher"?`共 ${t.turn} 回合`:`共 ${t.round} 轮`}}function qS(e){return e.wordReveal?(e.lastVote?.eliminatedAlignment==="undercover"?"抓到卧底 · ":e.lastVote?.eliminatedAlignment==="civilian"?"未抓到卧底 · ":"")+"平民词「"+e.wordReveal.civilianWord+"」　卧底词「"+e.wordReveal.undercoverWord+"」":e.gameType!=="avalon"?e.winReason:e.failCount>=3?"三次远征失败，邪恶阵营获胜。":e.assassinationEarly?e.winner==="evil"?"刺客提前认出梅林，邪恶阵营获胜。":"刺客提前出手猜错了人，好人阵营获胜。":e.successCount>=3?e.winner==="evil"?"三次远征成功，刺客最终认出梅林，邪恶阵营翻盘。":"三次远征成功，刺客没能认出梅林。":e.winReason}function XS(e){if(!Ta(e).isHost)return"<small>等待房主开始下一局</small>";let t=e.room.players.length,i=e.room.settings.gameType,r=Object.entries(It).filter(([s])=>s!==i).map(([,s])=>s);if(r.some(s=>t>=s.min&&t<=s.max))return re("switch",oe("shuffle",16)+"换个游戏","inline");let a=Math.min(...r.map(s=>s.min)),n=Math.max(...r.map(s=>s.max));return'<small class="switch-limit">'+(t<a?"其他游戏至少需要 "+a+" 人。":"其他游戏最多支持 "+n+" 人。")+"可返回大厅调整人数。</small>"}function ZS(e){let t=e.room.game,{winner:i,score:r}=Jc(e),a=t.roleReveals.find(o=>o.playerId===e.me),n=a?(a.alignment===t.winner?"你赢了":"本局落败")+" · "+(a.role||Ai[a.alignment]):"",s=qS(t);return`<section class="finish">
    <div class="laurels">
      <div class="trophy">${$S(t.gameType,"ending")}</div>
      <div><span class="genre">${r}</span><h2>${i}</h2></div>
    </div>
    <div class="epilogue"><span>${Ae(n)}</span><p>${Ae(s)}</p></div>
    ${Gc(t)}
    <small class="cast-tip">${t.gameType==="undercover"?"点玩家":"点角色"}查看回顾 ${oe("right",14)}</small>
    <div class="cast" data-total="${t.roleReveals.length}">${t.roleReveals.map((o,l)=>{let c=e.room.players.find(d=>d.id===o.playerId),u=o.alignment===t.winner?'<i class="medal" aria-label="获胜">'+oe("crown",14)+"</i>":"",f=c.id===e.me?"我":Ae(c.nickname);return re("curtain",Wg(t.gameType,o,l,c.avatar)+u+"<b>"+f+"</b><small>"+Ae(o.role||Ai[o.alignment])+"</small>","cast-seat "+(o.alignment===t.winner?"won":"")+(c.id===e.me?" human":""),!1,`data-i="${l}" style="--rank:${l}" aria-label="查看${l+1}号 ${Ae(c.nickname)} ${Ae(o.role||Ai[o.alignment])} ${u?"获胜 ":""}的个人回顾"`)}).join("")}</div>
    <div class="actions">${Qi("home","返回大厅","secondary")}${Ta(e).isHost?Qi("rematch",oe("replay",17)+"再来一局"):""}</div>
    ${XS(e)}
  </section>`}function n2(e,t){let i=e.room.game,r=e.room.players.findIndex(o=>o.id===t);if(r<0||!i||e.room.status!=="playing")return"";let a=e.room.players[r],n=[];if(e.room.settings.gameType==="avalon")i.captainId===t&&n.push("本轮队长"),i.selectedIds?.includes(t)&&n.push("本轮队员");else if(i.currentSpeakerId===t&&n.push("发言中"),i.aliveIds&&!i.aliveIds.includes(t)){let o=i.eliminated?.find(l=>l.playerId===t);n.push(o?"第 "+o.round+" 轮出局 · "+Ai[o.alignment]:"已出局")}n.length||n.push("在场");let s=e.messages.filter(o=>o.playerId===t).at(-1);return`<div class="sheet public-guest ${e.room.settings.gameType}">
    <div class="minor-heading">${oe("people",15)} 公开棋子 · ${r+1} 号</div>
    <div class="guest-object">${Ri(_i(a.avatar).model,"spin",-.33)}</div>
    <h2 id="dialog-title">${Ae(a.nickname)}</h2>
    <p>${n.join(" · ")}${a.bot?" · 虚拟桌友":""}</p>
    ${s?`<blockquote>“${Ae(s.text)}”</blockquote>`:""}
    ${re("close","回到桌面","secondary")}</div>`}var ft,qs=!0,Ea="lobby",Un,s2=!1,l2={lobby:[293.66,440,587.33],avalon:[196,293.66,392,493.88,587.33],undercover:[220,329.63,440,523.25,659.26],cipher:[164.81,246.94,329.63,392,493.88]},o2={select:[1,2],open:[0,1,2],phase:[1,3],duel:[2,0,2,0],done:[0,1,2,3,4],send:[3],cancel:[2,0],crest:[1,3,4],dim:[1,0],rescue:[4,2,3]};function Ka(e,t,i,r,a,n="sine",s=.009){let o=ft.createOscillator(),l=ft.createGain();o.type=n,o.frequency.setValueAtTime(e,t),l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(r,t+s),l.gain.exponentialRampToValueAtTime(1e-5,t+i),o.connect(l).connect(a),o.start(t),o.stop(t+i+.05)}var Qc;function YS(e){if(!ft||!["open","select","duel","done","rescue","crest","dim"].includes(e))return;if(!Qc){Qc=ft.createBuffer(1,Math.ceil(ft.sampleRate*.32),ft.sampleRate);let o=Qc.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}let t=e==="open",i=ft.createBufferSource(),r=ft.createBiquadFilter(),a=ft.createGain(),n=ft.currentTime;i.buffer=Qc,r.type="bandpass",r.Q.value=.84,r.frequency.setValueAtTime(t?730:1680,n),r.frequency.exponentialRampToValueAtTime(t?4200:320,n+(t?.14:.06)),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(t?.035:.018,n+(t?.055:.006)),a.gain.exponentialRampToValueAtTime(1e-4,n+(t?.25:.115)),i.connect(r).connect(a).connect(ft.destination),i.start(n),i.stop(n+.31);let s=e==="dim"?.79:e==="duel"?.65:1;Ka(340*s,n+.025,.12,.014,ft.destination,"triangle",.002),Ka(207*s,n+.05,.16,.019,ft.destination,"sine",.002)}function hf(){if(!Un)return;let{bus:e,room:t,loop:i,clock:r}=Un;Un=null,clearInterval(r);let a=ft.currentTime;e.gain.cancelScheduledValues(a),e.gain.setTargetAtTime(1e-5,a,.055),t.stop(a+.24),i.stop(a+.24),setTimeout(()=>e.disconnect(),500)}function KS(){if(!ft||qs||document.hidden||Un||Ea==="lobby")return;let e=ft.createGain(),t=ft.currentTime;e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.6,t+1),e.connect(ft.destination);let i=l2[Ea],r=ft.createBuffer(1,2*ft.sampleRate,ft.sampleRate),a=r.getChannelData(0),n=0;for(let f=0;f<a.length;f++)n=.985*n+.015*(Math.random()*2-1),a[f]=(Ea==="cipher"?n+.13*(Math.random()-.5):n)*.085;let s=ft.createBufferSource();s.buffer=r,s.loop=!0,s.connect(e),s.start();let o=ft.createOscillator(),l=ft.createGain();o.frequency.value=i[0]/2,l.gain.value=.011,o.connect(l).connect(e),o.start();let c=0;function u(){let f=ft.currentTime,d=i[[0,1,3,1,2,4][c++%6]];Ka(d,f,5,.013,e,"sine",1),Ka(d*1.5,f+.18,4,.008,e,"sine",.6),Ea==="undercover"&&Ka(d*2,f+1.1,2.8,.009,e,"sine",.18)}u(),Un={room:s,loop:o,bus:e,clock:setInterval(u,4800)}}function eh(){if(!(qs||document.hidden))try{if(!ft&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;ft||=new AudioContext,ft.state==="suspended"&&ft.resume().catch(()=>{}),KS()}catch{}}function uf(e){qs=!e,s2||(s2=!0,document.addEventListener("visibilitychange",()=>{document.hidden?(hf(),ft?.suspend().catch(()=>{})):ft&&eh()}),document.addEventListener("pointerdown",()=>{(!ft||ft.state==="suspended")&&eh()},{passive:!0})),qs&&(hf(),ft?.suspend().catch(()=>{}))}function el(e){Ea!==e&&hf(),Ea=e,document.body.dataset.world=e,ft&&eh()}function c2(){if(!ft||qs||document.hidden||Ea!=="cipher"||!Un)return;let e=ft.currentTime;for(let t of[48,63,81,104])Ka(t,e+Math.random()*.09,1.46,.043,Un.bus,"sine",.09)}function Ut(e="select"){if(qs||document.hidden||(eh(),!ft))return;let t=l2[Ea],i=ft.currentTime;YS(e);for(let[r,a]of(o2[e]||o2.select).entries()){let n=t[a%t.length]*(e==="duel"?.5:1.4),s=i+r*(e==="done"?.105:.063);Ka(n,s,.58,.035,ft.destination,Ea==="avalon"?"triangle":"sine"),Ka(n*2,s,.23,.006,ft.destination)}}function h2(e){let t=e.getContext("2d"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=wc(),a,n=[],s=0,o=0;function l(){e.width=innerWidth,e.height=innerHeight,a=Array.from({length:Math.min(80,Math.ceil(innerWidth/17))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,t:Math.random()*8,v:Math.random()+.3})),f()}function c(d){if(s=0,document.hidden||i.matches||(s=requestAnimationFrame(c),o&&d-o<(n.length?24:40)))return;let _=Math.min(o?(d-o)/1e3:.016,.12),v=r.advance(d);o=d,t.clearRect(0,0,innerWidth,innerHeight);let m=document.body.dataset.world,p=m==="cipher";t.fillStyle=m==="undercover"?"#93ffef":m==="avalon"?"#ffbb55":"#ffda87";for(let h of a){if(p){if(h.y+=_*200*h.v,h.y>innerHeight&&(h.y-=innerHeight),h.y>=.54*innerHeight)continue;t.globalAlpha=(.07+.05*h.v)*Ft(Math.min(h.y,.54*innerHeight-h.y),30),t.fillRect(h.x,h.y,.8,8*h.v);continue}h.y-=_*h.v*(m==="avalon"?15:8),h.x+=_*Math.sin(v*6e-4+h.t)*7,h.y<0&&(h.y+=innerHeight),t.globalAlpha=(.21+.18*Math.sin(h.t+v*.001*h.v))*Ft(Math.min(h.y,innerHeight-h.y),27),t.fillRect(h.x,h.y,1.3*h.v,(m==="avalon"?2.2:1.3)*h.v)}n=n.filter(h=>h.life>0);for(let h of n)h.x+=h.vx*_,h.y+=h.vy*_,h.vy+=250*_,h.life-=_,t.globalAlpha=Math.max(0,h.life),t.fillStyle=h.color,t.fillRect(h.x,h.y,h.r,h.r)}function u(){document.hidden||i.matches||s||(s=requestAnimationFrame(c))}function f(){cancelAnimationFrame(s),s=o=0,r.pause(),n=[],t.clearRect(0,0,innerWidth,innerHeight),u()}return document.addEventListener("pointerdown",u,{passive:!0}),document.addEventListener("keydown",u),window.addEventListener("focus",u),window.addEventListener("resize",l),document.addEventListener("visibilitychange",f),i.addEventListener?.("change",f),l(),(d,_,v=16)=>{if(!(document.hidden||i.matches)){u(),n.length>144&&(n=n.slice(-144));for(let m=0;m<v;m++){let p=Math.random()*2*Math.PI,h=(30+Math.random()*110)*(v>30?2:1);n.push({x:d,y:_,vx:Math.cos(p)*h,vy:Math.sin(p)*h-80,life:.5+Math.random()*.45,r:1+Math.random()*2.5,color:["#ffe7a6","#d7f4dc","#eba759"][m%3]})}}}}var df=[["勒索信","Blackmail","换牌","选自己以外的两名在场玩家，各取一张底牌对调，保留原有的明暗状态。重新判断阵营，集齐两张首领牌者立即独赢。"],["咖啡","Coffee","顺序","在别人的回合使用。该回合结束后由你接手，再从你这里按当前方向继续。"],["除颤器","Defibrillator","救援","让已经出局的普通角色重返桌面。首领出局时对局已结束。"],["证物袋","Evidence Bag","转交","选一张别人手中的装备，交给另一位桌友，不能交给自己。超出上限时由接收人先弃到上限，不能先用一张来免弃。"],["闪光弹","Flashbang","洗牌","选一位玩家，由这位玩家混排自己的三张底牌并重新摆放。旧位置的查验笔记不再可靠。"],["警犬组","K-9 Unit","对峙","让一个持有枪牌的席位交回该标记。"],["金属探测器","Metal Detector","调查","按顺序分别调查每个持有枪牌的席位，各查一张暗牌。"],["栽赃证据","Planted Evidence","变节","指定一人，也可以选自己。此人所有普通底牌的阵营反向解读，持续至终局，首领牌不变。"],["测谎仪","Polygraph","调查","你先逐张私查对方的全部暗牌，然后对方同样查看你的全部暗牌。"],["审查报告","Report Audit","公开","每个还有暗牌的玩家各自选一张公开。此牌见于第一、二版。"],["禁制令","Restraining Order","对峙","有人开枪时使用。持枪者必须改指另一名合法目标，并继续执行开枪行动。只剩两人时无法改指。"],["烟雾弹","Smoke Grenade","顺序","反转之后的轮转方向。"],["监控摄像机","Surveillance Camera","调查","有人完成调查时立即使用，公开刚被查过的那张底牌。"],["电击器","Taser","对峙","限自己回合且没有枪牌时。把别人的枪牌移到自己面前，本回合不能用它结算。"],["吐真剂","Truth Serum","公开","指定一位玩家，由那位玩家自己选一张暗牌公开。"],["窃听器","Wiretap","调查","选两名不同玩家，各自查验一张暗牌，结果只有你知道。"]],d2=[["逸马 · 2016 中文玩法","https://gameurlife.pixnet.net/blog/posts/10326772276"],["2Plus · 中文版配件","https://2plus.com.tw/product/q096-good-cop-bad-cop/"],["发行方 · 逐牌检索","https://pullthepingames.com/CardSearch?Game=GoodCopBadCop"],["设计者 · 版本差异","https://forum.boardgamearena.com/viewtopic.php?p=145544"]];function f2(e){return"https://pullthepingames.com/CardSearch/ComponentDetails?id=GoodCopBadCop_"+e.replace(/[^A-Za-z0-9]/g,"")}var ff={"Report Audit":"第三、四版基础套牌没有这张装备。","Surveillance Camera":"第四版变为持续回查。这里按早期版本，只公开这一次调查的牌。","Truth Serum":"第四版改为由出牌者挑选具体牌位。早期版由被指定的玩家选牌。"},JS=["勒索 交換 換牌","咖啡 順序 插隊","心臟除顫器 心脏除颤器 復活 复活","證物袋 移交 轉交","閃光彈 混洗","警犬 警犬隊 警犬組 收槍","金屬探測器 調查","栽贓證據 倒戈 變節","測謊儀 調查","審查報告 審核報告 公開","禁制令 轉向","煙霧彈 反轉 換方向","監視器 監控攝像機 监视器 監控鏡頭 攝影機 监控摄像头 調查 公開","電擊器 電擊槍 轉移","吐真劑 自白劑 自白剂 公開","竊聽器 調查"],u2=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·-]/g,"");function p2(e){let t=u2(e);return df.filter((i,r)=>u2([...i,JS[r]].join(" ")).includes(t))}function pf(e){return{turn:1,actor:0,direction:1,coffee:null,count:e,players:Array.from({length:e},(t,i)=>({name:i+1+" 号",status:"active",to:null,up:[!1,!1,!1]}))}}var th=e=>Math.ceil(e.count/2)-e.players.filter(t=>t.to!==null).length,lr=e=>e?.status!=="out";function g2(e,t,i,r){let a=JSON.parse(JSON.stringify(e)),n=a.players[i];if(!n)return e;let s=Number(r);switch(t){case"name":if(!String(r).trim())return e;n.name=Array.from(String(r).trim()).slice(0,10).join("");break;case"face":if(![0,1,2].includes(s))return e;n.up[s]=!n.up[s];break;case"to":if(s===-1)n.to=null;else if(lr(n)&&a.players[s]&&lr(a.players[s])&&s!==i&&(th(a)>0||n.to!==null))n.to=s;else return e;break;case"state":if(!["out","hurt","active"].includes(r))return e;n.status=r,lr(n)&&!lr(a.players[a.actor])&&(a.actor=i),lr(n)||(a.coffee===i&&(a.coffee=null),n.to=null,a.players.forEach(o=>{o.to===i&&(o.to=null)}),a.actor===i&&(a.actor=m2(a),a.coffee=null));break;case"reverse":a.direction*=-1;break;case"coffee":if(!lr(n)||i===a.actor)return e;a.coffee=a.coffee===i?null:i;break;case"give":if(!lr(n))return e;a.actor=i,a.coffee=null;break;case"next":a.actor=m2(a),a.coffee=null,a.turn++;break;default:return e}return a}function m2(e){if(e.coffee!=null&&lr(e.players[e.coffee]))return e.coffee;for(let t=1;t<=e.count;t++){let i=(e.actor+e.direction*t+e.count)%e.count;if(lr(e.players[i]))return i}return e.actor}function mf(e,t){let i=e.players[e.actor];return`<div class="parlor cipher manual">
    <header class="table-bar"><div>${An("exitManual","back","返回开桌")}<h1>无间风云</h1><span class="physical-tag">实体桌</span></div>
      <nav>${re("library",oe("book",17)+"装备速查","inline")}</nav></header>
    <main class="surface-cloth">
      <div class="manual-info"><strong>第 ${e.turn} 回合</strong><span>枪牌余 ${th(e)} / ${Math.ceil(e.count/2)}</span>
        ${re("pf-reverse",oe("replay",16)+(e.direction===1?"顺时针":"逆时针"),"inline")}</div>
      <h2>${lr(i)?"轮到 "+Ae(i.name):"等待调整座位"}</h2>
      <p>${e.coffee!=null?"咖啡 · 下一位 "+Ae(e.players[e.coffee].name):"用实体牌发牌，点座位记录公开信息。"}</p>
      <div class="manual-cast">${e.players.map((r,a)=>re("pf-edit",`
        <span class="manual-avatar">${Ri("guest"+a,"seat",-.15,r.status==="out"?"quiet":e.actor===a?"signal":"idle")}${r.name===a+1+" 号"?"":"<i>"+(a+1)+"</i>"}</span><b>${Ae(r.name)}</b><span class="strips">${r.up.map((n,s)=>`<i class="${n?"open":""}">${n?"明":"ABC"[s]}</i>`).join("")}</span>
        <small>${r.status==="out"?"出局":r.status==="hurt"?"受伤":"在场"}${r.to!==null?" · → "+(r.to+1)+" 号":""}</small>`,"manual-seat "+(a===e.actor?"current ":"")+(r.status==="out"?"out":""),!1,`data-i="${a}"`)).join("")}
      </div>
      <div class="actions">${re("pf-undo",oe("back",16)+"撤销","secondary",!t)}
        ${re("pf-next","下一位"+oe("arrow",17),"primary",!e.players.some(lr))}</div>
      ${re("pf-reset","重新摆桌","inline")}
    </main></div>`}function gf(e,t){let i=e.players[t];return`<div class="sheet cipher">
    <div class="minor-heading">实体桌 · ${t+1} 号位</div><h2 id="dialog-title">公开标记</h2>
    <form id="seat-name"><input class="field" name="nickname" value="${Ae(i.name)}" maxlength="10" aria-label="席位称呼" required><button type="submit" class="secondary">改名</button></form>
    <p class="row-title">状态</p><div class="manual-row">${["在场","受伤","出局"].map((r,a)=>{let n=["active","hurt","out"][a];return re("pf-state",r,i.status===n?"chosen":"",!1,`data-value="${n}" aria-pressed="${i.status===n}"`)}).join("")}</div>
    <p class="row-title">已公开的底牌</p><div class="manual-row">${i.up.map((r,a)=>re("pf-face","ABC"[a]+(r?" · 明":" · 暗"),r?"chosen":"",!1,`data-value="${a}" aria-pressed="${r}"`)).join("")}</div>
    ${lr(i)?`<p class="row-title">枪牌指向 · 剩余 ${th(e)}</p><div class="manual-row">${e.players.map((r,a)=>a===t||!lr(r)?"":re("pf-to",Ae(r.name),i.to===a?"chosen":"",i.to===null&&!th(e),`data-value="${a}" aria-pressed="${i.to===a}"`)).join("")}${i.to!=null?re("pf-to","归还","",!1,'data-value="-1"'):""}</div>
    ${e.actor!==t?re("pf-coffee",e.coffee===t?"取消咖啡标记":"咖啡 · 下回合接手","secondary"):""}
    ${re("pf-give","设为当前行动者","secondary",e.actor===t)}`:""}
    ${re("close","完成","primary")}</div>`}function v2(){return`<div class="sheet library cipher">
    <div class="minor-heading">Good Cop Bad Cop · 实体桌参考</div>
    <h2 id="dialog-title">装备速查</h2>
    <p>早期基础版 16 张，按手中卡面和人数标识使用。雾港联机也有 16 种，牌表和时机不同。</p>
    <div class="catalog-filter"><input id="find-item" class="field" type="search" placeholder="搜牌名、用途或效果" autocomplete="off" aria-label="搜索实体装备">
    <div class="lookup-meta"><span>点牌名看用法</span><output id="match-count" for="find-item">16 / 16</output></div></div>
    <div class="equipment-index">${df.map(([e,t,i,r])=>`
      <details data-item="${Ae(t)}"><summary><strong>${e}</strong><small>${t}</small><span>${i}</span>${oe("down",15)}</summary>
        <p>${r}</p>
        ${ff[t]?'<p class="edition-note">'+ff[t]+"</p>":""}
        <a class="issuer" href="${f2(t)}" target="_blank" rel="noreferrer noopener">查阅发行方说明 ${oe("right",14)}</a></details>`).join("")}
      <p class="no-hits" hidden>基础清单未找到匹配项，请核对版本或尝试英文名。</p>
    </div>
    <footer>资料来源 ${d2.map(([e,t])=>`<a href="${t}" target="_blank" rel="noreferrer noopener">${e}</a>`).join("")}</footer></div>`}function x2({canOpen:e,reveal:t,conceal:i,target:r=document,windowTarget:a=window}){let n=null,s=null,o=l=>{if(!n||l?.pointerId!=null&&n.pointer!==l.pointerId)return;let c=n;n=null,clearTimeout(c.delay),c.button.classList.remove("peeking"),c.open&&(s=c.button,i())};r.addEventListener("pointerdown",l=>{if(s=null,n){o();return}let c=l.target.closest("button.private-action");if(!c||!l.isPrimary||l.button!==0||c.disabled)return;let u=e();if(!u)return;let f={button:c,deal:u,pointer:l.pointerId,x:l.clientX,y:l.clientY,open:!1};n=f,c.classList.add("peeking"),f.delay=setTimeout(()=>{if(n!==f||!c.isConnected||e()!==u)return o();f.open=!0,t()},420)},!0),r.addEventListener("pointermove",l=>{n?.pointer===l.pointerId&&!n.open&&Math.hypot(l.clientX-n.x,l.clientY-n.y)>9&&o()},{capture:!0,passive:!0});for(let l of["pointerup","pointercancel"])r.addEventListener(l,o,!0);return r.addEventListener("visibilitychange",()=>{r.hidden&&o()}),a.addEventListener("pagehide",()=>o()),a.addEventListener("blur",()=>o()),r.documentElement.addEventListener("pointerleave",o),r.addEventListener("contextmenu",l=>{(n||l.target.closest("button.private-action"))&&l.preventDefault()}),r.addEventListener("click",l=>{s&&l.detail!==0&&(l.preventDefault(),l.stopImmediatePropagation()),s=null},!0),o}function _2({hide:e,timeout:t=3e4,target:i=document,win:r=window,channelFactory:a=n=>new BroadcastChannel(n)}){let n,s=!1,o=0,l=0,c=()=>{s&&(u(),e())};function u(){s=!1,clearTimeout(o),o=0}function f(){clearTimeout(o),s&&(o=setTimeout(c,t))}function d(){if(i.hidden)return;let v=Date.now();if(!(v-l<280)){l=v;try{n?.postMessage("focus")}catch{}}}function _(){if(!n){try{n=a("roundtable-cover"),n.onmessage=v=>{v.data==="focus"&&c()}}catch{}d()}}return i.addEventListener("visibilitychange",()=>{i.hidden?c():d()}),i.addEventListener("pointerdown",()=>{f(),d()},{capture:!0,passive:!0}),i.addEventListener("keydown",()=>{f(),d()},!0),i.addEventListener("scroll",f,{capture:!0,passive:!0}),r.addEventListener("blur",c),r.addEventListener("focus",d),r.addEventListener("pagehide",()=>{c(),n?.close(),n=null}),r.addEventListener("pageshow",_),_(),{arm(){s||(s=!0,i.hidden?c():f())},disarm:u}}var QS=["任务卷轴","成功水晶","失败水晶","同意票","反对票","指向标记","装备箱","王冠","票箱","发言灯"],e6=["卷轴上的数字是这一轮需要的远征人数。","远征成功，桌上留下一枚青色水晶。","远征失败，桌上留下一枚红色水晶。","支持队长提出的队伍。同意票过半才通过。","不同意队伍时投出。票数平分也不会通过。","只记录公开指向。还没有提交的目标不会被别人看见。","雾港中每人保留一件装备。","终局揭晓胜负，点击任何角色可看个人回顾。","在卧底局中选出怀疑的对象，最高票并列则重投。","轮到你时，给出一句不直接说出词语的描述。"],Xs=[{label:"棋子",theme:"avalon",items:Dr.map((e,t)=>["guest"+t,e,"棋子跟随头像，不透露你的身份。"])},{label:"王庭",theme:"avalon",items:Object.values(yr).map(e=>[e.key,e.name,e.goal])},{label:"面具",theme:"undercover",items:Ts.map(([e],t)=>["mask"+t,e+"面具","三款游戏通用的玩家外观，与身份无关。"])},{label:"雾港",theme:"cipher",items:[["chief","探长","忠警首领。找出主谋，争取同伴信任。"],["boss","主谋","黑警首领。隐藏身份，找出探长。"],["officer","忠警","保护探长，利用查验与担保让主谋出局。"],["insider","黑警","保护主谋，让探长出局。"],["double","双面人","同时持有两张首领牌的玩家独自获胜。"]]},{label:"装备",theme:"cipher",items:zs.map(({id:e,title:t,when:i,effect:r})=>[e,t,i+" · "+r])},{label:"任务",theme:"avalon",items:Go.map((e,t)=>[e,QS[t],e6[t]])}];function t6(e,t,i,r){let a=yr[i];if(a)return{caption:a.signature,art:`<div class="folio-painting">${nf(a,r+"原画")}</div>
      <div class="binding">${sf(a)}</div>`};if(e===0||e===2||e===3){let n=e===0?pi(t):e===2?$g(t):js("cipher",{roleKey:i});return{caption:e===0?Xm[t]:e===2?Ts[t][1]:Xr[i][1],art:`<div class="folio-plate" role="img" aria-label="${r}原画">${n}</div>
        <div class="binding">${oe("star",21)}</div>`}}return null}function y2(e,t,i,r,a=!0){let n=Xs[e],s=n.items,[o,l,c]=s[t],u=uc(e,t),f=yr[o],d=t6(e,t,o,l),_=!!d&&a,v=(m,p,h,y)=>re("pickModel",h,y,!1,'data-i="'+m+'" aria-label="'+p+'"');return`<div class="collection chapter-${e} ${n.theme} ${d?"royal-archive":""} ${_?"compare":""}" data-token="${o}">
    <div class="cab-title">${oe("pawn",20)}模型馆 <small>${Xs.reduce((m,p)=>m+p.items.length,0)} 件</small></div>
    <div class="cab-sections">${Xs.map(({label:m},p)=>re("section",m,"",!1,'data-i="'+p+'" aria-pressed="'+(p===e)+'"')).join("")}</div>
    ${d?`<div class="pair-mode">
      ${re("compare","立体与原画","",!1,'data-i="1" aria-pressed="'+_+'"')}
      ${re("compare","只看棋子","",!1,'data-i="0" aria-pressed="'+!_+'"')}</div>`:""}
    <div class="turntable">
      ${v((t+s.length-1)%s.length,"上一件",oe("back",18),"tool prev")}
      <div class="orb"></div>
      ${_?d.art:""}
      <div class="folio-figure">${Ri(o,"spin")}</div>
      ${v((t+1)%s.length,"下一件",oe("arrow",18),"tool next")}
    </div>
    <div class="cab-heading" aria-live="polite" aria-atomic="true">${f?`<span class="royal-team ${f.side}">${f.side==="good"?"好人":"邪恶"}</span>`:""}<h2 id="dialog-title">${l}</h2><small>${t+1} / ${s.length}</small></div>
    <p>${d?`<strong>${d.caption}</strong> <span>${c}</span>`:c}</p>
    <div class="cab-controls">
      ${r?"":re("spinPiece",oe("pivot",18)+"<span>自动旋转</span>","inline",!1,'aria-pressed="false"')}
      ${re("homePiece",oe("replay",17)+"回正","inline")}
      ${u>=0?re("adopt",u===i?"已选用":"选作头像和棋子","inline adopt",u===i,'data-i="'+u+'"'):""}
    </div>
    <div class="drawers" aria-label="选择模型">${s.map(([m,p],h)=>re("pickModel",'<img src="./art/pieces/'+m+'.webp" alt="">'+(d?"<span>"+p+"</span>":""),"model-chip",!1,'aria-label="'+p+'" title="'+p+'" data-i="'+h+'" aria-pressed="'+(h===t)+'"')).join("")}</div>
    <small class="cab-help">${_?"左侧原画 · 右侧可拖动旋转":"拖动模型旋转 · 左右切换"}</small>
  </div>`}function b2(e,t,i){let r=e?.game,a=r?.roleReveals?.[i];if(e?.status!=="settled"||!a)return"";let n=a.playerId,s=e.players.find(S=>S.id===n),o=e.settings.gameType,l=a.role||Ai[a.alignment],c=r.winner===a.alignment,u=[],f="";if(o==="avalon"){let S=r.voteResults.filter(w=>w.teamIds.includes(n)),M=S.filter(w=>w.approved).length;r.voteResults.length&&u.push(S.length?"曾在 "+S.length+" 次提名中入选，其中 "+M+" 次通过。":"这局没有入选过参与投票的队伍。");let b=r.voteResults.flatMap(w=>w.choices||[]).filter(w=>w.playerId===n);b.length?u.push("公开投票中，同意 "+b.filter(w=>w.approved).length+" 次，反对 "+b.filter(w=>!w.approved).length+" 次。"):r.voteResults.length&&u.push("本局采用隐藏投票，只公布总票数。"),r.voteResults.length||u.push("本局在首次投票前结束。")}else if(o==="undercover"){let S=a.alignment==="undercover"?r.wordReveal.undercoverWord:r.wordReveal.civilianWord,M=r.eliminated.find(w=>w.playerId===n),b=r.voteResults.reduce((w,A)=>w+(A.tally.find(T=>T.playerId===n)?.count||0),0);u.push("暗号「"+S+"」 · "+(M?"第 "+M.round+" 轮出局":"留在了最后")+"。"),u.push("全局收到 "+b+" 票，含平票后的重投。")}else{f='<div class="file-row">'+r.seats.find(b=>b.id===n).face.map((b,w)=>Dn(b,w,!0)).join("")+"</div>";let M=r.events.filter(b=>b.by===n||b.target===n).slice(-3);for(let b of M)u.push("第 "+b.turn+" 回合 · "+b.text);M.length||u.push("本局没有相关的公开行动记录。")}let d=t.filter(S=>S.playerId===n).at(-1),_=r.roleReveals.length,v=(S,M,b)=>re("curtain",oe(b,19),"tool",!1,'aria-label="'+M+'" data-i="'+(i+S+_)%_+'"'),m=o==="avalon",p=m&&a.alignment==="evil",h=o==="undercover"?"":Ai[a.alignment]+"阵营",y=m?h:`${i+1} 号 · ${Ae(s.nickname)}${h?" · "+h:""}`,x=`<div class="turn-page">${v(-1,"上一位","back")}
    ${m?`<b>${Ae(s.nickname)}</b>`:""}<span>${i+1} / ${_}</span>
    ${v(1,"下一位","arrow")}</div>`;return o==="undercover"?`<div class="sheet recap undercover word-recap">
      <div class="recap-person">${pi(s.avatar)}<div><small>${y}</small><h2 id="dialog-title">${Ae(l)} · ${c?"获胜":"落败"}</h2></div></div>
      <div class="role-copy">${u.map(S=>"<p>"+Ae(S)+"</p>").join("")}${d?"<blockquote>“"+Ae(d.text)+"”</blockquote>":""}</div>
      ${x}${re("close","回到结算","secondary")}
    </div>`:`<div class="sheet secret faceup recap ${o} ${c?"winner":""}${p?" enemy":""}" data-seat="${i}">
    <div class="role-window">
      ${of(o,a,i)}<div class="role-overlay"></div><span class="foil"></span>
      <span class="confidential">${oe(c?"crown":"book",15)}${c?"获胜":"个人回顾"}</span>
      <div class="role-live"><span class="affiliation">${y}</span>
        <h2 id="dialog-title">${Ae(l)}</h2></div>
    </div>
    ${m?x:""}
    <div class="role-copy">${f}${u.map(S=>"<p>"+Ae(S)+"</p>").join("")}
      ${d?"<blockquote>“"+Ae(d.text)+"”</blockquote>":""}</div>
    ${m?"":x}
    ${re("close","回到结算","secondary")}
  </div>`}function Zs(e){let t=e?.game;if(!t||e.status!=="playing")return null;let i=e.settings.gameType;if(i==="avalon"){let a=Array.from({length:5},(n,s)=>{let o=t.missionResults[s];return o?o.success?"win":"loss":t.round===s+1?"active":"dark"});return{id:i,beads:a,caption:"远征记录 · 青灯成功，红灯失败，金灯是本轮。"}}if(i==="undercover"){let a=e.players.map(n=>t.aliveIds.includes(n.id)?t.phase==="speaking"&&t.currentSpeakerId===n.id?"active":"win":"dark");return{id:i,beads:a,caption:"每盏灯代表一个座位。金灯正在发言，暗灯已出局。"}}let r=Array.from({length:t.capacity},(a,n)=>n<t.supply?"active":"dark");return{id:i,beads:r,caption:"亮灯表示公池里剩余的枪牌。"}}function M2(e,t,i){let r=t.length,a=Math.min(.335,1.38/Math.max(r-1,1));e.save();for(let n=0;n<r;n++){let s=(n-(r-1)/2)*a,o=320+199*Math.sin(s),l=346+77*Math.cos(s),c=t[n],u={active:"#ffe19a",dark:"#2f2735",win:"#77ffdc",loss:"#ff5e54"}[c],f=c==="active";if(c!=="dark"){let _=f?31+5*Math.sin(i*2.1):22,v=e.createRadialGradient(o,l,0,o,l,_);v.addColorStop(0,u+"ee"),v.addColorStop(1,u+"00"),e.fillStyle=v,e.fillRect(o-_,l-_,_*2,_*2)}e.save(),e.translate(o,l),e.rotate(Math.PI*.25),e.fillStyle="#160e17",e.fillRect(-12,-12,24,24),e.lineWidth=1.5,e.strokeStyle=c==="dark"?"#998478":"#ffebbd",e.strokeRect(-12,-12,24,24),e.fillStyle=u;let d=f?9:7;e.fillRect(-d,-d,d*2,d*2),e.restore()}e.restore()}function vf(e,t,i,r){e.beginPath(),e.arc(t,i,r,0,Be)}function Aa(e,t,i,r,a,n=.7){let s=e.createRadialGradient(t,i,0,t,i,r);s.addColorStop(0,a),s.addColorStop(.38,a+"80"),s.addColorStop(1,a+"00"),e.globalAlpha=n,e.fillStyle=s,e.fillRect(t-r,i-r,r*2,r*2),e.globalAlpha=1}function xf(e,t,i,r,a){e.fillStyle=a,e.beginPath(),e.moveTo(t,i-r),e.lineTo(t+r*.19,i-r*.17),e.lineTo(t+r*.83,i),e.lineTo(t+r*.18,i+r*.17),e.lineTo(t,i+r),e.lineTo(t-r*.17,i+r*.18),e.lineTo(t-r*.87,i),e.lineTo(t-r*.17,i-r*.15),e.closePath(),e.fill()}function w2(e,t){let i=wr[t],{light:r,sky:a}=i,n=t==="avalon",s=t==="undercover",o=n?244:s?383:276,l=n?147:s?145:168,c=n?90:s?96:121;e.save(),Aa(e,Yt/2,255,292,a,.38),Aa(e,o,l,183,a,.68),e.globalAlpha=1;let u=e.createLinearGradient(0,l-c,0,l+c);if(u.addColorStop(0,s?"#fff7dd":n?"#ffe690":"#ffb585"),u.addColorStop(.42,r),u.addColorStop(1,a),vf(e,o,l,c),e.fillStyle=u,e.fill(),e.save(),e.clip(),n){vf(e,o+14,l-11,c*.92);let d=e.createRadialGradient(o+14,l-16,0,o+10,l-8,c);d.addColorStop(0,"#2a2333"),d.addColorStop(.8,"#603326"),d.addColorStop(1,"#ba6d32"),e.fillStyle=d,e.fill()}else if(s){let d=Wa(385);for(let _=0;_<19;_++)e.fillStyle=_%2===0?"#1e9fa31a":"#fdf5c143",vf(e,o+(d()-.5)*182,l+(d()-.5)*180,2+d()*27),e.fill()}else{e.fillStyle="#9d233568";for(let d=0;d<17;d++)e.fillRect(o-c,l-42+d*10,2*c,1+d*.38)}e.restore();for(let d=0;d<3;d++){e.beginPath();let _=c+9+d*(d===1?7:19);e.arc(o,l,_,-Math.PI*.99,-Math.PI*.08),e.strokeStyle=r+(d===0?"ca":"80"),e.setLineDash(d===2?[2,7]:[]),e.lineWidth=d===2?2:1,e.stroke()}e.setLineDash([]);let f=Wa(781);for(let d=0;d<68;d++){let _=f()*Be,v=136+f()*127,m=320+v*Math.cos(_),p=246+v*Math.sin(_)*.83;e.globalAlpha=.37+f()*.6,xf(e,m,p,d%9===0?6:f()*2.4,r)}e.globalAlpha=1,e.strokeStyle=r+"61",e.beginPath(),e.ellipse(320,373,260,95,0,0,Be),e.stroke(),e.setLineDash([4,9]),e.beginPath(),e.ellipse(320,373,269,100,0,0,Be),e.stroke(),e.restore()}function T2(e,t,i,r){if(!r)return;let a=t.id,n=wr[a];e.save(),e.clearRect(0,0,Yt,mi),e.drawImage(r,0,0,Yt,mi),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,95,0,485);s.addColorStop(0,n.light+"18"),s.addColorStop(.47,n.dark+"18"),s.addColorStop(.82,"#14172530"),s.addColorStop(1,"#090b2155"),e.fillStyle=s,e.fillRect(0,0,Yt,mi);let o=e.createLinearGradient(60,280,570,280);o.addColorStop(0,n.sky+"1d"),o.addColorStop(.48,"#1d183000"),o.addColorStop(.85,"#05091b36"),o.addColorStop(1,n.light+"1e"),e.fillStyle=o,e.fillRect(0,0,Yt,mi),e.globalCompositeOperation="screen";for(let l of t.glows){let[c,u,f]=Tr(l.at,i);if(f<-10&&l.at[1]<145)continue;let d="#"+l.color.toString(16).padStart(6,"0");Aa(e,c,u,l.r*1.46,d,l.strength*.78)}Aa(e,178,235,146,n.sky,.14),Aa(e,336,440,90,n.light,.16),e.restore()}function i6(e,t,i,r){let[a,n]=Tr(t.at,i),s=t.length*1.17;e.save(),e.translate(a,n),e.beginPath();let o=l=>3.7*Math.sin(l*.73-r*4)*l/14+l*.43;for(let l=0;l<2;l++)for(let c=0;c<=14;c++){let u=l?14-c:c;e.lineTo(s*u/14,o(u)+(l?(1-u/17)*14:0))}e.closePath(),e.fillStyle=t.color,e.fill(),e.lineWidth=1,e.strokeStyle="#ffdc8f",e.stroke(),e.restore()}function r6(e,t,i,r){let[a,n,s]=Tr(t.at,i);if(s<-22||i[0]<.06)return;let o=-.46+Math.sin(r*.61)*.42;e.save(),e.translate(a,n),e.rotate(o),e.globalCompositeOperation="screen";let l=e.createLinearGradient(0,0,235,0);l.addColorStop(0,"#ffe2aadd"),l.addColorStop(.27,"#ffb38d59"),l.addColorStop(1,"#ff876900"),e.fillStyle=l,e.beginPath(),e.moveTo(0,-4),e.lineTo(232,-44),e.lineTo(232,46),e.lineTo(0,4),e.fill(),Aa(e,0,0,19,"#fff7d8",1),e.restore()}function a6(e,t,i,r,a){e.beginPath(),e.moveTo(t-r,i+a),e.quadraticCurveTo(t-r*.6,i-3,t,i),e.quadraticCurveTo(t+r*.45,i-3,t+r,i+a*.83),e.lineWidth=2,e.strokeStyle="#34242a",e.stroke()}var S2=(()=>{let e=Wa(5917);return Array.from({length:64},()=>[e(),e(),e()])})();function E2(e,t,i,r,a=0){let{light:n,sky:s}=wr[t.id];e.save();for(let _ of t.flags)i6(e,_,i,r);for(let _ of t.accents)if(_.type==="beacon"&&r6(e,_,i,r),_.type==="birds")for(let v=0;v<_.count;v++){let m=(v*13+r*23)%390;e.globalAlpha=Ft(Math.min(m,390-m),45),a6(e,119+m,131-v*8+20*Math.sin(m*.025+v*.22),5+v*.7,Math.sin(v+r*6)*4),e.globalAlpha=1}let o=t.id==="cipher",l=t.id==="undercover";for(let _=0;_<S2.length;_++){let[v,m,p]=S2[_],h=(m*414+(o?r*210*(.7+p):-r*(13+12*p))%414+414)%414,y=76+v*484+(o?-h*.093:Math.sin(m*29+r*.86)*18),x=Math.sin(h/414*Math.PI);e.globalAlpha=x*(.3+.55*p),o?(e.fillStyle="#ffcbb951",e.beginPath(),e.moveTo(y,h),e.lineTo(y+1.35,h-15*p),e.lineTo(y+1.5,h-10*p),e.fill()):l&&_%9===0?(Aa(e,y,h,18,"#ffb84c",x*.7),e.globalAlpha=x,e.fillStyle="#ffca73",e.fillRect(y-2.7,h-4,5.4,8)):xf(e,y,h,1.6+p*2.3,n)}e.globalAlpha=1;let c=r*.65,u=Yt/2+227*Math.cos(c),f=Ic+227*i[3]*Math.sin(c),d=Ft(Math.sin(c),.32);d>0&&(e.globalCompositeOperation="screen",Aa(e,u,f,31,s,.7*d),e.globalAlpha=d,xf(e,u,f,11,"#fffad9"),e.globalAlpha=1),a&&(e.globalCompositeOperation="screen",e.strokeStyle=n,e.globalAlpha=a*.79,e.lineWidth=2,e.beginPath(),e.ellipse(320,375,214+83*(1-a),86+36*(1-a),0,0,Be),e.stroke(),Aa(e,320,273,220,s,a*.38)),e.restore()}var ih=(e,t,i)=>Math.min(i,Math.max(t,e)),Ys=(e=Yt,t=mi)=>{let i=document.createElement("canvas");return i.width=e,i.height=t,i};function A2(){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Map,i=new WeakMap,r=Tc(2250),a=[],n=1,s=0,o=0,l=!0,c,u,f,d,_=!1,v=!1,m=null,p=null,h=null,y,x,S=Rg(w,e),M=()=>document.hidden||!a.length;function b(){c=null;for(let O of t.values())O.key="";D()}function w(O,G,$,B){let W;if(c===void 0){c=null;try{c=ig(Ys(),b)}catch{c=null}}try{W=c?.(O,G,$,B)}catch{c=null}return W||(u||=rg(Ys(),.86),W=u(O,G,$,B)),W}function A(O){let G=Xa(O.yaw,O.pitch),$=w(O.model,G);T2(O.island.getContext("2d"),O.model,G,$),O.camera=G,O.key=O.yaw+"_"+O.pitch}function T(O,G=!1){let $=G?"cover-"+O:O;if(t.has($))return t.get($);let B=wr[O],W={id:O,theme:B,model:G?Ag(O):jo(O),key:"",sky:Ys(),island:Ys(),yaw:B.yaw,pitch:B.pitch,goal:B.yaw,target:B.pitch,rate:0,pulse:-2e3};return w2(W.sky.getContext("2d"),O),t.set($,W),W}function E(O,G){let $=O.getBoundingClientRect(),B=Math.min(2,Math.max(devicePixelRatio||1,1.33)),W=ih(Math.ceil(Math.min(O.clientWidth||$.width,(O.clientHeight||$.height)*Yt/mi)*B),156,Yt);O.width!==W&&(O.width=W,O.height=Math.round(mi*W/Yt)),G.ctx.setTransform(O.width/Yt,0,0,O.height/mi,0,0)}function C(O){let G=Math.min(devicePixelRatio||1,2.25,1280/Math.max(O.clientWidth,O.clientHeight)),$=Math.max(1,Math.round(O.clientWidth*G)),B=Math.max(1,Math.round(O.clientHeight*G));if(O.width!==$&&(O.width=$),O.height!==B&&(O.height=B),y.key==="cipher"&&y.signal.focus){let ae=O.closest(".ring")?.querySelectorAll(".seat")[y.signal.focus-1]?.querySelector(".seat-face")?.getBoundingClientRect(),k=O.getBoundingClientRect();y.seat=ae&&k.width&&k.height?{x:(ae.x+ae.width/2-k.x)/k.width,y:(ae.y+ae.height/2-k.y)/k.height}:null,$d(y,$,B)}return{canvas:O,ctx:O.getContext("2d"),state:y,scene:!0,ending:O.dataset.landmark==="ending"}}function L({canvas:O,ctx:G,state:$,ending:B}){let{width:W,height:te}=O,ae=yg($,r.read(),e.matches),k=vg(W,te,B,$);if(G.clearRect(0,0,W,te),ae||!$.still){let Se=w($.model,$.camera,$.pose,$.lighting);ae||($.still=Ys(),$.still.getContext("2d").drawImage(Se,0,0,Yt,mi)),G.drawImage(Se,...k)}else G.drawImage($.still,...k);return bg(G,$,$.camera,k,W,te),ae||!B}function R(O,G,$){let{state:B,canvas:W,ctx:te}=O,ae=r.read()/1e3,k=f?.s!==B;v&&O.zoom&&k&&!e.matches&&(B.goal+=$*.28),k&&Math.abs(B.rate)>.008&&(B.goal+=B.rate*$,B.rate*=Math.exp(-5*$));let Se=B.goal-B.yaw,Ee=B.target-B.pitch,Le=e.matches||!k?1:1-Math.exp(-13*$);B.yaw+=Math.abs(Se)<5e-4?Se:Se*Le,B.pitch+=Math.abs(Ee)<5e-4?Ee:Ee*Le,B.key!==B.yaw+"_"+B.pitch&&A(B),te.clearRect(0,0,Yt,mi),B.full||te.drawImage(B.sky,0,0),te.drawImage(B.island,0,0);let ge=Math.max(0,1-(G-B.pulse)/1e3);E2(te,B.model,B.camera,e.matches?2.25:ae,e.matches?0:ge),!B.full&&m?.id===B.id&&M2(te,m.beads,e.matches?0:ae),W.classList.add("painted")}function I(O){if(s=0,M()){r.pause();return}let $=!!f||v||a.some(({state:k,scene:Se})=>Se?k.motion:Math.abs(k.goal-k.yaw)>.002)?_?38:17:1e3/(_?16:30);if(!l&&O-o<$-2){s=requestAnimationFrame(I);return}let B=performance.now(),W=ih(o?(O-o)/1e3:.016,.001,.12);o=O,e.matches||r.advance(O);let te=!1;for(let k of a)if(k.canvas.isConnected)try{k.scene?te=L(k)||te:(R(k,O,W),te=!0)}catch{k.canvas.classList.remove("painted")}l=!1;let ae=performance.now()-B;n=.87*n+.13*ae,n>15&&(_=!0),n<5&&(_=!1),!e.matches&&te?s=requestAnimationFrame(I):r.pause()}function D(){!M()&&!s&&(s=requestAnimationFrame(I))}function P(){let O=document.querySelector("dialog[open]"),G=O||document;if(r.focus(!!O)&&(o=0,O))for(let{state:B,canvas:W,scene:te}of a)te||(B.goal=B.yaw,B.target=B.pitch,B.rate=0,W.classList.remove("held"));S.sync(G,!!O);let $=Array.from(G.querySelectorAll("canvas[data-realm]")).filter(B=>B.getClientRects().length);$.some(B=>B.closest(".observatory"))||(v=!1),f&&!$.includes(f.canvas)&&(f=null),a=$.map(B=>{if(B.hasAttribute("data-landmark")&&y)return C(B);let W=i.get(B),te=B.hasAttribute("data-ensemble")&&p&&p.id===B.dataset.realm;if(te){let ae=JSON.stringify(p);if(!h||h.token!==ae){let k={...wr[p.id],pitch:.52,yaw:.13},Se=h?.id===p.id,Ee=Se?h.yaw:k.yaw,Le=Se?h.pitch:k.pitch;h={token:ae,full:!0,id:p.id,theme:k,model:Eg(p),key:"",island:Ys(),yaw:Ee,pitch:Le,goal:Ee,target:Le,rate:0,pulse:-2e3}}W&&(W.state=h)}return W||(W={canvas:B,state:te?h:T(B.dataset.realm,!!B.closest(".exhibit")),ctx:B.getContext("2d"),zoom:!!B.closest(".observatory")},i.set(B,W)),E(B,W),W}),l=!0,a.length?a.some(B=>B.scene||!B.state.camera)&&!document.hidden?(s&&cancelAnimationFrame(s),I(performance.now())):D():(cancelAnimationFrame(s),s=0,o=0,r.pause())}let F=O=>a.find(G=>G.zoom&&G.state.id===O)?.state||T(O);function V(O,G){let $=F(O);$.goal+=G,$.rate=0,$.pulse=performance.now(),l=!0,D()}function j(O){let G=F(O),$=Math.round((G.goal-G.theme.yaw)/(2*Math.PI));G.goal=G.theme.yaw+$*2*Math.PI,G.target=G.theme.pitch,G.rate=0,l=!0,D()}function Q(O){return v=O&&!e.matches,D(),v}function ne(O){let G=t.get(O);!G||e.matches||(G.pulse=performance.now(),D())}function le(O){if(!f||O.pointerId!==f.pointer)return;let{s:G,canvas:$,drag:B,velocity:W}=f;f=null,B&&O.type==="pointerup"&&(d={button:$.closest("button")||$,time:performance.now()},G.rate=e.matches?0:ih(W,-3.8,3.8)),$.classList.remove("held"),$.hasPointerCapture(O.pointerId)&&$.releasePointerCapture(O.pointerId),l=!0,D()}document.addEventListener("pointerdown",O=>{if(d=null,O.button!==0||!O.isPrimary||f)return;let G=O.target.closest("canvas[data-realm]"),$=i.get(G);if(!$)return;let B=$.state,W=G.getBoundingClientRect();f={canvas:G,s:B,pointer:O.pointerId,x:O.clientX,y:O.clientY,yaw:B.yaw,pitch:B.pitch,last:O.clientX,at:performance.now(),drag:!1,velocity:0,width:Math.max(100,W.width)},B.rate=0,B.goal=B.yaw,B.pulse=performance.now(),D()}),document.addEventListener("pointermove",O=>{let G=f;if(G&&O.pointerId===G.pointer){let $=O.clientX-G.x,B=O.clientY-G.y;if(!G.drag&&Math.abs($)<6)return;if(!G.canvas.isConnected||!G.canvas.getClientRects().length){f=null;return}if(!G.drag){G.drag=!0;try{G.canvas.setPointerCapture(O.pointerId)}catch{f=null;return}G.canvas.classList.add("held")}let W=performance.now();G.velocity=(O.clientX-G.last)*4200/(G.width*Math.max(8,W-G.at)),G.last=O.clientX,G.at=W,G.s.goal=G.yaw+$*4.2/G.width,G.s.target=ih(G.pitch+B*.55/G.width,G.s.full?.28:.18,G.s.full?.74:.56),l=!0,D();return}},{passive:!0}),document.addEventListener("pointerup",le),document.addEventListener("pointercancel",le),document.addEventListener("lostpointercapture",le),document.addEventListener("click",O=>{d&&performance.now()-d.time<550&&d.button.contains(O.target)&&O.detail!==0&&(O.preventDefault(),O.stopImmediatePropagation()),d=null},!0),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(s),s=o=0,r.pause(),f?.canvas.classList.remove("held"),f=null):P()}),e.addEventListener?.("change",()=>{e.matches&&(v=!1),P()}),window.addEventListener("resize",P,{passive:!0});function se(O,G,$=!1){if(m=Zs(O),p=O&&O.status!=="settled"?Tg(O):null,p||(h=null),!O){y=null,x=null;return}let B=O.settings.gameType,W=Nc(O,G),te=kc(B,W,null);_g(te,y,$||e.matches||document.hidden||x!==O.game?.gameId||!!document.querySelector("dialog[open]")),y=te,x=O.game?.gameId}function de(O,G,$){p=wg(O,G,$)}return{sync:P,spin:V,reset:j,auto:Q,pulse:ne,score:se,pieces:S,preview:de}}function R2(e,t){let i=e?.room.game,r=t?.room.game;if(!i||!r||i.gameId!==r.gameId||t.room.status!=="playing")return{};if(r.gameType==="avalon"&&r.missionResults.length>i.missionResults.length)return{seal:r.missionResults.length};if(r.gameType==="undercover"&&r.phase==="vote"&&r.ballot>1&&i.phase!=="vote")return{runoff:!0};if(i.phaseId!==r.phaseId||i.phase!==r.phase)return{};let a={vote:"voted",mission:"missionSubmitted",speech:"speechDone",speaking:"speechDone",discussion:"speechDone"}[r.phase];return a&&!e.privateView?.[a]&&t.privateView?.[a]?{received:!0}:{}}function _f(e,t){return e==="inspect"||e==="gear"&&t?.item==="lens"?"find":e==="gear"&&t?.item==="polygraph"?"notes":e==="draw"?"equipment":e==="keep"?"kept":""}function C2(e,t,i){if(!t||!i||t.gameId!==i.gameId||t.phase===i.phase)return"";let r={selectTeam:"组队已确认",finishSpeech:"发言完毕",speechDone:"发言完毕",vote:"你已投票",mission:"任务牌已提交",showFile:"已公开底牌",lock:"档案已确认",keep:"装备已保留"}[e],a={speech:"开始讨论",vote:"开始投票",speaking:"下一位发言",vote_result:"查看投票结果",round_result:"查看揭晓",mission:"执行任务",mission_result:"查看任务结果",turn:"继续行动",aim:"确认指向",settlement:"查看结果"}[i.phase];return r&&a?r+" · "+a:""}function L2(e,t){return e.privateView.notes.find(i=>i.targetId===t.targetId&&i.slot===t.slot)}function I2(e,t){return!e?.hand||!t?.hand?!1:!!e.actions?.keep==!!t.actions?.keep&&!!e.actions?.gear==!!t.actions?.gear&&e.hand.length===t.hand.length&&e.hand.every((i,r)=>i.id===t.hand[r].id)}var n6={avalon:"王庭已点亮烽火，谁值得托付下一次远征？",undercover:"月色隐去面孔，只有言语会留下痕迹。",cipher:"灯塔扫过雾港。今晚，谁会替你作证？"};function tl(e,t,i,r="",a=t,n=0){if(a)return`<div class="observatory scene-look ${e}" data-id="${e}">
    <h2 id="dialog-title">${It[e].name}${n?" · "+n+" 人":""}</h2>
    <div class="preview-port"><div class="scene-preview complete-board" data-ensemble="${e}"></div></div>
    <div class="preview-bar"><small>拖动空地调整视角</small>${re("close",t?"回到桌面":"返回开桌设置","secondary")}</div>
  </div>`;let s=(o,l,c)=>re("rotate",oe(l,19),"tool rotate-world",!1,'aria-label="'+o+'" data-dir="'+c+'"');return`<div class="observatory ${e}" data-id="${e}">
    ${t||n?`<div class="exhibit-tabs">${re("showTable","立体圆桌","inline",!1,'aria-pressed="'+a+'"')}${re("showIsland","场景模型","inline",!1,'aria-pressed="'+!a+'"')}</div>`:`<div class="small-type">${It[e].name}</div>`}
    <h2 id="dialog-title">${wr[e].title}${a&&n?" · "+n+" 人桌":""}</h2>
    <div class="globe ${a?"complete-board":""}"><div class="plinth-shadow"></div>${Ho(e,a)}</div>
    <div class="orbit-controls">
    ${s("向左转动场景","back","-1")}
    ${i?"":re("autoOrbit",oe("pivot",18)+"<span>自动旋转</span>","inline auto-orbit",!1,'aria-pressed="false"')}
    ${s("向右转动场景","arrow","1")}
    ${s("恢复默认视角","replay","0")}
    </div>
    <small>左右拖动或用方向键转动</small>
    <p class="${r?"legend":""}">${a?t?"桌上的棋子只展示公开装束。":"人数预览 · 开桌后换成实际玩家的棋子。":r||n6[e]}</p>
    ${re("close",t?"回到桌面":"返回开桌设置","secondary")}
  </div>`}function D2(e,t){let i=t?.game;if(!e||!i||e.gameId!==i.gameId||t.status!=="playing")return null;let r=e.phaseId!==i.phaseId;if(i.gameType==="cipher"){let a=i.events.at(-1);if(!a||a.number===e.events.at(-1)?.number)return null;let{code:n,by:s,target:o}=a,l=["fire","wound","out"].includes(n),c=["vouch","witness","aid","return","withdraw"].includes(n);return{from:s,to:o?[o]:[""],kind:l?"clash":c?"rescue":n==="inspect"?"trail":"seal"}}return i.gameType==="undercover"?i.phase==="speaking"&&i.currentSpeakerId!==e.currentSpeakerId?{from:e.currentSpeakerId,to:[i.currentSpeakerId],kind:"trail"}:r&&i.phase==="round_result"?i.lastVote.tied?{to:i.lastVote.tiedIds,kind:"seal"}:{to:[i.lastVote.eliminatedId],kind:"clash"}:r&&i.phase==="vote"?{to:[""],kind:"seal"}:null:r?i.phase==="select"?{from:e.captainId,to:[i.captainId],kind:"trail"}:i.phase==="speech"?{from:i.captainId,to:i.selectedIds,kind:"seal"}:i.phase==="vote_result"?{to:i.selectedIds,kind:i.lastVote.approved?"rescue":"clash"}:i.phase==="mission_result"?{to:[""],kind:i.lastMission.success?"rescue":"clash"}:i.phase==="assassination"?{to:[""],kind:"clash"}:null:null}var P2=e=>Math.max(-1,Math.min(1,e));function U2(e){let t,i,r=0,a=0,n=0,s=0,o=0,l=0,c=0,u=!1;function f(){if(t)for(let p of["--rx","--ry","--mx","--my","--gloss"])t.style.removeProperty(p);cancelAnimationFrame(i),i=0,s=o=l=c=a=n=0,t=null}function d(p){if(i=0,!t?.isConnected||document.hidden||e.matches)return f();let h=Math.max(.002,Math.min(.032,(p-r)/1e3));r=p;for(let y=0;y<2;y++){let x=h*.5;l+=(290*(a-s)-27*l)*x,c+=(290*(n-o)-27*c)*x,s+=l*x,o+=c*x}t.style.setProperty("--mx",50+50*s+"%"),t.style.setProperty("--my",50+50*o+"%"),t.style.setProperty("--rx",-o*4.2+"deg"),t.style.setProperty("--ry",s*6.4+"deg"),t.style.setProperty("--gloss",u?".9":"0"),Math.abs(s-a)+Math.abs(o-n)+Math.abs(l)+Math.abs(c)>.005?i=requestAnimationFrame(d):u||f()}function _(p,h,y){p&&p!==t&&(f(),t=p),t&&(u=!!p,a=h,n=y,i||(r=performance.now()-16,i=requestAnimationFrame(d)))}function v(p){if(e.matches||document.hidden||!p.isPrimary)return;let h=p.target.closest(".poster,.role-window,.card-back,.kit-list>div");if(h&&!h.querySelector(".miniature.held,.piece-mesh.held")){let y=h.getBoundingClientRect();_(h,P2(2*(p.clientX-y.left)/y.width-1),P2(2*(p.clientY-y.top)/y.height-1))}else u&&_(null,0,0)}function m(){u&&_(null,0,0)}return document.addEventListener("pointermove",v,{passive:!0}),document.addEventListener("pointerdown",v,{passive:!0}),document.addEventListener("pointerup",p=>{p.pointerType!=="mouse"&&m()}),document.documentElement.addEventListener("pointerleave",m),document.addEventListener("pointercancel",m),document.addEventListener("visibilitychange",f),e.addEventListener?.("change",f),f}var ct=e=>document.querySelector(e),Pe=ct("#panel"),Xi=ct("#shell");function s6({target:e}){e?.classList?.contains("portrait-strip")&&e.naturalWidth>0&&(e.classList.add("ready"),e.parentElement?.classList.add("has-art"))}document.addEventListener("load",s6,!0);window.addEventListener("online",()=>{for(let e of document.querySelectorAll(".portrait-strip:not(.ready)"))e.complete&&!e.naturalWidth&&(e.src=e.src)});var F2=location.pathname.replace(/invite-(avalon|undercover|cipher)\.html$/,""),ot=m1(ct('meta[name="roundtable-service"]')?.content,()=>localStorage),Mf=ot?"rt.wechat.":"rt.",cr=0,Fr=null,io=null,to=0,rl=!1,Js=[null],al=null,o6=h2(ct("#dust")),Ui=matchMedia("(prefers-reduced-motion: reduce)"),qi=A2(),O2=matchMedia("(max-width:860px)"),Cf=U2(Ui),z2=0,Ra=null,rh=null,Sf=null,Qs=hr("fixedView",!1),ia=null,lh=0;function H2(){clearTimeout(lh),ia&&(ia=null,he?.room.status==="settled"&&er())}function Lf(){Ra?.dispose(),Ra=null}function l6(){let e=Pe.open&&Pe.querySelector(".scene-preview")||null;if(e!==Sf&&(rh?.dispose(),rh=null,Sf=e,e&&(rh=Ld(e,{preview:!0}))),e&&St){let t=he?fc(he.room,he.me):b0(St.id,St.count,Ct.avatar);rh.update(t,{still:Ui.matches})}}function c6(){return Pe.open||document.body.classList.contains("chat-open")}function ch(e){let t=ct(".play-surface");if(!t)return;let i=he.room.status==="settled"&&!ia;t.classList.toggle("result-page",i);let r=ct(".scene-camera");if(r){r.hidden=i;let o=Qs||Ui.matches,l=Ui.matches?"已减少动态效果":o?"开启自动运镜":"固定视角";r.disabled=Ui.matches,r.title=l,r.setAttribute("aria-label",l),r.setAttribute("aria-pressed",String(o))}if(i)return Lf();let a=ia?"result":Qo(he,st).type,n=!!st.mode||["team","vote","target"].includes(a),s=[...t.querySelectorAll(".scene-keys .seat")];Ra||(Ra=Ld(t.querySelector(".scenery"),{paused:c6,thunder:c2})),Ra.update(fc(he.room,he.me),{restore:e,still:Ui.matches,lock:Qs,aiming:n,chosen:M0(he.room,st,a),interactive:n?s.map((o,l)=>o.tagName==="BUTTON"?l:-1).filter(o=>o>=0):null}),(st.mode||st.early)&&Ra.overview?.()}function tn(){cancelAnimationFrame(z2),z2=requestAnimationFrame(()=>{Ra?.refresh();try{l6()}catch{Sf?.classList.add("unavailable")}try{qi.sync()}catch{document.body.classList.add("static-worlds")}})}function hr(e,t,i="localStorage"){try{return JSON.parse(window[i].getItem(Mf+e))??t}catch{return t}}function di(e,t,i="localStorage"){try{t===null?window[i].removeItem(Mf+e):window[i].setItem(Mf+e,JSON.stringify(t))}catch{}}function h6(){return[...crypto.getRandomValues(new Uint8Array(20))].map(e=>e.toString(16).padStart(2,"0")).join("")}function u6(){if(!ot)return{nickname:"赤狐",avatar:0};try{for(let e of["seat","preset","paper-open"])sessionStorage.removeItem("rt.night."+e);if(!ot.exists()){let e=JSON.parse(localStorage.getItem("rt.night.profile")||"null");if(typeof e?.nickname=="string"&&e.nickname.trim()&&Number.isInteger(e.avatar)&&br[e.avatar])return{nickname:Array.from(e.nickname.trim()).slice(0,10).join(""),avatar:e.avatar}}}catch{}return Sc()}var Ct=hr("profile",u6());ot&&ot.exists()&&(cr=hr("revision",0));var kr=hr("sound",!1),Nn=hr("scenic",!0)!==!1,he=null,St=null,eo=null,Oe="",ol="",hh="",Qa=null,N2,wf,il,bi=hr("seat",null,"sessionStorage"),st={},Tf,yf=!1,nl=0,en=0,uh=-1,Ja="012",Kr=null,Kt=null,Jr=[],ah=0,sh,zn,kn,V2=0,nh=null,oh="",Ks=0,ta=0,Fn=0,B2=!0,dh="";uf(kr);var ro=_2({hide:d6});function d6(){if(["archive","restoreBook","confirmBook","eraseBook"].includes(Oe)){io=null,zt();return}let e=Oe==="revealed";K2(),Oe&&["move","notes","find","equipment","assassinate","peek"].includes(Oe)&&zt(),Ja="012",Kr=null,e&&he?.room.status==="playing"&&Ge("private",or(he,!1)),he?.room.status==="playing"&&(Ia(),er())}function Zt(e){clearTimeout(N2);let t=ct("#alerts");t.replaceChildren(),Pe.querySelector(".local-alert")?.remove();let i=Pe.open?document.createElement("div"):t;Pe.open&&(i.className="local-alert",i.role="status",Pe.append(i)),i.textContent=e,N2=setTimeout(()=>{i===t?i.replaceChildren():i.remove()},he&&e.includes(" · ")?1500:3100)}function zt(){kn=null,io=null,ro.disarm(),Oe==="move"&&he&&(Ia(),er()),Oe="",zn=null,Pe.close(),Pe.replaceChildren(),Cf(),tn(),wf?.isConnected&&wf.focus({preventScroll:!0})}function Qr(e=0,t=0){if(!Xs[e]?.items[t]||he||Kt)return;ta=e,Fn=t,qi.pieces.auto(!1),Ge("models",y2(ta,Fn,Ct.avatar,Ui.matches,B2));let i=Pe.querySelector(".model-chip[aria-pressed=true]");if(i){let r=i.parentElement;r.scrollLeft=i.offsetLeft-r.offsetLeft-(r.clientWidth-i.clientWidth)/2}}function Ge(e,t,i=!1){kn=null,document.body.classList.contains("chat-open")&&Ca(!1),Pe.open||(wf=document.activeElement);let r=Pe.scrollTop,a=Oe===e,n=a?document.activeElement:null,s=n?.dataset?.act,o=a&&e==="revealed"&&Pe.querySelector(".role-window"),l=a&&(e==="revealed"||e==="curtain")&&!!Pe.querySelector(".role-window.original");Oe==="config"&&e!=="config"&&St&&(St.expanded=!!Pe.querySelector("details")?.open),e==="config"&&qi.preview(St.id,St.count,Ct.avatar),e!=="confirmBook"&&(io=null),Oe=e,Pe.className=i?"wide":"",Pe.dataset.kind=e;let c=he?.room.game?.duel&&e!=="leave",u=c?'<div class="duel-watch">'+oe("clock",15)+'对峙剩余 <strong data-side-clock role="timer"></strong></div>':"";Pe.innerHTML=re("close",oe("close",20),"tool dismiss",!1,'aria-label="关闭"')+u+t;let f=o&&Pe.querySelector(".role-window");if(f&&o.querySelector("[data-piece]")?.dataset.piece===f.querySelector("[data-piece]")?.dataset.piece&&o.querySelector(".role-live")?.textContent===f.querySelector(".role-live")?.textContent)f.replaceWith(o),o.parentElement.classList.add("updated");else if(l){let d=Pe.querySelector(".print-toggle");d&&G2(d,!0)}if(c&&q2(),Pe.open||Pe.showModal(),Pe.scrollTop=a?r:0,Cf(),tn(),a){if(s){let _=[...Pe.querySelectorAll("button[data-act]:not(:disabled)")].find(m=>m.dataset.act===s&&m.dataset.i===n.dataset.i&&m.dataset.id===n.dataset.id&&m.dataset.dir===n.dataset.dir&&m.dataset.key===n.dataset.key&&m.dataset.value===n.dataset.value),v=_;if(e==="models"&&s==="pickModel"){let m=n.classList.contains("model-chip")?".model-chip[aria-pressed=true]":n.classList.contains("next")?".tool.next":".tool.prev";v=Pe.querySelector(m)||_}v?.focus({preventScroll:!0})}}else{let d=e==="join"&&Pe.querySelector("input:not([type=checkbox])")||Pe.querySelector("#dialog-title")||Pe.querySelector(".dismiss");d?.matches("h2,strong")&&(d.tabIndex=-1),d?.focus({preventScroll:!0})}["revealed","move","notes","find","equipment","assassinate","peek","restoreBook","confirmBook","eraseBook"].includes(e)?ro.arm():ro.disarm()}function G2(e,t){e.closest(".role-window").classList.toggle("original",t),e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"查看立体棋子":"查看原画"),e.innerHTML=oe(t?"cube":"photo",15)+"<span>"+(t?"立体":"原画")+"</span>"}function If(){if(Oe==="resumePrompt"){zt(),On();return}if(["restoreBook","confirmBook","bookOptions","eraseBook"].includes(Oe))return W2();if(Oe==="models"&&dh==="config"&&St&&!he){dh="",Ge("config",Ma(St,Ct),!0),Pe.querySelector("[data-act=browse]")?.focus({preventScroll:!0});return}if(Oe==="world"&&!he)return Ge("config",Ma(St,Ct),!0);if(Oe==="library"&&hh==="guide")return Ef("cipher",ol);if(Oe==="library"&&hh==="config"||Oe==="guide"&&ol==="config")return Ge("config",Ma(St,Ct),!0);zt()}Pe.addEventListener("cancel",e=>{e.preventDefault(),If()});Pe.addEventListener("click",e=>{if(e.target!==Pe)return;let t=Pe.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&If()});function La(){ia=null,clearTimeout(lh),Lf(),en++,clearTimeout(Tf),he=null,bi=null,st={},uh=-1,nl=0,Fr=null,clearInterval(sh),oh="",el("lobby"),qi.score(null),di("seat",null,"sessionStorage"),di("preset",null,"sessionStorage"),zt(),document.title="圆桌密令 · 游戏大厅",document.body.classList.remove("chat-open"),ct("#connection").textContent="",On()}var ao=d1(e=>{let t=Xi.querySelector(".hall-sky");if(!t||he||Kt){ao.stop();return}let i=Xi.querySelector(".welcome h1");i&&i.textContent!==e.title&&(i.textContent=e.title),!(t.dataset.sky===e.id&&!(t.complete&&!t.naturalWidth))&&(t.dataset.sky=e.id,t.classList.remove("lit"),t.src="./art/night/"+e.file)});Xi.addEventListener("load",({target:e})=>{e.classList?.contains("hall-sky")&&e.naturalWidth&&e.classList.add("lit")},!0);Xi.addEventListener("error",({target:e})=>{e.classList?.contains("hall-sky")&&!e.src.endsWith("/wintergarden.webp")&&(e.dataset.sky="fallback",e.src="./art/night/wintergarden.webp")},!0);function ll(){!document.hidden&&Xi.querySelector(".hall-sky")?ao.start():ao.stop()}window.addEventListener("pageshow",ll);window.addEventListener("pagehide",ao.stop);window.addEventListener("online",ll);document.addEventListener("visibilitychange",ll);function On(){let e=ot?{active:Fr,linked:cr>0}:null;if(Ig(Xi,Ct,Nn,e))return ll();Cf(),Xi.innerHTML=Pg(Ct,kr,Nn,e,Fo()),ll(),tn()}function no(e){Ct={nickname:e.nickname,avatar:e.avatar},cr=e.revision||0,di("profile",Ct),ot&&di("revision",cr)}async function fh(){if(!ot?.exists())return;let e=++to;try{let t=await so({op:"book"});if(e!==to||he||Kt||bi)return;t.profile?no(t.profile):cr&&(ot.forget(),no(Sc()),Zt("原存档已失效，请重新保存名片。")),Fr=t.active,(!Pe.open||Fr)&&On()}catch{e===to&&Zt("云存档暂时无法连接，网络恢复后会重试。")}}async function Pf(e){if(!ot){no(e);return}if(cr&&Ct.nickname===e.nickname&&Ct.avatar===e.avatar)return;++to;let t=await so({op:"save",nickname:e.nickname,avatar:e.avatar,revision:cr});no(t.profile)}function $2(){eo={...Ct},Ge("profile",zg(Ct,ot?{linked:!!cr}:null))}function W2(){!ot||he||Kt||Ge("archive",x1(Ct,cr>0))}function j2(){++to,ot.forget(),di("profile",null),di("revision",null),Ct=Sc(),cr=0,Fr=null,Js=[null],al=null,La()}async function sl(e){if(rl||Qa)return;let t=document.activeElement;rl=!0,document.body.classList.add("busy"),t?.setAttribute("aria-busy","true");try{await e()}catch(i){i.code==="PROFILE_CHANGED"&&(await fh(),Oe==="profile"&&$2()),Zt(typeof i.code=="string"?i.message:"暂时连接不上云存档，请重试。")}finally{t?.removeAttribute("aria-busy"),document.body.classList.remove("busy"),rl=!1}}async function bf(e){if(!ot)return Ge("history",Ng(hr("history",[]).filter(i=>Object.hasOwn(It,i.id))));let t={ok:!0,total:0,wins:0,before:null,entries:[]};return ot.exists()?sl(async()=>{let i=await so({op:"history",before:e.at(-1)});he||Kt||(Js=e,al=i.before,Ge("history",Dd(Ct,i,e.length)),Pe.scrollTop=0)}):Ge("history",Dd(Ct,t))}function f6(){!ot||!Fr?.token||he||Kt||(++en,zt(),bi=Fr.token,di("seat",bi,"sessionStorage"),Fr=null,history.replaceState(null,"",F2),Xi.innerHTML='<main class="lobby">'+zf()+"</main>",Uf())}function k2(e){St={id:e,count:5,options:{},expanded:!1},Ge("config",Ma(St,Ct),!0)}function Ef(e,t){ol=t;let i=e==="cipher"?re("library",oe("book",16)+"实体版装备索引","inline physical-help"):"";Ge("guide",p1(e)+i+`<div class="guide-bottom">${re("rulesBack",t==="game"?"回到桌面":t==="config"?"返回开桌设置":"开始游戏","primary",!1,'data-id="'+e+'"')}</div>`)}function p6(e){if(ot)return;let{room:t}=e,i=t.game,r=hr("history",[]);r.some(a=>a.key===i.gameId)||(r.unshift({key:i.gameId,id:t.settings.gameType,at:new Date().toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),count:t.players.length,...Jc(e)}),di("history",r.slice(0,30)))}function Ca(e){let t=ct(".conversation");if(!t)return;e=!!e&&O2.matches;let i=document.body.classList.contains("chat-open");document.body.classList.toggle("chat-open",e),Ra?.refresh();for(let r of Xi.querySelectorAll(".table-bar, #game-area, #personal, .chat-preview"))r.inert=e;e?(i||(nh=document.activeElement),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),ct("#messages").scrollTop=ct("#messages").scrollHeight,ct(".chat-preview")?.classList.remove("unread"),t.focus({preventScroll:!0})):i&&(t.removeAttribute("role"),t.removeAttribute("aria-modal"),nh?.isConnected&&nh.focus({preventScroll:!0}),nh=null)}O2.addEventListener?.("change",()=>Ca(!1));document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!document.body.classList.contains("chat-open"))return;let t=ct(".conversation"),i=Array.from(t.querySelectorAll('button:enabled,input:enabled,[tabindex="0"],#messages')).filter(n=>n.getClientRects().length),r=i[0],a=i.at(-1);(document.activeElement===t||document.activeElement===(e.shiftKey?r:a))&&(e.preventDefault(),(e.shiftKey?a:r)?.focus())});function m6(e){let t=ct(".chat-context"),i=e.room.game;if(!t)return;let r=i?.phase,a=e.room.status==="playing"&&(Ws(e)?.can||r==="vote"&&e.privateView.alive!==!1&&!e.privateView.voted||r==="select"&&i.captainId===e.me||r==="mission"&&i.selectedIds.includes(e.me)&&!e.privateView.missionSubmitted||r==="turn"&&i.actorId===e.me||r==="aim"&&i.actorId===e.me||(r==="keep"||r==="disclose")&&i.keeperId===e.me||r==="duel");if(t.hidden=!a,!a)return;let n={vote:"轮到你投票",select:"你是队长，请选队",mission:"轮到你出牌",turn:"轮到你行动",aim:"请确认指向",keep:"请选择保留的装备",disclose:"请选择要公开的底牌",duel:"对峙进行中"},s=Ws(e)?.can?Qd:n[r];t.dataset.phase!==r&&(t.dataset.phase=r,t.innerHTML=oe("flag",16)+"<span>"+s+"</span>回桌"+oe("right",15))}function g6(e){let t=ct("#messages"),i=e.messages,r=i.at(-1);if((r?.id||0)===uh)return;let a=t.scrollHeight-t.scrollTop-t.clientHeight<65,n=t.scrollTop;uh=r?.id||0,t.innerHTML=i.length?i.map(l=>a2(e,l)).join(""):'<div class="silence">'+oe("chat",30)+"<p>这里还很安静</p><small>可以当面说，也可以在这里讨论。</small></div>",t.scrollTop=a||r?.playerId===e.me?t.scrollHeight:n;let s=e.room.players.find(l=>l.id===r?.playerId),o=ct(".chat-preview");o.innerHTML=oe("chat",17)+"<span>"+(s?e.room.players.indexOf(s)+1+" 号 "+Ae(s.nickname)+"　"+Ae(r.text):"打开同桌讨论")+"</span>"+oe("right",16),o.classList.toggle("unread",!!r&&r.playerId!==e.me&&!document.body.classList.contains("chat-open"))}function Ia(){st={mode:"",player:"",slot:null,own:null,players:[],early:!1}}function q2(){let e=Pe.querySelector("[data-side-clock]");if(!e)return;let t=Math.max(0,Math.ceil((Ks-performance.now())/1e3)),i=t?t+" 秒":"结算中";e.textContent!==i&&(e.textContent=i),e.parentElement.classList.toggle("urgent",t<6)}function Df(){clearInterval(sh);let e=ct("[data-until]");if(!e){oh="";return}let t=Math.max(0,he.privateView?.remainingMs??Number(e.dataset.until)-Date.now()),i=he.room.game.gameId+":"+e.dataset.until,r=performance.now()+t;Ks=i===oh?Math.min(Ks,r):r,oh=i;let a=ct(".deadline-line"),n=e.closest(".center-mark");function s(){let o=Math.max(0,Math.ceil((Ks-performance.now())/1e3)),l=o?o+" 秒":"结算中";if(e.textContent!==l&&(e.textContent=l),Pe.open&&q2(),a){let c=Math.min(1,Math.max(0,(Ks-performance.now())/24e3));a.style.setProperty("--left",c),n?.style.setProperty("--life",c),n?.classList.toggle("urgent",o<6),a.classList.toggle("last",o<6)}(!o||!e.isConnected)&&clearInterval(sh)}s(),Ks>performance.now()&&(sh=setInterval(s,200))}var Hn=!1;function er(e=!1,t={}){let i=ct("#game-area"),{room:r,me:a}=he,n=r.game,s=Hn;qi.score(r,null,Hn),Hn=!1;let o=i.contains(document.activeElement)?document.activeElement.dataset:null,l=i2(he,st,ia);if(i.source===l){ch(s);return}let c=new Set([...i.querySelectorAll(".crew-seat i")].map(f=>f.textContent));i.source=l,i.innerHTML=l,ch(s);let u=i.querySelector(".actions .ack");if(!Ui.matches&&!document.hidden&&!Pe.open&&(t.received&&u?.classList.add("received"),t.seal&&i.querySelector('.stamp[data-i="'+t.seal+'"]')?.classList.add("sealed-now"),t.runoff&&i.querySelector(".scene-keys")?.classList.add("runoff"),n?.phase==="select"&&n.captainId===a&&st.players.length))for(let f of i.querySelectorAll(".crew-seat"))c.has(f.querySelector("i").textContent)||f.classList.add("joined");tn(),Df(),e&&!Ra&&i.firstElementChild.classList.add("arrive"),o?.act&&[...i.querySelectorAll("button")].find(d=>d.dataset.act===o.act&&d.dataset.id===o.id&&d.dataset.i===o.i)?.focus({preventScroll:!0})}function X2(e){try{return x6(e),!0}catch(t){return console.error("Table view could not be rendered:",t.name),Pe.close(),Pe.replaceChildren(),Oe="",he=null,bi=e.token,di("seat",bi,"sessionStorage"),Xi.innerHTML='<main class="lobby"><h2>桌面暂时无法显示</h2>'+re("retry","重新载入本桌","primary")+re("home","返回大厅","secondary")+"</main>",!1}}function v6(e,t){let i=e.room.game;return i?i.phase==="duel"||i.currentSpeakerId===e.me&&t?.currentSpeakerId!==e.me||i.phaseId!==t?.phaseId&&(["vote","mission","speech","assassination"].includes(i.phase)||i.actorId===e.me||i.keeperId===e.me||i.captainId===e.me):!1}function x6(e){if(he&&(e.token!==he.token||e.version<he.version))return;if(he&&e.version===he.version){e.room.game?.duel&&(he=e,Df());return}let t=he,i=e.room.game,r=t?.room.game,a=e.room.settings.gameType;if(a==="cipher"&&i&&i.variant!=="harbour-1"){La(),Zt(ot?"规则版本已更新，请刷新后再试。":"本机服务仍在使用旧规则，请从新版启动器进入。");return}let n=!he||r?.gameId!==i?.gameId,s=n||i?.phaseId!==r?.phaseId,o=a==="cipher"&&i,l=e.room.status==="settled";(n||!l)&&(ia=null,clearTimeout(lh)),l&&!n&&!Hn&&!Ui.matches&&!document.hidden&&t.room.status==="playing"&&(ia=kg(t,e),ia&&(lh=setTimeout(H2,2500))),he=e,(!bi||bi!==e.token)&&(bi=e.token,di("seat",bi,"sessionStorage")),n&&(di("preset",Yd(e.room.settings),"sessionStorage"),zt(),hh="",Ca(!1),document.title=It[a].name+" · 圆桌密令",el(a),Ja="012",Kr=null,ao.stop(),Lf(),Xi.innerHTML=r2(e,kr),uh=-1);let c=o&&i.phase==="duel"&&(!r?.duel||r.duel.to!==i.duel.to||n);if((c||l&&(n||t?.room.status!=="settled"))&&(Ca(!1),Oe&&Oe!=="leave"&&zt(),c&&ct("#alerts").replaceChildren()),o&&!e.privateView?.actions?.lock&&(Ja="012",Kr=null),i?.phase==="vote"&&e.privateView?.voted&&!st.early&&(st.players=[],st.approved=null),r?.duel&&i&&!i.duel&&!l&&Pe.open&&Pe.querySelector("[data-side-clock]")){let y=!Qa&&["move","equipment"].includes(Oe);zt(),y&&Zt("对峙已结束，未提交的操作已收起")}if(Oe==="peek"&&s&&K2(),(Oe==="world"||Oe==="seat")&&v6(e,r)&&zt(),s){Ia();let y=kn&&o&&kn.gameId===i.gameId&&!c&&!i.duel&&e.privateView.alive&&!l;if((["assassinate","replace","seat","equipment-cover"].includes(Oe)||Oe==="move"&&!y||l)&&zt(),o&&!y&&["equipment","notes"].includes(Oe)&&(e.privateView.alive!==t?.privateView.alive||r?.duel||c?zt():Oe==="equipment"?I2(t.privateView,e.privateView)||Ge("equipment",Jo(e)):e.privateView.actions.keep?Ge("equipment",Jo(e,!0)):JSON.stringify(e.privateView.notes)!==JSON.stringify(t.privateView.notes)&&Ge("notes",Kc(e))),l)p6(e),Ut("done"),!ia&&!Ui.matches&&o6(innerWidth*.42,innerHeight*.36,24);else if(n||i?.phase!==r?.phase||i?.actorId!==r?.actorId){let x=n?"open":i?.phase==="duel"?"duel":"phase";!n&&i?.phase==="mission_result"?x=i.lastMission.success?"crest":"dim":!n&&i?.phase==="vote_result"?x=i.lastVote.approved?"crest":"dim":!n&&i?.phase==="round_result"?x=i.lastVote.tied?"phase":"dim":!n&&o&&r?.duel&&!i.duel&&(x=D2(r,e.room)?.kind==="rescue"?"rescue":"dim"),Ut(x)}}else i?.phase==="speaking"&&i.currentSpeakerId===e.me&&r?.currentSpeakerId!==e.me&&Ut("phase");let u=Ta(e),f=e.room.status==="playing",d=f?re("private",oe("lock",16)+qc(a),"private-action",!1,'title="点按打开，长按快速查看，松开收起"'):"",_=f&&o?re("equipment",oe("case",16)+"装备"+(e.privateView.hand.length?" · "+e.privateView.hand.length:""),"gear-action"):"",v=`<div class="my-seat">${pi(u.avatar)}<span>${Ae(u.nickname)}<small>${u.isHost?"房主":"玩家"} · ${e.room.players.indexOf(u)+1} 号位</small></span>${d}${_}</div>`,m=ct("#personal");m.source!==v&&(m.innerHTML=v,m.source=v);let p=e.room.players.filter(y=>y.bot).length;ct("#roster").textContent=e.room.players.length+" 人"+(p?" · "+p+" 位虚拟桌友":"");let h=f&&e.privateView?.alive===!1;ct("#talk input").disabled=ct("#talk button").disabled=h,ct("#talk input").placeholder=h?"出局后仅可旁观":"说点什么…",ct('.table-bar [data-act="notes"]')?.toggleAttribute("hidden",!f),er(n||r?.phase!==i?.phase,R2(t,e)),g6(e),m6(e),f&&n&&!c&&o&&e.privateView.actions.keep?Ge("equipment-cover",t2()):f&&n&&!c?(Ca(!1),Ge("private",or(e,!1))):f&&Oe==="revealed"&&s?o&&JSON.stringify(t.privateView.files)!==JSON.stringify(e.privateView.files)?Ge("private",or(e,!1)):o?Ge("revealed",or(e,!0)):!o&&r?.phase!==i?.phase&&Ge("revealed",or(e,!0)):(Oe==="log"||Oe==="round")&&_6(),f&&o&&!n&&e.privateView.roleKey!==t.privateView.roleKey&&!c&&Oe!=="leave"&&(Ca(!1),Ge("private",or(e,!1)),Zt("你的档案发生变化，请重新确认身份")),f&&o&&Oe==="find"&&zn&&!e.privateView.notes.some(y=>y.targetId===zn.targetId&&y.slot===zn.slot&&y.value===zn.value&&y.turn===zn.turn)&&(zt(),Zt("底牌已变化，这条线索已移除"))}async function so(e){return ot?ot.call(e):Mc("/api/table",e)}function Z2(){nl=0,ct("#connection").textContent=""}function Vn(e=ot?1050:700){clearTimeout(Tf),bi&&(Tf=setTimeout(Uf,document.hidden?15e3:e))}function Y2(){let e=Dg(he?.room.settings||hr("preset",null,"sessionStorage"));La(),St=e,Ge("expired",Ug(e))}async function Uf(){if(!bi)return;if(yf){Vn();return}yf=!0;let e=bi,t=en;try{let i=ot?he?.version:void 0,r=await so({op:"sync",token:e,version:i});if(t!==en||e!==bi)return;nl&&(Hn=!0),Z2(),document.hidden||(r.unchanged?(Hn=!1,he?.version===r.version&&he?.room.game?.duel&&Number.isFinite(r.remainingMs)&&(he.privateView.remainingMs=r.remainingMs,Df())):X2(r))}catch(i){if(t!==en||e!==bi)return;["NO_ROOM","NO_SESSION"].includes(i.code)?Y2():(nl++,ct("#connection").textContent="连接中断，正在重新连接…",!he&&!ct("#reconnect")&&(Xi.innerHTML='<main class="lobby" id="reconnect">'+zf()+re("home","返回大厅","secondary")+"</main>"))}finally{yf=!1;let i=ot?he?.room.game?.duel?600:he?.room.status==="settled"?2600:he?.room.status==="waiting"?1350:1100:650;Vn(Math.min(7500,i*2**nl))}}function zf(){return"<h2>正在回到房间…</h2>"}async function ea(e,t={}){if(Qa)return!1;let i=e==="create"||e==="join",r={op:e,...t};i||(r.token=bi);let a=i?JSON.stringify(r):null;r.requestId=i&&il?.signature===a&&Date.now()-il.time<115e3?il.id:h6();let n=en;Qa=r,document.body.classList.add("busy");let s=document.activeElement;s?.setAttribute("aria-busy","true");try{i&&ot&&await Pf({nickname:t.nickname,avatar:t.avatar});let o=await so(r);if(n!==en)return!1;if(il=null,e==="leave")return La(),!0;Z2();let l=X2(o);return Vn(),l}catch(o){if(n!==en)return!1;if(i&&o.code==="ACTIVE_ROOM"&&o.active)return Fr=o.active,Ge("resumePrompt",S1(Fr)),!1;o.code==="PROFILE_CHANGED"&&await fh();let l=typeof o.code=="string";return i&&!l&&(il={signature:a,id:r.requestId,time:Date.now()}),!i&&["NO_SESSION","NO_ROOM"].includes(o.code)?(e==="leave"?La():Y2(),!1):e==="leave"&&!l?(Zt("连接中断，请稍后再试"),!1):(i||Vn(0),Zt(l?o.message:"网络连接失败，请重试"),!1)}finally{Qa=null,s?.removeAttribute("aria-busy"),document.body.classList.remove("busy")}}function Er(e,t={}){let i=he.room.game,{phaseId:r,gameId:a}=i;return ea("play",{action:e,payload:t,phaseId:r,gameId:a}).then(n=>{n&&he?.room.game?.phaseId===r&&Ut("send");let s=n&&C2(e,i,he?.room.game);return s&&!Oe&&Zt(s),n})}function _6(){let e=Oe==="round"?$c(he,V2):Wc(he);if(!e||Pe.source===e)return;let t=[...Pe.querySelectorAll("details[open]")].map(a=>a.dataset.report),i=document.activeElement?.closest("details")?.dataset.report,r=Pe.scrollTop;Ge(Oe,e),Pe.source=e;for(let a of Pe.querySelectorAll("[data-report]"))t.includes(a.dataset.report)&&(a.open=!0),a.dataset.report===i&&a.querySelector("summary")?.focus({preventScroll:!0});Pe.scrollTop=r}function y6(){if(kr=!kr,uf(kr),el(Kt?"cipher":he?.room.settings.gameType||"lobby"),di("sound",kr),Ut(),Oe==="tools"){Ge("tools",Xd(Nn,kr));return}let e=ct('[data-act="sound"]'),t=document.activeElement===e;e.outerHTML=Hc(kr),t&&ct('[data-act="sound"]')?.focus({preventScroll:!0}),Zt(kr?"音效已开启":"音效已关闭")}function b6(){let{players:e,settings:t}=he.room,i=Object.entries(It).filter(([r])=>r!==t.gameType).map(([r,a])=>{let n=e.length<a.min||e.length>a.max;return re("other",`<span class="mini-art">${En(r)}</span><span>${a.name}<small>${a.min}–${a.max} 人${n?" · 当前人数不符":""}</small></span>${oe("right")}`,"game-row",n,'data-id="'+r+'"')}).join("");Ge("switch",`<div class="sheet"><h2 id="dialog-title">换个游戏</h2><p>保留本桌 ${e.length} 人，选好后直接开始下一局。</p>${i}</div>`)}function M6(e){let{room:t}=he,i=Qo(he,st);if(t.settings.gameType==="cipher")return st.mode?Rf(st.mode,e):Ge("seat",e2(he,e));if(["team","vote","target"].includes(i.type)){if(st.players.includes(e))st.players=st.players.filter(r=>r!==e);else if(i.type==="team"){if(st.players.length===t.game.required){Zt("队员已选满");return}st.players.push(e)}else st.players=[e];Ut("select"),er()}}async function S6(){if(!he){La();return}if(he.room.status==="settled"){await ea("leave");return}Ge("leave",`<div class="sheet"><h2 id="dialog-title">离开房间？</h2><p>${he.room.status==="playing"?"离开后无法重返本局。有其他真人在场时，虚拟桌友会接替你。":"你的座位会被释放。"}${Ta(he).isHost?"房主将自动交给下一位真人，最后一位离开后房间关闭。":""}</p>${re("close","留在桌边","primary")}${re("leave","确认离开","secondary")}</div>`)}function w6(){let e=ct("#talk input"),t=e.value.trim();t&&ea("chat",{text:t}).then(i=>{i&&(e.value.trim()===t&&(e.value=""),Ut("send"))})}var K2=x2({canOpen(){return Qa||document.hidden||Pe.open||he?.room.status!=="playing"||he.privateView?.actions?.lock||he.room.game?.duel?null:he.room.game.gameId},reveal(){Ge("peek",or(he,!0))},conceal(){Oe==="peek"&&zt()}});document.addEventListener("click",async e=>{let t=e.target.closest("button[data-act]");if(!t||t.disabled)return;let{act:i,id:r,i:a}=t.dataset;if(i.startsWith("pf-"))return Q2(i.slice(3),t.dataset);if((Qa||rl)&&!["close","sound","dismiss-chat"].includes(i))return;let n=he?.room.settings.gameType;switch(i){case"retry":return location.reload();case"results":return H2();case"toolbox":return Ge("tools",Xd(Nn,kr));case"camera":Qs=!Qs,di("fixedView",Qs),ch(!1),Zt(Qs?"已固定视角":"已开启自动运镜");return;case"sound":return y6();case"models":return dh="lobby",Ut("open"),Qr(1,0);case"browse":return Oe!=="config"?void 0:(dh="config",Ut("open"),Qr(Number(a),0));case"compare":return Oe!=="models"||ta>3?void 0:(B2=a==="1",Ut("select"),Qr(ta,Fn));case"section":return Ut("select"),Qr(Number(a),0);case"pickModel":return Ut("select"),Qr(ta,Number(a));case"adopt":{let s=uc(ta,Fn);if(Oe!=="models"||s<0||Number(a)!==s)return;let o=Ct.nickname===br[Ct.avatar]?br[s]:Ct.nickname;return sl(async()=>{await Pf({nickname:o,avatar:s}),On(),Ut("open"),Oe==="models"&&Qr(ta,Fn)})}case"homePiece":{let s=Pe.querySelector("[data-act=spinPiece]");return qi.pieces.auto(!1),s&&(s.setAttribute("aria-pressed","false"),s.querySelector("span").textContent="自动旋转"),qi.pieces.turn()}case"spinPiece":{let s=qi.pieces.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"togglePrint":{G2(t,!t.closest(".role-window").classList.contains("original")),tn();return}case"artMode":{Pe.open&&zt(),Nn=!Nn,di("scenic",Nn),Ut("open"),On(),ct(".masthead .hall-more")?.focus({preventScroll:!0});return}case"curtain":{let s=b2(he?.room,he?.messages||[],Number(a));if(!s)return;Ut("select"),Ge("curtain",s),Pe.scrollTop=0;return}case"world":return Oe==="config"&&(St.expanded=!!Pe.querySelector("details")?.open),Object.hasOwn(It,r)?(Ut("open"),he||qi.preview(r,St.count,Ct.avatar),Ge("world",tl(r,!!he,Ui.matches,Zs(he?.room)?.caption,!0,he?0:St.count))):void 0;case"showIsland":case"showTable":return Oe!=="world"?void 0:(Af(),Ge("world",tl(n||St.id,!!he,Ui.matches,Zs(he?.room)?.caption,i==="showTable",he?0:St.count)));case"rotate":{let s=Pe.querySelector(".observatory")?.dataset.id;if(!s)return;let o=Number(t.dataset.dir);return o?qi.spin(s,o*Math.PI/4):(Af(),qi.reset(s)),Ut("select")}case"autoOrbit":{let s=qi.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"close":return If();case"manual":return J2();case"exitManual":return di("paper-open",null,"sessionStorage"),Kt=null,Jr=[],La(),Ge("config",Ma(St,Ct),!0);case"library":return hh=Oe,Ge("library",v2());case"move":return Rf(t.dataset.command);case"equipment":return Ge("equipment",Jo(he));case"notes":return Ge("notes",Kc(he));case"checkSeat":return Rf("inspect",r);case"sameAim":return Er("aim",{targetId:he.room.game.seats.find(s=>s.id===he.me).markId});case"sortFile":{let s=Number(a);if(Kr==null)Kr=s;else{let o=[...Ja];[o[s],o[Kr]]=[o[Kr],o[s]],Ja=o.join(""),Kr=null}return Ut(),Ge("revealed",or(he,!0,Ja,Kr))}case"lock":return zt(),Er("lock",{order:Ja});case"keep":return Oe==="equipment"&&he.privateView.actions.keep?.some(s=>s.item===r)?ev("keep",{item:r},t):void 0;case"pickFile":return T6(t);case"cancelMove":return zt(),Ia(),er();case"commit":return E6();case"choose":return Ut("open"),k2(r);case"instructions":return Ef(r,"lobby");case"history":return bf([null]);case"older":return al?bf([...Js,al]):void 0;case"newer":return Js.length>1?bf(Js.slice(0,-1)):void 0;case"profile":case"editCard":return $2();case"archive":return W2();case"resume":return f6();case"restoreBook":return Ge("restoreBook",_1(!!cr));case"useBook":{if(Oe!=="confirmBook"||!io||!ot)return;++to;let s=io;try{ot.use(s.key)}catch(o){return Zt(o.message)}no(s.profile),Js=[null],al=null,La(),Fr=s.active,On(),Zt("已恢复名片和对局记录");return}case"copyBook":{if(Oe!=="archive"||!cr||!ot?.key())return;try{await navigator.clipboard.writeText(ot.key()),Zt("存档码已复制。请妥善保存，不要转发。")}catch{Zt("请点「显示存档码」后手动复制。")}return}case"revealBook":{if(Oe!=="archive"||!cr||!ot?.key())return;let s=ct("#backup-value"),o=s.parentElement.hidden;s.parentElement.hidden=!o,t.setAttribute("aria-pressed",String(o)),t.innerHTML=oe("eye",16)+(o?"隐藏存档码":"显示存档码"),s.value=o?ot.key():"",o?(s.select(),ro.arm()):ro.disarm();return}case"bookOptions":return Ge("bookOptions",b1());case"erasePrompt":return Ge("eraseBook",M1());case"forgetBook":ot&&Oe==="bookOptions"&&(j2(),Zt("已在本机退出，原云存档仍保留。"));return;case"avatarGroup":return Oe!=="profile"||t.getAttribute("aria-pressed")==="true"?void 0:(Pe.querySelectorAll(".look-tab").forEach(s=>s.setAttribute("aria-pressed",s===t)),ct("#looks").innerHTML=Jd(eo.avatar,a==="1"),Ut("select"));case"avatar":{if(Oe!=="profile"||!Mn(Number(a)))return;let s=ct("#nickname");return s.value===br[eo.avatar]&&(s.value=br[a]),eo.avatar=Number(a),ct("#pawn-choice").innerHTML=Kd(eo.avatar),tn(),Pe.querySelectorAll(".avatar-option").forEach(o=>o.setAttribute("aria-pressed",o===t)),Ut()}case"restoreTable":return Oe==="expired"&&St?Ge("config",Ma(St,Ct),!0):void 0;case"join":return Ge("join",Vc(Ct,"",!!ot));case"rules":return Ef(n||St.id,n?"game":"config");case"rulesBack":return ol==="game"?zt():ol==="config"?Ge("config",Ma(St,Ct),!0):k2(r);case"speechMode":{if(Oe!=="config")return;St.options.free=r==="free";for(let s of Pe.querySelectorAll(".speech-options button"))s.setAttribute("aria-pressed",String(s===t));return Ut("select")}case"setCount":{if(Oe!=="config")return;let{min:s,max:o}=It[St.id],l=Number(a);return!Number.isInteger(l)||l<s||l>o||l===St.count?void 0:(St.count=l,St.expanded=!!Pe.querySelector("details")?.open,Ge("config",Ma(St,Ct),!0),Ut("select"))}case"quick":case"create":{let{id:s,count:o,options:l}=St,c={speechMode:l.free?"free":"ordered",rolePreset:o>=7&&l.advanced?"advanced":"classic",hiddenVote:!!l.hiddenVote,earlyAssassin:!!l.earlyAssassin,undercoverCount:o>=7&&l.double?2:1};await ea("create",{gameType:s,count:o,settings:c,...Ct,quick:i==="quick"});return}case"invite":{let s=["127.0.0.1","localhost","[::1]"].includes(location.hostname),o=Id(location.href,he.code,ot?n:null);return Ge("invite",`<div class="sheet"><h2 id="dialog-title">邀请同桌</h2>
        <p>${ot?"朋友可在微信输入房间号，也可以通过链接在网页入座。":s?"当前是本机试玩。可在新标签页打开链接，模拟另一位玩家。若要用多部手机，请用局域网入口开桌。":"把链接分享给同一网络的朋友。打开后只需确认昵称，就能入座。"}</p>
        <label for="invite-link">房间号　${he.code}</label>
        <input class="field" id="invite-link" value="${Ae(o)}" readonly>
        ${re("copy-link",oe("copy")+"复制邀请链接","primary")}
        ${ot&&navigator.share?re("sendInvite","系统分享","secondary"):""}</div>`)}case"sendInvite":{if(!ot||Oe!=="invite"||!navigator.share||!he)return;try{await navigator.share({title:It[n].name+" · 圆桌密令",text:"一起玩"+It[n].name+" · 房间号 "+he.code,url:Id(location.href,he.code,n)})}catch(s){s.name!=="AbortError"&&Zt("可改用复制邀请链接")}return}case"copy-link":{let s=ct("#invite-link");s.focus(),s.select();try{await navigator.clipboard.writeText(s.value),Zt("已复制邀请链接")}catch{Zt("链接已选中，可长按或用快捷键复制")}return}case"copy":try{await navigator.clipboard.writeText(he.code),Zt("已复制房间号 "+he.code)}catch{Zt("在相同网页输入房间号 "+he.code)}return;case"exit":case"home":return S6();case"addBot":case"start":case"leave":case"rematch":return ea(i);case"ready":return ea("ready",{ready:!Ta(he).ready});case"replacePrompt":{let s=he.room.players.find(l=>l.id===r&&l.disconnected);if(!s)return;let o=he.room.status==="waiting";return Ge("replace",`<div class="sheet"><h2 id="dialog-title">${o?"移出":"替换"}离线玩家？</h2>
        <p>${Ae(s.nickname)} 已超过 90 秒未连接。${o?"移出后座位将空出。":"将由虚拟桌友接手，原玩家无法再回到本局。"}${s.isHost?"你将成为新房主。":""}此操作无法撤销。</p>
        ${re("replace",o?"确认移出":"确认替换","danger",!1,'data-id="'+r+'"')}${re("close","再等等","secondary")}</div>`)}case"replace":return zt(),ea("replace",{targetId:r,gameId:he.room.game?.gameId||""});case"removeBot":return ea("removeBot",{targetId:r});case"switch":return b6();case"other":return ea("rematch",{gameType:r});case"log":return Pe.source=Wc(he),Ge("log",Pe.source);case"round":{let s=$c(he,Number(a));if(!s)return;V2=Number(a),Pe.source=s,Ut("select"),Ge("round",s),Pe.scrollTop=0;return}case"discussion":return Ca(!0);case"dismiss-chat":return Ca(!1);case"private":return Ge("private",or(he,!1));case"reveal":return Kr=null,Ut("open"),Ge("revealed",or(he,!0,Ja));case"early":return zt(),st.early=!0,st.players=[],er();case"cancelEarly":return Ia(),er();case"guestInfo":{let s=n2(he,r);s&&Ge("seat",s);return}case"seat":return M6(r);case"vote":return Er("vote",{targetId:st.players[0]});case"clearTeam":return Qo(he,st).type!=="team"?void 0:(st.players=[],Ut("select"),er(),ct(".seat.selectable")?.focus({preventScroll:!0}));case"team":return Er("selectTeam",{selectedIds:st.players});case"approve":case"reject":{let s=i==="approve";return st.approved=st.approved===s?null:s,Ut("select"),er()}case"submitVote":return typeof st.approved=="boolean"&&Er("vote",{approved:st.approved});case"undoSpeech":case"discuss":case"endTalk":return Er(i,{});case"success":case"sabotage":return Er("mission",{success:i==="success"});case"target":{let s=he.room.players.find(o=>o.id===st.players[0]);return s?Ge("assassinate",`<div class="sheet"><h2 id="dialog-title">确认刺杀${Ae(s.nickname)}？</h2><p>猜错则好人获胜。确认后本局立即结束，无法撤销。</p>
        ${re("assassinate","确认刺杀","danger")}${re("close","重新选择","secondary")}</div>`):void 0}case"assassinate":return zt(),Er("assassinate",{targetId:st.players[0],early:st.early});case"speak":return Ws(he)?.can&&Er(n==="undercover"?"finishSpeech":"speechDone",{})}});document.addEventListener("input",e=>{if(e.target.id==="confirm-erase"&&(ct("#erase-book .danger").disabled=e.target.value!=="删除"),e.target.id==="find-item"){let t=new Set(p2(e.target.value).map(r=>r[1])),i=Array.from(Pe.querySelectorAll("details"));i.forEach(r=>{r.hidden=!t.has(r.dataset.item)}),ct("#match-count").textContent=t.size+" / "+i.length,Pe.querySelector(".no-hits").hidden=t.size>0}e.target.id==="room-number"&&(e.target.value=e.target.value.replace(/\D/g,"").slice(0,6),ct("#join .primary").disabled=e.target.value.length!==6)});document.addEventListener("change",e=>{Oe==="config"&&e.target.dataset.opt&&(St.options[e.target.dataset.opt]=e.target.checked,Pe.querySelector(".lineup").innerHTML=Zd(St),Ut("select"))});document.addEventListener("submit",async e=>{if(e.preventDefault(),Qa||rl)return;let t=e.target;if(t.id==="restore-book"&&ot&&Oe==="restoreBook")return sl(async()=>{let a=await ot.preview(t.elements.pass.value);Oe!=="restoreBook"||!t.isConnected||document.hidden||(io=a,Ge("confirmBook",y1(a.profile)))});if(t.id==="erase-book"&&ot&&Oe==="eraseBook"&&t.elements.confirm.value==="删除")return sl(async()=>{await so({op:"erase",confirm:"erase-my-archive"}),j2(),Zt("你的云存档已删除")});if(t.id==="talk")return w6();if(t.id==="seat-name")return Q2("name",{value:t.elements.nickname.value});let i=t.elements.nickname?.value.trim();if(!i||!i.replace(/[<>]/g,"").trim())return Zt("请输入昵称");let r={nickname:i.replace(/[<>]/g,"").trim(),avatar:t.id==="join"?Ct.avatar:eo.avatar};if(t.id==="join"){if(!await ea("join",{...r,code:t.elements.code.value}))return;history.replaceState(null,"",F2)}if(t.id==="join"&&!ot&&no(r),t.id==="profile")return sl(async()=>{await Pf(r),t.isConnected&&zt(),On(),Zt(ot?"名片已保存到云端":"名片已更新")})});function Af(){qi.auto(!1);let e=Pe.querySelector(".auto-orbit");e&&(e.setAttribute("aria-pressed","false"),e.querySelector("span").textContent="自动旋转")}Ui.addEventListener?.("change",()=>{if(Ui.matches&&Af(),he&&ch(!0),Oe==="models"&&Qr(ta,Fn),Oe==="world"){let e=he?.room.settings.gameType||St.id,t=!!Pe.querySelector(".complete-board");Ge("world",tl(e,!!he,Ui.matches,Zs(he?.room)?.caption,t,he?0:St.count))}});document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){if(Oe==="models"){e.preventDefault();let t=Xs[ta].items.length;Qr(ta,(Fn+t+(e.key==="ArrowLeft"?-1:1))%t);return}if(Oe==="curtain"){e.preventDefault(),Pe.querySelectorAll("[data-act=curtain]")[e.key==="ArrowLeft"?0:1]?.click();return}Oe==="world"&&(e.preventDefault(),qi.spin(Pe.querySelector(".observatory").dataset.id,(e.key==="ArrowLeft"?-1:1)*Math.PI/5))}});document.addEventListener("visibilitychange",()=>{document.hidden?(Hn=!0,Oe==="seat"&&zt(),he?.room.status==="playing"&&(st.mode||st.players.length||st.early)&&(Ia(),er()),Vn()):bi&&Vn(0)});window.addEventListener("online",()=>{bi?Vn(0):Kt||fh()});window.addEventListener("storage",e=>{ot&&(e.key===ot.storageName||e.key===null)&&(di("seat",null,"sessionStorage"),di("profile",null),di("revision",null),location.reload())});document.addEventListener("keydown",e=>{e.key==="Escape"&&!Pe.open&&Ca(!1)});if(bi)Xi.innerHTML='<main class="lobby">'+zf()+"</main>",Uf();else{La();let e=new URL(location.href).searchParams,t=e.get("room"),i=hr("paper-open",null,"sessionStorage");if(/^\d{6}$/.test(t||""))Ge("join",Vc(Ct,t,!!ot));else if(e.get("view")==="join")Ge("join",Vc(Ct,"",!!ot));else if(e.get("view")==="court")Qr(1,0);else if(e.get("view")==="models")Qr(_i(Ct.avatar).chapter,_i(Ct.avatar).index);else if(Object.hasOwn(It,e.get("table")||"")){let r=e.get("table"),a=It[r],n=Number(e.get("count")),s=Number.isInteger(n)&&n>=a.min&&n<=a.max?n:5;St={id:r,count:s,options:{},expanded:!1},qi.preview(r,s,Ct.avatar),Ge("world",tl(r,!1,Ui.matches,"",!0,s))}else Number.isInteger(i)&&i>=4&&i<=8&&(St={id:"cipher",count:i,options:{}},J2());Kt||fh()}function J2(e=!1){zt();let t=St.count,i=hr("assistant."+t,hr("assistant",null,"sessionStorage"),"sessionStorage");Kt=!e&&i?.count===t&&i.players?.length===t?i:pf(t),di("paper-open",t,"sessionStorage");let r=hr("undo."+t,[],"sessionStorage");Jr=Array.isArray(r)&&!e?r.filter(a=>a?.count===t&&a.players?.length===t).slice(-50):[],ao.stop(),el("cipher"),document.title="实体桌助手 · 无间风云",Xi.innerHTML=mf(Kt,Jr.length>0),tn()}function Q2(e,{i:t,value:i}){if(Kt){if(e==="edit")return ah=Number(t),Ge("manualSeat",gf(Kt,ah));if(e==="reset")return Ge("reset",`<div class="sheet"><h2 id="dialog-title">重新摆桌？</h2><p>将重置本桌公开标记，保留称呼。可撤销上一步。</p>
      ${re("pf-new","确认重置","primary")}${re("close","取消","secondary")}</div>`);if(e==="undo"){if(!Jr.length)return;Kt=Jr.pop()}else{let r=e==="new"?pf(Kt.count):g2(Kt,e,ah,i);if(r===Kt)return;e==="new"&&(r.players.forEach((a,n)=>{a.name=Kt.players[n].name}),zt()),Jr.push(Kt),Jr.length>50&&Jr.shift(),Kt=r}di("assistant."+Kt.count,Kt,"sessionStorage"),di("undo."+Kt.count,Jr,"sessionStorage"),Xi.innerHTML=mf(Kt,!!Jr.length),tn(),(e==="give"||e==="name"||e==="coffee")&&zt(),Oe==="manualSeat"&&Ge("manualSeat",gf(Kt,ah)),Ut(e==="next"?"phase":"select")}}function Rf(e,t=""){let i=he?.privateView?.actions?.[e];if(!i?.length)return zt(),Zt("当前行动已更新，请重新选择");if(e==="pass")return Er("pass");if(e==="fire"&&(t=i[0].targetId),!(t&&!i.some(r=>r.targetId===t))){if(zt(),Ia(),st.mode=e,st.player=t,Ut(),!t&&i.some(r=>r.targetId)){er();return}Ge("move",Yc(he,st).html)}}function T6(e){if(Oe!=="move"||e.disabled)return;let{key:t,i}=e.dataset,r=Number(i);if(!["own","slot","recipient"].includes(t)||st[t]===r)return;ro.arm(),st[t]=r;let{ready:a,message:n}=Yc(he,st);for(let o of Pe.querySelectorAll('[data-act="pickFile"]')){let l=st[o.dataset.key]===Number(o.dataset.i);o.setAttribute("aria-pressed",String(l)),o.classList.toggle("chosen",l)}let s=Pe.querySelector("[data-cost]");s&&(s.textContent=n),Pe.querySelector('[data-act="commit"]').disabled=!a,Ut()}async function ev(e,t,i){let r=_f(e,t),a=he.room.game,n=kn={gameId:a.gameId},s=i?.closest(".kit-list>div"),o=i||Pe.querySelector('[data-act="commit"]'),l=o.textContent;o.textContent=r==="kept"?"正在收好…":r==="equipment"?"正在领取…":"正在查验…",s?.classList.add("keeping"),Pe.classList.add("submitting");let c=await Er(e,t);if(n!==kn)return;kn=null,o.textContent=l,Pe.classList.remove("submitting"),s?.classList.remove("keeping");let u=he?.room.game;if(document.hidden||u?.gameId!==a.gameId||u.duel||he.room.status!=="playing"||!he.privateView.alive){zt();return}if(!c){a.phaseId!==u.phaseId&&zt();return}if(Ia(),er(),r==="notes")return Ge("notes",Kc(he));if(r==="find"){let f=L2(he,t);if(f)return zn=f,Ge("find",Qg(he,f))}else if(r==="equipment")return Ge("equipment",Jo(he,!0));if(zt(),r==="kept"&&he.privateView.hand[0]?.id===t.item&&!Ui.matches){let f=ct(".my-seat .gear-action");f?.classList.add("stowed"),f?.addEventListener("animationend",()=>f.classList.remove("stowed"),{once:!0})}}async function E6(){if(Oe!=="move")return;let{ready:e}=Yc(he,st);if(!e)return;let t=st.mode,i=he.room.game.gameId;if(_f(t,e))return ev(t,e);zt(),Ia(),er(),!(!await Er(t,e)||he?.room.game?.gameId!==i||he.room.status!=="playing"||he.room.game.duel||document.hidden)&&(e.item==="split"||e.item==="swap")&&Ge("private",or(he,!1))}
