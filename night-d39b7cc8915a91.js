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
*/var g2=0,Mf=1,v2=2,Rp=1,Ch=2,ra=3,ka=0,Ii=1,ti=2,Pa=0,Da=1,sr=2,Sf=3,wf=4,x2=5,rn=100,_2=101,y2=102,b2=103,M2=104,S2=200,w2=201,T2=202,E2=203,Fu=204,Ou=205,A2=206,R2=207,C2=208,L2=209,I2=210,P2=211,D2=212,U2=213,N2=214,zu=0,Hu=1,Bu=2,Jn=3,Vu=4,Gu=5,$u=6,Wu=7,Lh=0,k2=1,F2=2,Ua=0,O2=1,z2=2,H2=3,B2=4,V2=5,G2=6,$2=7,Cp=300,Qn=301,es=302,ju=303,qu=304,Ul=306,Xu=1e3,nn=1001,Zu=1002,Zi=1003,W2=1004,Xo=1005,nr=1006,tu=1007,sn=1008,Ur=1009,Lp=1010,Ip=1011,to=1012,Ih=1013,sa=1014,aa=1015,so=1016,Ph=1017,Dh=1018,io=1020,Pp=35902,Dp=35899,Up=1021,Np=1022,xr=1023,ro=1026,ao=1027,kp=1028,Uh=1029,Fp=1030,Nh=1031,kh=1033,bl=33776,Ml=33777,Sl=33778,wl=33779,Yu=35840,Ku=35841,Ju=35842,Qu=35843,eh=36196,th=37492,ih=37496,rh=37808,ah=37809,nh=37810,sh=37811,oh=37812,lh=37813,ch=37814,uh=37815,hh=37816,dh=37817,fh=37818,ph=37819,mh=37820,gh=37821,vh=36492,xh=36494,_h=36495,yh=36283,bh=36284,Mh=36285,Sh=36286,Rl=2300,wh=2301,iu=2302,Tf=2400,Ef=2401,Af=2402,j2=3200,q2=3201,Op=0,X2=1,Ia="",xi="srgb",ts="srgb-linear",Cl="linear",Ft="srgb",Rn=7680,Rf=519,Z2=512,Y2=513,K2=514,zp=515,J2=516,Q2=517,ev=518,tv=519,Th=35044,la=35048,Cf="300 es",Dr=2e3,Ll=2001,rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=Math.PI/180,Eh=180/Math.PI;function Na(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ci[e&255]+Ci[e>>8&255]+Ci[e>>16&255]+Ci[e>>24&255]+"-"+Ci[t&255]+Ci[t>>8&255]+"-"+Ci[t>>16&15|64]+Ci[t>>24&255]+"-"+Ci[i&63|128]+Ci[i>>8&255]+"-"+Ci[i>>16&255]+Ci[i>>24&255]+Ci[r&255]+Ci[r>>8&255]+Ci[r>>16&255]+Ci[r>>24&255]).toLowerCase()}function bt(e,t,i){return Math.max(t,Math.min(i,e))}function iv(e,t){return(e%t+t)%t}function au(e,t,i){return(1-i)*e+i*t}function Pr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var ot=class Hp{constructor(t=0,i=0){Hp.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=bt(this.x,t.x,i.x),this.y=bt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=bt(this.x,t,i),this.y=bt(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(bt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_r=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],p=a[n+0],f=a[n+1],x=a[n+2],g=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(s===1){e[t+0]=p,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(h!==g||o!==p||l!==f||c!==x){let v=1-s,m=o*p+l*f+c*x+h*g,u=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let _=Math.sqrt(y),M=Math.atan2(_,m*u);v=Math.sin(v*M)/_,s=Math.sin(s*M)/_}let d=s*u;if(o=o*v+p*d,l=l*v+f*d,c=c*v+x*d,h=h*v+g*d,v===1-s){let _=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=_,l*=_,c*=_,h*=_}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=a[n],p=a[n+1],f=a[n+2],x=a[n+3];return e[t]=s*x+c*h+o*f-l*p,e[t+1]=o*x+c*p+l*h-s*f,e[t+2]=l*x+c*f+s*p-o*h,e[t+3]=c*x-s*h-o*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(a/2),p=o(i/2),f=o(r/2),x=o(a/2);switch(n){case"XYZ":this._x=p*c*h+l*f*x,this._y=l*f*h-p*c*x,this._z=l*c*x+p*f*h,this._w=l*c*h-p*f*x;break;case"YXZ":this._x=p*c*h+l*f*x,this._y=l*f*h-p*c*x,this._z=l*c*x-p*f*h,this._w=l*c*h+p*f*x;break;case"ZXY":this._x=p*c*h-l*f*x,this._y=l*f*h+p*c*x,this._z=l*c*x+p*f*h,this._w=l*c*h-p*f*x;break;case"ZYX":this._x=p*c*h-l*f*x,this._y=l*f*h+p*c*x,this._z=l*c*x-p*f*h,this._w=l*c*h+p*f*x;break;case"YZX":this._x=p*c*h+l*f*x,this._y=l*f*h+p*c*x,this._z=l*c*x-p*f*h,this._w=l*c*h-p*f*x;break;case"XZY":this._x=p*c*h-l*f*x,this._y=l*f*h-p*c*x,this._z=l*c*x+p*f*h,this._w=l*c*h+p*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],p=i+s+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-o)*f,this._y=(a-l)*f,this._z=(n-r)*f}else if(i>s&&i>h){let f=2*Math.sqrt(1+i-s-h);this._w=(c-o)/f,this._x=.25*f,this._y=(r+n)/f,this._z=(a+l)/f}else if(s>h){let f=2*Math.sqrt(1+s-i-h);this._w=(a-l)/f,this._x=(r+n)/f,this._y=.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+h-i-s);this._w=(n-r)/f,this._x=(a+l)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let f=1-t;return this._w=f*n+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,p=Math.sin(t*c)/l;return this._w=n*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=a*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class Bp{constructor(t=0,i=0,r=0){Bp.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Lf.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*a-o*r),h=2*(o*i-n*a),p=2*(n*r-s*i);return this.x=i+l*c+s*p-o*h,this.y=r+l*h+o*c-n*p,this.z=a+l*p+n*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=bt(this.x,t.x,i.x),this.y=bt(this.y,t.y,i.y),this.z=bt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=bt(this.x,t,i),this.y=bt(this.y,t,i),this.z=bt(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return nu.copy(this).projectOnVector(t),this.sub(nu)}reflect(t){return this.sub(nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(bt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new q,Lf=new _r,ht=class Vp{constructor(t,i,r,a,n,s,o,l,c){Vp.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c)}set(t,i,r,a,n,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=i,h[4]=n,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],p=r[7],f=r[2],x=r[5],g=r[8],v=a[0],m=a[3],u=a[6],y=a[1],d=a[4],_=a[7],M=a[2],b=a[5],S=a[8];return n[0]=s*v+o*y+l*M,n[3]=s*m+o*d+l*b,n[6]=s*u+o*_+l*S,n[1]=c*v+h*y+p*M,n[4]=c*m+h*d+p*b,n[7]=c*u+h*_+p*S,n[2]=f*v+x*y+g*M,n[5]=f*m+x*d+g*b,n[8]=f*u+x*_+g*S,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return i*s*h-i*o*c-r*n*h+r*o*l+a*n*c-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*s-o*c,f=o*l-h*n,x=c*n-s*l,g=i*p+r*f+a*x;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=p*v,t[1]=(a*c-h*r)*v,t[2]=(o*r-a*s)*v,t[3]=f*v,t[4]=(h*i-a*l)*v,t[5]=(a*n-o*i)*v,t[6]=x*v,t[7]=(r*l-c*i)*v,t[8]=(s*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-a*c,a*l,-a*(-c*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(su.makeScale(t,i)),this}rotate(t){return this.premultiply(su.makeRotation(-t)),this}translate(t,i){return this.premultiply(su.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},su=new ht;function Gp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Il(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function rv(){let e=Il("canvas");return e.style.display="block",e}var If={};function no(e){e in If||(If[e]=!0,console.warn(e))}function av(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var Pf=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nv(){let e={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Ft&&(a.r=na(a.r),a.g=na(a.g),a.b=na(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ft&&(a.r=Kn(a.r),a.g=Kn(a.g),a.b=Kn(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ia?Cl:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return no("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return no("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ts]:{primaries:t,whitePoint:r,transfer:Cl,toXYZ:Pf,fromXYZ:Df,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:t,whitePoint:r,transfer:Ft,toXYZ:Pf,fromXYZ:Df,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),e}var At=nv();function na(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Kn(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Cn,sv=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cn===void 0&&(Cn=Il("canvas")),Cn.width=e.width,Cn.height=e.height;let r=Cn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Cn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Il("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=na(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(na(t[i]/255)*255):t[i]=na(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ov=0,Fh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(ou(r[n].image)):a.push(ou(r[n]))}else a=ou(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function ou(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?sv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lv=0,lu=new q,yr=class Tl extends rs{constructor(t=Tl.DEFAULT_IMAGE,i=Tl.DEFAULT_MAPPING,r=nn,a=nn,n=nr,s=sn,o=xr,l=Ur,c=Tl.DEFAULT_ANISOTROPY,h=Ia){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Na(),this.name="",this.source=new Fh(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xu:t.x=t.x-Math.floor(t.x);break;case nn:t.x=t.x<0?0:1;break;case Zu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xu:t.y=t.y-Math.floor(t.y);break;case nn:t.y=t.y<0?0:1;break;case Zu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yr.DEFAULT_IMAGE=null;yr.DEFAULT_MAPPING=Cp;yr.DEFAULT_ANISOTROPY=1;var It=class $p{constructor(t=0,i=0,r=0,a=1){$p.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],p=s[5],f=s[9],x=s[2],g=s[6],v=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+x)<.1&&Math.abs(f+g)<.1&&Math.abs(o+p+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let u=(o+1)/2,y=(p+1)/2,d=(v+1)/2,_=(l+h)/4,M=(c+x)/4,b=(f+g)/4;return u>y&&u>d?u<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(u),a=_/r,n=M/r):y>d?y<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(y),r=_/a,n=b/a):d<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(d),r=M/n,a=b/n),this.set(r,a,n,i),this}let m=Math.sqrt((g-f)*(g-f)+(c-x)*(c-x)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(g-f)/m,this.y=(c-x)/m,this.z=(h-l)/m,this.w=Math.acos((o+p+v-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=bt(this.x,t.x,i.x),this.y=bt(this.y,t.y,i.y),this.z=bt(this.z,t.z,i.z),this.w=bt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=bt(this.x,t,i),this.y=bt(this.y,t,i),this.z=bt(this.z,t,i),this.w=bt(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cv=class extends rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new yr(r);this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:nr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fh(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oa=class extends cv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wp=class extends yr{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zi,this.minFilter=Zi,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},uv=class extends yr{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zi,this.minFilter=Zi,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},on=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,mr):mr.fromBufferAttribute(a,n),mr.applyMatrix4(e.matrixWorld),this.expandByPoint(mr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mr),mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ws),Yo.subVectors(this.max,Ws),Ln.subVectors(e.a,Ws),In.subVectors(e.b,Ws),Pn.subVectors(e.c,Ws),Ta.subVectors(In,Ln),Ea.subVectors(Pn,In),Xa.subVectors(Ln,Pn);let t=[0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,0,-Xa.z,Xa.y,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,Xa.z,0,-Xa.x,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0,-Xa.y,Xa.x,0];return!cu(t,Ln,In,Pn,Yo)||(t=[1,0,0,0,1,0,0,0,1],!cu(t,Ln,In,Pn,Yo))?!1:(Ko.crossVectors(Ta,Ea),t=[Ko.x,Ko.y,Ko.z],cu(t,Ln,In,Pn,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jr=[new q,new q,new q,new q,new q,new q,new q,new q],mr=new q,Zo=new on,Ln=new q,In=new q,Pn=new q,Ta=new q,Ea=new q,Xa=new q,Ws=new q,Yo=new q,Ko=new q,Za=new q;function cu(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Za.fromArray(e,n);let o=a.x*Math.abs(Za.x)+a.y*Math.abs(Za.y)+a.z*Math.abs(Za.z),l=t.dot(Za),c=i.dot(Za),h=r.dot(Za);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var hv=new on,js=new q,uu=new q,Nl=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hv.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(js,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(uu)),this.expandByPoint(js.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qr=new q,hu=new q,Jo=new q,Aa=new q,du=new q,Qo=new q,fu=new q,jp=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qr.copy(this.origin).addScaledVector(this.direction,t),Qr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){hu.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(hu);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Jo),s=Aa.dot(this.direction),o=-Aa.dot(Jo),l=Aa.lengthSq(),c=Math.abs(1-n*n),h,p,f,x;if(c>0)if(h=n*o-s,p=n*s-o,x=a*c,h>=0)if(p>=-x)if(p<=x){let g=1/c;h*=g,p*=g,f=h*(h+n*p+2*s)+p*(n*h+p+2*o)+l}else p=a,h=Math.max(0,-(n*p+s)),f=-h*h+p*(p+2*o)+l;else p=-a,h=Math.max(0,-(n*p+s)),f=-h*h+p*(p+2*o)+l;else p<=-x?(h=Math.max(0,-(-n*a+s)),p=h>0?-a:Math.min(Math.max(-a,-o),a),f=-h*h+p*(p+2*o)+l):p<=x?(h=0,p=Math.min(Math.max(-a,-o),a),f=p*(p+2*o)+l):(h=Math.max(0,-(n*a+s)),p=h>0?a:Math.min(Math.max(-a,-o),a),f=-h*h+p*(p+2*o)+l);else p=n>0?-a:a,h=Math.max(0,-(n*p+s)),f=-h*h+p*(p+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(hu).addScaledVector(Jo,p),f}intersectSphere(e,t){Qr.subVectors(e.center,this.origin);let i=Qr.dot(this.direction),r=Qr.dot(Qr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),c>=0?(a=(e.min.y-p.y)*c,n=(e.max.y-p.y)*c):(a=(e.max.y-p.y)*c,n=(e.min.y-p.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(e.min.z-p.z)*h,o=(e.max.z-p.z)*h):(s=(e.max.z-p.z)*h,o=(e.min.z-p.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Qr)!==null}intersectTriangle(e,t,i,r,a){du.subVectors(t,e),Qo.subVectors(i,e),fu.crossVectors(du,Qo);let n=this.direction.dot(fu),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Aa.subVectors(this.origin,e);let o=s*this.direction.dot(Qo.crossVectors(Aa,Qo));if(o<0)return null;let l=s*this.direction.dot(du.cross(Aa));if(l<0||o+l>n)return null;let c=-s*Aa.dot(fu);return c<0?null:this.at(c/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class Ah{constructor(t,i,r,a,n,s,o,l,c,h,p,f,x,g,v,m){Ah.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c,h,p,f,x,g,v,m)}set(t,i,r,a,n,s,o,l,c,h,p,f,x,g,v,m){let u=this.elements;return u[0]=t,u[4]=i,u[8]=r,u[12]=a,u[1]=n,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=p,u[14]=f,u[3]=x,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ah().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/Dn.setFromMatrixColumn(t,0).length(),n=1/Dn.setFromMatrixColumn(t,1).length(),s=1/Dn.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),p=Math.sin(n);if(t.order==="XYZ"){let f=s*h,x=s*p,g=o*h,v=o*p;i[0]=l*h,i[4]=-l*p,i[8]=c,i[1]=x+g*c,i[5]=f-v*c,i[9]=-o*l,i[2]=v-f*c,i[6]=g+x*c,i[10]=s*l}else if(t.order==="YXZ"){let f=l*h,x=l*p,g=c*h,v=c*p;i[0]=f+v*o,i[4]=g*o-x,i[8]=s*c,i[1]=s*p,i[5]=s*h,i[9]=-o,i[2]=x*o-g,i[6]=v+f*o,i[10]=s*l}else if(t.order==="ZXY"){let f=l*h,x=l*p,g=c*h,v=c*p;i[0]=f-v*o,i[4]=-s*p,i[8]=g+x*o,i[1]=x+g*o,i[5]=s*h,i[9]=v-f*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let f=s*h,x=s*p,g=o*h,v=o*p;i[0]=l*h,i[4]=g*c-x,i[8]=f*c+v,i[1]=l*p,i[5]=v*c+f,i[9]=x*c-g,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let f=s*l,x=s*c,g=o*l,v=o*c;i[0]=l*h,i[4]=v-f*p,i[8]=g*p+x,i[1]=p,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=x*p+g,i[10]=f-v*p}else if(t.order==="XZY"){let f=s*l,x=s*c,g=o*l,v=o*c;i[0]=l*h,i[4]=-p,i[8]=c*h,i[1]=f*p+v,i[5]=s*h,i[9]=x*p-g,i[2]=g*p-x,i[6]=o*h,i[10]=v*p+f}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dv,t,fv)}lookAt(t,i,r){let a=this.elements;return qi.subVectors(t,i),qi.lengthSq()===0&&(qi.z=1),qi.normalize(),Ra.crossVectors(r,qi),Ra.lengthSq()===0&&(Math.abs(r.z)===1?qi.x+=1e-4:qi.z+=1e-4,qi.normalize(),Ra.crossVectors(r,qi)),Ra.normalize(),el.crossVectors(qi,Ra),a[0]=Ra.x,a[4]=el.x,a[8]=qi.x,a[1]=Ra.y,a[5]=el.y,a[9]=qi.y,a[2]=Ra.z,a[6]=el.z,a[10]=qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],p=r[5],f=r[9],x=r[13],g=r[2],v=r[6],m=r[10],u=r[14],y=r[3],d=r[7],_=r[11],M=r[15],b=a[0],S=a[4],E=a[8],w=a[12],T=a[1],R=a[5],L=a[9],A=a[13],C=a[2],I=a[6],P=a[10],k=a[14],N=a[3],H=a[7],V=a[11],j=a[15];return n[0]=s*b+o*T+l*C+c*N,n[4]=s*S+o*R+l*I+c*H,n[8]=s*E+o*L+l*P+c*V,n[12]=s*w+o*A+l*k+c*j,n[1]=h*b+p*T+f*C+x*N,n[5]=h*S+p*R+f*I+x*H,n[9]=h*E+p*L+f*P+x*V,n[13]=h*w+p*A+f*k+x*j,n[2]=g*b+v*T+m*C+u*N,n[6]=g*S+v*R+m*I+u*H,n[10]=g*E+v*L+m*P+u*V,n[14]=g*w+v*A+m*k+u*j,n[3]=y*b+d*T+_*C+M*N,n[7]=y*S+d*R+_*I+M*H,n[11]=y*E+d*L+_*P+M*V,n[15]=y*w+d*A+_*k+M*j,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],x=t[14],g=t[3],v=t[7],m=t[11],u=t[15];return g*(+n*l*p-a*c*p-n*o*f+r*c*f+a*o*x-r*l*x)+v*(+i*l*x-i*c*f+n*s*f-a*s*x+a*c*h-n*l*h)+m*(+i*c*p-i*o*x-n*s*p+r*s*x+n*o*h-r*c*h)+u*(-a*o*h-i*l*p+i*o*f+a*s*p-r*s*f+r*l*h)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],x=t[11],g=t[12],v=t[13],m=t[14],u=t[15],y=p*m*c-v*f*c+v*l*x-o*m*x-p*l*u+o*f*u,d=g*f*c-h*m*c-g*l*x+s*m*x+h*l*u-s*f*u,_=h*v*c-g*p*c+g*o*x-s*v*x-h*o*u+s*p*u,M=g*p*l-h*v*l-g*o*f+s*v*f+h*o*m-s*p*m,b=i*y+r*d+a*_+n*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=y*S,t[1]=(v*f*n-p*m*n-v*a*x+r*m*x+p*a*u-r*f*u)*S,t[2]=(o*m*n-v*l*n+v*a*c-r*m*c-o*a*u+r*l*u)*S,t[3]=(p*l*n-o*f*n-p*a*c+r*f*c+o*a*x-r*l*x)*S,t[4]=d*S,t[5]=(h*m*n-g*f*n+g*a*x-i*m*x-h*a*u+i*f*u)*S,t[6]=(g*l*n-s*m*n-g*a*c+i*m*c+s*a*u-i*l*u)*S,t[7]=(s*f*n-h*l*n+h*a*c-i*f*c-s*a*x+i*l*x)*S,t[8]=_*S,t[9]=(g*p*n-h*v*n-g*r*x+i*v*x+h*r*u-i*p*u)*S,t[10]=(s*v*n-g*o*n+g*r*c-i*v*c-s*r*u+i*o*u)*S,t[11]=(h*o*n-s*p*n-h*r*c+i*p*c+s*r*x-i*o*x)*S,t[12]=M*S,t[13]=(h*v*a-g*p*a+g*r*f-i*v*f-h*r*m+i*p*m)*S,t[14]=(g*o*a-s*v*a-g*r*l+i*v*l+s*r*m-i*o*m)*S,t[15]=(s*p*a-h*o*a+h*r*l-i*p*l-s*r*f+i*o*f)*S,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,c=n*s,h=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+r,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,h=s+s,p=o+o,f=n*c,x=n*h,g=n*p,v=s*h,m=s*p,u=o*p,y=l*c,d=l*h,_=l*p,M=r.x,b=r.y,S=r.z;return a[0]=(1-(v+u))*M,a[1]=(x+_)*M,a[2]=(g-d)*M,a[3]=0,a[4]=(x-_)*b,a[5]=(1-(f+u))*b,a[6]=(m+y)*b,a[7]=0,a[8]=(g+d)*S,a[9]=(m-y)*S,a[10]=(1-(f+v))*S,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=Dn.set(a[0],a[1],a[2]).length(),s=Dn.set(a[4],a[5],a[6]).length(),o=Dn.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],gr.copy(this);let l=1/n,c=1/s,h=1/o;return gr.elements[0]*=l,gr.elements[1]*=l,gr.elements[2]*=l,gr.elements[4]*=c,gr.elements[5]*=c,gr.elements[6]*=c,gr.elements[8]*=h,gr.elements[9]*=h,gr.elements[10]*=h,i.setFromRotationMatrix(gr),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=Dr,l=!1){let c=this.elements,h=2*n/(i-t),p=2*n/(r-a),f=(i+t)/(i-t),x=(r+a)/(r-a),g,v;if(l)g=n/(s-n),v=s*n/(s-n);else if(o===Dr)g=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===Ll)g=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Dr,l=!1){let c=this.elements,h=2/(i-t),p=2/(r-a),f=-(i+t)/(i-t),x=-(r+a)/(r-a),g,v;if(l)g=1/(s-n),v=s/(s-n);else if(o===Dr)g=-2/(s-n),v=-(s+n)/(s-n);else if(o===Ll)g=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Dn=new q,gr=new Nt,dv=new q(0,0,0),fv=new q(1,1,1),Ra=new q,el=new q,qi=new q,Uf=new Nt,Nf=new _r,Nr=class qp{constructor(t=0,i=0,r=0,a=qp.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],p=a[2],f=a[6],x=a[10];switch(i){case"XYZ":this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-bt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-bt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uf,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nr.DEFAULT_ORDER="XYZ";var Xp=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pv=0,kf=new q,Un=new _r,ea=new Nt,tl=new q,qs=new q,mv=new q,gv=new _r,Ff=new q(1,0,0),Of=new q(0,1,0),zf=new q(0,0,1),Hf={type:"added"},vv={type:"removed"},Nn={type:"childadded",child:null},pu={type:"childremoved",child:null},zi=class El extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=El.DEFAULT_UP.clone();let t=new q,i=new Nr,r=new _r,a=new q(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Nt},normalMatrix:{value:new ht}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=El.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=El.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Un.setFromAxisAngle(t,i),this.quaternion.multiply(Un),this}rotateOnWorldAxis(t,i){return Un.setFromAxisAngle(t,i),this.quaternion.premultiply(Un),this}rotateX(t){return this.rotateOnAxis(Ff,t)}rotateY(t){return this.rotateOnAxis(Of,t)}rotateZ(t){return this.rotateOnAxis(zf,t)}translateOnAxis(t,i){return kf.copy(t).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ff,t)}translateY(t){return this.translateOnAxis(Of,t)}translateZ(t){return this.translateOnAxis(zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ea.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?tl.copy(t):tl.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ea.lookAt(qs,tl,this.up):ea.lookAt(tl,qs,this.up),this.quaternion.setFromRotationMatrix(ea),a&&(ea.extractRotation(a.matrixWorld),Un.setFromRotationMatrix(ea),this.quaternion.premultiply(Un.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hf),Nn.child=t,this.dispatchEvent(Nn),Nn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(vv),pu.child=t,this.dispatchEvent(pu),pu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ea.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ea.multiply(t.parent.matrixWorld)),t.applyMatrix4(ea),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hf),Nn.child=t,this.dispatchEvent(Nn),Nn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,mv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,gv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];n(t.shapes,p)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),p=s(t.shapes),f=s(t.skeletons),x=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),p.length>0&&(r.shapes=p),f.length>0&&(r.skeletons=f),x.length>0&&(r.animations=x),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};zi.DEFAULT_UP=new q(0,1,0);zi.DEFAULT_MATRIX_AUTO_UPDATE=!0;zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vr=new q,ta=new q,mu=new q,ia=new q,kn=new q,Fn=new q,Bf=new q,gu=new q,vu=new q,xu=new q,_u=new It,yu=new It,bu=new It,jn=class qn{constructor(t=new q,i=new q,r=new q){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),vr.subVectors(t,i),a.cross(vr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){vr.subVectors(a,i),ta.subVectors(r,i),mu.subVectors(t,i);let s=vr.dot(vr),o=vr.dot(ta),l=vr.dot(mu),c=ta.dot(ta),h=ta.dot(mu),p=s*c-o*o;if(p===0)return n.set(0,0,0),null;let f=1/p,x=(c*l-o*h)*f,g=(s*h-o*l)*f;return n.set(1-x-g,g,x)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,ia)===null?!1:ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,ia)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,ia.x),l.addScaledVector(s,ia.y),l.addScaledVector(o,ia.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return _u.setScalar(0),yu.setScalar(0),bu.setScalar(0),_u.fromBufferAttribute(t,i),yu.fromBufferAttribute(t,r),bu.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(_u,n.x),s.addScaledVector(yu,n.y),s.addScaledVector(bu,n.z),s}static isFrontFacing(t,i,r,a){return vr.subVectors(r,i),ta.subVectors(t,i),vr.cross(ta).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vr.subVectors(this.c,this.b),ta.subVectors(this.a,this.b),vr.cross(ta).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return qn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return qn.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;kn.subVectors(a,r),Fn.subVectors(n,r),gu.subVectors(t,r);let l=kn.dot(gu),c=Fn.dot(gu);if(l<=0&&c<=0)return i.copy(r);vu.subVectors(t,a);let h=kn.dot(vu),p=Fn.dot(vu);if(h>=0&&p<=h)return i.copy(a);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0)return s=l/(l-h),i.copy(r).addScaledVector(kn,s);xu.subVectors(t,n);let x=kn.dot(xu),g=Fn.dot(xu);if(g>=0&&x<=g)return i.copy(n);let v=x*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),i.copy(r).addScaledVector(Fn,o);let m=h*g-x*p;if(m<=0&&p-h>=0&&x-g>=0)return Bf.subVectors(n,a),o=(p-h)/(p-h+(x-g)),i.copy(a).addScaledVector(Bf,o);let u=1/(m+v+f);return s=v*u,o=f*u,i.copy(r).addScaledVector(kn,s).addScaledVector(Fn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ca={h:0,s:0,l:0},il={h:0,s:0,l:0};function Mu(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=At.workingColorSpace){if(e=iv(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Mu(n,a,e+1/3),this.g=Mu(n,a,e),this.b=Mu(n,a,e-1/3)}return At.colorSpaceToWorking(this,r),this}setStyle(e,t=xi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xi){let i=Zp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return At.workingToColorSpace(Li.copy(this),e),Math.round(bt(Li.r*255,0,255))*65536+Math.round(bt(Li.g*255,0,255))*256+Math.round(bt(Li.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Li.copy(this),t);let i=Li.r,r=Li.g,a=Li.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Li.copy(this),t),e.r=Li.r,e.g=Li.g,e.b=Li.b,e}getStyle(e=xi){At.workingToColorSpace(Li.copy(this),e);let t=Li.r,i=Li.g,r=Li.b;return e!==xi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ca),this.setHSL(Ca.h+e,Ca.s+t,Ca.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ca),e.getHSL(il);let i=au(Ca.h,il.h,t),r=au(Ca.s,il.s,t),a=au(Ca.l,il.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Li=new qe;qe.NAMES=Zp;var xv=0,ln=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=Da,this.side=ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=Ou,this.blendEquation=rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rn,this.stencilZFail=Rn,this.stencilZPass=Rn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Da&&(i.blending=this.blending),this.side!==ka&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fu&&(i.blendSrc=this.blendSrc),this.blendDst!==Ou&&(i.blendDst=this.blendDst),this.blendEquation!==rn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ca=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nr,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new q,rl=new ot,_v=0,ii=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_v++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Th,this.updateRanges=[],this.gpuType=aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rl.fromBufferAttribute(this,t),rl.applyMatrix3(e),this.setXY(t,rl.x,rl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Pr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),r=Ot(r,this.array),a=Ot(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Th&&(e.usage=this.usage),e}},Yp=class extends ii{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Kp=class extends ii{constructor(e,t,i){super(new Uint32Array(e),t,i)}},zt=class extends ii{constructor(e,t,i){super(new Float32Array(e),t,i)}},yv=0,rr=new Nt,Su=new zi,On=new q,Xi=new on,Xs=new on,vi=new q,ri=class Jp extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gp(t)?Kp:Yp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new ht().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rr.makeRotationFromQuaternion(t),this.applyMatrix4(rr),this}rotateX(t){return rr.makeRotationX(t),this.applyMatrix4(rr),this}rotateY(t){return rr.makeRotationY(t),this.applyMatrix4(rr),this}rotateZ(t){return rr.makeRotationZ(t),this.applyMatrix4(rr),this}translate(t,i,r){return rr.makeTranslation(t,i,r),this.applyMatrix4(rr),this}scale(t,i,r){return rr.makeScale(t,i,r),this.applyMatrix4(rr),this}lookAt(t){return Su.lookAt(t),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(On).negate(),this.translate(On.x,On.y,On.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new zt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Xi.setFromBufferAttribute(n),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nl);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let r=this.boundingSphere.center;if(Xi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(vi.addVectors(Xi.min,Xs.min),Xi.expandByPoint(vi),vi.addVectors(Xi.max,Xs.max),Xi.expandByPoint(vi)):(Xi.expandByPoint(Xs.min),Xi.expandByPoint(Xs.max))}Xi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)vi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(vi));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(On.fromBufferAttribute(t,c),vi.add(On)),a=Math.max(a,r.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<r.count;E++)o[E]=new q,l[E]=new q;let c=new q,h=new q,p=new q,f=new ot,x=new ot,g=new ot,v=new q,m=new q;function u(E,w,T){c.fromBufferAttribute(r,E),h.fromBufferAttribute(r,w),p.fromBufferAttribute(r,T),f.fromBufferAttribute(n,E),x.fromBufferAttribute(n,w),g.fromBufferAttribute(n,T),h.sub(c),p.sub(c),x.sub(f),g.sub(f);let R=1/(x.x*g.y-g.x*x.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(p,-x.y).multiplyScalar(R),m.copy(p).multiplyScalar(x.x).addScaledVector(h,-g.x).multiplyScalar(R),o[E].add(v),o[w].add(v),o[T].add(v),l[E].add(m),l[w].add(m),l[T].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,w=y.length;E<w;++E){let T=y[E],R=T.start,L=T.count;for(let A=R,C=R+L;A<C;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let d=new q,_=new q,M=new q,b=new q;function S(E){M.fromBufferAttribute(a,E),b.copy(M);let w=o[E];d.copy(w),d.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(b,w);let T=_.dot(l[E])<0?-1:1;s.setXYZW(E,d.x,d.y,d.z,T)}for(let E=0,w=y.length;E<w;++E){let T=y[E],R=T.start,L=T.count;for(let A=R,C=R+L;A<C;A+=3)S(t.getX(A+0)),S(t.getX(A+1)),S(t.getX(A+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ii(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let f=0,x=r.count;f<x;f++)r.setXYZ(f,0,0,0);let a=new q,n=new q,s=new q,o=new q,l=new q,c=new q,h=new q,p=new q;if(t)for(let f=0,x=t.count;f<x;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),h.subVectors(s,n),p.subVectors(a,n),h.cross(p),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),c.fromBufferAttribute(r,m),o.add(h),l.add(h),c.add(h),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,x=i.count;f<x;f+=3)a.fromBufferAttribute(i,f+0),n.fromBufferAttribute(i,f+1),s.fromBufferAttribute(i,f+2),h.subVectors(s,n),p.subVectors(a,n),h.cross(p),r.setXYZ(f+0,h.x,h.y,h.z),r.setXYZ(f+1,h.x,h.y,h.z),r.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)vi.fromBufferAttribute(t,i),vi.normalize(),t.setXYZ(i,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),x=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?x=l[v]*o.data.stride+o.offset:x=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[x++]}return new ii(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Jp,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],x=t(f,r);l.push(x)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let x=c[p];h.push(x.toJSON(t.data))}h.length>0&&(a[l]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=t.morphAttributes;for(let c in n){let h=[],p=n[c];for(let f=0,x=p.length;f<x;f++)h.push(p[f].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vf=new Nt,Ya=new jp,al=new Nl,Gf=new q,nl=new q,sl=new q,ol=new q,wu=new q,ll=new q,$f=new q,cl=new q,Bt=class extends zi{constructor(e=new ri,t=new ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){ll.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],h=a[o];c!==0&&(wu.fromBufferAttribute(h,e),n?ll.addScaledVector(wu,c):ll.addScaledVector(wu.sub(t),c))}t.add(ll)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(a),Ya.copy(e.ray).recast(e.near),!(al.containsPoint(Ya.origin)===!1&&(Ya.intersectSphere(al,Gf)===null||Ya.origin.distanceToSquared(Gf)>(e.far-e.near)**2))&&(Vf.copy(a).invert(),Ya.copy(e.ray).applyMatrix4(Vf),!(i.boundingBox!==null&&Ya.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ya)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,p=a.groups,f=a.drawRange;if(s!==null)if(Array.isArray(n))for(let x=0,g=p.length;x<g;x++){let v=p[x],m=n[v.materialIndex],u=Math.max(v.start,f.start),y=Math.min(s.count,Math.min(v.start+v.count,f.start+f.count));for(let d=u,_=y;d<_;d+=3){let M=s.getX(d),b=s.getX(d+1),S=s.getX(d+2);r=ul(this,m,e,i,l,c,h,M,b,S),r&&(r.faceIndex=Math.floor(d/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let x=Math.max(0,f.start),g=Math.min(s.count,f.start+f.count);for(let v=x,m=g;v<m;v+=3){let u=s.getX(v),y=s.getX(v+1),d=s.getX(v+2);r=ul(this,n,e,i,l,c,h,u,y,d),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let x=0,g=p.length;x<g;x++){let v=p[x],m=n[v.materialIndex],u=Math.max(v.start,f.start),y=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let d=u,_=y;d<_;d+=3){let M=d,b=d+1,S=d+2;r=ul(this,m,e,i,l,c,h,M,b,S),r&&(r.faceIndex=Math.floor(d/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let v=x,m=g;v<m;v+=3){let u=v,y=v+1,d=v+2;r=ul(this,n,e,i,l,c,h,u,y,d),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function bv(e,t,i,r,a,n,s,o){let l;if(t.side===Ii?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===ka,o),l===null)return null;cl.copy(o),cl.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(cl);return c<i.near||c>i.far?null:{distance:c,point:cl.clone(),object:e}}function ul(e,t,i,r,a,n,s,o,l,c){e.getVertexPosition(o,nl),e.getVertexPosition(l,sl),e.getVertexPosition(c,ol);let h=bv(e,t,i,r,nl,sl,ol,$f);if(h){let p=new q;jn.getBarycoord($f,nl,sl,ol,p),a&&(h.uv=jn.getInterpolatedAttribute(a,o,l,c,p,new ot)),n&&(h.uv1=jn.getInterpolatedAttribute(n,o,l,c,p,new ot)),s&&(h.normal=jn.getInterpolatedAttribute(s,o,l,c,p,new q),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new q,materialIndex:0};jn.getNormal(nl,sl,ol,f.normal),h.face=f,h.barycoord=p}return h}var oo=class Qp extends ri{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=0,x=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(p,2));function g(v,m,u,y,d,_,M,b,S,E,w){let T=_/S,R=M/E,L=_/2,A=M/2,C=b/2,I=S+1,P=E+1,k=0,N=0,H=new q;for(let V=0;V<P;V++){let j=V*R-A;for(let Q=0;Q<I;Q++){let fe=Q*T-L;H[v]=fe*y,H[m]=j*d,H[u]=C,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[u]=b>0?1:-1,h.push(H.x,H.y,H.z),p.push(Q/S),p.push(1-V/E),k+=1}}for(let V=0;V<E;V++)for(let j=0;j<S;j++){let Q=f+j+I*V,fe=f+j+I*(V+1),he=f+(j+1)+I*(V+1),X=f+(j+1)+I*V;l.push(Q,fe,X),l.push(fe,he,X),N+=6}o.addGroup(x,N,w),x+=N,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qp(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function Oi(e){let t={};for(let i=0;i<e.length;i++){let r=is(e[i]);for(let a in r)t[a]=r[a]}return t}function Mv(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function em(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:At.workingColorSpace}var Sv={clone:is,merge:Oi},wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wv,this.fragmentShader=Tv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=Mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},tm=class extends zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Dr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},La=new q,Wf=new ot,jf=new ot,ar=class extends tm{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eh*2*Math.atan(Math.tan(ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){La.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(La.x,La.y).multiplyScalar(-e/La.z),La.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(La.x,La.y).multiplyScalar(-e/La.z)}getViewSize(e,t){return this.getViewBounds(e,Wf,jf),t.subVectors(jf,Wf)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ru*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zn=-90,Hn=1,Ev=class extends zi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ar(zn,Hn,e,t);r.layers=this.layers,this.add(r);let a=new ar(zn,Hn,e,t);a.layers=this.layers,this.add(a);let n=new ar(zn,Hn,e,t);n.layers=this.layers,this.add(n);let s=new ar(zn,Hn,e,t);s.layers=this.layers,this.add(s);let o=new ar(zn,Hn,e,t);o.layers=this.layers,this.add(o);let l=new ar(zn,Hn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Dr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ll)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(h,p,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},im=class extends yr{constructor(e=[],t=Qn,i,r,a,n,s,o,l,c){super(e,t,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Av=class extends oa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new im(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oo(5,5,5),a=new Pi({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ii,blending:Pa});a.uniforms.tEquirect.value=t;let n=new Bt(r,a),s=t.minFilter;return t.minFilter===sn&&(t.minFilter=nr),new Ev(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Zn=class extends zi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rv={type:"move"},Tu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),m=this._getHandJoint(l,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=c.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&p>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Rv)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},rm=class am{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new qe(t),this.near=i,this.far=r}clone(){return new am(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kl=class extends zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nr,this.environmentIntensity=1,this.environmentRotation=new Nr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cv=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=Na()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Na()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Na()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fi=new q,qf=class nm{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Fi.fromBufferAttribute(this,i),Fi.applyMatrix4(t),this.setXYZ(i,Fi.x,Fi.y,Fi.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Fi.fromBufferAttribute(this,i),Fi.applyNormalMatrix(t),this.setXYZ(i,Fi.x,Fi.y,Fi.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Fi.fromBufferAttribute(this,i),Fi.transformDirection(t),this.setXYZ(i,Fi.x,Fi.y,Fi.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Pr(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Pr(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Pr(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Pr(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Pr(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ot(i,this.array),r=Ot(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ot(i,this.array),r=Ot(r,this.array),a=Ot(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ot(i,this.array),r=Ot(r,this.array),a=Ot(a,this.array),n=Ot(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new ii(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new nm(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oh=class extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bn,Zs=new q,Vn=new q,Gn=new q,$n=new ot,Ys=new ot,sm=new Nt,hl=new q,Ks=new q,dl=new q,Xf=new ot,Eu=new ot,Zf=new ot,om=class extends zi{constructor(e=new Oh){if(super(),this.isSprite=!0,this.type="Sprite",Bn===void 0){Bn=new ri;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cv(t,5);Bn.setIndex([0,1,2,0,2,3]),Bn.setAttribute("position",new qf(i,3,0,!1)),Bn.setAttribute("uv",new qf(i,2,3,!1))}this.geometry=Bn,this.material=e,this.center=new ot(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vn.setFromMatrixScale(this.matrixWorld),sm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vn.multiplyScalar(-Gn.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;fl(hl.set(-.5,-.5,0),Gn,n,Vn,r,a),fl(Ks.set(.5,-.5,0),Gn,n,Vn,r,a),fl(dl.set(.5,.5,0),Gn,n,Vn,r,a),Xf.set(0,0),Eu.set(1,0),Zf.set(1,1);let s=e.ray.intersectTriangle(hl,Ks,dl,!1,Zs);if(s===null&&(fl(Ks.set(-.5,.5,0),Gn,n,Vn,r,a),Eu.set(0,1),s=e.ray.intersectTriangle(hl,dl,Ks,!1,Zs),s===null))return;let o=e.ray.origin.distanceTo(Zs);o<e.near||o>e.far||t.push({distance:o,point:Zs.clone(),uv:jn.getInterpolation(Zs,hl,Ks,dl,Xf,Eu,Zf,new ot),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fl(e,t,i,r,a,n){$n.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(Ys.x=n*$n.x-a*$n.y,Ys.y=a*$n.x+n*$n.y):Ys.copy($n),e.copy(t),e.x+=Ys.x,e.y+=Ys.y,e.applyMatrix4(sm)}var lm=class extends yr{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Zi,c=Zi,h,p){super(null,n,s,o,l,c,r,a,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Au=new q,Lv=new q,Iv=new ht,en=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Au.subVectors(i,t).cross(Lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Au),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Iv.getNormalMatrix(e),r=this.coplanarPoint(Au).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ka=new Nl,Pv=new ot(.5,.5),pl=new q,lo=class{constructor(e=new en,t=new en,i=new en,r=new en,a=new en,n=new en){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Dr,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],p=a[6],f=a[7],x=a[8],g=a[9],v=a[10],m=a[11],u=a[12],y=a[13],d=a[14],_=a[15];if(r[0].setComponents(l-n,f-c,m-x,_-u).normalize(),r[1].setComponents(l+n,f+c,m+x,_+u).normalize(),r[2].setComponents(l+s,f+h,m+g,_+y).normalize(),r[3].setComponents(l-s,f-h,m-g,_-y).normalize(),i)r[4].setComponents(o,p,v,d).normalize(),r[5].setComponents(l-o,f-p,m-v,_-d).normalize();else if(r[4].setComponents(l-o,f-p,m-v,_-d).normalize(),t===Dr)r[5].setComponents(l+o,f+p,m+v,_+d).normalize();else if(t===Ll)r[5].setComponents(o,p,v,d).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ka.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ka.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ka)}intersectsSprite(e){Ka.center.set(0,0,0);let t=Pv.distanceTo(e.center);return Ka.radius=.7071067811865476+t,Ka.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ka)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(pl.x=r.normal.x>0?e.max.x:e.min.x,pl.y=r.normal.y>0?e.max.y:e.min.y,pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fl=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pl=new q,Dl=new q,Yf=new Nt,Js=new jp,ml=new Nl,Ru=new q,Kf=new q,Dv=class extends zi{constructor(e=new ri,t=new Fl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Pl.fromBufferAttribute(t,r-1),Dl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Pl.distanceTo(Dl);e.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(r),ml.radius+=a,e.ray.intersectsSphere(ml)===!1)return;Yf.copy(r).invert(),Js.copy(e.ray).applyMatrix4(Yf);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let p=Math.max(0,n.start),f=Math.min(c.count,n.start+n.count);for(let x=p,g=f-1;x<g;x+=l){let v=c.getX(x),m=c.getX(x+1),u=gl(this,e,Js,o,v,m,x);u&&t.push(u)}if(this.isLineLoop){let x=c.getX(f-1),g=c.getX(p),v=gl(this,e,Js,o,x,g,f-1);v&&t.push(v)}}else{let p=Math.max(0,n.start),f=Math.min(h.count,n.start+n.count);for(let x=p,g=f-1;x<g;x+=l){let v=gl(this,e,Js,o,x,x+1,x);v&&t.push(v)}if(this.isLineLoop){let x=gl(this,e,Js,o,f-1,p,f-1);x&&t.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function gl(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(Pl.fromBufferAttribute(o,a),Dl.fromBufferAttribute(o,n),i.distanceSqToSegment(Pl,Dl,Ru,Kf)>r)return;Ru.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Ru);if(!(l<t.near||l>t.far))return{distance:l,point:Kf.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Jf=new q,Qf=new q,zh=class extends Dv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Jf.fromBufferAttribute(t,r),Qf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Jf.distanceTo(Qf);e.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ol=class extends yr{constructor(e,t,i=sa,r,a,n,s=Zi,o=Zi,l,c=ro,h=1){if(c!==ro&&c!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cm=class extends yr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},co=class um extends ri{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let h=[],p=[],f=[],x=[],g=0,v=[],m=r/2,u=0;y(),s===!1&&(t>0&&d(!0),i>0&&d(!1)),this.setIndex(h),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(x,2));function y(){let _=new q,M=new q,b=0,S=(i-t)/r;for(let E=0;E<=n;E++){let w=[],T=E/n,R=T*(i-t)+t;for(let L=0;L<=a;L++){let A=L/a,C=A*l+o,I=Math.sin(C),P=Math.cos(C);M.x=R*I,M.y=-T*r+m,M.z=R*P,p.push(M.x,M.y,M.z),_.set(I,S,P).normalize(),f.push(_.x,_.y,_.z),x.push(A,1-T),w.push(g++)}v.push(w)}for(let E=0;E<a;E++)for(let w=0;w<n;w++){let T=v[w][E],R=v[w+1][E],L=v[w+1][E+1],A=v[w][E+1];(t>0||w!==0)&&(h.push(T,R,A),b+=3),(i>0||w!==n-1)&&(h.push(R,L,A),b+=3)}c.addGroup(u,b,0),u+=b}function d(_){let M=g,b=new ot,S=new q,E=0,w=_===!0?t:i,T=_===!0?1:-1;for(let L=1;L<=a;L++)p.push(0,m*T,0),f.push(0,T,0),x.push(.5,.5),g++;let R=g;for(let L=0;L<=a;L++){let A=L/a*l+o,C=Math.cos(A),I=Math.sin(A);S.x=w*I,S.y=m*T,S.z=w*C,p.push(S.x,S.y,S.z),f.push(0,T,0),b.x=C*.5+.5,b.y=I*.5*T+.5,x.push(b.x,b.y),g++}for(let L=0;L<a;L++){let A=M+L,C=R+L;_===!0?h.push(C,C+1,A):h.push(C+1,C,A),E+=3}c.addGroup(u,E,_===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new um(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Uv=class hm extends ri{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),c(r),h(),this.setAttribute("position",new zt(n,3)),this.setAttribute("normal",new zt(n.slice(),3)),this.setAttribute("uv",new zt(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let d=new q,_=new q,M=new q;for(let b=0;b<i.length;b+=3)x(i[b+0],d),x(i[b+1],_),x(i[b+2],M),l(d,_,M,y)}function l(y,d,_,M){let b=M+1,S=[];for(let E=0;E<=b;E++){S[E]=[];let w=y.clone().lerp(_,E/b),T=d.clone().lerp(_,E/b),R=b-E;for(let L=0;L<=R;L++)L===0&&E===b?S[E][L]=w:S[E][L]=w.clone().lerp(T,L/R)}for(let E=0;E<b;E++)for(let w=0;w<2*(b-E)-1;w++){let T=Math.floor(w/2);w%2===0?(f(S[E][T+1]),f(S[E+1][T]),f(S[E][T])):(f(S[E][T+1]),f(S[E+1][T+1]),f(S[E+1][T]))}}function c(y){let d=new q;for(let _=0;_<n.length;_+=3)d.x=n[_+0],d.y=n[_+1],d.z=n[_+2],d.normalize().multiplyScalar(y),n[_+0]=d.x,n[_+1]=d.y,n[_+2]=d.z}function h(){let y=new q;for(let d=0;d<n.length;d+=3){y.x=n[d+0],y.y=n[d+1],y.z=n[d+2];let _=m(y)/2/Math.PI+.5,M=u(y)/Math.PI+.5;s.push(_,1-M)}g(),p()}function p(){for(let y=0;y<s.length;y+=6){let d=s[y+0],_=s[y+2],M=s[y+4],b=Math.max(d,_,M),S=Math.min(d,_,M);b>.9&&S<.1&&(d<.2&&(s[y+0]+=1),_<.2&&(s[y+2]+=1),M<.2&&(s[y+4]+=1))}}function f(y){n.push(y.x,y.y,y.z)}function x(y,d){let _=y*3;d.x=t[_+0],d.y=t[_+1],d.z=t[_+2]}function g(){let y=new q,d=new q,_=new q,M=new q,b=new ot,S=new ot,E=new ot;for(let w=0,T=0;w<n.length;w+=9,T+=6){y.set(n[w+0],n[w+1],n[w+2]),d.set(n[w+3],n[w+4],n[w+5]),_.set(n[w+6],n[w+7],n[w+8]),b.set(s[T+0],s[T+1]),S.set(s[T+2],s[T+3]),E.set(s[T+4],s[T+5]),M.copy(y).add(d).add(_).divideScalar(3);let R=m(M);v(b,T+0,y,R),v(S,T+2,d,R),v(E,T+4,_,R)}}function v(y,d,_,M){M<0&&y.x===1&&(s[d]=y.x-1),_.x===0&&_.z===0&&(s[d]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hm(t.vertices,t.indices,t.radius,t.details)}},dm=class fm extends Uv{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new fm(t.radius,t.detail)}},Fa=class pm extends ri{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,h=l+1,p=t/o,f=i/l,x=[],g=[],v=[],m=[];for(let u=0;u<h;u++){let y=u*f-s;for(let d=0;d<c;d++){let _=d*p-n;g.push(_,-y,0),v.push(0,0,1),m.push(d/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){let d=y+c*u,_=y+c*(u+1),M=y+1+c*(u+1),b=y+1+c*u;x.push(d,_,b),x.push(_,M,b)}this.setIndex(x),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pm(t.width,t.height,t.widthSegments,t.heightSegments)}},mm=class gm extends ri{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],p=new q,f=new q,x=[],g=[],v=[],m=[];for(let u=0;u<=r;u++){let y=[],d=u/r,_=0;u===0&&s===0?_=.5/i:u===r&&l===Math.PI&&(_=-.5/i);for(let M=0;M<=i;M++){let b=M/i;p.x=-t*Math.cos(a+b*n)*Math.sin(s+d*o),p.y=t*Math.cos(s+d*o),p.z=t*Math.sin(a+b*n)*Math.sin(s+d*o),g.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),m.push(b+_,1-d),y.push(c++)}h.push(y)}for(let u=0;u<r;u++)for(let y=0;y<i;y++){let d=h[u][y+1],_=h[u][y],M=h[u+1][y],b=h[u+1][y+1];(u!==0||s>0)&&x.push(d,_,b),(u!==r-1||l<Math.PI)&&x.push(_,M,b)}this.setIndex(x),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},uo=class extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Op,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nr,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nv=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=j2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kv=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Fv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var zl=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ov=class extends zl{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tf,endingEnd:Tf}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Ef:a=e,s=2*t-i;break;case Af:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Ef:n=e,o=2*i-t;break;case Af:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(i-t)/(r-t),g=x*x,v=g*x,m=-p*v+2*p*g-p*x,u=(1+p)*v+(-1.5-2*p)*g+(-.5+p)*x+1,y=(-1-f)*v+(1.5+f)*g+.5*x,d=f*v-f*g;for(let _=0;_!==s;++_)a[_]=m*n[c+_]+u*n[l+_]+y*n[o+_]+d*n[h+_];return a}},zv=class extends zl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let p=0;p!==s;++p)a[p]=n[l+p]*h+n[o+p]*c;return a}},Hv=class extends zl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vl(t,this.TimeBufferType),this.values=vl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vl(e.times,Array),values:vl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ov(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rl:t=this.InterpolantFactoryMethodDiscrete;break;case wh:t=this.InterpolantFactoryMethodLinear;break;case iu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rl;case this.InterpolantFactoryMethodLinear:return wh;case this.InterpolantFactoryMethodSmooth:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Fv(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===iu,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,p=h-i,f=h+i;for(let x=0;x!==i;++x){let g=t[h+x];if(g!==t[p+x]||g!==t[f+x]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*i,p=n*i;for(let f=0;f!==i;++f)t[p+f]=t[h+f]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};kr.prototype.ValueTypeName="";kr.prototype.TimeBufferType=Float32Array;kr.prototype.ValueBufferType=Float32Array;kr.prototype.DefaultInterpolation=wh;var ho=class extends kr{constructor(e,t,i){super(e,t,i)}};ho.prototype.ValueTypeName="bool";ho.prototype.ValueBufferType=Array;ho.prototype.DefaultInterpolation=Rl;ho.prototype.InterpolantFactoryMethodLinear=void 0;ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Bv=class extends kr{constructor(e,t,i,r){super(e,t,i,r)}};Bv.prototype.ValueTypeName="color";var Vv=class extends kr{constructor(e,t,i,r){super(e,t,i,r)}};Vv.prototype.ValueTypeName="number";var Gv=class extends zl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)_r.slerpFlat(a,0,n,l-s,n,l,o);return a}},vm=class extends kr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Gv(this.times,this.values,this.getValueSize(),e)}};vm.prototype.ValueTypeName="quaternion";vm.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends kr{constructor(e,t,i){super(e,t,i)}};fo.prototype.ValueTypeName="string";fo.prototype.ValueBufferType=Array;fo.prototype.DefaultInterpolation=Rl;fo.prototype.InterpolantFactoryMethodLinear=void 0;fo.prototype.InterpolantFactoryMethodSmooth=void 0;var $v=class extends kr{constructor(e,t,i,r){super(e,t,i,r)}};$v.prototype.ValueTypeName="vector";var Wv=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,p=l.length;h<p;h+=2){let f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jv=new Wv,qv=class{constructor(e){this.manager=e!==void 0?e:jv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qv.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hh=class extends zi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xm=class extends Hh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cu=new Nt,ep=new q,tp=new q,_m=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Ur,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ip=new Nt,Qs=new q,Lu=new q,Xv=class extends _m{constructor(){super(new ar(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Qs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Qs),Lu.copy(i.position),Lu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Lu),i.updateMatrixWorld(),r.makeTranslation(-Qs.x,-Qs.y,-Qs.z),ip.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ip,i.coordinateSystem,i.reversedDepth)}},ym=class extends Hh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Xv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},as=class extends tm{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zv=class extends _m{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bh=class extends Hh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zi.DEFAULT_UP),this.updateMatrix(),this.target=new zi,this.shadow=new Zv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yv=class extends ar{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Vh="\\[\\]\\.:\\/",Kv=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",Jv="[^"+Vh.replace("\\.","")+"]",Qv=/((?:WC+[\/:])*)/.source.replace("WC",Gh),ex=/(WCOD+)?/.source.replace("WCOD",Jv),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),rx=new RegExp("^"+Qv+ex+tx+ix+"$"),ax=["material","materials","bones","map"],nx=class{constructor(e,t,i){let r=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class Xn{constructor(t,i,r){this.path=i,this.parsedPath=r||Xn.parseTrackName(i),this.node=Xn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Xn.Composite(t,i,r):new Xn(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kv,"")}static parseTrackName(t){let i=rx.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);ax.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Xn.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=nx;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A5=new Float32Array(1);function rp(e,t,i,r){let a=sx(r);switch(i){case Up:return e*t;case kp:return e*t/a.components*a.byteLength;case Uh:return e*t/a.components*a.byteLength;case Fp:return e*t*2/a.components*a.byteLength;case Nh:return e*t*2/a.components*a.byteLength;case Np:return e*t*3/a.components*a.byteLength;case xr:return e*t*4/a.components*a.byteLength;case kh:return e*t*4/a.components*a.byteLength;case bl:case Ml:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sl:case wl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ku:case Qu:return Math.max(e,16)*Math.max(t,8)/4;case Yu:case Ju:return Math.max(e,8)*Math.max(t,8)/2;case eh:case th:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ih:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case nh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case sh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case oh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case lh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ch:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case uh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case hh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case dh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case fh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ph:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case mh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vh:case xh:case _h:return Math.ceil(e/4)*Math.ceil(t/4)*16;case yh:case bh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Mh:case Sh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function sx(e){switch(e){case Ur:case Lp:return{byteLength:1,components:1};case to:case Ip:case so:return{byteLength:2,components:1};case Ph:case Dh:return{byteLength:2,components:4};case sa:case Ih:case aa:return{byteLength:4,components:1};case Pp:case Dp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bm(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function ox(e){let t=new WeakMap;function i(o,l){let c=o.array,h=o.usage,p=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),o.onUploadCallback();let x;if(c instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=e.SHORT;else if(c instanceof Uint32Array)x=e.UNSIGNED_INT;else if(c instanceof Int32Array)x=e.INT;else if(c instanceof Int8Array)x=e.BYTE;else if(c instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function r(o,l,c){let h=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,h);else{p.sort((x,g)=>x.start-g.start);let f=0;for(let x=1;x<p.length;x++){let g=p[f],v=p[x];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,p[f]=v)}p.length=f+1;for(let x=0,g=p.length;x<g;x++){let v=p[x];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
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
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n_=`PhysicalMaterial material;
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
#endif`,s_=`struct PhysicalMaterial {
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
}`,o_=`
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
#endif`,l_=`#if defined( RE_IndirectDiffuse )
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v_=`#if defined( USE_POINTS_UV )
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
#endif`,x_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,__=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`#ifdef USE_MORPHTARGETS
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
#endif`,w_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j_=`float getShadowMask() {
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
}`,q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,K_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t3=`#ifdef USE_TRANSMISSION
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
#endif`,i3=`#ifdef USE_TRANSMISSION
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
#endif`,r3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l3=`uniform sampler2D t2D;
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
}`,c3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f3=`#include <common>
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
}`,p3=`#if DEPTH_PACKING == 3200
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
}`,m3=`#define DISTANCE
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
}`,g3=`#define DISTANCE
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
}`,v3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_3=`uniform float scale;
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
}`,y3=`uniform vec3 diffuse;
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
}`,b3=`#include <common>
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
}`,M3=`uniform vec3 diffuse;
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
}`,S3=`#define LAMBERT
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
}`,w3=`#define LAMBERT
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
}`,T3=`#define MATCAP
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
}`,E3=`#define MATCAP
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
}`,A3=`#define NORMAL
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
}`,R3=`#define NORMAL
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
}`,C3=`#define PHONG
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
}`,L3=`#define PHONG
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
}`,I3=`#define STANDARD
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
}`,P3=`#define STANDARD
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
}`,D3=`#define TOON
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
}`,U3=`#define TOON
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
}`,N3=`uniform float size;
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
}`,k3=`uniform vec3 diffuse;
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
}`,F3=`#include <common>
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
}`,O3=`uniform vec3 color;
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
}`,z3=`uniform float rotation;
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
}`,H3=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:ux,alphamap_pars_fragment:hx,alphatest_fragment:dx,alphatest_pars_fragment:fx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:vx,begin_vertex:xx,beginnormal_vertex:_x,bsdfs:yx,iridescence_fragment:bx,bumpmap_pars_fragment:Mx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:Ex,color_fragment:Ax,color_pars_fragment:Rx,color_pars_vertex:Cx,color_vertex:Lx,common:Ix,cube_uv_reflection_fragment:Px,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Ux,displacementmap_vertex:Nx,emissivemap_fragment:kx,emissivemap_pars_fragment:Fx,colorspace_fragment:Ox,colorspace_pars_fragment:zx,envmap_fragment:Hx,envmap_common_pars_fragment:Bx,envmap_pars_fragment:Vx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:e_,envmap_vertex:$x,fog_vertex:Wx,fog_pars_vertex:jx,fog_fragment:qx,fog_pars_fragment:Xx,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:Yx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:Jx,lights_pars_begin:Qx,lights_toon_fragment:t_,lights_toon_pars_fragment:i_,lights_phong_fragment:r_,lights_phong_pars_fragment:a_,lights_physical_fragment:n_,lights_physical_pars_fragment:s_,lights_fragment_begin:o_,lights_fragment_maps:l_,lights_fragment_end:c_,logdepthbuf_fragment:u_,logdepthbuf_pars_fragment:h_,logdepthbuf_pars_vertex:d_,logdepthbuf_vertex:f_,map_fragment:p_,map_pars_fragment:m_,map_particle_fragment:g_,map_particle_pars_fragment:v_,metalnessmap_fragment:x_,metalnessmap_pars_fragment:__,morphinstance_vertex:y_,morphcolor_vertex:b_,morphnormal_vertex:M_,morphtarget_pars_vertex:S_,morphtarget_vertex:w_,normal_fragment_begin:T_,normal_fragment_maps:E_,normal_pars_fragment:A_,normal_pars_vertex:R_,normal_vertex:C_,normalmap_pars_fragment:L_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:P_,clearcoat_pars_fragment:D_,iridescence_pars_fragment:U_,opaque_fragment:N_,packing:k_,premultiplied_alpha_fragment:F_,project_vertex:O_,dithering_fragment:z_,dithering_pars_fragment:H_,roughnessmap_fragment:B_,roughnessmap_pars_fragment:V_,shadowmap_pars_fragment:G_,shadowmap_pars_vertex:$_,shadowmap_vertex:W_,shadowmask_pars_fragment:j_,skinbase_vertex:q_,skinning_pars_vertex:X_,skinning_vertex:Z_,skinnormal_vertex:Y_,specularmap_fragment:K_,specularmap_pars_fragment:J_,tonemapping_fragment:Q_,tonemapping_pars_fragment:e3,transmission_fragment:t3,transmission_pars_fragment:i3,uv_pars_fragment:r3,uv_pars_vertex:a3,uv_vertex:n3,worldpos_vertex:s3,background_vert:o3,background_frag:l3,backgroundCube_vert:c3,backgroundCube_frag:u3,cube_vert:h3,cube_frag:d3,depth_vert:f3,depth_frag:p3,distanceRGBA_vert:m3,distanceRGBA_frag:g3,equirect_vert:v3,equirect_frag:x3,linedashed_vert:_3,linedashed_frag:y3,meshbasic_vert:b3,meshbasic_frag:M3,meshlambert_vert:S3,meshlambert_frag:w3,meshmatcap_vert:T3,meshmatcap_frag:E3,meshnormal_vert:A3,meshnormal_frag:R3,meshphong_vert:C3,meshphong_frag:L3,meshphysical_vert:I3,meshphysical_frag:P3,meshtoon_vert:D3,meshtoon_frag:U3,points_vert:N3,points_frag:k3,shadow_vert:F3,shadow_frag:O3,sprite_vert:z3,sprite_frag:H3},Re={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ir={basic:{uniforms:Oi([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Oi([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Oi([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Oi([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Oi([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new qe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Oi([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Oi([Re.points,Re.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Oi([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Oi([Re.common,Re.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Oi([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Oi([Re.sprite,Re.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Oi([Re.common,Re.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Oi([Re.lights,Re.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ir.physical={uniforms:Oi([Ir.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var xl={r:0,b:0,g:0},Ja=new Nr,B3=new Nt;function V3(e,t,i,r,a,n,s){let o=new qe(0),l=n===!0?0:1,c,h,p=null,f=0,x=null;function g(d){let _=d.isScene===!0?d.background:null;return _&&_.isTexture&&(_=(d.backgroundBlurriness>0?i:t).get(_)),_}function v(d){let _=!1,M=g(d);M===null?u(o,l):M&&M.isColor&&(u(M,1),_=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?r.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(d,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===Ul)?(h===void 0&&(h=new Bt(new oo(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:is(Ir.backgroundCube.uniforms),vertexShader:Ir.backgroundCube.vertexShader,fragmentShader:Ir.backgroundCube.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),Ja.copy(_.backgroundRotation),Ja.x*=-1,Ja.y*=-1,Ja.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ja.y*=-1,Ja.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B3.makeRotationFromEuler(Ja)),h.material.toneMapped=At.getTransfer(M.colorSpace)!==Ft,(p!==M||f!==M.version||x!==e.toneMapping)&&(h.material.needsUpdate=!0,p=M,f=M.version,x=e.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Bt(new Fa(2,2),new Pi({name:"BackgroundMaterial",uniforms:is(Ir.background.uniforms),vertexShader:Ir.background.vertexShader,fragmentShader:Ir.background.fragmentShader,side:ka,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=At.getTransfer(M.colorSpace)!==Ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||f!==M.version||x!==e.toneMapping)&&(c.material.needsUpdate=!0,p=M,f=M.version,x=e.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function u(d,_){d.getRGB(xl,em(e)),r.buffers.color.setClear(xl.r,xl.g,xl.b,_,s)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(d,_=1){o.set(d),l=_,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,u(o,l)},render:v,addToRenderList:m,dispose:y}}function G3(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=f(null),n=a,s=!1;function o(T,R,L,A,C){let I=!1,P=p(A,L,R);n!==P&&(n=P,c(n.object)),I=x(T,A,L,C),I&&g(T,A,L,C),C!==null&&t.update(C,e.ELEMENT_ARRAY_BUFFER),(I||s)&&(s=!1,_(T,R,L,A),C!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function h(T){return e.deleteVertexArray(T)}function p(T,R,L){let A=L.wireframe===!0,C=r[T.id];C===void 0&&(C={},r[T.id]=C);let I=C[R.id];I===void 0&&(I={},C[R.id]=I);let P=I[A];return P===void 0&&(P=f(l()),I[A]=P),P}function f(T){let R=[],L=[],A=[];for(let C=0;C<i;C++)R[C]=0,L[C]=0,A[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:A,object:T,attributes:{},index:null}}function x(T,R,L,A){let C=n.attributes,I=R.attributes,P=0,k=L.getAttributes();for(let N in k)if(k[N].location>=0){let H=C[N],V=I[N];if(V===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),H===void 0||H.attribute!==V||V&&H.data!==V.data)return!0;P++}return n.attributesNum!==P||n.index!==A}function g(T,R,L,A){let C={},I=R.attributes,P=0,k=L.getAttributes();for(let N in k)if(k[N].location>=0){let H=I[N];H===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(H=T.instanceColor));let V={};V.attribute=H,H&&H.data&&(V.data=H.data),C[N]=V,P++}n.attributes=C,n.attributesNum=P,n.index=A}function v(){let T=n.newAttributes;for(let R=0,L=T.length;R<L;R++)T[R]=0}function m(T){u(T,0)}function u(T,R){let L=n.newAttributes,A=n.enabledAttributes,C=n.attributeDivisors;L[T]=1,A[T]===0&&(e.enableVertexAttribArray(T),A[T]=1),C[T]!==R&&(e.vertexAttribDivisor(T,R),C[T]=R)}function y(){let T=n.newAttributes,R=n.enabledAttributes;for(let L=0,A=R.length;L<A;L++)R[L]!==T[L]&&(e.disableVertexAttribArray(L),R[L]=0)}function d(T,R,L,A,C,I,P){P===!0?e.vertexAttribIPointer(T,R,L,C,I):e.vertexAttribPointer(T,R,L,A,C,I)}function _(T,R,L,A){v();let C=A.attributes,I=L.getAttributes(),P=R.defaultAttributeValues;for(let k in I){let N=I[k];if(N.location>=0){let H=C[k];if(H===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),H!==void 0){let V=H.normalized,j=H.itemSize,Q=t.get(H);if(Q===void 0)continue;let fe=Q.buffer,he=Q.type,X=Q.bytesPerElement,se=he===e.INT||he===e.UNSIGNED_INT||H.gpuType===Ih;if(H.isInterleavedBufferAttribute){let te=H.data,re=te.stride,Z=H.offset;if(te.isInstancedInterleavedBuffer){for(let ie=0;ie<N.locationSize;ie++)u(N.location+ie,te.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ie=0;ie<N.locationSize;ie++)m(N.location+ie);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let ie=0;ie<N.locationSize;ie++)d(N.location+ie,j/N.locationSize,he,V,re*X,(Z+j/N.locationSize*ie)*X,se)}else{if(H.isInstancedBufferAttribute){for(let te=0;te<N.locationSize;te++)u(N.location+te,H.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let te=0;te<N.locationSize;te++)m(N.location+te);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let te=0;te<N.locationSize;te++)d(N.location+te,j/N.locationSize,he,V,j*X,j/N.locationSize*te*X,se)}}else if(P!==void 0){let V=P[k];if(V!==void 0)switch(V.length){case 2:e.vertexAttrib2fv(N.location,V);break;case 3:e.vertexAttrib3fv(N.location,V);break;case 4:e.vertexAttrib4fv(N.location,V);break;default:e.vertexAttrib1fv(N.location,V)}}}}y()}function M(){E();for(let T in r){let R=r[T];for(let L in R){let A=R[L];for(let C in A)h(A[C].object),delete A[C];delete R[L]}delete r[T]}}function b(T){if(r[T.id]===void 0)return;let R=r[T.id];for(let L in R){let A=R[L];for(let C in A)h(A[C].object),delete A[C];delete R[L]}delete r[T.id]}function S(T){for(let R in r){let L=r[R];if(L[T.id]===void 0)continue;let A=L[T.id];for(let C in A)h(A[C].object),delete A[C];delete L[T.id]}}function E(){w(),s=!0,n!==a&&(n=a,c(n.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function $3(e,t,i){let r;function a(c){r=c}function n(c,h){e.drawArrays(r,c,h),i.update(h,r,1)}function s(c,h,p){p!==0&&(e.drawArraysInstanced(r,c,h,p),i.update(h,r,p))}function o(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,h,0,p);let f=0;for(let x=0;x<p;x++)f+=h[x];i.update(f,r,1)}function l(c,h,p,f){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<c.length;g++)s(c[g],h[g],f[g]);else{x.multiDrawArraysInstancedWEBGL(r,c,0,h,0,f,0,p);let g=0;for(let v=0;v<p;v++)g+=h[v]*f[v];i.update(g,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function W3(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(S){return!(S!==xr&&r.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===so&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ur&&r.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==aa&&!E)}function l(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=i.logarithmicDepthBuffer===!0,f=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),d=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:x,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:M,maxSamples:b}}function j3(e){let t=this,i=null,r=0,a=!1,n=!1,s=new en,o=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let x=p.length!==0||f||r!==0||a;return a=f,r=p.length,x},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,f){i=h(p,f,0)},this.setState=function(p,f,x){let g=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,u=e.get(p);if(!a||g===null||g.length===0||n&&!m)n?h(null):c();else{let y=n?0:r,d=y*4,_=u.clippingState||null;l.value=_,_=h(g,f,d,x);for(let M=0;M!==d;++M)_[M]=i[M];u.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(p,f,x,g){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let u=x+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let d=0,_=x;d!==v;++d,_+=4)s.copy(p[d]).applyMatrix4(y,o),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function q3(e){let t=new WeakMap;function i(s,o){return o===ju?s.mapping=Qn:o===qu&&(s.mapping=es),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===ju||o===qu)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Av(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",a),i(c.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var Yn=4,ap=[.125,.215,.35,.446,.526,.582],an=20,Iu=new as,np=new qe,Pu=null,Du=0,Uu=0,Nu=!1,tn=(1+Math.sqrt(5))/2,Wn=1/tn,sp=[new q(-tn,Wn,0),new q(tn,Wn,0),new q(-Wn,0,tn),new q(Wn,0,tn),new q(0,tn,-Wn),new q(0,tn,Wn),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],X3=new q,op=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:n=256,position:s=X3}=a;Pu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pu,Du,Uu),this._renderer.xr.enabled=Nu,e.scissorTest=!1,_l(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qn||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:nr,minFilter:nr,generateMipmaps:!1,type:so,format:xr,colorSpace:ts,depthBuffer:!1},r=lp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lp(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z3(a)),this._blurMaterial=Y3(a,e,t)}return r}_compileMaterial(e){let t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,Iu)}_sceneToCubeUV(e,t,i,r,a){let n=new ar(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(np),l.toneMapping=Ua,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let p=new ca({name:"PMREM.Background",side:Ii,depthWrite:!1,depthTest:!1}),f=new Bt(new oo,p),x=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,x=!0):(p.color.copy(np),x=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[v],a.y,a.z)):m===1?(n.up.set(0,0,s[v]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[v],a.z)):(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[v]));let u=this._cubeSize;_l(r,m*u,v>2?u:0,u,u),l.setRenderTarget(r),x&&l.render(f,n),l.render(e,n)}f.geometry.dispose(),f.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Qn||e.mapping===es;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=up()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cp());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new Bt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;_l(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Iu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=sp[(r-a-1)%sp.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Bt(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*an-1),g=a/x,v=isFinite(a)?1+Math.floor(c*g):an;v>an&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${an}`);let m=[],u=0;for(let b=0;b<an;++b){let S=b/g,E=Math.exp(-S*S/2);m.push(E),b===0?u+=E:b<v&&(u+=2*E)}for(let b=0;b<m.length;b++)m[b]=m[b]/u;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=m,p.latitudinal.value=n==="latitudinal",s&&(p.poleAxis.value=s);let{_lodMax:y}=this;p.dTheta.value=x,p.mipInt.value=y-i;let d=this._sizeLods[r],_=3*d*(r>y-Yn?r-y+Yn:0),M=4*(this._cubeSize-d);_l(t,_,M,3*d,2*d),o.setRenderTarget(t),o.render(h,Iu)}};function Z3(e){let t=[],i=[],r=[],a=e,n=e-Yn+1+ap.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-Yn?l=ap[s-e+Yn-1]:s===0&&(l=0),r.push(l);let c=1/(o-2),h=-c,p=1+c,f=[h,h,p,h,p,p,h,h,p,p,h,p],x=6,g=6,v=3,m=2,u=1,y=new Float32Array(v*g*x),d=new Float32Array(m*g*x),_=new Float32Array(u*g*x);for(let b=0;b<x;b++){let S=b%3*2/3-1,E=b>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];y.set(w,v*g*b),d.set(f,m*g*b);let T=[b,b,b,b,b,b];_.set(T,u*g*b)}let M=new ri;M.setAttribute("position",new ii(y,v)),M.setAttribute("uv",new ii(d,m)),M.setAttribute("faceIndex",new ii(_,u)),t.push(M),a>Yn&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function lp(e,t,i){let r=new oa(e,t,i);return r.texture.mapping=Ul,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function _l(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function Y3(e,t,i){let r=new Float32Array(an),a=new q(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:an,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:$h(),fragmentShader:`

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
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function cp(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$h(),fragmentShader:`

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
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function up(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function $h(){return`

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
	`}function K3(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,c=l===ju||l===qu,h=l===Qn||l===es;if(c||h){let p=t.get(o),f=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return i===null&&(i=new op(e)),p=c?i.fromEquirectangular(o,p):i.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),p.texture;if(p!==void 0)return p.texture;{let x=o.image;return c&&x&&x.height>0||h&&x&&a(x)?(i===null&&(i=new op(e)),p=c?i.fromEquirectangular(o):i.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),o.addEventListener("dispose",n),p.texture):null}}}return o}function a(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function n(o){let l=o.target;l.removeEventListener("dispose",n);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function J3(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&no("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Q3(e,t,i,r){let a={},n=new WeakMap;function s(p){let f=p.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",s),delete a[f.id];let x=n.get(f);x&&(t.remove(x),n.delete(f)),r.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,i.memory.geometries--}function o(p,f){return a[f.id]===!0||(f.addEventListener("dispose",s),a[f.id]=!0,i.memory.geometries++),f}function l(p){let f=p.attributes;for(let x in f)t.update(f[x],e.ARRAY_BUFFER)}function c(p){let f=[],x=p.index,g=p.attributes.position,v=0;if(x!==null){let y=x.array;v=x.version;for(let d=0,_=y.length;d<_;d+=3){let M=y[d+0],b=y[d+1],S=y[d+2];f.push(M,b,b,S,S,M)}}else if(g!==void 0){let y=g.array;v=g.version;for(let d=0,_=y.length/3-1;d<_;d+=3){let M=d+0,b=d+1,S=d+2;f.push(M,b,b,S,S,M)}}else return;let m=new(Gp(f)?Kp:Yp)(f,1);m.version=v;let u=n.get(p);u&&t.remove(u),n.set(p,m)}function h(p){let f=n.get(p);if(f){let x=p.index;x!==null&&f.version<x.version&&c(p)}else c(p);return n.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function ey(e,t,i){let r;function a(f){r=f}let n,s;function o(f){n=f.type,s=f.bytesPerElement}function l(f,x){e.drawElements(r,x,n,f*s),i.update(x,r,1)}function c(f,x,g){g!==0&&(e.drawElementsInstanced(r,x,n,f*s,g),i.update(x,r,g))}function h(f,x,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,n,f,0,g);let v=0;for(let m=0;m<g;m++)v+=x[m];i.update(v,r,1)}function p(f,x,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/s,x[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(r,x,0,n,f,0,v,0,g);let u=0;for(let y=0;y<g;y++)u+=x[y]*v[y];i.update(u,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function ty(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function iy(e,t,i){let r=new WeakMap,a=new It;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=r.get(o);if(f===void 0||f.count!==p){let x=function(){E.dispose(),r.delete(o),o.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],d=o.morphAttributes.color||[],_=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let M=o.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*p),E=new Wp(S,M,b,p);E.type=aa,E.needsUpdate=!0;let w=_*4;for(let T=0;T<p;T++){let R=u[T],L=y[T],A=d[T],C=M*b*4*T;for(let I=0;I<R.count;I++){let P=I*w;g===!0&&(a.fromBufferAttribute(R,I),S[C+P+0]=a.x,S[C+P+1]=a.y,S[C+P+2]=a.z,S[C+P+3]=0),v===!0&&(a.fromBufferAttribute(L,I),S[C+P+4]=a.x,S[C+P+5]=a.y,S[C+P+6]=a.z,S[C+P+7]=0),m===!0&&(a.fromBufferAttribute(A,I),S[C+P+8]=a.x,S[C+P+9]=a.y,S[C+P+10]=a.z,S[C+P+11]=A.itemSize===4?a.w:1)}}f={count:p,texture:E,size:new ot(M,b)},r.set(o,f),o.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let x=0;for(let v=0;v<c.length;v++)x+=c[v];let g=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:n}}function ry(e,t,i,r){let a=new WeakMap;function n(l){let c=r.render.frame,h=l.geometry,p=t.get(l,h);if(a.get(p)!==c&&(t.update(p),a.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;a.get(f)!==c&&(f.update(),a.set(f,c))}return p}function s(){a=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:n,dispose:s}}var Mm=new yr,hp=new Ol(1,1),Sm=new Wp,wm=new uv,Tm=new im,dp=[],fp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function ns(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=dp[a];if(n===void 0&&(n=new Float32Array(a),dp[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function fi(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function pi(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Hl(e,t){let i=fp[t];i===void 0&&(i=new Int32Array(t),fp[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function ay(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function ny(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fi(i,t))return;e.uniform2fv(this.addr,t),pi(i,t)}}function sy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(fi(i,t))return;e.uniform3fv(this.addr,t),pi(i,t)}}function oy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fi(i,t))return;e.uniform4fv(this.addr,t),pi(i,t)}}function ly(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(fi(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),pi(i,t)}else{if(fi(i,r))return;gp.set(r),e.uniformMatrix2fv(this.addr,!1,gp),pi(i,r)}}function cy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(fi(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),pi(i,t)}else{if(fi(i,r))return;mp.set(r),e.uniformMatrix3fv(this.addr,!1,mp),pi(i,r)}}function uy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(fi(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),pi(i,t)}else{if(fi(i,r))return;pp.set(r),e.uniformMatrix4fv(this.addr,!1,pp),pi(i,r)}}function hy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function dy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fi(i,t))return;e.uniform2iv(this.addr,t),pi(i,t)}}function fy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(fi(i,t))return;e.uniform3iv(this.addr,t),pi(i,t)}}function py(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fi(i,t))return;e.uniform4iv(this.addr,t),pi(i,t)}}function my(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function gy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fi(i,t))return;e.uniform2uiv(this.addr,t),pi(i,t)}}function vy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(fi(i,t))return;e.uniform3uiv(this.addr,t),pi(i,t)}}function xy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fi(i,t))return;e.uniform4uiv(this.addr,t),pi(i,t)}}function _y(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(hp.compareFunction=zp,n=hp):n=Mm,i.setTexture2D(t||n,a)}function yy(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||wm,a)}function by(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Tm,a)}function My(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Sm,a)}function Sy(e){switch(e){case 5126:return ay;case 35664:return ny;case 35665:return sy;case 35666:return oy;case 35674:return ly;case 35675:return cy;case 35676:return uy;case 5124:case 35670:return hy;case 35667:case 35671:return dy;case 35668:case 35672:return fy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return vy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return My}}function wy(e,t){e.uniform1fv(this.addr,t)}function Ty(e,t){let i=ns(t,this.size,2);e.uniform2fv(this.addr,i)}function Ey(e,t){let i=ns(t,this.size,3);e.uniform3fv(this.addr,i)}function Ay(e,t){let i=ns(t,this.size,4);e.uniform4fv(this.addr,i)}function Ry(e,t){let i=ns(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Cy(e,t){let i=ns(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Ly(e,t){let i=ns(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Iy(e,t){e.uniform1iv(this.addr,t)}function Py(e,t){e.uniform2iv(this.addr,t)}function Dy(e,t){e.uniform3iv(this.addr,t)}function Uy(e,t){e.uniform4iv(this.addr,t)}function Ny(e,t){e.uniform1uiv(this.addr,t)}function ky(e,t){e.uniform2uiv(this.addr,t)}function Fy(e,t){e.uniform3uiv(this.addr,t)}function Oy(e,t){e.uniform4uiv(this.addr,t)}function zy(e,t,i){let r=this.cache,a=t.length,n=Hl(i,a);fi(r,n)||(e.uniform1iv(this.addr,n),pi(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Mm,n[s])}function Hy(e,t,i){let r=this.cache,a=t.length,n=Hl(i,a);fi(r,n)||(e.uniform1iv(this.addr,n),pi(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||wm,n[s])}function By(e,t,i){let r=this.cache,a=t.length,n=Hl(i,a);fi(r,n)||(e.uniform1iv(this.addr,n),pi(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Tm,n[s])}function Vy(e,t,i){let r=this.cache,a=t.length,n=Hl(i,a);fi(r,n)||(e.uniform1iv(this.addr,n),pi(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Sm,n[s])}function Gy(e){switch(e){case 5126:return wy;case 35664:return Ty;case 35665:return Ey;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Ly;case 5124:case 35670:return Iy;case 35667:case 35671:return Py;case 35668:case 35672:return Dy;case 35669:case 35673:return Uy;case 5125:return Ny;case 36294:return ky;case 36295:return Fy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return Vy}}var $y=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sy(t.type)}},Wy=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gy(t.type)}},jy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},ku=/(\w+)(\])?(\[|\.)?/g;function vp(e,t){e.seq.push(t),e.map[t.id]=t}function qy(e,t,i){let r=e.name,a=r.length;for(ku.lastIndex=0;;){let n=ku.exec(r),s=ku.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){vp(i,c===void 0?new $y(o,e,t):new Wy(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new jy(o),vp(i,h)),i=h}}}var Al=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);qy(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function xp(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Xy=37297,Zy=0;function Yy(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var _p=new ht;function Ky(e){At._getMatrix(_p,At.workingColorSpace,e);let t=`mat3( ${_p.elements.map(i=>i.toFixed(4))} )`;switch(At.getTransfer(e)){case Cl:return[t,"LinearTransferOETF"];case Ft:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function yp(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Yy(e.getShaderSource(t),s)}else return a}function Jy(e,t){let i=Ky(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Qy(e,t){let i;switch(t){case O2:i="Linear";break;case z2:i="Reinhard";break;case H2:i="Cineon";break;case B2:i="ACESFilmic";break;case G2:i="AgX";break;case $2:i="Neutral";break;case V2:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var yl=new q;function eb(){At.getLuminanceCoefficients(yl);let e=yl.x.toFixed(4),t=yl.y.toFixed(4),i=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tb(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function ib(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function rb(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function eo(e){return e!==""}function bp(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(e){return e.replace(ab,sb)}var nb=new Map;function sb(e,t){let i=pt[t];if(i===void 0){let r=nb.get(t);if(r!==void 0)i=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Rh(i)}var ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sp(e){return e.replace(ob,lb)}function lb(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function wp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function cb(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Rp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ra&&(t="SHADOWMAP_TYPE_VSM"),t}function ub(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Qn:case es:t="ENVMAP_TYPE_CUBE";break;case Ul:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hb(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===es&&(t="ENVMAP_MODE_REFRACTION"),t}function db(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Lh:t="ENVMAP_BLENDING_MULTIPLY";break;case k2:t="ENVMAP_BLENDING_MIX";break;case F2:t="ENVMAP_BLENDING_ADD";break}return t}function fb(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function pb(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=cb(i),c=ub(i),h=hb(i),p=db(i),f=fb(i),x=tb(i),g=ib(n),v=a.createProgram(),m,u,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(eo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(eo).join(`
`),u.length>0&&(u+=`
`)):(m=[wp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),u=[wp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ua?"#define TONE_MAPPING":"",i.toneMapping!==Ua?pt.tonemapping_pars_fragment:"",i.toneMapping!==Ua?Qy("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Jy("linearToOutputTexel",i.outputColorSpace),eb(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(eo).join(`
`)),s=Rh(s),s=bp(s,i),s=Mp(s,i),o=Rh(o),o=bp(o,i),o=Mp(o,i),s=Sp(s),o=Sp(o),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",i.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let d=y+m+s,_=y+u+o,M=xp(a,a.VERTEX_SHADER,d),b=xp(a,a.FRAGMENT_SHADER,_);a.attachShader(v,M),a.attachShader(v,b),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function S(R){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(v)||"",A=a.getShaderInfoLog(M)||"",C=a.getShaderInfoLog(b)||"",I=L.trim(),P=A.trim(),k=C.trim(),N=!0,H=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(N=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,M,b);else{let V=yp(a,M,"vertex"),j=yp(a,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+V+`
`+j)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(P===""||k==="")&&(H=!1);H&&(R.diagnostics={runnable:N,programLog:I,vertexShader:{log:P,prefix:m},fragmentShader:{log:k,prefix:u}})}a.deleteShader(M),a.deleteShader(b),E=new Al(a,v),w=rb(a,v)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=a.getProgramParameter(v,Xy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Zy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=b,this}var mb=0,gb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vb(e),t.set(e,i)),i}},vb=class{constructor(e){this.id=mb++,this.code=e,this.usedTimes=0}};function xb(e,t,i,r,a,n,s){let o=new Xp,l=new gb,c=new Set,h=[],p=a.logarithmicDepthBuffer,f=a.vertexTextures,x=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,T,R,L,A){let C=L.fog,I=A.geometry,P=w.isMeshStandardMaterial?L.environment:null,k=(w.isMeshStandardMaterial?i:t).get(w.envMap||P),N=k&&k.mapping===Ul?k.image.height:null,H=g[w.type];w.precision!==null&&(x=a.getMaxPrecision(w.precision),x!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",x,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=V!==void 0?V.length:0,Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let fe,he,X,se;if(H){let Dt=Ir[H];fe=Dt.vertexShader,he=Dt.fragmentShader}else fe=w.vertexShader,he=w.fragmentShader,l.update(w),X=l.getVertexShaderID(w),se=l.getFragmentShaderID(w);let te=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),Z=A.isInstancedMesh===!0,ie=A.isBatchedMesh===!0,ve=!!w.map,F=!!w.matcap,Ve=!!k,Ke=!!w.aoMap,Ze=!!w.lightMap,ke=!!w.bumpMap,be=!!w.normalMap,Ee=!!w.displacementMap,Fe=!!w.emissiveMap,xt=!!w.metalnessMap,wt=!!w.roughnessMap,ft=w.anisotropy>0,z=w.clearcoat>0,U=w.dispersion>0,K=w.iridescence>0,le=w.sheen>0,de=w.transmission>0,oe=ft&&!!w.anisotropyMap,ze=z&&!!w.clearcoatMap,ge=z&&!!w.clearcoatNormalMap,He=z&&!!w.clearcoatRoughnessMap,We=K&&!!w.iridescenceMap,me=K&&!!w.iridescenceThicknessMap,Ce=le&&!!w.sheenColorMap,Xe=le&&!!w.sheenRoughnessMap,Ye=!!w.specularMap,Ie=!!w.specularColorMap,ct=!!w.specularIntensityMap,$=de&&!!w.transmissionMap,Le=de&&!!w.thicknessMap,we=!!w.gradientMap,Ge=!!w.alphaMap,pe=w.alphaTest>0,ce=!!w.alphaHash,Be=!!w.extensions,Je=Ua;w.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Je=e.toneMapping);let Yt={shaderID:H,shaderType:w.type,shaderName:w.name,vertexShader:fe,fragmentShader:he,defines:w.defines,customVertexShaderID:X,customFragmentShaderID:se,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:x,batching:ie,batchingColor:ie&&A._colorsTexture!==null,instancing:Z,instancingColor:Z&&A.instanceColor!==null,instancingMorph:Z&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ts,alphaToCoverage:!!w.alphaToCoverage,map:ve,matcap:F,envMap:Ve,envMapMode:Ve&&k.mapping,envMapCubeUVHeight:N,aoMap:Ke,lightMap:Ze,bumpMap:ke,normalMap:be,displacementMap:f&&Ee,emissiveMap:Fe,normalMapObjectSpace:be&&w.normalMapType===X2,normalMapTangentSpace:be&&w.normalMapType===Op,metalnessMap:xt,roughnessMap:wt,anisotropy:ft,anisotropyMap:oe,clearcoat:z,clearcoatMap:ze,clearcoatNormalMap:ge,clearcoatRoughnessMap:He,dispersion:U,iridescence:K,iridescenceMap:We,iridescenceThicknessMap:me,sheen:le,sheenColorMap:Ce,sheenRoughnessMap:Xe,specularMap:Ye,specularColorMap:Ie,specularIntensityMap:ct,transmission:de,transmissionMap:$,thicknessMap:Le,gradientMap:we,opaque:w.transparent===!1&&w.blending===Da&&w.alphaToCoverage===!1,alphaMap:Ge,alphaTest:pe,alphaHash:ce,combine:w.combine,mapUv:ve&&v(w.map.channel),aoMapUv:Ke&&v(w.aoMap.channel),lightMapUv:Ze&&v(w.lightMap.channel),bumpMapUv:ke&&v(w.bumpMap.channel),normalMapUv:be&&v(w.normalMap.channel),displacementMapUv:Ee&&v(w.displacementMap.channel),emissiveMapUv:Fe&&v(w.emissiveMap.channel),metalnessMapUv:xt&&v(w.metalnessMap.channel),roughnessMapUv:wt&&v(w.roughnessMap.channel),anisotropyMapUv:oe&&v(w.anisotropyMap.channel),clearcoatMapUv:ze&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&v(w.sheenRoughnessMap.channel),specularMapUv:Ye&&v(w.specularMap.channel),specularColorMapUv:Ie&&v(w.specularColorMap.channel),specularIntensityMapUv:ct&&v(w.specularIntensityMap.channel),transmissionMapUv:$&&v(w.transmissionMap.channel),thicknessMapUv:Le&&v(w.thicknessMap.channel),alphaMapUv:Ge&&v(w.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(be||ft),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!I.attributes.uv&&(ve||Ge),fog:!!C,useFog:w.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:re,skinning:A.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Je,decodeVideoTexture:ve&&w.map.isVideoTexture===!0&&At.getTransfer(w.map.colorSpace)===Ft,decodeVideoTextureEmissive:Fe&&w.emissiveMap.isVideoTexture===!0&&At.getTransfer(w.emissiveMap.colorSpace)===Ft,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ti,flipSided:w.side===Ii,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Be&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&w.extensions.multiDraw===!0||ie)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function u(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)T.push(R),T.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(T,w),d(T,w),T.push(e.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function y(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function d(w,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let T=g[w.type],R;if(T){let L=Ir[T];R=Sv.clone(L.uniforms)}else R=w.uniforms;return R}function M(w,T){let R;for(let L=0,A=h.length;L<A;L++){let C=h[L];if(C.cacheKey===T){R=C,++R.usedTimes;break}}return R===void 0&&(R=new pb(e,T,w,n),h.push(R)),R}function b(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function S(w){l.remove(w)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function _b(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function yb(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Tp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ep(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(p,f,x,g,v,m){let u=e[t];return u===void 0?(u={id:p.id,object:p,geometry:f,material:x,groupOrder:g,renderOrder:p.renderOrder,z:v,group:m},e[t]=u):(u.id=p.id,u.object=p,u.geometry=f,u.material=x,u.groupOrder=g,u.renderOrder=p.renderOrder,u.z=v,u.group=m),t++,u}function o(p,f,x,g,v,m){let u=s(p,f,x,g,v,m);x.transmission>0?r.push(u):x.transparent===!0?a.push(u):i.push(u)}function l(p,f,x,g,v,m){let u=s(p,f,x,g,v,m);x.transmission>0?r.unshift(u):x.transparent===!0?a.unshift(u):i.unshift(u)}function c(p,f){i.length>1&&i.sort(p||yb),r.length>1&&r.sort(f||Tp),a.length>1&&a.sort(f||Tp)}function h(){for(let p=t,f=e.length;p<f;p++){let x=e[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:h,sort:c}}function bb(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Ep,e.set(r,[s])):a>=n.length?(s=new Ep,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function Mb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new q,color:new qe};break;case"SpotLight":i={position:new q,direction:new q,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new q,color:new qe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new q,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":i={color:new qe,position:new q,halfWidth:new q,halfHeight:new q};break}return e[t.id]=i,i}}}function Sb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var wb=0;function Tb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Eb(e){let t=new Mb,i=Sb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new q);let a=new q,n=new Nt,s=new Nt;function o(c){let h=0,p=0,f=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let x=0,g=0,v=0,m=0,u=0,y=0,d=0,_=0,M=0,b=0,S=0;c.sort(Tb);for(let w=0,T=c.length;w<T;w++){let R=c[w],L=R.color,A=R.intensity,C=R.distance,I=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*A,p+=L.g*A,f+=L.b*A;else if(R.isLightProbe){for(let P=0;P<9;P++)r.probe[P].addScaledVector(R.sh.coefficients[P],A);S++}else if(R.isDirectionalLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,N=i.get(R);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,r.directionalShadow[x]=N,r.directionalShadowMap[x]=I,r.directionalShadowMatrix[x]=R.shadow.matrix,y++}r.directional[x]=P,x++}else if(R.isSpotLight){let P=t.get(R);P.position.setFromMatrixPosition(R.matrixWorld),P.color.copy(L).multiplyScalar(A),P.distance=C,P.coneCos=Math.cos(R.angle),P.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),P.decay=R.decay,r.spot[v]=P;let k=R.shadow;if(R.map&&(r.spotLightMap[M]=R.map,M++,k.updateMatrices(R),R.castShadow&&b++),r.spotLightMatrix[v]=k.matrix,R.castShadow){let N=i.get(R);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,r.spotShadow[v]=N,r.spotShadowMap[v]=I,_++}v++}else if(R.isRectAreaLight){let P=t.get(R);P.color.copy(L).multiplyScalar(A),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),r.rectArea[m]=P,m++}else if(R.isPointLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),P.distance=R.distance,P.decay=R.decay,R.castShadow){let k=R.shadow,N=i.get(R);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,N.shadowCameraNear=k.camera.near,N.shadowCameraFar=k.camera.far,r.pointShadow[g]=N,r.pointShadowMap[g]=I,r.pointShadowMatrix[g]=R.shadow.matrix,d++}r.point[g]=P,g++}else if(R.isHemisphereLight){let P=t.get(R);P.skyColor.copy(R.color).multiplyScalar(A),P.groundColor.copy(R.groundColor).multiplyScalar(A),r.hemi[u]=P,u++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Re.LTC_FLOAT_1,r.rectAreaLTC2=Re.LTC_FLOAT_2):(r.rectAreaLTC1=Re.LTC_HALF_1,r.rectAreaLTC2=Re.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=p,r.ambient[2]=f;let E=r.hash;(E.directionalLength!==x||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==u||E.numDirectionalShadows!==y||E.numPointShadows!==d||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==S)&&(r.directional.length=x,r.spot.length=v,r.rectArea.length=m,r.point.length=g,r.hemi.length=u,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=d,r.pointShadowMap.length=d,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=d,r.spotLightMatrix.length=_+M-b,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=S,E.directionalLength=x,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=u,E.numDirectionalShadows=y,E.numPointShadows=d,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=S,r.version=wb++)}function l(c,h){let p=0,f=0,x=0,g=0,v=0,m=h.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let d=c[u];if(d.isDirectionalLight){let _=r.directional[p];_.direction.setFromMatrixPosition(d.matrixWorld),a.setFromMatrixPosition(d.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),p++}else if(d.isSpotLight){let _=r.spot[x];_.position.setFromMatrixPosition(d.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(d.matrixWorld),a.setFromMatrixPosition(d.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),x++}else if(d.isRectAreaLight){let _=r.rectArea[g];_.position.setFromMatrixPosition(d.matrixWorld),_.position.applyMatrix4(m),s.identity(),n.copy(d.matrixWorld),n.premultiply(m),s.extractRotation(n),_.halfWidth.set(d.width*.5,0,0),_.halfHeight.set(0,d.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),g++}else if(d.isPointLight){let _=r.point[f];_.position.setFromMatrixPosition(d.matrixWorld),_.position.applyMatrix4(m),f++}else if(d.isHemisphereLight){let _=r.hemi[v];_.direction.setFromMatrixPosition(d.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:r}}function Ap(e){let t=new Eb(e),i=[],r=[];function a(h){c.camera=h,i.length=0,r.length=0}function n(h){i.push(h)}function s(h){r.push(h)}function o(){t.setup(i)}function l(h){t.setupView(i,h)}let c={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function Ab(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Ap(e),t.set(a,[o])):n>=s.length?(o=new Ap(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var Rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cb=`uniform sampler2D shadow_pass;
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
}`;function Lb(e,t,i){let r=new lo,a=new ot,n=new ot,s=new It,o=new Nv({depthPacking:q2}),l=new kv,c={},h=i.maxTextureSize,p={[ka]:Ii,[Ii]:ka,[ti]:ti},f=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Rb,fragmentShader:Cb}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let g=new ri;g.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rp;let u=this.type;this.render=function(b,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=e.getRenderTarget(),T=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),L=e.state;L.setBlending(Pa),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let A=u!==ra&&this.type===ra,C=u===ra&&this.type!==ra;for(let I=0,P=b.length;I<P;I++){let k=b[I],N=k.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;a.copy(N.mapSize);let H=N.getFrameExtents();if(a.multiply(H),n.copy(N.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/H.x),a.x=n.x*H.x,N.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/H.y),a.y=n.y*H.y,N.mapSize.y=n.y)),N.map===null||A===!0||C===!0){let j=this.type!==ra?{minFilter:Zi,magFilter:Zi}:{};N.map!==null&&N.map.dispose(),N.map=new oa(a.x,a.y,j),N.map.texture.name=k.name+".shadowMap",N.camera.updateProjectionMatrix()}e.setRenderTarget(N.map),e.clear();let V=N.getViewportCount();for(let j=0;j<V;j++){let Q=N.getViewport(j);s.set(n.x*Q.x,n.y*Q.y,n.x*Q.z,n.y*Q.w),L.viewport(s),N.updateMatrices(k,j),r=N.getFrustum(),_(S,E,N.camera,k,this.type)}N.isPointLightShadow!==!0&&this.type===ra&&y(N,E),N.needsUpdate=!1}u=this.type,m.needsUpdate=!1,e.setRenderTarget(w,T,R)};function y(b,S){let E=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new oa(a.x,a.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(S,null,E,f,v,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value=b.mapSize,x.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(S,null,E,x,v,null)}function d(b,S,E,w){let T=null,R=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=E.isPointLight===!0?l:o,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=T.uuid,A=S.uuid,C=c[L];C===void 0&&(C={},c[L]=C);let I=C[A];I===void 0&&(I=T.clone(),C[A]=I,S.addEventListener("dispose",M)),T=I}if(T.visible=S.visible,T.wireframe=S.wireframe,w===ra?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:p[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=e.properties.get(T);L.light=E}return T}function _(b,S,E,w,T){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===ra)&&(!b.frustumCulled||r.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let L=t.update(b),A=b.material;if(Array.isArray(A)){let C=L.groups;for(let I=0,P=C.length;I<P;I++){let k=C[I],N=A[k.materialIndex];if(N&&N.visible){let H=d(b,N,w,T);b.onBeforeShadow(e,b,S,E,L,H,k),e.renderBufferDirect(E,null,L,H,b,k),b.onAfterShadow(e,b,S,E,L,H,k)}}}else if(A.visible){let C=d(b,A,w,T);b.onBeforeShadow(e,b,S,E,L,C,null),e.renderBufferDirect(E,null,L,C,b,null),b.onAfterShadow(e,b,S,E,L,C,null)}}let R=b.children;for(let L=0,A=R.length;L<A;L++)_(R[L],S,E,w,T)}function M(b){b.target.removeEventListener("dispose",M);for(let S in c){let E=c[S],w=b.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}var Ib={[zu]:Hu,[Bu]:$u,[Vu]:Wu,[Jn]:Gu,[Hu]:zu,[$u]:Bu,[Wu]:Vu,[Gu]:Jn};function Pb(e,t){function i(){let $=!1,Le=new It,we=null,Ge=new It(0,0,0,0);return{setMask:function(pe){we!==pe&&!$&&(e.colorMask(pe,pe,pe,pe),we=pe)},setLocked:function(pe){$=pe},setClear:function(pe,ce,Be,Je,Yt){Yt===!0&&(pe*=Je,ce*=Je,Be*=Je),Le.set(pe,ce,Be,Je),Ge.equals(Le)===!1&&(e.clearColor(pe,ce,Be,Je),Ge.copy(Le))},reset:function(){$=!1,we=null,Ge.set(-1,0,0,0)}}}function r(){let $=!1,Le=!1,we=null,Ge=null,pe=null;return{setReversed:function(ce){if(Le!==ce){let Be=t.get("EXT_clip_control");ce?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Le=ce;let Je=pe;pe=null,this.setClear(Je)}},getReversed:function(){return Le},setTest:function(ce){ce?te(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(ce){we!==ce&&!$&&(e.depthMask(ce),we=ce)},setFunc:function(ce){if(Le&&(ce=Ib[ce]),Ge!==ce){switch(ce){case zu:e.depthFunc(e.NEVER);break;case Hu:e.depthFunc(e.ALWAYS);break;case Bu:e.depthFunc(e.LESS);break;case Jn:e.depthFunc(e.LEQUAL);break;case Vu:e.depthFunc(e.EQUAL);break;case Gu:e.depthFunc(e.GEQUAL);break;case $u:e.depthFunc(e.GREATER);break;case Wu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ge=ce}},setLocked:function(ce){$=ce},setClear:function(ce){pe!==ce&&(Le&&(ce=1-ce),e.clearDepth(ce),pe=ce)},reset:function(){$=!1,we=null,Ge=null,pe=null,Le=!1}}}function a(){let $=!1,Le=null,we=null,Ge=null,pe=null,ce=null,Be=null,Je=null,Yt=null;return{setTest:function(Dt){$||(Dt?te(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(Dt){Le!==Dt&&!$&&(e.stencilMask(Dt),Le=Dt)},setFunc:function(Dt,ji,ir){(we!==Dt||Ge!==ji||pe!==ir)&&(e.stencilFunc(Dt,ji,ir),we=Dt,Ge=ji,pe=ir)},setOp:function(Dt,ji,ir){(ce!==Dt||Be!==ji||Je!==ir)&&(e.stencilOp(Dt,ji,ir),ce=Dt,Be=ji,Je=ir)},setLocked:function(Dt){$=Dt},setClear:function(Dt){Yt!==Dt&&(e.clearStencil(Dt),Yt=Dt)},reset:function(){$=!1,Le=null,we=null,Ge=null,pe=null,ce=null,Be=null,Je=null,Yt=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,c=new WeakMap,h={},p={},f=new WeakMap,x=[],g=null,v=!1,m=null,u=null,y=null,d=null,_=null,M=null,b=null,S=new qe(0,0,0),E=0,w=!1,T=null,R=null,L=null,A=null,C=null,I=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,N=e.getParameter(e.VERSION);N.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(N)[1]),P=k>=1):N.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),P=k>=2);let H=null,V={},j=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),fe=new It().fromArray(j),he=new It().fromArray(Q);function X($,Le,we,Ge){let pe=new Uint8Array(4),ce=e.createTexture();e.bindTexture($,ce),e.texParameteri($,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri($,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Be=0;Be<we;Be++)$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?e.texImage3D(Le,0,e.RGBA,1,1,Ge,0,e.RGBA,e.UNSIGNED_BYTE,pe):e.texImage2D(Le+Be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pe);return ce}let se={};se[e.TEXTURE_2D]=X(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=X(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=X(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=X(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),te(e.DEPTH_TEST),s.setFunc(Jn),ke(!1),be(Mf),te(e.CULL_FACE),Ke(Pa);function te($){h[$]!==!0&&(e.enable($),h[$]=!0)}function re($){h[$]!==!1&&(e.disable($),h[$]=!1)}function Z($,Le){return p[$]!==Le?(e.bindFramebuffer($,Le),p[$]=Le,$===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=Le),$===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=Le),!0):!1}function ie($,Le){let we=x,Ge=!1;if($){we=f.get(Le),we===void 0&&(we=[],f.set(Le,we));let pe=$.textures;if(we.length!==pe.length||we[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,Be=pe.length;ce<Be;ce++)we[ce]=e.COLOR_ATTACHMENT0+ce;we.length=pe.length,Ge=!0}}else we[0]!==e.BACK&&(we[0]=e.BACK,Ge=!0);Ge&&e.drawBuffers(we)}function ve($){return g!==$?(e.useProgram($),g=$,!0):!1}let F={[rn]:e.FUNC_ADD,[_2]:e.FUNC_SUBTRACT,[y2]:e.FUNC_REVERSE_SUBTRACT};F[b2]=e.MIN,F[M2]=e.MAX;let Ve={[S2]:e.ZERO,[w2]:e.ONE,[T2]:e.SRC_COLOR,[Fu]:e.SRC_ALPHA,[I2]:e.SRC_ALPHA_SATURATE,[C2]:e.DST_COLOR,[A2]:e.DST_ALPHA,[E2]:e.ONE_MINUS_SRC_COLOR,[Ou]:e.ONE_MINUS_SRC_ALPHA,[L2]:e.ONE_MINUS_DST_COLOR,[R2]:e.ONE_MINUS_DST_ALPHA,[P2]:e.CONSTANT_COLOR,[D2]:e.ONE_MINUS_CONSTANT_COLOR,[U2]:e.CONSTANT_ALPHA,[N2]:e.ONE_MINUS_CONSTANT_ALPHA};function Ke($,Le,we,Ge,pe,ce,Be,Je,Yt,Dt){if($===Pa){v===!0&&(re(e.BLEND),v=!1);return}if(v===!1&&(te(e.BLEND),v=!0),$!==x2){if($!==m||Dt!==w){if((u!==rn||_!==rn)&&(e.blendEquation(e.FUNC_ADD),u=rn,_=rn),Dt)switch($){case Da:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case sr:e.blendFunc(e.ONE,e.ONE);break;case Sf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case wf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Da:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case sr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Sf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}y=null,d=null,M=null,b=null,S.set(0,0,0),E=0,m=$,w=Dt}return}pe=pe||Le,ce=ce||we,Be=Be||Ge,(Le!==u||pe!==_)&&(e.blendEquationSeparate(F[Le],F[pe]),u=Le,_=pe),(we!==y||Ge!==d||ce!==M||Be!==b)&&(e.blendFuncSeparate(Ve[we],Ve[Ge],Ve[ce],Ve[Be]),y=we,d=Ge,M=ce,b=Be),(Je.equals(S)===!1||Yt!==E)&&(e.blendColor(Je.r,Je.g,Je.b,Yt),S.copy(Je),E=Yt),m=$,w=!1}function Ze($,Le){$.side===ti?re(e.CULL_FACE):te(e.CULL_FACE);let we=$.side===Ii;Le&&(we=!we),ke(we),$.blending===Da&&$.transparent===!1?Ke(Pa):Ke($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),s.setFunc($.depthFunc),s.setTest($.depthTest),s.setMask($.depthWrite),n.setMask($.colorWrite);let Ge=$.stencilWrite;o.setTest(Ge),Ge&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Fe($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)}function ke($){T!==$&&($?e.frontFace(e.CW):e.frontFace(e.CCW),T=$)}function be($){$!==g2?(te(e.CULL_FACE),$!==R&&($===Mf?e.cullFace(e.BACK):$===v2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):re(e.CULL_FACE),R=$}function Ee($){$!==L&&(P&&e.lineWidth($),L=$)}function Fe($,Le,we){$?(te(e.POLYGON_OFFSET_FILL),(A!==Le||C!==we)&&(e.polygonOffset(Le,we),A=Le,C=we)):re(e.POLYGON_OFFSET_FILL)}function xt($){$?te(e.SCISSOR_TEST):re(e.SCISSOR_TEST)}function wt($){$===void 0&&($=e.TEXTURE0+I-1),H!==$&&(e.activeTexture($),H=$)}function ft($,Le,we){we===void 0&&(H===null?we=e.TEXTURE0+I-1:we=H);let Ge=V[we];Ge===void 0&&(Ge={type:void 0,texture:void 0},V[we]=Ge),(Ge.type!==$||Ge.texture!==Le)&&(H!==we&&(e.activeTexture(we),H=we),e.bindTexture($,Le||se[$]),Ge.type=$,Ge.texture=Le)}function z(){let $=V[H];$!==void 0&&$.type!==void 0&&(e.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function U(){try{e.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{e.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function le(){try{e.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{e.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function oe(){try{e.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ze(){try{e.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ge(){try{e.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function He(){try{e.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function We(){try{e.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function me(){try{e.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ce($){fe.equals($)===!1&&(e.scissor($.x,$.y,$.z,$.w),fe.copy($))}function Xe($){he.equals($)===!1&&(e.viewport($.x,$.y,$.z,$.w),he.copy($))}function Ye($,Le){let we=c.get(Le);we===void 0&&(we=new WeakMap,c.set(Le,we));let Ge=we.get($);Ge===void 0&&(Ge=e.getUniformBlockIndex(Le,$.name),we.set($,Ge))}function Ie($,Le){let we=c.get(Le).get($);l.get(Le)!==we&&(e.uniformBlockBinding(Le,we,$.__bindingPointIndex),l.set(Le,we))}function ct(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},H=null,V={},p={},f=new WeakMap,x=[],g=null,v=!1,m=null,u=null,y=null,d=null,_=null,M=null,b=null,S=new qe(0,0,0),E=0,w=!1,T=null,R=null,L=null,A=null,C=null,fe.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:te,disable:re,bindFramebuffer:Z,drawBuffers:ie,useProgram:ve,setBlending:Ke,setMaterial:Ze,setFlipSided:ke,setCullFace:be,setLineWidth:Ee,setPolygonOffset:Fe,setScissorTest:xt,activeTexture:wt,bindTexture:ft,unbindTexture:z,compressedTexImage2D:U,compressedTexImage3D:K,texImage2D:We,texImage3D:me,updateUBOMapping:Ye,uniformBlockBinding:Ie,texStorage2D:ge,texStorage3D:He,texSubImage2D:le,texSubImage3D:de,compressedTexSubImage2D:oe,compressedTexSubImage3D:ze,scissor:Ce,viewport:Xe,reset:ct}}function Db(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,p,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,U){return x?new OffscreenCanvas(z,U):Il("canvas")}function v(z,U,K){let le=1,de=ft(z);if((de.width>K||de.height>K)&&(le=K/Math.max(de.width,de.height)),le<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let oe=Math.floor(le*de.width),ze=Math.floor(le*de.height);p===void 0&&(p=g(oe,ze));let ge=U?g(oe,ze):p;return ge.width=oe,ge.height=ze,ge.getContext("2d").drawImage(z,0,0,oe,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+oe+"x"+ze+")."),ge}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),z;return z}function m(z){return z.generateMipmaps}function u(z){e.generateMipmap(z)}function y(z){return z.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?e.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function d(z,U,K,le,de=!1){if(z!==null){if(e[z]!==void 0)return e[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let oe=U;if(U===e.RED&&(K===e.FLOAT&&(oe=e.R32F),K===e.HALF_FLOAT&&(oe=e.R16F),K===e.UNSIGNED_BYTE&&(oe=e.R8)),U===e.RED_INTEGER&&(K===e.UNSIGNED_BYTE&&(oe=e.R8UI),K===e.UNSIGNED_SHORT&&(oe=e.R16UI),K===e.UNSIGNED_INT&&(oe=e.R32UI),K===e.BYTE&&(oe=e.R8I),K===e.SHORT&&(oe=e.R16I),K===e.INT&&(oe=e.R32I)),U===e.RG&&(K===e.FLOAT&&(oe=e.RG32F),K===e.HALF_FLOAT&&(oe=e.RG16F),K===e.UNSIGNED_BYTE&&(oe=e.RG8)),U===e.RG_INTEGER&&(K===e.UNSIGNED_BYTE&&(oe=e.RG8UI),K===e.UNSIGNED_SHORT&&(oe=e.RG16UI),K===e.UNSIGNED_INT&&(oe=e.RG32UI),K===e.BYTE&&(oe=e.RG8I),K===e.SHORT&&(oe=e.RG16I),K===e.INT&&(oe=e.RG32I)),U===e.RGB_INTEGER&&(K===e.UNSIGNED_BYTE&&(oe=e.RGB8UI),K===e.UNSIGNED_SHORT&&(oe=e.RGB16UI),K===e.UNSIGNED_INT&&(oe=e.RGB32UI),K===e.BYTE&&(oe=e.RGB8I),K===e.SHORT&&(oe=e.RGB16I),K===e.INT&&(oe=e.RGB32I)),U===e.RGBA_INTEGER&&(K===e.UNSIGNED_BYTE&&(oe=e.RGBA8UI),K===e.UNSIGNED_SHORT&&(oe=e.RGBA16UI),K===e.UNSIGNED_INT&&(oe=e.RGBA32UI),K===e.BYTE&&(oe=e.RGBA8I),K===e.SHORT&&(oe=e.RGBA16I),K===e.INT&&(oe=e.RGBA32I)),U===e.RGB&&(K===e.UNSIGNED_INT_5_9_9_9_REV&&(oe=e.RGB9_E5),K===e.UNSIGNED_INT_10F_11F_11F_REV&&(oe=e.R11F_G11F_B10F)),U===e.RGBA){let ze=de?Cl:At.getTransfer(le);K===e.FLOAT&&(oe=e.RGBA32F),K===e.HALF_FLOAT&&(oe=e.RGBA16F),K===e.UNSIGNED_BYTE&&(oe=ze===Ft?e.SRGB8_ALPHA8:e.RGBA8),K===e.UNSIGNED_SHORT_4_4_4_4&&(oe=e.RGBA4),K===e.UNSIGNED_SHORT_5_5_5_1&&(oe=e.RGB5_A1)}return(oe===e.R16F||oe===e.R32F||oe===e.RG16F||oe===e.RG32F||oe===e.RGBA16F||oe===e.RGBA32F)&&t.get("EXT_color_buffer_float"),oe}function _(z,U){let K;return z?U===null||U===sa||U===io?K=e.DEPTH24_STENCIL8:U===aa?K=e.DEPTH32F_STENCIL8:U===to&&(K=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===sa||U===io?K=e.DEPTH_COMPONENT24:U===aa?K=e.DEPTH_COMPONENT32F:U===to&&(K=e.DEPTH_COMPONENT16),K}function M(z,U){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==Zi&&z.minFilter!==nr?Math.log2(Math.max(U.width,U.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?U.mipmaps.length:1}function b(z){let U=z.target;U.removeEventListener("dispose",b),E(U),U.isVideoTexture&&h.delete(U)}function S(z){let U=z.target;U.removeEventListener("dispose",S),T(U)}function E(z){let U=r.get(z);if(U.__webglInit===void 0)return;let K=z.source,le=f.get(K);if(le){let de=le[U.__cacheKey];de.usedTimes--,de.usedTimes===0&&w(z),Object.keys(le).length===0&&f.delete(K)}r.remove(z)}function w(z){let U=r.get(z);e.deleteTexture(U.__webglTexture);let K=z.source,le=f.get(K);delete le[U.__cacheKey],s.memory.textures--}function T(z){let U=r.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),r.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(U.__webglFramebuffer[le]))for(let de=0;de<U.__webglFramebuffer[le].length;de++)e.deleteFramebuffer(U.__webglFramebuffer[le][de]);else e.deleteFramebuffer(U.__webglFramebuffer[le]);U.__webglDepthbuffer&&e.deleteRenderbuffer(U.__webglDepthbuffer[le])}else{if(Array.isArray(U.__webglFramebuffer))for(let le=0;le<U.__webglFramebuffer.length;le++)e.deleteFramebuffer(U.__webglFramebuffer[le]);else e.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&e.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&e.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let le=0;le<U.__webglColorRenderbuffer.length;le++)U.__webglColorRenderbuffer[le]&&e.deleteRenderbuffer(U.__webglColorRenderbuffer[le]);U.__webglDepthRenderbuffer&&e.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let K=z.textures;for(let le=0,de=K.length;le<de;le++){let oe=r.get(K[le]);oe.__webglTexture&&(e.deleteTexture(oe.__webglTexture),s.memory.textures--),r.remove(K[le])}r.remove(z)}let R=0;function L(){R=0}function A(){let z=R;return z>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+a.maxTextures),R+=1,z}function C(z){let U=[];return U.push(z.wrapS),U.push(z.wrapT),U.push(z.wrapR||0),U.push(z.magFilter),U.push(z.minFilter),U.push(z.anisotropy),U.push(z.internalFormat),U.push(z.format),U.push(z.type),U.push(z.generateMipmaps),U.push(z.premultiplyAlpha),U.push(z.flipY),U.push(z.unpackAlignment),U.push(z.colorSpace),U.join()}function I(z,U){let K=r.get(z);if(z.isVideoTexture&&xt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&K.__version!==z.version){let le=z.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(K,z,U);return}}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,K.__webglTexture,e.TEXTURE0+U)}function P(z,U){let K=r.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){se(K,z,U);return}i.bindTexture(e.TEXTURE_2D_ARRAY,K.__webglTexture,e.TEXTURE0+U)}function k(z,U){let K=r.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){se(K,z,U);return}i.bindTexture(e.TEXTURE_3D,K.__webglTexture,e.TEXTURE0+U)}function N(z,U){let K=r.get(z);if(z.version>0&&K.__version!==z.version){te(K,z,U);return}i.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture,e.TEXTURE0+U)}let H={[Xu]:e.REPEAT,[nn]:e.CLAMP_TO_EDGE,[Zu]:e.MIRRORED_REPEAT},V={[Zi]:e.NEAREST,[W2]:e.NEAREST_MIPMAP_NEAREST,[Xo]:e.NEAREST_MIPMAP_LINEAR,[nr]:e.LINEAR,[tu]:e.LINEAR_MIPMAP_NEAREST,[sn]:e.LINEAR_MIPMAP_LINEAR},j={[Z2]:e.NEVER,[tv]:e.ALWAYS,[Y2]:e.LESS,[zp]:e.LEQUAL,[K2]:e.EQUAL,[ev]:e.GEQUAL,[J2]:e.GREATER,[Q2]:e.NOTEQUAL};function Q(z,U){if(U.type===aa&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===nr||U.magFilter===tu||U.magFilter===Xo||U.magFilter===sn||U.minFilter===nr||U.minFilter===tu||U.minFilter===Xo||U.minFilter===sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(z,e.TEXTURE_WRAP_S,H[U.wrapS]),e.texParameteri(z,e.TEXTURE_WRAP_T,H[U.wrapT]),(z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY)&&e.texParameteri(z,e.TEXTURE_WRAP_R,H[U.wrapR]),e.texParameteri(z,e.TEXTURE_MAG_FILTER,V[U.magFilter]),e.texParameteri(z,e.TEXTURE_MIN_FILTER,V[U.minFilter]),U.compareFunction&&(e.texParameteri(z,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(z,e.TEXTURE_COMPARE_FUNC,j[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Zi||U.minFilter!==Xo&&U.minFilter!==sn||U.type===aa&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||r.get(U).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");e.texParameterf(z,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,a.getMaxAnisotropy())),r.get(U).__currentAnisotropy=U.anisotropy}}}function fe(z,U){let K=!1;z.__webglInit===void 0&&(z.__webglInit=!0,U.addEventListener("dispose",b));let le=U.source,de=f.get(le);de===void 0&&(de={},f.set(le,de));let oe=C(U);if(oe!==z.__cacheKey){de[oe]===void 0&&(de[oe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,K=!0),de[oe].usedTimes++;let ze=de[z.__cacheKey];ze!==void 0&&(de[z.__cacheKey].usedTimes--,ze.usedTimes===0&&w(U)),z.__cacheKey=oe,z.__webglTexture=de[oe].texture}return K}function he(z,U,K){return Math.floor(Math.floor(z/K)/U)}function X(z,U,K,le){let de=z.updateRanges;if(de.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,U.width,U.height,K,le,U.data);else{de.sort((We,me)=>We.start-me.start);let oe=0;for(let We=1;We<de.length;We++){let me=de[oe],Ce=de[We],Xe=me.start+me.count,Ye=he(Ce.start,U.width,4),Ie=he(me.start,U.width,4);Ce.start<=Xe+1&&Ye===Ie&&he(Ce.start+Ce.count-1,U.width,4)===Ye?me.count=Math.max(me.count,Ce.start+Ce.count-me.start):(++oe,de[oe]=Ce)}de.length=oe+1;let ze=e.getParameter(e.UNPACK_ROW_LENGTH),ge=e.getParameter(e.UNPACK_SKIP_PIXELS),He=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,U.width);for(let We=0,me=de.length;We<me;We++){let Ce=de[We],Xe=Math.floor(Ce.start/4),Ye=Math.ceil(Ce.count/4),Ie=Xe%U.width,ct=Math.floor(Xe/U.width),$=Ye;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ie),e.pixelStorei(e.UNPACK_SKIP_ROWS,ct),i.texSubImage2D(e.TEXTURE_2D,0,Ie,ct,$,1,K,le,U.data)}z.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ze),e.pixelStorei(e.UNPACK_SKIP_PIXELS,ge),e.pixelStorei(e.UNPACK_SKIP_ROWS,He)}}function se(z,U,K){let le=e.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(le=e.TEXTURE_2D_ARRAY),U.isData3DTexture&&(le=e.TEXTURE_3D);let de=fe(z,U),oe=U.source;i.bindTexture(le,z.__webglTexture,e.TEXTURE0+K);let ze=r.get(oe);if(oe.version!==ze.__version||de===!0){i.activeTexture(e.TEXTURE0+K);let ge=At.getPrimaries(At.workingColorSpace),He=U.colorSpace===Ia?null:At.getPrimaries(U.colorSpace),We=U.colorSpace===Ia||ge===He?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let me=v(U.image,!1,a.maxTextureSize);me=wt(U,me);let Ce=n.convert(U.format,U.colorSpace),Xe=n.convert(U.type),Ye=d(U.internalFormat,Ce,Xe,U.colorSpace,U.isVideoTexture);Q(le,U);let Ie,ct=U.mipmaps,$=U.isVideoTexture!==!0,Le=ze.__version===void 0||de===!0,we=oe.dataReady,Ge=M(U,me);if(U.isDepthTexture)Ye=_(U.format===ao,U.type),Le&&($?i.texStorage2D(e.TEXTURE_2D,1,Ye,me.width,me.height):i.texImage2D(e.TEXTURE_2D,0,Ye,me.width,me.height,0,Ce,Xe,null));else if(U.isDataTexture)if(ct.length>0){$&&Le&&i.texStorage2D(e.TEXTURE_2D,Ge,Ye,ct[0].width,ct[0].height);for(let pe=0,ce=ct.length;pe<ce;pe++)Ie=ct[pe],$?we&&i.texSubImage2D(e.TEXTURE_2D,pe,0,0,Ie.width,Ie.height,Ce,Xe,Ie.data):i.texImage2D(e.TEXTURE_2D,pe,Ye,Ie.width,Ie.height,0,Ce,Xe,Ie.data);U.generateMipmaps=!1}else $?(Le&&i.texStorage2D(e.TEXTURE_2D,Ge,Ye,me.width,me.height),we&&X(U,me,Ce,Xe)):i.texImage2D(e.TEXTURE_2D,0,Ye,me.width,me.height,0,Ce,Xe,me.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){$&&Le&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ge,Ye,ct[0].width,ct[0].height,me.depth);for(let pe=0,ce=ct.length;pe<ce;pe++)if(Ie=ct[pe],U.format!==xr)if(Ce!==null)if($){if(we)if(U.layerUpdates.size>0){let Be=rp(Ie.width,Ie.height,U.format,U.type);for(let Je of U.layerUpdates){let Yt=Ie.data.subarray(Je*Be/Ie.data.BYTES_PER_ELEMENT,(Je+1)*Be/Ie.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,Je,Ie.width,Ie.height,1,Ce,Yt)}U.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,Ie.width,Ie.height,me.depth,Ce,Ie.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,pe,Ye,Ie.width,Ie.height,me.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?we&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,Ie.width,Ie.height,me.depth,Ce,Xe,Ie.data):i.texImage3D(e.TEXTURE_2D_ARRAY,pe,Ye,Ie.width,Ie.height,me.depth,0,Ce,Xe,Ie.data)}else{$&&Le&&i.texStorage2D(e.TEXTURE_2D,Ge,Ye,ct[0].width,ct[0].height);for(let pe=0,ce=ct.length;pe<ce;pe++)Ie=ct[pe],U.format!==xr?Ce!==null?$?we&&i.compressedTexSubImage2D(e.TEXTURE_2D,pe,0,0,Ie.width,Ie.height,Ce,Ie.data):i.compressedTexImage2D(e.TEXTURE_2D,pe,Ye,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?we&&i.texSubImage2D(e.TEXTURE_2D,pe,0,0,Ie.width,Ie.height,Ce,Xe,Ie.data):i.texImage2D(e.TEXTURE_2D,pe,Ye,Ie.width,Ie.height,0,Ce,Xe,Ie.data)}else if(U.isDataArrayTexture)if($){if(Le&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ge,Ye,me.width,me.height,me.depth),we)if(U.layerUpdates.size>0){let pe=rp(me.width,me.height,U.format,U.type);for(let ce of U.layerUpdates){let Be=me.data.subarray(ce*pe/me.data.BYTES_PER_ELEMENT,(ce+1)*pe/me.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ce,me.width,me.height,1,Ce,Xe,Be)}U.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ce,Xe,me.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ye,me.width,me.height,me.depth,0,Ce,Xe,me.data);else if(U.isData3DTexture)$?(Le&&i.texStorage3D(e.TEXTURE_3D,Ge,Ye,me.width,me.height,me.depth),we&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ce,Xe,me.data)):i.texImage3D(e.TEXTURE_3D,0,Ye,me.width,me.height,me.depth,0,Ce,Xe,me.data);else if(U.isFramebufferTexture){if(Le)if($)i.texStorage2D(e.TEXTURE_2D,Ge,Ye,me.width,me.height);else{let pe=me.width,ce=me.height;for(let Be=0;Be<Ge;Be++)i.texImage2D(e.TEXTURE_2D,Be,Ye,pe,ce,0,Ce,Xe,null),pe>>=1,ce>>=1}}else if(ct.length>0){if($&&Le){let pe=ft(ct[0]);i.texStorage2D(e.TEXTURE_2D,Ge,Ye,pe.width,pe.height)}for(let pe=0,ce=ct.length;pe<ce;pe++)Ie=ct[pe],$?we&&i.texSubImage2D(e.TEXTURE_2D,pe,0,0,Ce,Xe,Ie):i.texImage2D(e.TEXTURE_2D,pe,Ye,Ce,Xe,Ie);U.generateMipmaps=!1}else if($){if(Le){let pe=ft(me);i.texStorage2D(e.TEXTURE_2D,Ge,Ye,pe.width,pe.height)}we&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Ce,Xe,me)}else i.texImage2D(e.TEXTURE_2D,0,Ye,Ce,Xe,me);m(U)&&u(le),ze.__version=oe.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function te(z,U,K){if(U.image.length!==6)return;let le=fe(z,U),de=U.source;i.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+K);let oe=r.get(de);if(de.version!==oe.__version||le===!0){i.activeTexture(e.TEXTURE0+K);let ze=At.getPrimaries(At.workingColorSpace),ge=U.colorSpace===Ia?null:At.getPrimaries(U.colorSpace),He=U.colorSpace===Ia||ze===ge?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let We=U.isCompressedTexture||U.image[0].isCompressedTexture,me=U.image[0]&&U.image[0].isDataTexture,Ce=[];for(let ce=0;ce<6;ce++)!We&&!me?Ce[ce]=v(U.image[ce],!0,a.maxCubemapSize):Ce[ce]=me?U.image[ce].image:U.image[ce],Ce[ce]=wt(U,Ce[ce]);let Xe=Ce[0],Ye=n.convert(U.format,U.colorSpace),Ie=n.convert(U.type),ct=d(U.internalFormat,Ye,Ie,U.colorSpace),$=U.isVideoTexture!==!0,Le=oe.__version===void 0||le===!0,we=de.dataReady,Ge=M(U,Xe);Q(e.TEXTURE_CUBE_MAP,U);let pe;if(We){$&&Le&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Ge,ct,Xe.width,Xe.height);for(let ce=0;ce<6;ce++){pe=Ce[ce].mipmaps;for(let Be=0;Be<pe.length;Be++){let Je=pe[Be];U.format!==xr?Ye!==null?$?we&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be,0,0,Je.width,Je.height,Ye,Je.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be,ct,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?we&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be,0,0,Je.width,Je.height,Ye,Ie,Je.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be,ct,Je.width,Je.height,0,Ye,Ie,Je.data)}}}else{if(pe=U.mipmaps,$&&Le){pe.length>0&&Ge++;let ce=ft(Ce[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Ge,ct,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(me){$?we&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ce[ce].width,Ce[ce].height,Ye,Ie,Ce[ce].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ct,Ce[ce].width,Ce[ce].height,0,Ye,Ie,Ce[ce].data);for(let Be=0;Be<pe.length;Be++){let Je=pe[Be].image[ce].image;$?we&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be+1,0,0,Je.width,Je.height,Ye,Ie,Je.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be+1,ct,Je.width,Je.height,0,Ye,Ie,Je.data)}}else{$?we&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ye,Ie,Ce[ce]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ct,Ye,Ie,Ce[ce]);for(let Be=0;Be<pe.length;Be++){let Je=pe[Be];$?we&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be+1,0,0,Ye,Ie,Je.image[ce]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be+1,ct,Ye,Ie,Je.image[ce])}}}m(U)&&u(e.TEXTURE_CUBE_MAP),oe.__version=de.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function re(z,U,K,le,de,oe){let ze=n.convert(K.format,K.colorSpace),ge=n.convert(K.type),He=d(K.internalFormat,ze,ge,K.colorSpace),We=r.get(U),me=r.get(K);if(me.__renderTarget=U,!We.__hasExternalTextures){let Ce=Math.max(1,U.width>>oe),Xe=Math.max(1,U.height>>oe);de===e.TEXTURE_3D||de===e.TEXTURE_2D_ARRAY?i.texImage3D(de,oe,He,Ce,Xe,U.depth,0,ze,ge,null):i.texImage2D(de,oe,He,Ce,Xe,0,ze,ge,null)}i.bindFramebuffer(e.FRAMEBUFFER,z),Fe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,de,me.__webglTexture,0,Ee(U)):(de===e.TEXTURE_2D||de>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,le,de,me.__webglTexture,oe),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Z(z,U,K){if(e.bindRenderbuffer(e.RENDERBUFFER,z),U.depthBuffer){let le=U.depthTexture,de=le&&le.isDepthTexture?le.type:null,oe=_(U.stencilBuffer,de),ze=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=Ee(U);Fe(U)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge,oe,U.width,U.height):K?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge,oe,U.width,U.height):e.renderbufferStorage(e.RENDERBUFFER,oe,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ze,e.RENDERBUFFER,z)}else{let le=U.textures;for(let de=0;de<le.length;de++){let oe=le[de],ze=n.convert(oe.format,oe.colorSpace),ge=n.convert(oe.type),He=d(oe.internalFormat,ze,ge,oe.colorSpace),We=Ee(U);K&&Fe(U)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,We,He,U.width,U.height):Fe(U)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,We,He,U.width,U.height):e.renderbufferStorage(e.RENDERBUFFER,He,U.width,U.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ie(z,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,z),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=r.get(U.depthTexture);K.__renderTarget=U,(!K.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),I(U.depthTexture,0);let le=K.__webglTexture,de=Ee(U);if(U.depthTexture.format===ro)Fe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,le,0,de):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,le,0);else if(U.depthTexture.format===ao)Fe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,le,0,de):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function ve(z){let U=r.get(z),K=z.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==z.depthTexture){let le=z.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),le){let de=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,le.removeEventListener("dispose",de)};le.addEventListener("dispose",de),U.__depthDisposeCallback=de}U.__boundDepthTexture=le}if(z.depthTexture&&!U.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let le=z.texture.mipmaps;le&&le.length>0?ie(U.__webglFramebuffer[0],z):ie(U.__webglFramebuffer,z)}else if(K){U.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer[le]),U.__webglDepthbuffer[le]===void 0)U.__webglDepthbuffer[le]=e.createRenderbuffer(),Z(U.__webglDepthbuffer[le],z,!1);else{let de=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=U.__webglDepthbuffer[le];e.bindRenderbuffer(e.RENDERBUFFER,oe),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,oe)}}else{let le=z.texture.mipmaps;if(le&&le.length>0?i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=e.createRenderbuffer(),Z(U.__webglDepthbuffer,z,!1);else{let de=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=U.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,oe),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,oe)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function F(z,U,K){let le=r.get(z);U!==void 0&&re(le.__webglFramebuffer,z,z.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),K!==void 0&&ve(z)}function Ve(z){let U=z.texture,K=r.get(z),le=r.get(U);z.addEventListener("dispose",S);let de=z.textures,oe=z.isWebGLCubeRenderTarget===!0,ze=de.length>1;if(ze||(le.__webglTexture===void 0&&(le.__webglTexture=e.createTexture()),le.__version=U.version,s.memory.textures++),oe){K.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(U.mipmaps&&U.mipmaps.length>0){K.__webglFramebuffer[ge]=[];for(let He=0;He<U.mipmaps.length;He++)K.__webglFramebuffer[ge][He]=e.createFramebuffer()}else K.__webglFramebuffer[ge]=e.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){K.__webglFramebuffer=[];for(let ge=0;ge<U.mipmaps.length;ge++)K.__webglFramebuffer[ge]=e.createFramebuffer()}else K.__webglFramebuffer=e.createFramebuffer();if(ze)for(let ge=0,He=de.length;ge<He;ge++){let We=r.get(de[ge]);We.__webglTexture===void 0&&(We.__webglTexture=e.createTexture(),s.memory.textures++)}if(z.samples>0&&Fe(z)===!1){K.__webglMultisampledFramebuffer=e.createFramebuffer(),K.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ge=0;ge<de.length;ge++){let He=de[ge];K.__webglColorRenderbuffer[ge]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,K.__webglColorRenderbuffer[ge]);let We=n.convert(He.format,He.colorSpace),me=n.convert(He.type),Ce=d(He.internalFormat,We,me,He.colorSpace,z.isXRRenderTarget===!0),Xe=Ee(z);e.renderbufferStorageMultisample(e.RENDERBUFFER,Xe,Ce,z.width,z.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,K.__webglColorRenderbuffer[ge])}e.bindRenderbuffer(e.RENDERBUFFER,null),z.depthBuffer&&(K.__webglDepthRenderbuffer=e.createRenderbuffer(),Z(K.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(oe){i.bindTexture(e.TEXTURE_CUBE_MAP,le.__webglTexture),Q(e.TEXTURE_CUBE_MAP,U);for(let ge=0;ge<6;ge++)if(U.mipmaps&&U.mipmaps.length>0)for(let He=0;He<U.mipmaps.length;He++)re(K.__webglFramebuffer[ge][He],z,U,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He);else re(K.__webglFramebuffer[ge],z,U,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(U)&&u(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ze){for(let ge=0,He=de.length;ge<He;ge++){let We=de[ge],me=r.get(We),Ce=e.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Ce=z.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Ce,me.__webglTexture),Q(Ce,We),re(K.__webglFramebuffer,z,We,e.COLOR_ATTACHMENT0+ge,Ce,0),m(We)&&u(Ce)}i.unbindTexture()}else{let ge=e.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ge=z.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(ge,le.__webglTexture),Q(ge,U),U.mipmaps&&U.mipmaps.length>0)for(let He=0;He<U.mipmaps.length;He++)re(K.__webglFramebuffer[He],z,U,e.COLOR_ATTACHMENT0,ge,He);else re(K.__webglFramebuffer,z,U,e.COLOR_ATTACHMENT0,ge,0);m(U)&&u(ge),i.unbindTexture()}z.depthBuffer&&ve(z)}function Ke(z){let U=z.textures;for(let K=0,le=U.length;K<le;K++){let de=U[K];if(m(de)){let oe=y(z),ze=r.get(de).__webglTexture;i.bindTexture(oe,ze),u(oe),i.unbindTexture()}}}let Ze=[],ke=[];function be(z){if(z.samples>0){if(Fe(z)===!1){let U=z.textures,K=z.width,le=z.height,de=e.COLOR_BUFFER_BIT,oe=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ze=r.get(z),ge=U.length>1;if(ge)for(let We=0;We<U.length;We++)i.bindFramebuffer(e.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ze.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let He=z.texture.mipmaps;He&&He.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let We=0;We<U.length;We++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(de|=e.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(de|=e.STENCIL_BUFFER_BIT)),ge){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ze.__webglColorRenderbuffer[We]);let me=r.get(U[We]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,K,le,0,0,K,le,de,e.NEAREST),l===!0&&(Ze.length=0,ke.length=0,Ze.push(e.COLOR_ATTACHMENT0+We),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Ze.push(oe),ke.push(oe),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ke)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ze))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ge)for(let We=0;We<U.length;We++){i.bindFramebuffer(e.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.RENDERBUFFER,ze.__webglColorRenderbuffer[We]);let me=r.get(U[We]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ze.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.TEXTURE_2D,me,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let U=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[U])}}}function Ee(z){return Math.min(a.maxSamples,z.samples)}function Fe(z){let U=r.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function xt(z){let U=s.render.frame;h.get(z)!==U&&(h.set(z,U),z.update())}function wt(z,U){let K=z.colorSpace,le=z.format,de=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||K!==ts&&K!==Ia&&(At.getTransfer(K)===Ft?(le!==xr||de!==Ur)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),U}function ft(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=L,this.setTexture2D=I,this.setTexture2DArray=P,this.setTexture3D=k,this.setTextureCube=N,this.rebindTextures=F,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Fe}function Ub(e,t){function i(r,a=Ia){let n,s=At.getTransfer(a);if(r===Ur)return e.UNSIGNED_BYTE;if(r===Ph)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Dh)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Pp)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Dp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Lp)return e.BYTE;if(r===Ip)return e.SHORT;if(r===to)return e.UNSIGNED_SHORT;if(r===Ih)return e.INT;if(r===sa)return e.UNSIGNED_INT;if(r===aa)return e.FLOAT;if(r===so)return e.HALF_FLOAT;if(r===Up)return e.ALPHA;if(r===Np)return e.RGB;if(r===xr)return e.RGBA;if(r===ro)return e.DEPTH_COMPONENT;if(r===ao)return e.DEPTH_STENCIL;if(r===kp)return e.RED;if(r===Uh)return e.RED_INTEGER;if(r===Fp)return e.RG;if(r===Nh)return e.RG_INTEGER;if(r===kh)return e.RGBA_INTEGER;if(r===bl||r===Ml||r===Sl||r===wl)if(s===Ft)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===bl)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ml)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sl)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wl)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===bl)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ml)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sl)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wl)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Yu||r===Ku||r===Ju||r===Qu)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Yu)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ku)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ju)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qu)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===eh||r===th||r===ih)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===eh||r===th)return s===Ft?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===ih)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rh||r===ah||r===nh||r===sh||r===oh||r===lh||r===ch||r===uh||r===hh||r===dh||r===fh||r===ph||r===mh||r===gh)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===rh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ah)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===nh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===sh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===oh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===lh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ch)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===uh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===dh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===fh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ph)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===mh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===gh)return s===Ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vh||r===xh||r===_h)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===vh)return s===Ft?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===_h)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yh||r===bh||r===Mh||r===Sh)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===yh)return n.COMPRESSED_RED_RGTC1_EXT;if(r===bh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Mh)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Sh)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===io?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kb=`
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

}`,Fb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new cm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pi({vertexShader:Nb,fragmentShader:kb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new Fa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ob=class extends rs{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,p=null,f=null,x=null,g=typeof XRWebGLBinding<"u",v=new Fb,m={},u=t.getContextAttributes(),y=null,d=null,_=[],M=[],b=new ot,S=null,E=new ar;E.viewport=new It;let w=new ar;w.viewport=new It;let T=[E,w],R=new Yv,L=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=_[X];return se===void 0&&(se=new Tu,_[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=_[X];return se===void 0&&(se=new Tu,_[X]=se),se.getGripSpace()},this.getHand=function(X){let se=_[X];return se===void 0&&(se=new Tu,_[X]=se),se.getHandSpace()};function C(X){let se=M.indexOf(X.inputSource);if(se===-1)return;let te=_[se];te!==void 0&&(te.update(X.inputSource,X.frame,l||n),te.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){r.removeEventListener("select",C),r.removeEventListener("selectstart",C),r.removeEventListener("selectend",C),r.removeEventListener("squeeze",C),r.removeEventListener("squeezestart",C),r.removeEventListener("squeezeend",C),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",P);for(let X=0;X<_.length;X++){let se=M[X];se!==null&&(M[X]=null,_[X].disconnect(se))}L=null,A=null,v.reset();for(let X in m)delete m[X];e.setRenderTarget(y),f=null,p=null,h=null,r=null,d=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",C),r.addEventListener("selectstart",C),r.addEventListener("selectend",C),r.addEventListener("squeeze",C),r.addEventListener("squeezestart",C),r.addEventListener("squeezeend",C),r.addEventListener("end",I),r.addEventListener("inputsourceschange",P),u.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,te=null,re=null;u.depth&&(re=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=u.stencil?ao:ro,te=u.stencil?io:sa);let Z={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:a};h=this.getBinding(),p=h.createProjectionLayer(Z),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),d=new oa(p.textureWidth,p.textureHeight,{format:xr,type:Ur,depthTexture:new Ol(p.textureWidth,p.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let se={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),d=new oa(f.framebufferWidth,f.framebufferHeight,{format:xr,type:Ur,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}d.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function P(X){for(let se=0;se<X.removed.length;se++){let te=X.removed[se],re=M.indexOf(te);re>=0&&(M[re]=null,_[re].disconnect(te))}for(let se=0;se<X.added.length;se++){let te=X.added[se],re=M.indexOf(te);if(re===-1){for(let ie=0;ie<_.length;ie++)if(ie>=M.length){M.push(te),re=ie;break}else if(M[ie]===null){M[ie]=te,re=ie;break}if(re===-1)break}let Z=_[re];Z&&Z.connect(te)}}let k=new q,N=new q;function H(X,se,te){k.setFromMatrixPosition(se.matrixWorld),N.setFromMatrixPosition(te.matrixWorld);let re=k.distanceTo(N),Z=se.projectionMatrix.elements,ie=te.projectionMatrix.elements,ve=Z[14]/(Z[10]-1),F=Z[14]/(Z[10]+1),Ve=(Z[9]+1)/Z[5],Ke=(Z[9]-1)/Z[5],Ze=(Z[8]-1)/Z[0],ke=(ie[8]+1)/ie[0],be=ve*Ze,Ee=ve*ke,Fe=re/(-Ze+ke),xt=Fe*-Ze;if(se.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(xt),X.translateZ(Fe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Z[10]===-1)X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let wt=ve+Fe,ft=F+Fe,z=be-xt,U=Ee+(re-xt),K=Ve*F/ft*wt,le=Ke*F/ft*wt;X.projectionMatrix.makePerspective(z,U,K,le,wt,ft),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function V(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let se=X.near,te=X.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(te=v.depthFar)),R.near=w.near=E.near=se,R.far=w.far=E.far=te,(L!==R.near||A!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,A=R.far),R.layers.mask=X.layers.mask|6,E.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let re=X.parent,Z=R.cameras;V(R,re);for(let ie=0;ie<Z.length;ie++)V(Z[ie],re);Z.length===2?H(R,E,w):R.projectionMatrix.copy(E.projectionMatrix),j(X,R,re)};function j(X,se,te){te===null?X.matrix.copy(se.matrixWorld):(X.matrix.copy(te.matrixWorld),X.matrix.invert(),X.matrix.multiply(se.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Eh*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&f===null))return o},this.setFoveation=function(X){o=X,p!==null&&(p.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(X){return m[X]};let Q=null;function fe(X,se){if(c=se.getViewerPose(l||n),x=se,c!==null){let te=c.views;f!==null&&(e.setRenderTargetFramebuffer(d,f.framebuffer),e.setRenderTarget(d));let re=!1;te.length!==R.cameras.length&&(R.cameras.length=0,re=!0);for(let ie=0;ie<te.length;ie++){let ve=te[ie],F=null;if(f!==null)F=f.getViewport(ve);else{let Ke=h.getViewSubImage(p,ve);F=Ke.viewport,ie===0&&(e.setRenderTargetTextures(d,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(d))}let Ve=T[ie];Ve===void 0&&(Ve=new ar,Ve.layers.enable(ie),Ve.viewport=new It,T[ie]=Ve),Ve.matrix.fromArray(ve.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(ve.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(F.x,F.y,F.width,F.height),ie===0&&(R.matrix.copy(Ve.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),re===!0&&R.cameras.push(Ve)}let Z=r.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let ie=h.getDepthInformation(te[0]);ie&&ie.isValid&&ie.texture&&v.init(ie,r.renderState)}if(Z&&Z.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let ie=0;ie<te.length;ie++){let ve=te[ie].camera;if(ve){let F=m[ve];F||(F=new cm,m[ve]=F);let Ve=h.getCameraImage(ve);F.sourceTexture=Ve}}}}for(let te=0;te<_.length;te++){let re=M[te],Z=_[te];re!==null&&Z!==void 0&&Z.update(re,se,l||n)}Q&&Q(X,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),x=null}let he=new bm;he.setAnimationLoop(fe),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}},Qa=new Nr,zb=new Nt;function Hb(e,t){function i(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function r(m,u){u.color.getRGB(m.fogColor.value,em(e)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function a(m,u,y,d,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?n(m,u):u.isMeshToonMaterial?(n(m,u),p(m,u)):u.isMeshPhongMaterial?(n(m,u),h(m,u)):u.isMeshStandardMaterial?(n(m,u),f(m,u),u.isMeshPhysicalMaterial&&x(m,u,_)):u.isMeshMatcapMaterial?(n(m,u),g(m,u)):u.isMeshDepthMaterial?n(m,u):u.isMeshDistanceMaterial?(n(m,u),v(m,u)):u.isMeshNormalMaterial?n(m,u):u.isLineBasicMaterial?(s(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,y,d):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function n(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,i(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,i(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,i(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ii&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,i(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ii&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,i(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,i(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,i(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=t.get(u),d=y.envMap,_=y.envMapRotation;d&&(m.envMap.value=d,Qa.copy(_),Qa.x*=-1,Qa.y*=-1,Qa.z*=-1,d.isCubeTexture&&d.isRenderTargetTexture===!1&&(Qa.y*=-1,Qa.z*=-1),m.envMapRotation.value.setFromMatrix4(zb.makeRotationFromEuler(Qa)),m.flipEnvMap.value=d.isCubeTexture&&d.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,i(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,i(u.aoMap,m.aoMapTransform))}function s(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,i(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,y,d){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=d*.5,u.map&&(m.map.value=u.map,i(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,i(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,i(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,i(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,i(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,i(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function x(m,u,y){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,i(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,i(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,i(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,i(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,i(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ii&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,i(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,i(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,i(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,i(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,i(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,i(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,i(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let y=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Bb(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,d){let _=d.program;r.uniformBlockBinding(y,_)}function c(y,d){let _=a[y.id];_===void 0&&(g(y),_=h(y),a[y.id]=_,y.addEventListener("dispose",m));let M=d.program;r.updateUBOMapping(y,M);let b=t.render.frame;n[y.id]!==b&&(f(y),n[y.id]=b)}function h(y){let d=p();y.__bindingPointIndex=d;let _=e.createBuffer(),M=y.__size,b=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,M,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,d,_),_}function p(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let d=a[y.id],_=y.uniforms,M=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,d);for(let b=0,S=_.length;b<S;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,T=E.length;w<T;w++){let R=E[w];if(x(R,b,w,M)===!0){let L=R.__offset,A=Array.isArray(R.value)?R.value:[R.value],C=0;for(let I=0;I<A.length;I++){let P=A[I],k=v(P);typeof P=="number"||typeof P=="boolean"?(R.__data[0]=P,e.bufferSubData(e.UNIFORM_BUFFER,L+C,R.__data)):P.isMatrix3?(R.__data[0]=P.elements[0],R.__data[1]=P.elements[1],R.__data[2]=P.elements[2],R.__data[3]=0,R.__data[4]=P.elements[3],R.__data[5]=P.elements[4],R.__data[6]=P.elements[5],R.__data[7]=0,R.__data[8]=P.elements[6],R.__data[9]=P.elements[7],R.__data[10]=P.elements[8],R.__data[11]=0):(P.toArray(R.__data,C),C+=k.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,L,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(y,d,_,M){let b=y.value,S=d+"_"+_;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let E=M[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[S]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(y){let d=y.uniforms,_=0,M=16;for(let S=0,E=d.length;S<E;S++){let w=Array.isArray(d[S])?d[S]:[d[S]];for(let T=0,R=w.length;T<R;T++){let L=w[T],A=Array.isArray(L.value)?L.value:[L.value];for(let C=0,I=A.length;C<I;C++){let P=A[C],k=v(P),N=_%M,H=N%k.boundary,V=N+H;_+=H,V!==0&&M-V<k.storage&&(_+=M-V),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=k.storage}}}let b=_%M;return b>0&&(_+=M-b),y.__size=_,y.__cache={},this}function v(y){let d={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(d.boundary=4,d.storage=4):y.isVector2?(d.boundary=8,d.storage=8):y.isVector3||y.isColor?(d.boundary=16,d.storage=12):y.isVector4?(d.boundary=16,d.storage=16):y.isMatrix3?(d.boundary=48,d.storage=48):y.isMatrix4?(d.boundary=64,d.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),d}function m(y){let d=y.target;d.removeEventListener("dispose",m);let _=s.indexOf(d.__bindingPointIndex);s.splice(_,1),e.deleteBuffer(a[d.id]),delete a[d.id],delete n[d.id]}function u(){for(let y in a)e.deleteBuffer(a[y]);s=[],a={},n={}}return{bind:l,update:c,dispose:u}}var Em=class{constructor(e={}){let{canvas:t=rv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=n;let x=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,u=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ua,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let d=this,_=!1;this._outputColorSpace=xi;let M=0,b=0,S=null,E=-1,w=null,T=new It,R=new It,L=null,A=new qe(0),C=0,I=t.width,P=t.height,k=1,N=null,H=null,V=new It(0,0,I,P),j=new It(0,0,I,P),Q=!1,fe=new lo,he=!1,X=!1,se=new Nt,te=new q,re=new It,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ve(){return S===null?k:1}let F=i;function Ve(D,G){return t.getContext(D,G)}try{let D={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),F===null){let G="webgl2";if(F=Ve(G,D),F===null)throw Ve(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ke,Ze,ke,be,Ee,Fe,xt,wt,ft,z,U,K,le,de,oe,ze,ge,He,We,me,Ce,Xe,Ye,Ie;function ct(){Ke=new J3(F),Ke.init(),Xe=new Ub(F,Ke),Ze=new W3(F,Ke,e,Xe),ke=new Pb(F,Ke),Ze.reversedDepthBuffer&&p&&ke.buffers.depth.setReversed(!0),be=new ty(F),Ee=new _b,Fe=new Db(F,Ke,ke,Ee,Ze,Xe,be),xt=new q3(d),wt=new K3(d),ft=new ox(F),Ye=new G3(F,ft),z=new Q3(F,ft,be,Ye),U=new ry(F,z,ft,be),We=new iy(F,Ze,Fe),ze=new j3(Ee),K=new xb(d,xt,wt,Ke,Ze,Ye,ze),le=new Hb(d,Ee),de=new bb,oe=new Ab(Ke),He=new V3(d,xt,wt,ke,U,f,o),ge=new Lb(d,U,Ze),Ie=new Bb(F,be,Ze,ke),me=new $3(F,Ke,be),Ce=new ey(F,Ke,be),be.programs=K.programs,d.capabilities=Ze,d.extensions=Ke,d.properties=Ee,d.renderLists=de,d.shadowMap=ge,d.state=ke,d.info=be}ct();let $=new Ob(d,F);this.xr=$,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let D=Ke.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ke.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(D){D!==void 0&&(k=D,this.setSize(I,P,!1))},this.getSize=function(D){return D.set(I,P)},this.setSize=function(D,G,Y=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,P=G,t.width=Math.floor(D*k),t.height=Math.floor(G*k),Y===!0&&(t.style.width=D+"px",t.style.height=G+"px"),this.setViewport(0,0,D,G)},this.getDrawingBufferSize=function(D){return D.set(I*k,P*k).floor()},this.setDrawingBufferSize=function(D,G,Y){I=D,P=G,k=Y,t.width=Math.floor(D*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,D,G)},this.getCurrentViewport=function(D){return D.copy(T)},this.getViewport=function(D){return D.copy(V)},this.setViewport=function(D,G,Y,J){D.isVector4?V.set(D.x,D.y,D.z,D.w):V.set(D,G,Y,J),ke.viewport(T.copy(V).multiplyScalar(k).round())},this.getScissor=function(D){return D.copy(j)},this.setScissor=function(D,G,Y,J){D.isVector4?j.set(D.x,D.y,D.z,D.w):j.set(D,G,Y,J),ke.scissor(R.copy(j).multiplyScalar(k).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(D){ke.setScissorTest(Q=D)},this.setOpaqueSort=function(D){N=D},this.setTransparentSort=function(D){H=D},this.getClearColor=function(D){return D.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(D=!0,G=!0,Y=!0){let J=0;if(D){let W=!1;if(S!==null){let ue=S.texture.format;W=ue===kh||ue===Nh||ue===Uh}if(W){let ue=S.texture.type,ye=ue===Ur||ue===sa||ue===to||ue===io||ue===Ph||ue===Dh,_e=He.getClearColor(),Pe=He.getClearAlpha(),$e=_e.r,et=_e.g,Ae=_e.b;ye?(x[0]=$e,x[1]=et,x[2]=Ae,x[3]=Pe,F.clearBufferuiv(F.COLOR,0,x)):(g[0]=$e,g[1]=et,g[2]=Ae,g[3]=Pe,F.clearBufferiv(F.COLOR,0,g))}else J|=F.COLOR_BUFFER_BIT}G&&(J|=F.DEPTH_BUFFER_BIT),Y&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),He.dispose(),de.dispose(),oe.dispose(),Ee.dispose(),xt.dispose(),wt.dispose(),U.dispose(),Ye.dispose(),Ie.dispose(),K.dispose(),$.dispose(),$.removeEventListener("sessionstart",ji),$.removeEventListener("sessionend",ir),Cr.stop()};function Le(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let D=be.autoReset,G=ge.enabled,Y=ge.autoUpdate,J=ge.needsUpdate,W=ge.type;ct(),be.autoReset=D,ge.enabled=G,ge.autoUpdate=Y,ge.needsUpdate=J,ge.type=W}function Ge(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function pe(D){let G=D.target;G.removeEventListener("dispose",pe),ce(G)}function ce(D){Be(D),Ee.remove(D)}function Be(D){let G=Ee.get(D).programs;G!==void 0&&(G.forEach(function(Y){K.releaseProgram(Y)}),D.isShaderMaterial&&K.releaseShaderCache(D))}this.renderBufferDirect=function(D,G,Y,J,W,ue){G===null&&(G=Z);let ye=W.isMesh&&W.matrixWorld.determinant()<0,_e=B(D,G,Y,J,W);ke.setMaterial(J,ye);let Pe=Y.index,$e=1;if(J.wireframe===!0){if(Pe=z.getWireframeAttribute(Y),Pe===void 0)return;$e=2}let et=Y.drawRange,Ae=Y.attributes.position,at=et.start*$e,_t=(et.start+et.count)*$e;ue!==null&&(at=Math.max(at,ue.start*$e),_t=Math.min(_t,(ue.start+ue.count)*$e)),Pe!==null?(at=Math.max(at,0),_t=Math.min(_t,Pe.count)):Ae!=null&&(at=Math.max(at,0),_t=Math.min(_t,Ae.count));let kt=_t-at;if(kt<0||kt===1/0)return;Ye.setup(W,J,_e,Y,Pe);let Ut,yt=me;if(Pe!==null&&(Ut=ft.get(Pe),yt=Ce,yt.setIndex(Ut)),W.isMesh)J.wireframe===!0?(ke.setLineWidth(J.wireframeLinewidth*ve()),yt.setMode(F.LINES)):yt.setMode(F.TRIANGLES);else if(W.isLine){let je=J.linewidth;je===void 0&&(je=1),ke.setLineWidth(je*ve()),W.isLineSegments?yt.setMode(F.LINES):W.isLineLoop?yt.setMode(F.LINE_LOOP):yt.setMode(F.LINE_STRIP)}else W.isPoints?yt.setMode(F.POINTS):W.isSprite&&yt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)no("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))yt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let je=W._multiDrawStarts,ei=W._multiDrawCounts,fr=W._multiDrawCount,Si=Pe?ft.get(Pe).bytesPerElement:1,Lr=Ee.get(J).currentProgram.getUniforms();for(let li=0;li<fr;li++)Lr.setValue(F,"_gl_DrawID",li),yt.render(je[li]/Si,ei[li])}else if(W.isInstancedMesh)yt.renderInstances(at,kt,W.count);else if(Y.isInstancedBufferGeometry){let je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ei=Math.min(Y.instanceCount,je);yt.renderInstances(at,kt,ei)}else yt.render(at,kt)};function Je(D,G,Y){D.transparent===!0&&D.side===ti&&D.forceSinglePass===!1?(D.side=Ii,D.needsUpdate=!0,En(D,G,Y),D.side=ka,D.needsUpdate=!0,En(D,G,Y),D.side=ti):En(D,G,Y)}this.compile=function(D,G,Y=null){Y===null&&(Y=D),m=oe.get(Y),m.init(G),y.push(m),Y.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),D!==Y&&D.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let J=new Set;return D.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ue=W.material;if(ue)if(Array.isArray(ue))for(let ye=0;ye<ue.length;ye++){let _e=ue[ye];Je(_e,Y,W),J.add(_e)}else Je(ue,Y,W),J.add(ue)}),m=y.pop(),J},this.compileAsync=function(D,G,Y=null){let J=this.compile(D,G,Y);return new Promise(W=>{function ue(){if(J.forEach(function(ye){Ee.get(ye).currentProgram.isReady()&&J.delete(ye)}),J.size===0){W(D);return}setTimeout(ue,10)}Ke.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Yt=null;function Dt(D){Yt&&Yt(D)}function ji(){Cr.stop()}function ir(){Cr.start()}let Cr=new bm;Cr.setAnimationLoop(Dt),typeof self<"u"&&Cr.setContext(self),this.setAnimationLoop=function(D){Yt=D,$.setAnimationLoop(D),D===null?Cr.stop():Cr.start()},$.addEventListener("sessionstart",ji),$.addEventListener("sessionend",ir),this.render=function(D,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(G),G=$.getCamera()),D.isScene===!0&&D.onBeforeRender(d,D,G,S),m=oe.get(D,y.length),m.init(G),y.push(m),se.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),fe.setFromProjectionMatrix(se,Dr,G.reversedDepth),X=this.localClippingEnabled,he=ze.init(this.clippingPlanes,X),v=de.get(D,u.length),v.init(),u.push(v),$.enabled===!0&&$.isPresenting===!0){let ue=d.xr.getDepthSensingMesh();ue!==null&&Vs(ue,G,-1/0,d.sortObjects)}Vs(D,G,0,d.sortObjects),v.finish(),d.sortObjects===!0&&v.sort(N,H),ie=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ie&&He.addToRenderList(v,D),this.info.render.frame++,he===!0&&ze.beginShadows();let Y=m.state.shadowsArray;ge.render(Y,D,G),he===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=v.opaque,W=v.transmissive;if(m.setupLights(),G.isArrayCamera){let ue=G.cameras;if(W.length>0)for(let ye=0,_e=ue.length;ye<_e;ye++){let Pe=ue[ye];Wo(J,W,D,Pe)}ie&&He.render(D);for(let ye=0,_e=ue.length;ye<_e;ye++){let Pe=ue[ye];$o(v,D,Pe,Pe.viewport)}}else W.length>0&&Wo(J,W,D,G),ie&&He.render(D),$o(v,D,G);S!==null&&b===0&&(Fe.updateMultisampleRenderTarget(S),Fe.updateRenderTargetMipmap(S)),D.isScene===!0&&D.onAfterRender(d,D,G),Ye.resetDefaultState(),E=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],he===!0&&ze.setGlobalState(d.clippingPlanes,m.state.camera)):m=null,u.pop(),u.length>0?v=u[u.length-1]:v=null};function Vs(D,G,Y,J){if(D.visible===!1)return;if(D.layers.test(G.layers)){if(D.isGroup)Y=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(G);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||fe.intersectsSprite(D)){J&&re.setFromMatrixPosition(D.matrixWorld).applyMatrix4(se);let ue=U.update(D),ye=D.material;ye.visible&&v.push(D,ue,ye,Y,re.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||fe.intersectsObject(D))){let ue=U.update(D),ye=D.material;if(J&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),re.copy(D.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),re.copy(ue.boundingSphere.center)),re.applyMatrix4(D.matrixWorld).applyMatrix4(se)),Array.isArray(ye)){let _e=ue.groups;for(let Pe=0,$e=_e.length;Pe<$e;Pe++){let et=_e[Pe],Ae=ye[et.materialIndex];Ae&&Ae.visible&&v.push(D,ue,Ae,Y,re.z,et)}}else ye.visible&&v.push(D,ue,ye,Y,re.z,null)}}let W=D.children;for(let ue=0,ye=W.length;ue<ye;ue++)Vs(W[ue],G,Y,J)}function $o(D,G,Y,J){let W=D.opaque,ue=D.transmissive,ye=D.transparent;m.setupLightsView(Y),he===!0&&ze.setGlobalState(d.clippingPlanes,Y),J&&ke.viewport(T.copy(J)),W.length>0&&Tn(W,G,Y),ue.length>0&&Tn(ue,G,Y),ye.length>0&&Tn(ye,G,Y),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Wo(D,G,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new oa(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?so:Ur,minFilter:sn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let W=m.state.transmissionRenderTarget[J.id],ue=J.viewport||T;W.setSize(ue.z*d.transmissionResolutionScale,ue.w*d.transmissionResolutionScale);let ye=d.getRenderTarget(),_e=d.getActiveCubeFace(),Pe=d.getActiveMipmapLevel();d.setRenderTarget(W),d.getClearColor(A),C=d.getClearAlpha(),C<1&&d.setClearColor(16777215,.5),d.clear(),ie&&He.render(Y);let $e=d.toneMapping;d.toneMapping=Ua;let et=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),he===!0&&ze.setGlobalState(d.clippingPlanes,J),Tn(D,Y,J),Fe.updateMultisampleRenderTarget(W),Fe.updateRenderTargetMipmap(W),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let at=0,_t=G.length;at<_t;at++){let kt=G[at],Ut=kt.object,yt=kt.geometry,je=kt.material,ei=kt.group;if(je.side===ti&&Ut.layers.test(J.layers)){let fr=je.side;je.side=Ii,je.needsUpdate=!0,Gs(Ut,Y,J,yt,je,ei),je.side=fr,je.needsUpdate=!0,Ae=!0}}Ae===!0&&(Fe.updateMultisampleRenderTarget(W),Fe.updateRenderTargetMipmap(W))}d.setRenderTarget(ye,_e,Pe),d.setClearColor(A,C),et!==void 0&&(J.viewport=et),d.toneMapping=$e}function Tn(D,G,Y){let J=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ue=D.length;W<ue;W++){let ye=D[W],_e=ye.object,Pe=ye.geometry,$e=ye.group,et=ye.material;et.allowOverride===!0&&J!==null&&(et=J),_e.layers.test(Y.layers)&&Gs(_e,G,Y,Pe,et,$e)}}function Gs(D,G,Y,J,W,ue){D.onBeforeRender(d,G,Y,J,W,ue),D.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),W.onBeforeRender(d,G,Y,J,D,ue),W.transparent===!0&&W.side===ti&&W.forceSinglePass===!1?(W.side=Ii,W.needsUpdate=!0,d.renderBufferDirect(Y,G,J,W,D,ue),W.side=ka,W.needsUpdate=!0,d.renderBufferDirect(Y,G,J,W,D,ue),W.side=ti):d.renderBufferDirect(Y,G,J,W,D,ue),D.onAfterRender(d,G,Y,J,W,ue)}function En(D,G,Y){G.isScene!==!0&&(G=Z);let J=Ee.get(D),W=m.state.lights,ue=m.state.shadowsArray,ye=W.state.version,_e=K.getParameters(D,W.state,ue,G,Y),Pe=K.getProgramCacheKey(_e),$e=J.programs;J.environment=D.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(D.isMeshStandardMaterial?wt:xt).get(D.envMap||J.environment),J.envMapRotation=J.environment!==null&&D.envMap===null?G.environmentRotation:D.envMapRotation,$e===void 0&&(D.addEventListener("dispose",pe),$e=new Map,J.programs=$e);let et=$e.get(Pe);if(et!==void 0){if(J.currentProgram===et&&J.lightsStateVersion===ye)return qo(D,_e),et}else _e.uniforms=K.getUniforms(D),D.onBeforeCompile(_e,d),et=K.acquireProgram(_e,Pe),$e.set(Pe,et),J.uniforms=_e.uniforms;let Ae=J.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ae.clippingPlanes=ze.uniform),qo(D,_e),J.needsLights=De(D),J.lightsStateVersion=ye,J.needsLights&&(Ae.ambientLightColor.value=W.state.ambient,Ae.lightProbe.value=W.state.probe,Ae.directionalLights.value=W.state.directional,Ae.directionalLightShadows.value=W.state.directionalShadow,Ae.spotLights.value=W.state.spot,Ae.spotLightShadows.value=W.state.spotShadow,Ae.rectAreaLights.value=W.state.rectArea,Ae.ltc_1.value=W.state.rectAreaLTC1,Ae.ltc_2.value=W.state.rectAreaLTC2,Ae.pointLights.value=W.state.point,Ae.pointLightShadows.value=W.state.pointShadow,Ae.hemisphereLights.value=W.state.hemi,Ae.directionalShadowMap.value=W.state.directionalShadowMap,Ae.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ae.spotShadowMap.value=W.state.spotShadowMap,Ae.spotLightMatrix.value=W.state.spotLightMatrix,Ae.spotLightMap.value=W.state.spotLightMap,Ae.pointShadowMap.value=W.state.pointShadowMap,Ae.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=et,J.uniformsList=null,et}function jo(D){if(D.uniformsList===null){let G=D.currentProgram.getUniforms();D.uniformsList=Al.seqWithValue(G.seq,D.uniforms)}return D.uniformsList}function qo(D,G){let Y=Ee.get(D);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function B(D,G,Y,J,W){G.isScene!==!0&&(G=Z),Fe.resetTextureUnits();let ue=G.fog,ye=J.isMeshStandardMaterial?G.environment:null,_e=S===null?d.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:ts,Pe=(J.isMeshStandardMaterial?wt:xt).get(J.envMap||ye),$e=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,et=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ae=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,_t=!!Y.morphAttributes.color,kt=Ua;J.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(kt=d.toneMapping);let Ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=Ut!==void 0?Ut.length:0,je=Ee.get(J),ei=m.state.lights;if(he===!0&&(X===!0||D!==w)){let di=D===w&&J.id===E;ze.setState(J,D,di)}let fr=!1;J.version===je.__version?(je.needsLights&&je.lightsStateVersion!==ei.state.version||je.outputColorSpace!==_e||W.isBatchedMesh&&je.batching===!1||!W.isBatchedMesh&&je.batching===!0||W.isBatchedMesh&&je.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&je.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&je.instancing===!1||!W.isInstancedMesh&&je.instancing===!0||W.isSkinnedMesh&&je.skinning===!1||!W.isSkinnedMesh&&je.skinning===!0||W.isInstancedMesh&&je.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&je.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&je.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&je.instancingMorph===!1&&W.morphTexture!==null||je.envMap!==Pe||J.fog===!0&&je.fog!==ue||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ze.numPlanes||je.numIntersection!==ze.numIntersection)||je.vertexAlphas!==$e||je.vertexTangents!==et||je.morphTargets!==Ae||je.morphNormals!==at||je.morphColors!==_t||je.toneMapping!==kt||je.morphTargetsCount!==yt)&&(fr=!0):(fr=!0,je.__version=J.version);let Si=je.currentProgram;fr===!0&&(Si=En(J,G,W));let Lr=!1,li=!1,Kr=!1,Wt=Si.getUniforms(),ki=je.uniforms;if(ke.useProgram(Si.program)&&(Lr=!0,li=!0,Kr=!0),J.id!==E&&(E=J.id,li=!0),Lr||w!==D){ke.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Wt.setValue(F,"projectionMatrix",D.projectionMatrix),Wt.setValue(F,"viewMatrix",D.matrixWorldInverse);let di=Wt.map.cameraPosition;di!==void 0&&di.setValue(F,te.setFromMatrixPosition(D.matrixWorld)),Ze.logarithmicDepthBuffer&&Wt.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Wt.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,li=!0,Kr=!0)}if(W.isSkinnedMesh){Wt.setOptional(F,W,"bindMatrix"),Wt.setOptional(F,W,"bindMatrixInverse");let di=W.skeleton;di&&(di.boneTexture===null&&di.computeBoneTexture(),Wt.setValue(F,"boneTexture",di.boneTexture,Fe))}W.isBatchedMesh&&(Wt.setOptional(F,W,"batchingTexture"),Wt.setValue(F,"batchingTexture",W._matricesTexture,Fe),Wt.setOptional(F,W,"batchingIdTexture"),Wt.setValue(F,"batchingIdTexture",W._indirectTexture,Fe),Wt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Wt.setValue(F,"batchingColorTexture",W._colorsTexture,Fe));let Gi=Y.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&We.update(W,Y,Si),(li||je.receiveShadow!==W.receiveShadow)&&(je.receiveShadow=W.receiveShadow,Wt.setValue(F,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ki.envMap.value=Pe,ki.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(ki.envMapIntensity.value=G.environmentIntensity),li&&(Wt.setValue(F,"toneMappingExposure",d.toneMappingExposure),je.needsLights&&Me(ki,Kr),ue&&J.fog===!0&&le.refreshFogUniforms(ki,ue),le.refreshMaterialUniforms(ki,J,k,P,m.state.transmissionRenderTarget[D.id]),Al.upload(F,jo(je),ki,Fe)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Al.upload(F,jo(je),ki,Fe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Wt.setValue(F,"center",W.center),Wt.setValue(F,"modelViewMatrix",W.modelViewMatrix),Wt.setValue(F,"normalMatrix",W.normalMatrix),Wt.setValue(F,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let di=J.uniformsGroups;for(let jt=0,$s=di.length;jt<$s;jt++){let pr=di[jt];Ie.update(pr,Si),Ie.bind(pr,Si)}}return Si}function Me(D,G){D.ambientLightColor.needsUpdate=G,D.lightProbe.needsUpdate=G,D.directionalLights.needsUpdate=G,D.directionalLightShadows.needsUpdate=G,D.pointLights.needsUpdate=G,D.pointLightShadows.needsUpdate=G,D.spotLights.needsUpdate=G,D.spotLightShadows.needsUpdate=G,D.rectAreaLights.needsUpdate=G,D.hemisphereLights.needsUpdate=G}function De(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(D,G,Y){let J=Ee.get(D);J.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ee.get(D.texture).__webglTexture=G,Ee.get(D.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Y,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,G){let Y=Ee.get(D);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};let Ue=F.createFramebuffer();this.setRenderTarget=function(D,G=0,Y=0){S=D,M=G,b=Y;let J=!0,W=null,ue=!1,ye=!1;if(D){let _e=Ee.get(D);if(_e.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if(_e.__webglFramebuffer===void 0)Fe.setupRenderTarget(D);else if(_e.__hasExternalTextures)Fe.rebindTextures(D,Ee.get(D.texture).__webglTexture,Ee.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let et=D.depthTexture;if(_e.__boundDepthTexture!==et){if(et!==null&&Ee.has(et)&&(D.width!==et.image.width||D.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(D)}}let Pe=D.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ye=!0);let $e=Ee.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray($e[G])?W=$e[G][Y]:W=$e[G],ue=!0):D.samples>0&&Fe.useMultisampledRTT(D)===!1?W=Ee.get(D).__webglMultisampledFramebuffer:Array.isArray($e)?W=$e[Y]:W=$e,T.copy(D.viewport),R.copy(D.scissor),L=D.scissorTest}else T.copy(V).multiplyScalar(k).floor(),R.copy(j).multiplyScalar(k).floor(),L=Q;if(Y!==0&&(W=Ue),ke.bindFramebuffer(F.FRAMEBUFFER,W)&&J&&ke.drawBuffers(D,W),ke.viewport(T),ke.scissor(R),ke.setScissorTest(L),ue){let _e=Ee.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,_e.__webglTexture,Y)}else if(ye){let _e=G;for(let Pe=0;Pe<D.textures.length;Pe++){let $e=Ee.get(D.textures[Pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pe,$e.__webglTexture,Y,_e)}}else if(D!==null&&Y!==0){let _e=Ee.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,Y)}E=-1},this.readRenderTargetPixels=function(D,G,Y,J,W,ue,ye,_e=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ee.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ye!==void 0&&(Pe=Pe[ye]),Pe){ke.bindFramebuffer(F.FRAMEBUFFER,Pe);try{let $e=D.textures[_e],et=$e.format,Ae=$e.type;if(!Ze.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=D.width-J&&Y>=0&&Y<=D.height-W&&(D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e),F.readPixels(G,Y,J,W,Xe.convert(et),Xe.convert(Ae),ue))}finally{let $e=S!==null?Ee.get(S).__webglFramebuffer:null;ke.bindFramebuffer(F.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(D,G,Y,J,W,ue,ye,_e=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ee.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ye!==void 0&&(Pe=Pe[ye]),Pe)if(G>=0&&G<=D.width-J&&Y>=0&&Y<=D.height-W){ke.bindFramebuffer(F.FRAMEBUFFER,Pe);let $e=D.textures[_e],et=$e.format,Ae=$e.type;if(!Ze.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,at),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e),F.readPixels(G,Y,J,W,Xe.convert(et),Xe.convert(Ae),0);let _t=S!==null?Ee.get(S).__webglFramebuffer:null;ke.bindFramebuffer(F.FRAMEBUFFER,_t);let kt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await av(F,kt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,at),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.deleteBuffer(at),F.deleteSync(kt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,G=null,Y=0){let J=Math.pow(2,-Y),W=Math.floor(D.image.width*J),ue=Math.floor(D.image.height*J),ye=G!==null?G.x:0,_e=G!==null?G.y:0;Fe.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,ye,_e,W,ue),ke.unbindTexture()};let xe=F.createFramebuffer(),ut=F.createFramebuffer();this.copyTextureToTexture=function(D,G,Y=null,J=null,W=0,ue=null){ue===null&&(W!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=W,W=0):ue=0);let ye,_e,Pe,$e,et,Ae,at,_t,kt,Ut=D.isCompressedTexture?D.mipmaps[ue]:D.image;if(Y!==null)ye=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,$e=Y.min.x,et=Y.min.y,Ae=Y.isBox3?Y.min.z:0;else{let Gi=Math.pow(2,-W);ye=Math.floor(Ut.width*Gi),_e=Math.floor(Ut.height*Gi),D.isDataArrayTexture?Pe=Ut.depth:D.isData3DTexture?Pe=Math.floor(Ut.depth*Gi):Pe=1,$e=0,et=0,Ae=0}J!==null?(at=J.x,_t=J.y,kt=J.z):(at=0,_t=0,kt=0);let yt=Xe.convert(G.format),je=Xe.convert(G.type),ei;G.isData3DTexture?(Fe.setTexture3D(G,0),ei=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Fe.setTexture2DArray(G,0),ei=F.TEXTURE_2D_ARRAY):(Fe.setTexture2D(G,0),ei=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let fr=F.getParameter(F.UNPACK_ROW_LENGTH),Si=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Lr=F.getParameter(F.UNPACK_SKIP_PIXELS),li=F.getParameter(F.UNPACK_SKIP_ROWS),Kr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ut.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ut.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$e),F.pixelStorei(F.UNPACK_SKIP_ROWS,et),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ae);let Wt=D.isDataArrayTexture||D.isData3DTexture,ki=G.isDataArrayTexture||G.isData3DTexture;if(D.isDepthTexture){let Gi=Ee.get(D),di=Ee.get(G),jt=Ee.get(Gi.__renderTarget),$s=Ee.get(di.__renderTarget);ke.bindFramebuffer(F.READ_FRAMEBUFFER,jt.__webglFramebuffer),ke.bindFramebuffer(F.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let pr=0;pr<Pe;pr++)Wt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(D).__webglTexture,W,Ae+pr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(G).__webglTexture,ue,kt+pr)),F.blitFramebuffer($e,et,ye,_e,at,_t,ye,_e,F.DEPTH_BUFFER_BIT,F.NEAREST);ke.bindFramebuffer(F.READ_FRAMEBUFFER,null),ke.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||D.isRenderTargetTexture||Ee.has(D)){let Gi=Ee.get(D),di=Ee.get(G);ke.bindFramebuffer(F.READ_FRAMEBUFFER,xe),ke.bindFramebuffer(F.DRAW_FRAMEBUFFER,ut);for(let jt=0;jt<Pe;jt++)Wt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gi.__webglTexture,W,Ae+jt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gi.__webglTexture,W),ki?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,di.__webglTexture,ue,kt+jt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,di.__webglTexture,ue),W!==0?F.blitFramebuffer($e,et,ye,_e,at,_t,ye,_e,F.COLOR_BUFFER_BIT,F.NEAREST):ki?F.copyTexSubImage3D(ei,ue,at,_t,kt+jt,$e,et,ye,_e):F.copyTexSubImage2D(ei,ue,at,_t,$e,et,ye,_e);ke.bindFramebuffer(F.READ_FRAMEBUFFER,null),ke.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ki?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(ei,ue,at,_t,kt,ye,_e,Pe,yt,je,Ut.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(ei,ue,at,_t,kt,ye,_e,Pe,yt,Ut.data):F.texSubImage3D(ei,ue,at,_t,kt,ye,_e,Pe,yt,je,Ut):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,at,_t,ye,_e,yt,je,Ut.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,at,_t,Ut.width,Ut.height,yt,Ut.data):F.texSubImage2D(F.TEXTURE_2D,ue,at,_t,ye,_e,yt,je,Ut);F.pixelStorei(F.UNPACK_ROW_LENGTH,fr),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Si),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Lr),F.pixelStorei(F.UNPACK_SKIP_ROWS,li),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Kr),ue===0&&G.generateMipmaps&&F.generateMipmap(ei),ke.unbindTexture()},this.initRenderTarget=function(D){Ee.get(D).__webglFramebuffer===void 0&&Fe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Fe.setTextureCube(D,0):D.isData3DTexture?Fe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Fe.setTexture2DArray(D,0):Fe.setTexture2D(D,0),ke.unbindTexture()},this.resetState=function(){M=0,b=0,S=null,ke.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};function Am(e,t,i,r,a,n=0){if(!e||n>=.52)return null;let s=i<670,o=t/i<.815,l=i/e.height,h=i*e.offset-l*(8.09*Math.sin(e.pitch)+2.38*Math.cos(e.pitch))-r,p=Math.max(.29,Math.min(o?.548:.654,(h-5)/(l*1.72))),f=r+Math.max((s?7:8)+p*l*.8,h*(o?.415:.407)),x=(o?s?3.71:2.54:4.05)+Math.sin(e.angle)*(o?1.75:3.38),g=((f/i-e.offset)*e.height+(a-e.ty)*Math.cos(e.pitch))/Math.sin(e.pitch),v=Math.cos(e.angle),m=Math.sin(e.angle),u=e.tx+x*v+g*m,y=e.tz-x*m+g*v;return{x:u,z:Math.min(-8.91,y),r:p,energy:(1-Math.min(1,n/.52))**2}}var Rm=`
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
  }`;var nt=2*Math.PI,Qe=1,O=2,po=3,Zt=4,Gl=5,Bl=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Vb=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Wh=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],jh=e=>{let t=Math.hypot(...e);return t<1e-7?null:e.map(i=>i/t)},Cm=e=>[0,1,2].map(t=>e.reduce((i,r)=>i+r[t],0)/e.length),Lm=(e,t,i,r,a,n)=>Array.from({length:a},(s,o)=>{let l=o*nt/a+n;return[e+Math.cos(l)*r,t,i+Math.sin(l)*r]}),Vl=(e,t,i,r,a)=>[[e-r/2,t,i-a/2],[e+r/2,t,i-a/2],[e+r/2,t,i+a/2],[e-r/2,t,i+a/2]],Gb=e=>[e>>16&255,e>>8&255,e&255];function Oa(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function za(e,t){let i=[],r=[],a=[],n=[],s=[0,0,0,0],o=null,l=([b,S,E])=>{let[w,T,R,L]=s,A=Math.cos(L),C=Math.sin(L);return[w+b*A-E*C,T+S,R+b*C+E*A]},c=(b,S,E,w,T)=>{let R=s;s=[...l([b,S,E]),w+R[3]],T(),s=R};function h(b,S,E,w,T){let R=o;o=[...l([S,E,w]),b],T(),o=R}function p(b,S,E=0,w=null){let T=b.map(l),R=Cm(T),L=jh(Wh(Bl(T[1],T[0]),Bl(T[2],T[0])));L&&(w&&Vb(L,Bl(R,l(w)))<0&&(T.reverse(),L=L.map(A=>-A)),i.push({vertices:T,normal:L,center:R,rgb:Gb(S),material:E,double:!w,bone:o}))}function f(b,S,E,w=0,T=E){let R=Cm(b.concat(S)),L=b.length;L>2&&p(b,E,w,R),S.length>2&&p(S,T,w,R);for(let A=0;A<L;A++){let C=(A+1)%L,I=S.length===1?[b[A],b[C],S[0]]:[b[A],b[C],S[C],S[A]];p(I,E,w,R)}}function x(b,S,E,w,T,R,L,A=0,C=L){f(Vl(b,S,E,w,R),Vl(b,S+T,E,w,R),L,A,C)}function g(b,S,E,w,T,R,L,A,C,I=0){f(Vl(b,S,E,w,R),L&&A?Vl(b,S+T,E,L,A):[[b,S+T,E]],C,I)}function v(b,S,E,w,T,R,L=12,A=w,C=0,I=R,P=0){f(Lm(b,S,E,w,L,P),A>0?Lm(b,S+T,E,A,L,P):[[b,S+T,E]],R,C,I)}function m(b,S,E,w,T=5,R=0){let L=jh(Bl(S,b));if(!L)return;let A=jh(Wh(L,Math.abs(L[1])>.95?[1,0,0]:[0,1,0])),C=Wh(L,A),I=[b,S].map(P=>Array.from({length:T},(k,N)=>{let H=N*nt/T;return P.map((V,j)=>V+E*(Math.cos(H)*A[j]+Math.sin(H)*C[j]))}));f(I[0],I[1],w,R)}function u(b,S,E,w,T,R,L=Qe){p([[b-w/2,S,E],[b+w/2,S,E],[b+w/2,S+T,E],[b-w/2,S+T,E]],R,L)}function y(b,S,E,w,T,R=.7){r.push({at:l([b,S,E]),r:w,color:T,strength:R})}function d(b,S,E,w,T){a.push({at:l([b,S,E]),length:w,color:T})}function _(b,S,E,w,T={}){n.push({type:b,at:l([S,E,w]),...T})}function M(b,S,E,w,T,R,L=cn){let A=Math.cos(T+s[3]),C=Math.sin(T+s[3]),I=l([S,E,w]),P=([N,H,V])=>[N*A-V*C,H,N*C+V*A],k=N=>P(N).map((H,V)=>I[V]+R*H);for(let N of b.faces){let H=N.vertices.map(j=>k(ss(j,N.bone,L))),V=P(ss(N.normal,N.bone,L,!0));i.push({...N,vertices:H,normal:V,center:k(ss(N.center,N.bone,L)),bone:null})}for(let N of b.glows)r.push({...N,at:k(N.at),r:N.r*R});for(let N of b.flags)a.push({...N,at:k(N.at),length:N.length*R})}return t({at:c,joint:h,place:M,face:p,loft:f,drum:v,box:x,roof:g,beam:m,pane:u,glow:y,flag:d,accent:_}),{id:e,faces:i,glows:r,flags:a,accents:n}}var cn=Object.freeze([0,0,0,0]);function ss(e,t,i,r=!1){if(t&&t[3]===5)return r||!i[3]?e:[e[0],e[1]+i[3],e[2]];if(!t||!i[t[3]-1])return e;let a=i[t[3]-1],n=Math.cos(a),s=Math.sin(a),o=r?0:t[0],l=r?0:t[1],c=r?0:t[2],h=e[0]-o,p=e[1]-l,f=e[2]-c;return t[3]===1?[o+h*n-f*s,e[1],c+h*s+f*n]:[o+h*n-p*s,l+h*s+p*n,e[2]]}function Im(e){let t=0;for(let l of e.faces)t+=(l.vertices.length-2)*3;let i=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*4),n=new Float32Array(t*4),s=0,o=0;for(let l of e.faces){let c=l.vertices,h=l.rgb[0]/255,p=l.rgb[1]/255,f=l.rgb[2]/255;for(let x=1;x<c.length-1;x++)for(let g=0;g<3;g++){let v=c[g?x+g-1:0];i[s]=v[0],i[s+1]=v[1],i[s+2]=v[2],r[s]=l.normal[0],r[s+1]=l.normal[1],r[s+2]=l.normal[2],a[o]=h,a[o+1]=p,a[o+2]=f,a[o+3]=l.material,l.bone&&(n[o]=l.bone[0],n[o+1]=l.bone[1],n[o+2]=l.bone[2],n[o+3]=l.bone[3]),s+=3,o+=4}}return{position:{size:3,data:i},normal:{size:3,data:r},joint:{size:4,data:n},surface:{size:4,data:a}}}var $b=[["merlin","梅林","good","兜帽下的一点星光，金绶斜披过肩。","辨认潜伏的邪恶同伴，暗中引导远征。"],["percival","派西维尔","good","银盔如隼，双手拢在身前。","辨别梅林和莫甘娜，掩护梅林。"],["servant","忠臣","good","兜帽下是整面鸢盾，盾心有金色徽记。","观察组队和投票，协助远征成功。"],["assassin","刺客","evil","暗红兜帽与交叠的短披肩，斗篷斜落。","隐藏立场，寻找真正的梅林。"],["morgana","莫甘娜","evil","覆面长纱，月牙杖中悬着一颗星。","让派西维尔误认你是梅林。"],["mordred","莫德雷德","evil","尖冠与面甲连为一体，双肩如峰。","梅林看不见你。隐藏立场，阻碍远征。"],["oberon","奥伯伦","evil","双环在身后若隐若现，肩章上有独冠。","不与其他邪恶角色相认，独自寻找同伴。"],["minion","爪牙","evil","玄铁兜帽，一侧立着独眼长幡。","与邪恶同伴配合，设法阻碍远征。"]],or=Object.fromEntries($b.map(([e,t,i,r,a])=>{let n=e==="servant"?"loyal-servant":e;return[e,{key:e,name:t,side:i,signature:r,goal:a,painting:"./art/avalon/figures/"+n+"-v5.jpg",seal:"./art/avalon/seals/"+n+(e==="percival"?"-v10":"-v5")+".jpg"}]})),Wl=Object.fromEntries(Object.values(or).map(e=>[e.name,e])),ua=1512995,qh=592146,$l=16771241,Wb={merlin:[2368310,4210769,5325878,11632976,16700547,16772783],percival:[2499377,3684423,6510944,11704956,16772034,16768398],servant:[2564914,4340033,6574918,12029022,15912342,16769442],assassin:[2169127,4403261,5845306,10041394,14841936,16750709],morgana:[2627879,4990005,8989754,12872019,16755327,16763801],mordred:[2365735,4337984,4470077,8929851,13793106,16733748],oberon:[2367538,4207942,5587014,9921355,15243630,16759418],minion:[2104105,3551804,6308410,9982020,15045479,16738367]};function Pm(e,t,i,r,a,n=.2){let s=r/2,o=a/2,l=Math.min(s,o)*n;return[[e-s+l,t,i-o],[e+s-l,t,i-o],[e+s,t,i-o+l],[e+s,t,i+o-l],[e+s-l,t,i+o],[e-s+l,t,i+o],[e-s,t,i+o-l],[e-s,t,i-o+l]]}function Dm(e,t){let[i,r,a,n,s,o]=Wb[t],{box:l,loft:c,beam:h,drum:p,face:f,at:x,joint:g,glow:v}=e,m=(A,C,I,P,k,N)=>v(A,C,I,P,k,N),u=(A,C,I,P,k,N,H=i,V=0)=>l(A,C-k/2,I,P,k,N,H,V),y=(A,C,I,P,k,N,H,V=0,j=.22)=>c(Pm(A,C,I,P,N,j),Pm(A,C+k,I,P,N,j),H,V),d=(A,C,I,P,k=O)=>h(A,C,I,P,5,k),_=(A,C,I,P,k,N,H=O)=>{let V=[[A-P,C,I],[A,C+k,I],[A+P,C,I],[A,C-k,I]];for(let j=0;j<4;j++)f([V[j],V[(j+1)%4],[A,C,I+P*.6]],j===0?o:N,j===0?Qe:H)},M=(A,C,I,P,k=o)=>{u(A,C,I,P*1.7,P*.24,4,k,Qe),u(A,C,I,P*.24,P*2.5,4,k,Qe),_(A,C,I+2,P*.43,P*.58,$l,Qe)},b=(A,C,I,P,k,N,H,V,j=1,Q=26)=>{for(let fe=0;fe<Q;fe++){let he=N+(H-N)*fe/Q,X=N+(H-N)*(fe+1)/Q,se=(re,Z)=>[A+Math.cos(re)*Z,C+Math.sin(re)*Z*j,I],te=fe<Q*.44?V:s;f([se(he,P-k),se(he,P),se(X,P),se(X,P-k)],te,O),f([se(he,P),[...se(he,P).slice(0,2),I-4],[...se(X,P).slice(0,2),I-4],se(X,P)],n,O)}};function S(A,C,I,P,k){if(A==="merlin"||A==="minion"||A==="percival"){for(let N of[-1,1])d([C-N*k,I,P],[C,I+k*.49,P],1.7,s),d([C-N*k,I,P],[C,I-k*.49,P],1.7,n);_(C,I,P+1,k*.23,k*.41,o),A==="merlin"&&b(C,I,P-1,k*.74,1.5,0,nt,n)}else if(A==="servant"){d([C-k,I+k*.65,P],[C+k,I+k*.65,P],2.2,s);for(let N of[-1,1])d([C+N*k,I+k*.65,P],[C+N*k*.76,I-k*.24,P],2,n),d([C+N*k*.76,I-k*.24,P],[C,I-k,P],2,s);d([C,I+k*.95,P+1],[C,I-k*1.28,P+1],1.9,s)}else if(A==="morgana")b(C,I+k*.98,P,k*.87,3,Math.PI*.95,nt+.16,n),b(C,I-k*.98,P,k*.87,3,-.16,Math.PI+.16,n),M(C,I,P+2,k*.28);else if(A==="mordred"){b(C,I,P,k*.62,k*.17,0,nt,s);for(let N=0;N<8;N++){let H=j=>[C+Math.cos(j)*k*.57,I+Math.sin(j)*k*.57,P],V=N*nt/8;f([H(V-.21),H(V+.21),[C+Math.cos(V)*k,I+Math.sin(V)*k,P]],s,O)}_(C,I,P+1,k*.16,k*.26,o)}else if(A==="oberon"){for(let N=-1;N<=1;N++)u(C+N*k*.61,I,P,4,N===0?1.5*k:k,4,s,O);u(C,I-k*.34,P,k*1.44,4,4,n,O),M(C+k*.88,I+k*.83,P+2,3)}else A==="assassin"&&(b(C,I,P,k,k*.24,.7,5.7,n),M(C+k,I,P,5))}let E=["merlin","morgana","mordred","oberon"].includes(t),w=t==="merlin"||t==="morgana"||t==="oberon";p(0,-110,0,98,7,ua,16,106),p(0,-103,0,106,5,n,16,106,O),p(0,-98,0,106,11,i,16,99,O),p(0,-87,0,99,3,s,16,95,O),p(0,-84,0,95,2,ua,16,95);for(let A=0;A<16;A++)x(0,0,0,A*nt/16,()=>u(0,-93,102,A%4?4:10,4,4,A%4?n:o,O));let T=t==="assassin"?-32:t==="morgana"?-24:t==="percival"?-13:0;for(let A=-5;A<=5;A++){let C=A*.344,I=t==="assassin"?9-Math.max(0,A)*.8:9;for(let P=0;P<I;P++){let k=P/8,N=68+k*k*34+(A%2===0?8:0),H=Math.sin(C)*N+T*k*k,V=-Math.cos(C)*N*.85-12,j=87-P*19.1,Q=A%2?i:r;x(H,j,V,-C,()=>{u(0,0,0,36+k*10,24,19,Q),u(0,1,-9,12,23,4,A%2?ua:i),Math.abs(A)===5&&u(A<0?-11:11,0,-1,5,23,22,n,O),P===8&&(u(0,-10,0,42,4,20,n,O),u(0,-14,0,41,7,21,i))})}}x(T*.09,0,-90,Math.PI,()=>{for(let A=0;A<6;A++)u(0,74-A*12,0,54-A*4,15,5,ua);S(t,0,54,5,17),t==="merlin"&&d([0,81,6],[0,29,6],2,n);for(let A of[-1,1])for(let C=0;C<9;C++){let I=C/8,P=A*(46+I*I*23)-T*I*I+T*.09;u(P,86-C*19,22*I*I-12,4,20,4,C===7?s:a,O),C===7&&_(P,86-C*19,23*I*I-8,5,8,n)}});for(let A of[-1,1])u(A*26,-22,0,35,99,42,i),u(A*26,-49,5,40,52,47,a,O),u(A*26,-64,11,41,29,62,ua),u(A*26,-76,15,44,11,67,r),u(A*26,-70,32,38,6,26,n,O);if(E)for(let A=0;A<8;A++){let C=16-A*12;y(0,C,-5,90+7*A,14,61+A*6,i),u(-23-A*3,C+6,29+A*3,10,14,5,r),u(4+A*.6,C+6,28+A*3,7,14,4,a),u(6+A*.6,C+6,31+A*3,2.5,14,2.5,n,O),u(39+A*2,C+6,27+A*3,9,14,8,r),A===7&&y(0,C,-4,140,4,101,n,O)}if(y(0,3,-3,101,90,70,r),y(0,1,0,104,16,74,ua),u(0,9,39,21,13,6,n,O),!w){for(let A=0;A<5;A++){let C=42+A*4;u(0,25+A*14,24,C*2,16,29,A%2?r:a,O),u(0,19+A*14,39,C*2,4,5,n,O)}u(0,47,42,7,69,6,s,O)}for(let A of[-1,1]){let C=A*63;g(A<0?2:3,C,84,-6,()=>{u(C,45,-1,32,102,46,i),u(C,2,8,33,30,40,r,O),u(C,-16,16,28,17,28,ua);for(let I=0;I<3;I++){let P=t==="mordred"?I*4:0;y(C+A*(6+P),68+I*10,-4,51-I*3,12,70-I*3,I===2?a:r,O),u(C+A*(6+P),70+I*10,31-I*1.4,48-I*3,3,3,I===2?s:n,O)}if(t==="mordred"){for(let I=0;I<3;I++)u(A*(88+I*8),95+I*6,1,22-I*4,11,46-I*13,a,O);u(A*107,111,2,10,4,20,s,O)}t==="oberon"&&A===1&&S("oberon",70,80,34,13)})}let R=t==="percival"||t==="mordred",L=t==="morgana";if(g(1,0,105,0,()=>{if(R){let A=t==="mordred",C=A?2828084:6512481;y(0,101,1,135,104,113,C,O,.33),y(0,204,-2,115,21,99,a,O,.36),y(0,221,-2,82,12,74,r,O);for(let I of[-1,1]){y(I*62,128,-5,22,70,78,a,O),u(I*58,145,40,20,81,41,C,O),u(I*56,144,61,5,76,7,n,O),u(I*26,158,58,52,14,6,qh);for(let P=0;P<5;P++){let k=I*(11+P*10),N=165+P*4;u(k,N,64,13,8,8,P<3?s:n,O),u(k,N-9,64,14,9,5,qh),u(k,N-8,67,10,3,5,A?14894393:16768931,Qe)}for(let P=0;P<3;P++)u(I*(18+P*12),125,61,6,27+P*5,5,A?ua:r);if(!A){for(let P=0;P<4;P++)u(I*(9+P*13),181+P*6,57-P*3,14,18,13,a,O);u(I*69,171,11,11,24,22,s,O)}}u(0,151,67,14,106,18,A?ua:s,O),u(0,171,77,6,75,8,A?n:$l,O);for(let I=0;I<5;I++){y(0,110+I*16,-51,118-I*3,7,18,I%2?a:r,O);for(let P of[-1,1])u(P*69,134+13*I,-8-I*4,9,6,40,I%2?r:n,O)}if(A){y(0,200,0,155,12,137,a,O),y(0,209,0,149,4,126,n,O),y(0,213,0,145,6,119,r,O);for(let I=0;I<10;I++)x(0,0,0,I*nt/10,()=>{let P=I===0?59:I%2===0?50:26;u(0,221+P*.27,54,21,P*.64,20,a,O),u(0,221+P*.7,55,12,P*.36,13,n,O),u(0,220+P*.94,54,5,P*.26,6,s,O),u(0,211+P*.46,65,4,P*.72,3,n,O)});_(0,209,74,10,14,14895672)}else{for(let I=0;I<6;I++)u(0,191+I*10,57-I*7,17,14,19,n,O),u(0,197+I*10,65-I*7,7,11,10,$l,O);_(0,149,78,12,32,s);for(let I of[-1,1])for(let P=0;P<4;P++)u(I*(14+P*11),139-P*4,66-P*2,13,29-P*3,7,a,O),u(I*(14+P*11),147-P*5,69-P*2,14,4,4,n,O)}}else{let A=L?2693414:t==="assassin"?3153971:i,C=t==="merlin"?7:t==="assassin"?6:5,I=t==="assassin"?-11:L?3:0;y(0,102,-14,146,103,111,A,0,.34);for(let P=0;P<C;P++){let k=P/(C-1),N=144-110*k;y(I*k,200+P*9,-9+15*k,N,11,124-79*k,P===C-1?a:r,0,.28),k>.65&&u(I*k,204+P*9,49-22*k,N*.52,7,6,a,O)}u(0,150,46,117,99,27,qh);for(let P of[-1,1])for(let k=0;k<4;k++)u(P*(35+6*k),190-19*k,-68,12,24,7,k%2?i:r),u(P*72,187-17*k,-21+k*7,8,20,15,k%2?i:r);u(0,152,-70,6,105,6,r),_(0,184,-74,5,8,a);for(let P of[-1,1]){u(P*58,147,44,25,101,39,A);for(let k=0;k<6;k++){let N=P*(57-k*10)+I*k/7,H=171+k*7;u(N,H+9,52,22,26,30,r),u(N,H,67,16,6,6,k>3?s:n,O),u(N,H-5,66,15,5,4,a,O)}for(let k=0;k<6;k++){let N=P*(58+(k<3?1:4));u(N,105+11*k,64,7,13,7,k>=4?n:a,O),u(P*72,130+k*11,9,6,16,60,r)}}if(u(I*.6,212,67,13,11,9,s,O),t==="merlin"){M(0,154,64,18);for(let P of[-1,1])u(21*P,154,65,3,3,3,s,Qe);for(let P=0;P<4;P++)u(0,219+P*9,50-P*7,8,11,10,n,O)}if(t==="assassin"){for(let P of[-1,1])u(P*21,147,60,11,3,3,13522240,Qe);for(let P=0;P<3;P++)u(-14+P*8,111+9*P,61,104-P*5,10,9,r)}if(L){for(let P=-3;P<=3;P++){let k=P===0?43:Math.abs(P)===2?31:17;u(P*18,206+k*.45,44,12,k,23,n,O),_(P*18,206+k,47,6,9,s)}for(let P of[-1,1])u(P*68,115,24,23,127,65,i),u(P*70,127,59,6,100,7,a),u(P*50,149,64,6,55,5,n,O),u(P*28,158,61,19,4,4,s,O),u(P*21,130,61,8,42,5,r);_(0,191,70,10,19,15231315),u(0,131,64,5,52,5,n,O)}t==="oberon"&&(b(0,160,-50,110,4,0,nt,n,1,40),b(0,160,-48,95,2,0,nt,s,1,36),M(88,222,-46,10)),t==="minion"&&(u(0,125,61,85,10,5,r),u(-24,121,65,21,8,3,a))}}),t==="merlin"){m(0,154,66,28,16760142,.5);for(let A=0;A<10;A++)u(-49+A*10,89-A*11,42,23,16,14,n,O),u(-55+A*10,90-A*11,50,9,12,5,s,O),u(55+A*2,62-A*14,39,14,23,15,r),u(45+A*2,62-A*14,46,5,19,6,n,O);S("merlin",-41,84,57,19);for(let A=0;A<7;A++)u(-53-A*4,35-A*17,38+A*2,14,21,16,r)}else if(t==="servant"){for(let A=0;A<11;A++){let C=A<4?102:102-(A-4)*14,I=53-A*12;u(24,I,66,C,14,17,n,O),u(24,I,76,Math.max(3,C-12),12,6,5325623,O)}u(24,54,72,111,6,21,s,O),u(24,2,83,5,90,5,s,O),u(24,29,84,29,4,5,s,O);for(let A of[-1,1])d([24+28*A,13,82],[24+21*A,-14,82],2.2,s),d([24+21*A,-14,82],[24,-29,82],2.2,s);for(let A=0;A<3;A++)u(10+A*11,59,72,9,16,17,r,O)}else if(t==="percival"){for(let A of[-1,1])for(let C=0;C<4;C++)u(A*(58-C*13),27+C*5,30+C*11,28,22,24,a,O),u(A*(56-C*13),34+C*5,39+C*11,26,5,7,n,O);u(0,43,76,43,21,20,a,O);for(let A=0;A<4;A++)u(-15+10*A,42,86,6,16,5,n,O);u(0,-14,71,9,119,9,r,O),u(0,-18,79,4,103,5,$l,O),u(0,21,76,63,7,12,n,O),S("percival",0,20,86,14)}else if(t==="morgana"){for(let A=0;A<11;A++){let C=-31+Math.sin(A*.58)*21;u(C,69-A*14,47,23,16,14,a),u(C+11,69-A*14,54,5,14,6,s,O)}d([110,-77,42],[110,185,42],3.8,n),b(110,217,42,38,8,-Math.PI*1.26,Math.PI*.26,s),M(110,218,43,11),m(110,218,43,23,16741960,.58),_(110,170,46,8,13,s),u(91,34,39,57,25,19,a,O);for(let A=0;A<3;A++)u(109,26+A*8,52,19,6,10,r,O);for(let A=0;A<8;A++)u(-58-A*6,65-16*A,17+A*3,18+A*2,19,23,r),u(-64-A*6,59-16*A,27+A*3,6,17,6,n,O)}else if(t==="mordred"){S("mordred",0,62,62,24),m(0,158,69,24,14037032,.33),u(0,-24,56,5,97,6,10699320,O);for(let A of[-1,1])for(let C=0;C<7;C++)u(A*(53+3*C),47-17*C,34,13,21,13,i),u(A*(58+3*C),47-17*C,39,4,18,5,n,O)}else if(t==="oberon")for(let A=0;A<5;A++)for(let C of[-1,1]){let I=77-A*24,P=57+A*2;d([C*P,I+12,39],[0,I-16,61],9,r,0),d([C*P,I+16,47],[0,I-11,67],2.6,A===0?s:a)}else if(t==="minion"){u(-97,49,47,8,255,8,a,O),_(-97,194,48,15,34,n),S("minion",-97,180,59,18),u(-82,9,42,44,24,22,r);for(let A=0;A<4;A++)u(-96,-2+A*7,57,18,6,12,a,O);for(let A=0;A<4;A++)u(6,32-A*17,49,83-A*7,6,6,r,O)}else{for(let A=0;A<10;A++)u(-56+A*13,96-A*5,49,20,28,22,r),u(-56+A*13,90-A*5,61,17,5,7,a,O);S("assassin",31,61,66,15);for(let A=0;A<4;A++)u(-67+9*A,87-17*A,52,19,20,14,r);d([68,2,44],[40,-53,65],4,s),u(69,4,43,16,10,11,n,O);for(let A=0;A<7;A++)u(-66-A*6,41-A*15,13,19,22,53,r)}}var gt=14654531,Fr=16771244,mi=16773584,Or=10444845,Mt=1052700,Xh=2104880,os=4014675,ha=11978975,jl=8579041,mt=[-1,1];function ls(e){let{box:t,loft:i,beam:r,face:a,drum:n,joint:s}=e,o=(v,m,u,y,d,_,M,b=0,S=M)=>t(v,m-d/2,u,y,d,_,M,b,S);function l(v,m,u,y,d,_){let M=y/2,b=d/2,S=Math.min(M,b,_);return[[v-M+S,m,u-b],[v+M-S,m,u-b],[v+M,m,u-b+S],[v+M,m,u+b-S],[v+M-S,m,u+b],[v-M+S,m,u+b],[v-M,m,u+b-S],[v-M,m,u-b+S]]}function c(v,m,u,y,d,_,M,b=0,S=8,E=M){i(l(v,m-d/2,u,y,_,S),l(v,m+d/2,u,y,_,S),M,b,E)}function h(v,m,u,y,d=0){i(v.map(([_,M])=>[_,M,m-u/2]),v.map(([_,M])=>[_,M,m+u/2]),y,d)}function p(v,m,u,y,d,_=mi){let M=[[v-y,m,u],[v,m+y*1.25,u],[v+y,m,u],[v,m-y*1.25,u]];for(let b=0;b<4;b++)a([M[b],M[(b+1)%4],[v,m,u+y*.65]],b===0?_:d,b===0?Qe:O)}function f(v,m,u,y,d,_,M=14){let b=S=>[v+Math.cos(S*nt/M)*y,m+Math.sin(S*nt/M)*y,u];for(let S=0;S<M;S++)r(b(S),b(S+1),d,_,4,O)}function x(v,m){n(0,-111,0,93,7,Mt,20,101),n(0,-104,0,101,5,m,20,101,O),n(0,-99,0,101,11,v,20,95),n(0,-88,0,95,3,m,20,92,O),n(0,-85,0,91,1,2630962,20);for(let u of mt)o(u*22,-94,97,11,4,4,m,O);p(0,-94,99,6,m)}function g({cloth:v,trim:m,lining:u,hand:y,accent:d=gt,shoes:_=3481642}){x(u,d);for(let M of mt){let b=24*M;o(b,-36,0,35,68,40,u),c(b,-67,6,40,30,58,_),c(b,-81,6,42,6,60,Mt),o(b,-56,1,39,9,48,m),o(b,-55,26,9,7,3,d,O);let S=65*M;s(M<0?2:3,S,66,0,()=>{c(S,33,0,34,77,46,v),c(S,68,0,40,24,51,v),o(S,5,2,36,13,48,u),o(S,10,2,37,5,49,d,O),o(S,-11,5,31,24,36,y),o(S-11*M,-8,24,12,14,11,y)})}c(0,29,0,96,111,61,v),c(0,-15,0,102,22,65,u),c(0,-24,0,103,5,66,m),o(0,20,32,27,81,6,u),o(0,83,1,83,20,59,m);for(let M of mt){o(M*32,27,33,27,98,9,v),o(M*42,8,34,10,33,7,u);for(let b=0;b<3;b++)o(M*24,3+b*17,40,5,5,4,d,O);o(M*27,31,-31,5,98,5,u)}o(0,4,-35,70,11,8,u),o(0,4,-40,19,15,5,d,O),o(0,4,-43,10,7,5,Mt)}return{b:o,step:c,panel:h,gem:p,hoop:f,pedestal:x,suit:g}}var Zh=[[16743990,9911334,16770749,1398615,2525561,16768432,9367211],[2697022,1381665,7365504,4272470,8665429,10363961,16701011],[16775143,12363662,16776172,2377601,4285856,16774872,7684375],[8029331,3751505,14866629,7877942,11422020,3221818,16763216],[16771288,12484989,16774875,9908550,13060955,16764300,9450569],[2304063,1250853,4671588,3228792,4745112,9404510,11790079],[11361072,7026984,15314030,3686965,5857349,10360886,16757836],[9994611,3550005,16769465,5386298,8671317,2365220,8768447],[15330288,2434611,16775148,1597012,2257260,16772543,8572401],[16758599,9911577,16770732,2253412,2850944,15704894,13336897]],Um=["赤耳白颊，孔雀绿外套搭象牙色领巾。","琥珀眼、金单片镜与暗红领结。","心形白面，蓝金披肩上扣着苍蓝宝石。","灰白鬓毛与深色高领。","粉耳长长，石榴红绒装配金别针。","黑羽长喙，外套一抹靛蓝。","圆耳棕毛，酒红领结。","眼周有深色斑纹，尾巴上有横纹。","黑色额纹、冰蓝眼，墨绿燕尾服。","鬃毛一层叠一层，围着金色领巾。"];function Nm(e,t){let[i,r,a,n,s,o,l]=Zh[t],{b:c,step:h,gem:p,suit:f,panel:x,hoop:g}=ls(e),v=t===0,m=t===1,u=t===2,y=t===3,d=t===4,_=t===5,M=t===6,b=t===7,S=t===8,E=t===9,w=y||_?ha:gt;f({cloth:n,trim:s,lining:2367799,hand:i,accent:w});for(let T of mt)if(x([[T*17,19],[T*54,76],[T*28,92],[T*11,64]],41,12,s),e.beam([T*16,20,48],[T*50,75,48],2.5,w,4,O),h(T*42,58,-27,33,40,35,s),u||_)for(let R=0;R<4;R++)h(T*(29+5*R),44-R*23,-42-R*4,44,39,17,R%2?n:s);if(M||m){c(0,37,41,24,72,7,mi);for(let T of mt)x([[T*4,59],[T*29,76],[T*31,44]],54,12,o);c(0,60,57,19,19,14,11680316)}else if(y){for(let T=0;T<3;T++)h(0,65+9*T,0,106+T*4,10,93,T%2?4734280:o);for(let T=0;T<5;T++)c(-17,57-T*14,44,24,13,12,T%2?o:6902362)}else{for(let T=0;T<4;T++)h(T%2?4:0,71-T*13,45,57-T*10,15,13,o);p(0,65,54,11,u?1465026:w)}if(!u&&!_&&!M){let T=d?2:v||b||m?6:4;for(let R=0;R<T;R++){let L=v||d?33:m?17:23,A=b&&R%2?r:i;v&&R>=4&&(A=a),S&&R%2&&(A=Mt),c(19+R*10,-28+R*8,-36-R*9,L,L+6,L,A)}}e.joint(1,0,98,0,()=>{let T=d?-7:0;h(0,157+T,0,150,130,126,i,0,14);for(let R of mt)c(R*35,141+T,-61,41,43,13,i);if(h(0,217+T,-3,126,18,108,i),d)for(let R of mt)c(R*37,239,-9,34,71,37,i),c(R*38,273,-9,23,13,28,i),c(R*37,241,12,17,51,7,14979979),c(R*37,263,14,10,11,5,16762535);else if(v||m||y)for(let R of mt){for(let L=0;L<4;L++)c(R*(50+5*L),219+L*16,0,52-L*12,19,46-L*6,L===3?v?Mt:r:i);c(R*55,233,24,22,22,8,m?12546938:14054480),c(R*62,246,20,11,15,7,16034945),c(R*69,147,38,24,29,48,a),c(R*74,134,27,20,17,43,a)}else if(!u&&!_)for(let R of mt)h(R*56,220,0,45,41,41,S?Mt:r),c(R*56,225,19,29,25,9,i),c(R*56,225,26,16,16,6,M?4334641:14385787);if(E){for(let R of mt){for(let L=0;L<6;L++){let A=L===0||L===5?66:L===3?91:81;h(R*A,99+L*26,-4,34-L*.4,44,125+L,L%2?11290909:13395494),c(R*(A-5),105+L*26,61+L*.6,29-L*.4,33,26,L%2?16623154:14843171)}h(R*34,238,-3,71,32,117,14711590),c(R*33,248,44,63,20,47,16229423)}c(0,245,15,51,47,95,15239214),c(0,231,60,38,27,27,16759105)}if(u){for(let R of mt){for(let L=0;L<4;L++)c(R*(38-6*L),176-L*22,64,73-L*11,29,16,L%2?mi:a),c(R*(68-11*L),170-L*22,70,11,27,17,15257514);h(R*38,195,63,59,22,29,a);for(let L=0;L<4;L++)c(R*(14+L*11),201-L*4,82,12,8,5,14335114);c(R*37,161,76,46,44,13,r),c(R*37,159,83,38,36,10,Mt),c(R*33,165,90,10,12,4,mi,Qe);for(let L=0;L<3;L++)c(R*(76-L),184-L*26,-7-L*4,18,37,57-L*3,L%2?a:15586219)}c(0,126,84,19,38,31,gt),c(0,108,95,11,19,22,Or);return}if(_){for(let R of mt)for(let L=0;L<4;L++)c(R*(57+L*5),198-L*24,-20,35,34,80,L%2?3555681:i),c(R*(44-L*7),221+L*7,-46-L*13,24,19,35,L%2?os:i);c(0,128,82,70,31,63,Mt),c(0,139,99,49,24,66,3356743),c(0,128,128,29,20,35,2564913),c(0,120,140,18,19,20,Mt),c(0,152,111,16,5,44,5726852);for(let R of mt)for(let L=0;L<3;L++)c(R*(24+L*16),182+4*L,64,22,7,9,4806265)}for(let R of mt){if(!_){if((v||y||m||b||S)&&(c(R*41,133,62,54,19,15,a),c(R*55,145,62,29,19,12,a),c(R*29,118,65,48,28,20,a)),(v||y)&&(c(R*47,199,63,44,9,9,a),c(R*34,187,65,32,8,9,r),c(R*64,177,33,25,12,76,r)),b&&(c(R*41,167,71,64,39,16,r),c(R*48,154,76,48,18,12,r),c(R*51,193,64,42,9,13,a),c(R*64,144,47,35,26,49,r),c(R*49,122,61,18,13,9,a)),S){c(R*19,213,55,15,23,27,Mt),c(R*34,196,62,23,7,11,r);for(let C=0;C<3;C++)c(R*(61+C*3),185-C*21,36,30,9,71,r);c(R*19,122,93,14,6,7,Mt)}if(d&&c(R*47,138,65,27,9,6,16034966),(m||M||E)&&c(R*36,190,64,26,6,7,m?6706032:r),E)for(let C=0;C<3;C++)c(R*(48+C*5),125+C*26,66,11,11,12,16233289);if(v||y||b||m||M)for(let C=0;C<3;C++)c(R*(74+C),168-C*20,-16+C*5,8,12,34-C*6,C===0?r:a)}let L=b?82:66,A=165+(d?-4:0);c(R*34,A,L,23,27,8,Mt),c(R*34,A-3,L+5,15,16,5,l,O),c(R*34,A,L+8,7,15,4,Mt),c(R*30,A+7,L+11,7,7,4,mi,Qe)}if(!_){let R=v||y?56:d?22:33;h(0,117,69,57,29,34,a);for(let L of mt)c(L*14,132,69+R*.36,30,27,R,a);if(c(0,145,69+R*.83,27,15,14,d?13260903:Mt),c(0,138,69+R*.88,14,9,10,d?12740463:Mt),S||m||d)for(let L of mt)for(let A=0;A<2;A++)e.beam([L*27,129+A*7,89],[L*76,124+A*16,83],1.4,m?Fr:8481385,4);d&&c(0,113,86,15,12,11,mi),S&&c(0,214,62,8,38,13,Mt),m&&(g(35,163,83,26,3,gt,12),e.beam([61,161,84],[73,186,51],3,gt,4,O),e.beam([57,143,85],[72,85,59],1.7,gt,4,O),p(72,94,60,6,Fr))}})}var cs=[["新月","象牙白面具，额前一弯月，黑羽簇成冠。",1271139,534843,16770734,2497838,16765828],["金狮","金鬃团成卷，狮面下是一层层丝质领巾。",2109517,1055278,15904334,6305563,15579748],["长喙","三角帽镶着金边，银白长喙向下弯。",2179408,1516088,16772562,12102307,15841639],["翠蝶","鎏金线勾出四片翡翠蝶翼。",1402469,730683,1620136,3153968,16764793],["曜日","兜帽围着一整圈金色日芒。",1269873,1058103,16434015,3219769,16301908],["丑角","黑白菱格交错，尖帽两端各坠一枚铃。",3748936,1775659,16772033,3416879,14789470],["银鸮","银羽层叠，眼角上扬，肩上披着孔雀羽。",484199,599611,14738403,11511968,14476522],["蔷薇","黑金卷纹面具，发鬓别着一朵红玫瑰。",6697274,2235698,3416882,2496040,15248723]],ql=1153415,mo=12154166,km=10298676;function Fm(e,t){let[,,i,r,a,n,s]=cs[t],{b:o,step:l,panel:c,gem:h,suit:p}=ls(e),f=t===1||t===4||t===6?O:0,x=t===7?13705798:t===6?jl:t===5?Fr:ql,g=(m,u,y,d)=>e.beam(m,u,y,d,5,O),v=t===4||t===0||t===3||t===7;p({cloth:i,lining:r,trim:s,accent:s,hand:t===5?mi:r});for(let m=0;m<5;m++){l(0,56-m*24,-39-m*6,117+m*8,32,18,r),o(0,48-m*24,-49-m*6,93+m*8,4,4,i);for(let u of mt)o(u*(50+4*m),56-m*24,-49-m*6,8,26,5,s,O)}o(0,-50,-73,141,6,8,s,O);for(let m of mt){c([[18*m,9],[m*76,97],[m*45,104],[m*17,64]],41,11,i),g([m*16,8,49],[m*71,91,49],2.6,s);for(let u=0;u<5;u++)o(m*(42-u*5),62-u*7,51,5,5,4,s,O);if(v)for(let u=0;u<3;u++)l(m*(46+8*u),81+u*9,-11-u*10,43,39-u*5,89,i),o(m*(44+10*u),96+u*8,27-u*8,38,5,19,s,O)}if(t===1||t===2)for(let m=0;m<4;m++){l(0,71-m*15,56,40+m*7,17,12,m%2?16047542:mi);for(let u of mt)o(u*(13+m*2),70-m*15,64,6,15,5,13612945)}else if(t===5){for(let m=0;m<13;m++){let u=nt*m/13;l(72*Math.cos(u),76+6*Math.sin(u),58*Math.sin(u),33,23,29,mi),o(72*Math.cos(u),66+6*Math.sin(u),58*Math.sin(u),24,5,25,s,O)}for(let m of mt)for(let u=0;u<3;u++)h(m*30,44-u*26,41,12,u%2?mi:s)}else if(t===6)for(let m of mt)for(let u=0;u<5;u++){let y=m*(47+u*11),d=57+u*4;c([[y-m*16,d+13],[y,d+33],[y+m*18,d+28],[y+m*9,d-13]],36-u*2,14,u%2?ql:i),h(y,d+18,49-u*2,7,jl)}else{o(0,44,42,27,60,11,r);for(let m=0;m<3;m++)h(0,48-m*22,51,6,s)}h(0,66,70,13,x,Fr),e.joint(1,0,103,0,()=>{l(0,156,-8,149,129,119,n,0,15),l(0,219,-9,115,16,101,n),o(0,133,19,108,77,68,t===3?16108697:r);for(let y of mt){if(o(y*70,165,2,23,16,109,s,O),t!==1&&t!==4)for(let d=0;d<3;d++)l(y*81,148+d*29,d%2?-16:-28,20,26,28,n),o(y*91,149+d*29,d%2?-16:-28,8,10,15,d===1?s:t===6?ha:i,O);l(y*69,146,-13,30,98,89,n);for(let d=0;d<3;d++){let _=t===2||t===6?14800062:t===1?mo:4863297;l(y*(71+3*(d%2)),177-29*d,22,25-d,31,44,d%2?n:_),o(y*72,186-29*d,45,17,5,6,_),l(y*(47-d*5),173-28*d,-64,40,28,23,n)}(v||t===6)&&(o(y*73,109,40,5,24,6,s,O),h(y*73,100,48,9,x))}if(v||t===6){for(let y=0;y<4;y++)l(0,192-y*28,-64,70-y*12,30,46-y*4,n);o(0,139,-85,58,14,11,s,O),h(0,141,-93,12,x)}let u=t!==3?a:16770495;l(0,163,52,129,96,36,u,f,15),l(0,112,54,101,28,39,u,f),l(0,100,58,66,12,32,u,f);for(let y of mt)if(o(y*32,159,71,41,21,8,Mt),o(y*51,166,72,13,17,8,Mt),o(y*39,165,76,16,3,3,5394788),o(y*48,178,71,33,6,5,s,O),o(y*29,174,71,23,6,6,s,O),t!==6&&t!==2&&t!==3)for(let d=0;d<4;d++)o(y*(44-6*d),143-d*5,75,9,6,5,s,O),o(y*(56-3*d),125+d*6,74,5,8,4,s,O);if(t!==2&&t!==6&&t!==1&&(l(0,145,75,18,31,20,u,f),o(0,131,86,20,7,10,s,O),o(0,115,75,26,6,7,t===5?Mt:Or),o(0,110,76,17,5,6,s,O)),t===0){for(let y of mt){for(let d=0;d<6;d++){let _=(41+11*d)*y,M=211+Math.sin(d*.44)*(y<0?53:44);l(_,M,17-d*4,21,23,25,Mt),o(_+8*y,M+6,28-d*4,15,14,9,i),o(_-6*y,M-9,27-d*4,14,12,7,1523021),l((29+d*9)*y,219+Math.sin(d*.41)*37,37,16,19,23,3156035),o((32+d*9)*y,227+Math.sin(d*.41)*37,52,9,9,7,d%2?i:Or)}l(y*48,211,35,36,20,26,Or,O),h(y*49,213,50,12,s);for(let d=0;d<3;d++)o(y*(23+12*d),207,65,8,6,9,gt,O)}for(let y of mt)for(let d=0;d<4;d++)o(y*(22-3*d),200-d*5,73,8+d*2,7,6,Or,O);o(0,182,74,20,8,6,mo,O),h(0,214,68,8,x)}else if(t===1){for(let y=0;y<16;y++){let d=y*nt/16,_=83*Math.cos(d),M=171+79*Math.sin(d),b=y%2?gt:mo;l(_,M,11,38,38,117+y*.17,b,O),l(_,M,69,31,29,19,s,O),o(_+4,M-2,81,14,15,7,Or),o(_+6,M+2,87,8,6,7,Fr,O)}for(let y of mt)l(y*17,125,80,33,28,29,16039012,O),o(y*29,178,82,40,12,12,mo,O),o(y*19,113,95,14,6,4,Or);l(0,156,80,25,53,21,s,O),l(0,139,98,36,16,17,5976614),l(0,105,80,49,13,26,mo,O)}else if(t===2){l(0,215,-3,194,19,159,r),l(0,222,-5,154,35,112,r),c([[-94,209],[0,193],[96,209],[0,253]],69,23,1516856);for(let y of mt){g([y*95,209,84],[0,251,84],5,gt),c([[y*72,211],[y*106,228],[y*98,266],[y*57,225]],28,37,r);for(let d=0;d<5;d++){let _=-53-d*12,M=218+d*11;y<0&&o(_,M,-7,24,22,19,d%2?ql:i)}o(y*54,142,73,10,19,5,gt,O)}h(0,223,87,13,s);for(let y=0;y<6;y++)l(0,150-y*8,76+y*14,51-7*y,34-y*3,30,a),o(0,167-y*9,86+y*14,7,5,16,s,O);o(0,99,154,10,14,14,Or,O);for(let y of mt)g([y*21,147,94],[y*6,111,155],2.3,gt)}else if(t===3){for(let y of mt){let d=(_,M,b)=>c(_.map(([S,E])=>[y*S,E]),M,10,b,O);d([[4,151],[12,195],[99,233],[87,185],[49,157]],80,s),d([[11,155],[16,190],[91,224],[81,190],[44,164]],87,ql),d([[10,150],[55,162],[84,143],[58,109],[23,115]],79,gt),d([[17,145],[54,157],[76,142],[55,115],[26,121]],85,1281932),d([[17,154],[30,170],[69,181],[55,158],[33,152]],94,Mt);for(let _=0;_<3;_++){let M=56+_*11,b=201-_*9;h(y*M,b,96,5,jl),h(y*(62-_*14),133,92,5,Fr)}g([y*6,175,90],[y*33,212,85],2,gt),h(y*33,212,87,6,gt)}h(0,158,98,12,gt)}else if(t===4){l(0,164,-27,176,148,115,i,0,24),l(0,235,-25,126,35,106,i);for(let d=0;d<5;d++){l(0,225-d*20,-61-d*8,113-d*19,27,50,r);for(let _ of mt)l(_*(84-d),210-d*24,-7,16,13,79,d%2?r:2257268)}for(let d of mt)g([d*84,207,31],[d*76,111,31],3,gt);let y=(d,_)=>[_*Math.cos(d),159+_*Math.sin(d)];for(let d=0;d<20;d++){let _=nt*d/20,M=(E,w,T)=>c([y(_-.14,63),y(_+.14,63),y(_+.09,83),y(_+.035,E)],w,10,T,O);M(d%2?106:118,66,11889707),M(d%2?99:111,74,s);let[b,S]=y(_,71);h(b,S,80,6,Fr)}for(let d=0;d<3;d++)h(0,188+12*d,77,8,gt)}else if(t===5){for(let y of mt){for(let d=0;d<5;d++)l(y*(34+d*16),222+Math.sin(d*.78)*35,5,56-d*7,37-d*3,108-d*17,(y>0?d%2:!(d%2))?mi:Xh);g([y*99,226,15],[y*102,195,16],3,gt),e.drum(y*102,182,16,12,19,gt,10,9,O),o(y*102,184,18,27,5,25,Fr,O);for(let[d,_]of[[29,195],[52,136],[26,116]])c([[d*y-13,_],[d*y,_+18],[d*y+13,_],[d*y,_-18]],78,6,Xh)}l(0,216,15,54,61,104,2499648),h(0,195,79,14,gt),o(0,218,66,92,8,15,s,O)}else if(t===6){for(let y of mt){for(let d=0;d<5;d++){let _=y*(29+12*d),M=185+10*d;c([[_-13,M-28],[_+13,M-28],[_+y*17,M+23]],70-d,13,d%2?ha:a,O),g([_,M-16,78-d],[_+y*9,M+10,78-d],2,9280689)}for(let d=0;d<4;d++)for(let _=0;_<2;_++){let M=y*(22+14*d),b=142-_*20+d*2;c([[M-11,b],[M+11,b],[M,b-24]],82-d-_*2,12,_%2?ha:a,O)}o(37*y,158,78,44,19,9,Mt),o(59*y,166,76,16,17,9,Mt),l(79*y,183,-9,23,104,88,n)}c([[-19,166],[19,166],[0,100]],91,26,10267322,O),c([[-7,158],[7,158],[0,112]],107,8,mi,O)}else{for(let y of mt){for(let d=0;d<4;d++){let _=y*(19+d*13);o(_,188+Math.sin(d*1.1)*11,75,14,8,5,s,O),o(y*(19+d*9),107+d*3,74,10,6,4,gt,O)}g([y*12,140,80],[y*13,174,80],3,s),g([y*50,188,76],[y*59,153,75],3,s),h(y*11,179,77,8,gt)}for(let[y,d,_]of[[-61,213,34],[-78,173,19],[-34,234,19]]){for(let M=0;M<6;M++){let b=nt*M/6;l(y+Math.cos(b)*_*.56,d+Math.sin(b)*_*.54,62+M,_,_*.84,_,M%2?km:13382468)}l(y,d,89,_,_,21,7805234),h(y,d+2,104,_*.28,16738400)}h(0,192,83,12,km)}})}var zr={chief:[0,"深蓝制服、金肩章，银色的额发向一侧梳起。",2635610,1120300,5400718,2696503,16168322],officer:[1,"卷起衬衫袖口，黑背带之间垂着一枚金徽。",15590089,2828858,11836293,2169896,14525296],boss:[2,"金边墨镜、短须与敞开的酒红衬衫。",3679535,1775400,7222336,2958386,13865317],insider:[3,"齐耳黑发、金耳坠和一片绯红的高领。",2170673,1381670,4605013,1578280,16758670],double:[4,"一半金边墨镜，一半银色额发。",2564921,1250085,6501443,2892597,14389604]},Om=10362935,jb=13948638,qb=16771479,Yh=2703457;function zm(e,t){let[,,i,r,a,n,s]=zr[t],{b:o,step:l,panel:c,gem:h,suit:p,hoop:f}=ls(e),x=t==="officer",g=t==="insider",v=t==="double",m=d=>t==="chief"||v&&d<0,u=d=>t==="boss"||v&&d>0,y=(d,_,M,b)=>e.beam(d,_,M,b,5,O);p({cloth:i,trim:a,lining:r,hand:s,accent:x?9859154:g?10188945:gt,shoes:Mt});for(let d of mt){let _=d*65,M=m(d)?zr.chief[4]:a,b=m(d)?Yh:i,S=x?i:m(d)?mi:u(d)?Om:7607595;if(o(d*13,50,41,26,65,16,S),c([[d*5,70],[d*18,48],[d*42,80],[d*9,94]],53,8,m(d)||x?mi:S),!x){o(d*30,23,42,36,91,11,b),c([[d*13,11],[d*47,57],[d*30,82],[d*9,49]],52,8,M),e.beam([d*13,11,57],[d*45,55,57],2,m(d)?ha:g?7168628:10309972,4);for(let E=0;E<2;E++)o(d*21,5-E*16,50,6,6,5,m(d)?gt:7890544,O)}if(m(d)){l(_,73,0,41,12,52,Yh);for(let E=0;E<3;E++)o(d*(49+10*E),79,4,5,5,47,gt,O);o(d*33,34,52,23,6,5,7637406),(d>0||v)&&(c([[d*21,53],[d*41,53],[d*39,39],[d*30,32],[d*22,39]],59,6,gt,O),h(d*31,45,64,6,qb)),o(d*29,-6,49,54,14,11,Mt),o(d*4,-6,56,11,12,7,gt,O),o(d*6,36,51,12,67,4,Mt);for(let E=0;E<2;E++)o(d*36,26,-35,4,82,6,Yh)}u(d)&&(o(d*16,57,56,9,41,6,12399696),c([[0,47],[d*12,75],[d*10,85],[0,88]],59,6,s),d===1&&c([[21,32],[30,42],[44,34]],58,5,Om),o(d*28,31,-35,28,78,8,4793137)),x&&(o(d*35,32,48,13,108,9,2565169),o(d*34,13,54,16,10,4,8480333,O),o(d*35,12,56,10,4,4,Mt),o(d*33,30,-37,16,102,7,3746105),e.beam([d*42,74,-41],[0,6,-47],6,3221553,4),y([d*30,81,56],[0,21,66],2.2,Mt),e.joint(d<0?2:3,_,66,0,()=>{l(_,22,0,41,16,55,15919313),l(_,1,1,37,30,51,s),l(_,-14,1,34,15,41,s)})),g&&(l(d*60,65,-4,51,24,66,os),e.beam([d*39,70,58],[d*52,75,33],3.4,9785426),o(d*33,30,-35,6,92,9,os),e.beam([d*46,56,-40],[0,11,-43],3,5518664))}x&&(o(0,46,50,15,61,9,2565684),o(0,71,56,22,17,12,2696755),l(0,13,66,28,36,8,Mt),h(0,15,73,13,gt,mi),l(0,-7,0,105,15,102,Mt),o(0,-7,59,23,17,7,11176025,O)),g&&(l(0,80,0,99,23,82,8919090),e.beam([-36,58,62],[14,-15,60],2,8816796,4,O)),e.joint(1,0,97,0,()=>{l(0,153,3,139,117,113,s,0,12),l(0,102,15,103,19,85,s),l(0,190,-5,150,56,128,n),l(0,222,-14,119,28,96,n),l(0,143,-47,142,88,44,n);for(let d of mt){let _=d*69,M=m(d)&&v?zr.chief[6]:s;if(v&&o(d*31,147,57,62,89,10,M),o(_,143,5,18,26,31,M),o(_,142,22,13,12,8,12746860),o(d*63,174,28,24,46,66,n),o(d*55,169,56,14,27,19,n),o(d*29,145,65,21,23,6,Mt),o(d*30,141,68,13,10,5,x?3363419:6304066),o(d*25,149,71,7,7,4,mi,Qe),o(d*28,164,65,29,5,6,n),o(d*41,128,65,12,5,5,14846056),o(d*6,114,65,12,5,6,m(d)||g?10559802:8536884),(m(d)||g)&&(o(d*40,149,69,10,6,5,n),o(d*42,152,70,7,5,4,n),o(_,127,24,12,10,8,gt,O),h(_,116,29,7,gt)),m(d)&&(l(_,169,-8,25,85,87,3157056),o(d*64,167,44,13,52,18,8749972),o(d*55,174,55,12,32,22,jb),d<0))for(let b=0;b<6;b++){let S=-60+b*12;o(S,182+Math.sin(.4*b)*31,66,14,26,19,10920364),o(S,174+Math.sin(.4*b)*32,74,14,11,11,16314076),o(S,196+Math.sin(.4*b)*28,49,15,16,37,13618385)}if(u(d)){l(d*63,178,0,27,41,111,7762051),o(d*55,174,56,14,26,14,12235690),o(d*29,151,80,55,34,16,857123),o(d*29,147,88,47,24,5,3153199,Zt),o(d*29,167,87,57,4,5,gt,O),o(d*27,133,87,44,3,4,gt,O),o(d*57,151,87,4,31,4,12287825,O),o(d*68,152,46,7,7,81,gt,O);for(let b=0;b<3;b++)o(d*(40-b*6),155-b*3,92,7,4,4,11043965);for(let b=0;b<4;b++)o(d*(30-b*7),106-b*3,61,12,12,15,n);o(d*14,119,67,27,8,7,n),o(d*22,115,67,12,7,7,n),o(d*12,191,57,46,27,21,n),o(d*9,144,68,19,7,8,Mt)}g&&(l(d*70,148,0,26,111,129,n),o(d*65,106,13,36,24,112,n),o(d*60,151,63,21,81,18,n),o(d*52,125,68,8,41,11,4665412),o(d*77,162,54,7,94,26,d<0?12071241:3420227),f(d*60,121,78,9,2,gt,9))}if((t==="chief"||v)&&(l(-19,168,-72,80,73,53,n),l(-19,168,-99,62,51,16,4405063),o(-19,165,-106,70,6,9,gt,O),l(-13,227,-1,81,27,106,n),h(-16,165,-114,10,ha)),t==="boss"||v){let d=v?0:-2;for(let _=d;_<3;_++)l(_*23,216-_*4,21,31,28,82,n),o(_*23,206-_*4,64,26,8,9,5914181);if(o(0,154,86,18,5,8,gt,O),v)for(let _=0;_<5;_++)o(0,116+_*24,94,4,11,5,gt,O)}if(x){for(let d=0;d<7;d++){let _=-62+d*20,M=204+14*Math.sin(d*.96);l(_,M,39,27,63,62,n),o(_+4,M-23,70+d*.2,21,28,10,2828601),o(_-6,M+21,65,20,7,13,os),o(_,M-39,68,9,15,7,n)}l(-13,233,14,91,26,97,n),l(-29,244,28,61,21,69,2893104),o(39,195,63,28,6,7,6505290);for(let d of mt)for(let _=0;_<3;_++)l(d*(69+_*3),202-_*21,-8-_*10,21,25,75,n)}if(g){l(0,151,-48,164,114,63,n),l(0,99,-51,168,27,60,n),o(0,192,60,115,42,18,n);for(let d=0;d<6;d++)o(-49+d*19,176+Math.sin(d*1.6)*6,67,17,26,12,n);o(-39,199,69,10,30,9,9318472),o(-16,206,67,31,6,8,6175049),o(0,115,67,24,7,5,12262460),o(-78,162,-27,14,86,86,5709880)}})}function Jh(e,t,i=0){if(e==="cipher")return Object.hasOwn(zr,t.roleKey)?t.roleKey:void 0;if(e==="avalon")return Wl[t.role]?.key}var Xl=[...Zh.map((e,t)=>"guest"+t),...Object.keys(or),...Object.keys(zr),...cs.map((e,t)=>"mask"+t)],Xb=new Set(Xl),Kh=new Map;function us(e){if(!Xb.has(e))return null;if(!Kh.has(e)){let t=za(e,i=>{or[e]?Dm(i,e):e.startsWith("guest")?Nm(i,Number(e.slice(5))):e.startsWith("mask")?Fm(i,Number(e.slice(4))):zm(i,e)});Kh.set(e,t)}return Kh.get(e)}function Hm(e){return or[e]?[.29,.102]:e==="mask2"?[-.65,.12]:e==="mask3"||e==="mask4"?[-.16,.09]:e==="guest5"?[-.54,.12]:e==="double"?[.08,.14]:e==="chief"||e==="insider"?[.21,.12]:[.29,.145]}var Mr=["赤狐","墨猫","雪鸮","灰狼","白兔","夜鸦","棕熊","浣熊","白虎","雄狮"],Bm=["新月","金狮","长喙","翠蝶","曜日","丑角","银鸮","蔷薇"],lr=[...Mr,...Bm],go=e=>Number.isInteger(e)&&e>=0&&e<lr.length;function gi(e){let t=go(e)?e:0,i=t>=Mr.length,r=i?t-Mr.length:t;return{i:t,masked:i,index:r,name:lr[t],model:(i?"mask":"guest")+r,chapter:i?2:0,x:r%(i?4:5)*100,y:Math.floor(r/(i?4:5))*(i?133.333333:100),photo:i?"cast-venice.jpg":"guests.jpg"}}function Zl(e,t){return!Number.isInteger(t)||t<0?-1:e===0&&t<Mr.length?t:e===2&&t<Bm.length?Mr.length+t:-1}var Jt=Math.PI,Gt=2*Jt,Pt=(e=0,t=0,i=0)=>new q(e,t,i),Sr=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),Ht=(e,t,i)=>e+(t-e)*i;function rt(e){return e=Sr(e),e*e*(3-2*e)}function wi(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function ai(e,t){return new qe(e).multiplyScalar(t)}var Vm=new oo,Zb=new dm(1,0),Qh=new Map,Gm=Pt(0,1,0);function $m(e,t){return Qh.has(e)||Qh.set(e,t()),Qh.get(e)}var Wm=new Nt,vo=Pt(),Yb=Pt(),Yl=new _r,Ha=new qe,Kb=new Nr,xo=new uo({vertexColors:!0,flatShading:!0,side:ti});xo.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPatina;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPatina=position;`),e.fragmentShader=`varying vec3 vPatina;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `)};var jm=new ca({vertexColors:!0,side:ti});function Rt(e){let t=[[],[]],i=[[],[]];function r(f,x,g,v,m,u,y){t[f].push(x,g,v),i[f].push(m,u,y)}function a(f,x,g,v,m,u,y,d,_=0,M=!1){let b=+!!M,S=f.attributes.position,E=f.index,w=E?E.count:S.count;typeof _=="number"?Yl.setFromAxisAngle(Gm,_):_?.isQuaternion?Yl.copy(_):Yl.setFromEuler(Kb.set(..._)),Wm.compose(vo.set(x,g,v),Yl,Yb.set(m,u,y)),Ha.set(d);for(let T=0;T<w;T++)vo.fromBufferAttribute(S,E?E.getX(T):T).applyMatrix4(Wm),r(b,vo.x,vo.y,vo.z,Ha.r,Ha.g,Ha.b)}function n(f,x,g=!1){Ha.set(x);for(let v=2;v<f.length;v++)for(let m of[f[0],f[v-1],f[v]])r(+g,...m,Ha.r,Ha.g,Ha.b)}function s(f,x,g,v,m,u,y,d=0,_=!1){a(Vm,f,x+m*.5,g,v,m,u,y,d,_)}function o(f,x,g,v,m,u,y=12,d=v,_=!1,M=0){let b=d/v,S=$m("d"+y+"_"+b,()=>new co(b,1,1,y));a(S,f,x+m/2,g,v,m,v,u,M,_)}function l(f,x,g,v,m,u,y,d=0){a(Zb,f,x,g,v,m,u,y,[.13+Math.sin(d*2)*.32,d,.14])}function c(f,x,g,v,m=!1,u=!1){let y=Pt(...f),d=Pt(...x),_=d.clone().sub(y),M=_.length();if(M<1e-4)return;let b=y.lerp(d,.5),S=new _r().setFromUnitVectors(Gm,_.normalize()),E=u?Vm:$m("beam",()=>new co(1,1,1,6));a(E,b.x,b.y,b.z,g,M,g,v,S,m)}function h(f,x,g,v,m,u,y,d,_,M=0){let b=Math.sin(M),S=Math.cos(M);function E(R,L,A){return[[-R,-L],[R,-L],[R,L],[-R,L]].map(([C,I])=>[f+.5*(C*S+I*b),A,g+.5*(I*S-C*b)])}let w=E(v,u,x),T=E(y,d,x+m);for(let R=0;R<4;R++){let L=(R+1)%4;n([w[L],w[R],T[R],T[L]],_)}n(T.slice().reverse(),_)}function p(f=!0){for(let x=0;x<2;x++){if(!t[x].length)continue;let g=new ri;g.setAttribute("position",new zt(t[x],3)),g.setAttribute("color",new zt(i[x],3)),g.computeVertexNormals();let v=new Bt(g,x?jm:xo);v.castShadow=f&&x===0,v.receiveShadow=x===0,e.add(v),t[x].length=i[x].length=0}}return{block:s,drum:o,beam:c,roof:h,stone:l,tri:n,geom:a,flush:p}}function vt(e,t=0,i=0,r=0){let a=new Zn;return e.add(a),a.position.set(t,i,r),a}var ed=new Map;function qm(e,t,i=1,r=!1){let a=gi(t).model,n=vt(e),s=vt(n),o=.00558;if(!ed.has(a)){let f=Array.from({length:6},()=>({p:[],colors:[],origin:null}));for(let x of us(a).faces){if(x.center[1]<-78)continue;let g=x.bone?.[3]||(x.center[1]<-36?x.center[0]<0?4:5:0),v=f[g];v.origin||(v.origin=x.bone?.slice(0,3)||(g>=4?[g===4?-23:23,-27,0]:[0,0,0]));let m=new qe().setRGB(...x.rgb.map(u=>u/255),xi).multiplyScalar(1.2);for(let u=2;u<x.vertices.length;u++)for(let y of[x.vertices[0],x.vertices[u-1],x.vertices[u]])v.p.push(...y.map((d,_)=>(d-v.origin[_])*o)),v.colors.push(m.r,m.g,m.b)}ed.set(a,f.map(x=>{let g=new ri;return g.setAttribute("position",new zt(x.p,3)),g.setAttribute("color",new zt(x.colors,3)),g.computeVertexNormals(),g.userData.player=!0,{g,origin:(x.origin||[0,0,0]).map(v=>v*o)}}))}let l=xo.clone(),c={value:1},h={value:r?1:0};l.onBeforeCompile=f=>{xo.onBeforeCompile(f),f.uniforms.matte=c,f.uniforms.harbourRim=h,f.fragmentShader=`uniform float harbourRim;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.-clamp(abs(normal.z),0.,1.),2.);
      float shade=1.-smoothstep(.06,.48,dot(outgoingLight,vec3(.26,.64,.10)));
      outgoingLight+=harbourRim*shade*vec3(.019,.047,.094)*(.15+edge*1.18);
      #include <opaque_fragment>`),f.fragmentShader=`uniform float matte;
`+f.fragmentShader.replace("#include <dithering_fragment>",`
      if(matte<.999&&fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>matte)discard;
      #include <dithering_fragment>`)};let p=ed.get(a).map(({g:f,origin:x})=>{let g=new Bt(f,l);return g.position.set(...x),g.position.y+=.432,g.castShadow=g.receiveShadow=!0,s.add(g),g});return n.scale.setScalar(i),l.userData.matte=c,{root:n,body:s,fade:f=>{c.value=f},head:p[1],left:p[2],right:p[3],footA:p[4],footB:p[5]}}function id(e=!1){let t=new Uint8Array(65536),i=e?[[0,1],[.48,.84],[.86,.26],[1,0]]:[[0,1],[.13,.76],[.38,.21],[.74,.043],[1,0]];for(let a=0;a<128;a++)for(let n=0;n<128;n++){let s=Math.min(1,Math.hypot(n-63.5,a-63.5)/64),o=(n+128*a)*4,l=Math.max(1,i.findIndex(p=>p[0]>=s)),c=i[l-1],h=i[l];t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(255*Ht(c[1],h[1],(s-c[0])/(h[0]-c[0])))}let r=new lm(t,128,128);return r.magFilter=r.minFilter=nr,r.needsUpdate=!0,r}var hs,td,Xm=new Fa;function Qt(e,t,i,r,a,n,s=.6){hs||(hs=id());let o=new om(new Oh({map:hs,color:n,transparent:!0,blending:sr,depthWrite:!1,opacity:s,fog:!1}));return o.position.set(t,i,r),o.scale.set(a,a,1),e.add(o),o}function $i(e,t,i,r,a,n,s,o=.54,l=!1){hs||(hs=id()),td||(td=id(!0));let c=new ca({map:l?td:hs,color:s,transparent:!0,blending:l?Da:sr,depthWrite:!1,opacity:o}),h=new Bt(Xm,c);return h.rotation.x=-Jt/2,h.scale.set(a,n,1),h.position.set(t,i,r),e.add(h),h}function Ba(e,t,i,r,a,n=.6,s=16761968,o=!0){let l=n;o&&(t.drum(i,r,a,.18*l,.18*l,3747640,6,.13*l),t.drum(i,r+.16*l,a,.064*l,1.16*l,4665913,6),r+=l*1.27),t.block(i,r,a,l*.3,.09*l,l*.3,4992032),t.block(i,r+.09*l,a,l*.22,.36*l,l*.22,s,0,!0);for(let h of[-1,1])t.block(i+.12*l*h,r+.04*l,a+.09*l,.025*l,.41*l,.03*l,6829354);return t.roof(i,r+.45*l,a,.39*l,.18*l,.39*l,.09*l,.09*l,11037490),t.drum(i,r+.59*l,a,.031*l,.09*l,16760158,6),Qt(e,i,r+.24*l,a+.14*l,2.3*l,s,.84)}function ds(e,t,i,r,a=-.63,n=-11,s=!1,o=!1){let l=o,c=l?125:70,h=new Fa(110,c,8,14);h.rotateX(-Jt*.5);let p={time:{value:0},storm:{value:s?1:0},deep:{value:l?1:0},poolMoon:{value:new It},flash:{value:0},dark:{value:new qe(t)},foam:{value:new qe(i)},spec:{value:new qe(r)}},f=new Pi({transparent:!0,depthWrite:!0,uniforms:p,vertexShader:`
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,fragmentShader:`
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${Rm}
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
  `}),x=new Bt(h,f);return x.position.set(0,a,l?-4.2:n+35),x.renderOrder=-1,e.add(x),(g,v=0,m=null)=>{p.time.value=g,p.flash.value=v;let u=l&&m?Am(m.eye,m.w,m.h,m.header,a,m.shot):null;p.poolMoon.value.set(u?.x||0,u?.z||0,u?.r||1,u?.energy||0)}}function rd(e,t,i,r,a,n=.9,s=.42,o=1){let l=new Fa(n,s,9,3);l.translate(n*.5,-s*.5,0);let c=new Bt(l,new uo({color:a,side:ti}));e.add(c),c.position.set(t,i,r),c.scale.x=o;let h=l.attributes.position,p=h.array.slice();return f=>{for(let x=0;x<h.count;x++){let g=p[x*3],v=g/n;h.setY(x,p[x*3+1]+v*.063*Math.sin(4*v+f*1.85)),h.setZ(x,.128*v*Math.cos(6*v+f*2.32+g+r))}h.needsUpdate=!0}}function fs(e,t,i,r,a,n,s,o,l=15){for(let c=0;c<l;c++){let h=c*Jt/l,p=(c+1)*Jt/l,f=(m,u,y)=>[t+Math.cos(m)*u,i+Math.sin(m)*u,r+y*s/2],x=f(p,a+n,1),g=f(h,a+n,1),v=ai(o,.84+c*17%5*.047);e.tri([f(h,a,1),g,x,f(p,a,1)],v),e.tri([f(h,a,-1),f(h,a,1),f(p,a,1),f(p,a,-1)],v),e.tri([g,f(h,a+n,-1),f(p,a+n,-1),x],v)}}function ad(e){e.traverse(t=>{!t.isMesh&&!t.isSprite&&!t.isLineSegments||(!t.isSprite&&t.geometry!==Xm&&!t.geometry.userData.player&&t.geometry.dispose(),t.material!==xo&&t.material!==jm&&t.material.dispose())}),e.removeFromParent()}function nd(){let e=null;return function(i,r,a,n,s,o){if(r&&a){(!e||e.target!==a||e.exit!=null)&&(e={target:a,start:i,power:0});let l=i-e.start,c=s?1.92:3.03,h=s?.11:.34,p=n?1:rt((l-h)/.47),f=n?1:rt((l-h*.45)/.38)*(1-rt((l-c)/.73));e.power=f,e.front=p,e.height=o}else e&&(e.exit==null&&(e.exit=i,e.strength=e.power),e.power=e.strength*(1-rt((i-e.exit)/.31)),e.power<.001&&(e=null));return!e||e.power<=0?null:{point:e.target,power:e.power,front:e.front,fixed:s,height:e.height}}}var Zm=`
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
`;function Jb(e,t,i,r){let a=t.point.clone().project(e),n=t.point.clone().add(Pt(0,t.height||2.15,0)).project(e),s=(a.x+1)*i/2,o=(1-a.y)*r/2,l=(n.x-a.x)*i*.5,c=Math.max(8,(n.y-a.y)*r*.5),h=Math.max(6,c*.54),p=t.fixed?Math.max(0,o-h*3.8):0,f=p+(o-p)*t.front;return{x:s,y:o,r:h,origin:p,height:f,topX:s+l*(o-p)/c,frontX:s+l*(o-f)/c,midX:s+l*.5,midY:o-c*.5}}function Ym(e,t,i,r,a){if(!i?.power)return;let{x:n,y:s,r:o,origin:l,height:c,topX:h,frontX:p,midX:f,midY:x}=Jb(t,i,r,a),g=i.power;e.save(),e.setTransform(1,0,0,1,0,0),e.scale(1,1.22);let v=e.createRadialGradient(f,x/1.22,o*.31,f,x/1.22,o*1.43);v.addColorStop(0,"rgba(20,22,37,0)"),v.addColorStop(.5,"rgba(20,22,37,.09)"),v.addColorStop(1,"rgba(3,8,24,.69)"),e.globalAlpha=g,e.fillStyle=v,e.fillRect(0,0,r,a/1.22),e.setTransform(1,0,0,1,0,0);let m=e.createLinearGradient(0,l,0,Math.max(l+1,c));m.addColorStop(0,i.fixed?"rgba(255,242,201,0)":"rgba(255,242,201,.43)"),i.fixed&&m.addColorStop(.42,"rgba(255,242,201,.17)"),m.addColorStop(1,"rgba(255,224,159,.024)"),e.globalAlpha=g,e.fillStyle=m,e.beginPath();let u=(.17+.73*i.front)*o;e.moveTo(h-.17*o,l),e.lineTo(h+.17*o,l),e.lineTo(p+u,c),e.lineTo(p-u,c),e.closePath(),e.fill(),e.globalAlpha=g*(i.fixed?1:i.front),e.beginPath(),e.ellipse(n,s,o,.31*o,0,0,2*Math.PI),e.fillStyle="rgba(255,221,142,.31)",e.fill(),e.restore()}function Km(e){let t=new Ol(2,2,sa),i=new oa(2,2,{depthTexture:t,depthBuffer:!0});i.texture.colorSpace=xi;let r=new kl,a=new as(-1,1,1,-1,0,1),n={shaft:{value:new It},worldFromClip:{value:new Nt},fixedSpot:{value:0},groundY:{value:0},depthTerms:{value:new It},tex:{value:i.texture},depth:{value:t},metre:{value:new ot(.05,.05)},flash:{value:0},shade:{value:0},phase:{value:0},focusAmount:{value:0},sun:{value:new ot(.78,.9)}},s=new Pi({depthWrite:!1,depthTest:!1,uniforms:n,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,depth;uniform vec4 depthTerms;varying vec2 v;uniform vec2 metre,sun;uniform float shade,phase,focusAmount,flash;
    ${Zm}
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
    }`}),o=new Bt(new Fa(2,2),s);o.frustumCulled=!1,r.add(o);function l(c,h,p,f,x,g,v=0){n.flash.value=v,n.focusAmount.value=g||0,x?(n.fixedSpot.value=x.fixed?1:0,n.groundY.value=x.point.y,n.worldFromClip.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),n.shaft.value.set(x.point.x,x.point.z,x.power,x.front)):n.shaft.value.set(0,0,0,0);let m=e.domElement;(m.width!==i.width||m.height!==i.height)&&i.setSize(m.width,m.height);let u=h.projectionMatrix.elements;n.depthTerms.value.set(u[10],u[14],u[11],u[15]),n.metre.value.set(h.zoom/(h.right-h.left),h.zoom/(h.top-h.bottom)),n.shade.value=p,n.phase.value=f,n.sun.value.set(p===0?.26:.65,.86),e.setRenderTarget(i),e.render(c,h),e.setRenderTarget(null),e.render(r,a)}return l.dispose=()=>{i.dispose(),s.dispose(),o.geometry.dispose()},l}var _o=e=>Math.max(0,Math.min(1,e)),sd=Uint8Array.from({length:1025},(e,t)=>Math.round(255*Math.pow(t/1024,1/2.23)));function Jm(e,t,i){return 255<<24|sd[Math.floor(1024*_o(i))]<<16|sd[Math.floor(1024*_o(t))]<<8|sd[Math.floor(1024*_o(e))]}var Qb=[["#232542","#ce8a74","#234655"],["#071d36","#24696e","#052e42"],["#050b1c","#15304f","#193955"]];function Qm(e){let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0}),i,r,a,n,s,o,l,c=new Nt,h=new Nt,p=new lo,f=new ht,x=new q,g=new q,v=new q,m=1,u,y,d={domElement:e,shadowMap:{},setClearColor(){},setPixelRatio(A){m=A},setSize(A,C){let I=Math.min(m,847/Math.max(A,C),Math.sqrt(34e4/(A*C)));i=Math.max(1,Math.round(A*I)),r=Math.max(1,Math.round(C*I)),e.width!==i&&(e.width=i),e.height!==r&&(e.height=r),a=new Float32Array(i*r),o=new Uint8Array(i*r),u=null}},_=new Float32Array(9);function M(A,C,I){let P=A[0],k=A[1],N=A[3],H=A[4],V=A[6],j=A[7],Q=Math.max(0,Math.ceil(Math.min(P,N,V))),fe=Math.min(i-1,Math.floor(Math.max(P,N,V))),he=Math.max(0,Math.ceil(Math.min(k,H,j))),X=Math.min(r-1,Math.floor(Math.max(k,H,j)));if(Q>fe||he>X)return;let se=N-P,te=H-k,re=V-P,Z=j-k,ie=se*Z-te*re;if(Math.abs(ie)<.005)return;let ve=Z/ie,F=-re/ie,Ve=-te/ie,Ke=se/ie,Ze=A[2],ke=A[5]-Ze,be=A[8]-Ze;for(let Ee=he;Ee<=X;Ee++){let Fe=(Q-P)*ve+(Ee-k)*F,xt=(Q-P)*Ve+(Ee-k)*Ke,wt=Ee*i+Q;for(let ft=Q;ft<=fe;ft++,Fe+=ve,xt+=Ve,wt++){if(Fe<-2e-4||xt<-2e-4||Fe+xt>1.0002)continue;let z=Ze+Fe*ke+xt*be;z>a[wt]||z<-1||(a[wt]=z,n[wt]=C,o[wt]=I)}}}function b(A,C){let I=A.material,P=A.geometry,k=I.uniforms;if(!I.visible||I.opacity===0||A.isSprite||k?.slope||k?.power||I.map||A.frustumCulled&&!p.intersectsObject(A))return;let N=k?.foam;N&&(l=k?.poolMoon?.value);let H=P.attributes.position.array,V=P.attributes.normal?.array,j=P.attributes.color?.array;if(!j&&!N)return;let Q=f.getNormalMatrix(A.matrixWorld).elements,fe=h.multiplyMatrices(c,A.matrixWorld).elements,he=P.index?.array,X=Math.min(P.drawRange.count,he?he.length:H.length/3),se=I.isMeshBasicMaterial;for(let te=0;te<X;te+=3){let re=he?he[te]*3:te*3,Z=!0;for(let be=0;be<3;be++){let Ee=he?he[te+be]*3:re+be*3,Fe=H[Ee],xt=H[Ee+1],wt=H[Ee+2],ft=Fe*fe[3]+xt*fe[7]+wt*fe[11]+fe[15];if(ft<.015){Z=!1;break}_[be*3]=(1+(fe[0]*Fe+fe[4]*xt+fe[8]*wt+fe[12])/ft)*i*.5,_[be*3+1]=(1-(fe[1]*Fe+fe[5]*xt+fe[9]*wt+fe[13])/ft)*r*.5,_[be*3+2]=(fe[2]*Fe+fe[6]*xt+fe[10]*wt+fe[14])/ft}if(!Z)continue;if(N){M(_,C===0?4285026585:C===1?4283646227:4282855964,1);continue}if(_[0]<0&&_[3]<0&&_[6]<0||_[0]>i&&_[3]>i&&_[6]>i)continue;let ie=V[re],ve=V[re+1],F=V[re+2],Ve=ie*Q[0]+ve*Q[3]+F*Q[6],Ke=ie*Q[1]+ve*Q[4]+F*Q[7],Ze=ie*Q[2]+ve*Q[5]+F*Q[8],ke=se?1:.485+.49*Math.max(0,(-.55*Ve+.77*Ke+.31*Ze)/Math.max(1e-4,Math.hypot(Ve,Ke,Ze)));M(_,Jm(j[re]*ke+.01,j[re+1]*ke+.012,j[re+2]*ke+.026),0)}}function S(A,C){if(!A.isSprite&&!A.material?.map||(A.getWorldPosition(v),g.copy(v).project(C),Math.abs(g.x)>1.05||Math.abs(g.y)>1.05||g.z>1||g.z<-1))return;let I=(g.x+1)*i/2,P=(1-g.y)*r/2,k=A.material.opacity;if(k<.016||A.isSprite&&g.z>a[Math.floor(P)*i+Math.floor(I)]+.009)return;let N=v.clone().add(x).project(C),V=Math.hypot(N.x-g.x,(N.y-g.y)*r/i)*i*.5*A.scale.x*.5;if(V<.3||V>i)return;let j=A.material.blending===sr,Q="#"+A.material.color.getHexString();t.save(),t.translate(I,P),t.scale(1,A.isSprite?1:.54),t.globalCompositeOperation=j?"lighter":"multiply",t.globalAlpha=_o(k*(j?.38:.72));let fe=t.createRadialGradient(0,0,0,0,0,V);fe.addColorStop(0,Q),fe.addColorStop(.34,Q+"55"),fe.addColorStop(1,Q+"00"),t.fillStyle=fe,t.fillRect(-V,-V,V*2,V*2),t.restore()}function E(A){let C=(he,X)=>{let se=g.set(he,-.54,X).applyMatrix4(c);return{x:(se.x+1)*i/2,y:(1-se.y)*r/2}};if(!l||l.w<.03)return;let I=C(l.x,l.y),P=C(l.x+l.z,l.y),k=C(l.x,l.y+l.z/.81),N=P.x-I.x,H=P.y-I.y,V=k.x-I.x,j=k.y-I.y,Q=N*j-H*V;if(Math.abs(Q)<1)return;let fe=Math.ceil(Math.max(Math.hypot(N,H),Math.hypot(V,j))*1.5);for(let he=Math.max(0,Math.floor(I.y-fe));he<Math.min(r,I.y+fe);he++){let X=.093*Math.sin(he*.65+1.65*A);for(let se=Math.max(0,Math.floor(I.x-fe));se<Math.min(i,I.x+fe);se++){let te=he*i+se;if(!o[te])continue;let re=se-I.x,Z=he-I.y,ie=(re*j-Z*V)/Q+X,ve=(Z*N-re*H)/Q;if(ie*ie+ve*ve<1){let F=(.59+.32*Math.sin(he*1.75+A))*l.w;n[te]=Jm(F*(.37+X-ve*.092),F*(.62+.81*X),F*(.57+.53*X))}}}}function w(A){if(!A.isLineSegments||!A.material.opacity)return;let C=A.geometry.attributes.position,I=h.multiplyMatrices(c,A.matrixWorld).elements,P=C.count<200;t.save(),t.globalAlpha=A.material.opacity*(P?.86:.41),t.strokeStyle=P?"#deebff":"#85aadb",t.lineWidth=P?1.42:.84,t.beginPath();for(let k=0;k<C.count;k+=P?2:4){let N=H=>{let V=C.getX(H),j=C.getY(H),Q=C.getZ(H),fe=V*I[3]+j*I[7]+Q*I[11]+I[15];if(fe<=0)return!1;let he=(1+(I[0]*V+I[4]*j+I[8]*Q+I[12])/fe)*i*.5,X=(1-(I[1]*V+I[5]*j+I[9]*Q+I[13])/fe)*r*.5;if(H===k){if(he<0||X<0||he>=i||X>=r||(V*I[2]+j*I[6]+Q*I[10]+I[14])/fe>a[Math.floor(X)*i+Math.floor(he)])return!1;t.moveTo(he,X)}else t.lineTo(he,X);return!0};N(k)&&N(k+1)}t.stroke(),t.restore()}function T(A){let C=A.material?.uniforms,I=A.geometry?.parameters;if(!A.isMesh||!C?.power||!I?.radiusBottom||C.power.value<.015)return;let P=(se,te)=>{let re=g.set(0,se,0).applyMatrix4(A.matrixWorld),Z=re.clone().applyMatrix4(c),ie=re.addScaledVector(x,te).applyMatrix4(c);return{x:(1+Z.x)*i*.5,y:(1-Z.y)*r*.5,r:Math.max(1,Math.abs(ie.x-Z.x)*i*.5)}},k=P(.5,I.radiusTop),N=P(-.5,I.radiusBottom),H=N.x-k.x,V=N.y-k.y,j=Math.hypot(H,V);if(j<2)return;let Q=-V/j,fe=H/j,he=I.radiusBottom<1?"156,211,255":"255,211,136",X=t.createLinearGradient(k.x,k.y,N.x,N.y);X.addColorStop(0,"rgba("+he+",.82)"),X.addColorStop(.84,"rgba("+he+",.24)"),X.addColorStop(1,"rgba("+he+",.08)"),t.save(),t.globalAlpha=_o(C.power.value),t.globalCompositeOperation="lighter",t.fillStyle=X,t.beginPath(),t.moveTo(k.x+Q*k.r,k.y+fe*k.r),t.lineTo(N.x+Q*N.r,N.y+fe*N.r),t.lineTo(N.x-Q*N.r,N.y-fe*N.r),t.lineTo(k.x-Q*k.r,k.y-fe*k.r),t.closePath(),t.fill(),t.restore()}function R(A,C,I,P,k,N,H=0){if(!u||y!==I){let V=t.createLinearGradient(0,0,0,r);Qb[I].forEach((j,Q)=>V.addColorStop(Q*.445,j)),t.fillStyle=V,t.fillRect(0,0,i,r),s=t.getImageData(0,0,i,r),n=new Uint32Array(s.data.buffer),u=n.slice(),y=I}n.set(u),a.fill(2),o.fill(0),A.updateMatrixWorld(!0),c.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),p.setFromProjectionMatrix(c),x.setFromMatrixColumn(C.matrixWorld,0).normalize(),A.traverseVisible(V=>{V.isMesh&&b(V,I)});for(let V=1;V<r;V+=2){let j=1.7*P+V*.411;for(let Q=Math.abs(Math.floor(Math.sin(j)*34));Q<i;Q+=61){let fe=V*i+Q;o[fe]&&(n[fe]=4287788368),o[fe+1]&&(n[fe+1]=4287788368)}}I===1&&E(P),t.putImageData(s,0,0),A.traverseVisible(V=>{(V.isMesh||V.isSprite)&&S(V,C)}),I===2&&(A.traverseVisible(T),A.traverseVisible(w),H>0&&(t.fillStyle="rgba(115,167,245,"+H*.29+")",t.fillRect(0,0,i,r))),Ym(t,C,k,i,r)}function L(...A){t.save();try{t.setTransform(1,0,0,1,0,0),R(...A)}finally{t.restore()}}return[d,L]}function un(e,t=""){if(!e?.seats||e.phase==="settlement")return[];let i=e.seats,r=e.duel,a=[];for(let n=0;n<i.length;n++){let s=i[n];if(s.out||!s.id)continue;let o=r?.from===s.id,l=o?r.to:s.markId;if(!l||l===s.id)continue;let c=i.findIndex(x=>x.id===l&&!x.out);if(c<0)continue;let h=t===s.id,p=t===l,f=o?Kl(n+1,c+1):n+1+" 号指向 "+(c+1)+" 号";a.push({from:n+1,to:c+1,live:o,mine:h,incoming:p,label:f,priority:o?0:h?1:p?2:s.id===e.actorId?3:4})}return a.sort((n,s)=>n.priority-s.priority||n.from-s.from)}var yo=e=>"向 "+e+" 号开枪",Kl=(e,t)=>e+" 号"+yo(t);function e0(e,t,i,r){if(!["take","aim","fire"].includes(i)||!e?.seats)return null;let a=e.seats.findIndex(h=>h.id===t&&!h.out)+1,n=e.seats.findIndex(h=>h.id===r&&!h.out)+1;if(!a||!n||a===n)return null;let s=un(e,t).find(h=>h.mine)?.to||0,o=s===n,l=i==="fire",c=l?"开枪":i==="take"?"拿牌并指向":o?"保持指向":"改指";return{from:a,to:n,before:s,verb:c,caption:l?"开枪目标":i==="take"?"即将指向":o?"保持原指向":"即将改指",confirm:l?yo(n):c+" "+n+" 号",text:a+" 号 → "+n+" 号"}}function Jl(e){return!Array.isArray(e)||e.length!==3||!e.every(t=>["loyal","crooked","chief","boss"].includes(t))?"":e.includes("boss")?e.includes("chief")?"":"blocked":e.includes("chief")||e.filter(t=>t==="loyal").length>=2?"clear":"blocked"}var t0=["avalon","undercover","cipher"];function eM(e,t){let i=t?3.78:5.25,r=t?3.38:5.84,a=t?2.34:3.46,n=[{x:-i,z:-2.39},{x:i,z:-2.42}],s=(h,p)=>[{x:-h,z:p+.05},{x:h,z:p+.17}],o=(h,p,f=.4)=>[{x:-h,z:p+.08},{x:0,z:p+f},{x:h,z:p+.05}],l=t?8.13:7.39;return{5:[...o(r*.83,1.86,1.26),...s(a,l-.45)],6:[...n,...s(r*.81,2.39),...s(a,l-.48)],7:[...n,...o(r,2.52,-1.21),...s(a,l-.34)],8:[...n,...o(r,1.44,.49),...o(r*.82,l-.42,.58)],9:[...n,...s(a,1.02),...o(r,4.15,.13),...s(a,l)],10:[...n,...o(r,1.25,.39),...s(t?1.78:2.93,4.39),...o(r,l,.33)]}[e]}function tM(e,t,i){let r=Math.ceil(e/2),a=e-r;return Array.from({length:e},(n,s)=>{let o=s<r?-1:1,l=s<r?s:e-1-s,c=o<0?r:a,h=c===1?3:c===2?[-.04,5.22][l]:c===3?[-.87,2.94,6.63][l]:[-1.66,1.29,4.35,7.28][l];return{x:o*((t?i===1?2.36:2.85:i===1?3.64:4.63)+(i===1?l%2?.28:-.25:-.24*Math.sin(l*2.12))),z:h*(t?1.128:1.037),side:o}})}function i0(e,t,i){return e===0?eM(t,i):tM(t,i,e)}function r0(e,t){let i=e>=4?t?1.24:1.57:t?1.5:1.65;return Array.from({length:e},(r,a)=>{let n=a-(e-1)*.5;return{x:n*i,z:-2.55+Math.abs(n)*(e>=4?.21:.12)}})}var od=(e,t)=>(e.z<0?2:1)*e.x-(t.z<0?2:1)*t.x,ld=e=>e<0?.165+Math.min(3.4,-e)*.074:.154,a0=(e,t,i)=>i?t>8?.89:.965:e===0?1.12:1.019;function n0(e,t){let i=t<670,r=e/t<.815;return e/t>=.815&&e/t<1.22?Math.min(e/18,t/19.85):Math.min(e/(r?10.15:19.8),t/(r?i?25.3:23.35:i?21.3:20.1))}function Ql(e,t=""){let i=e.game,r=e.settings.gameType,a=t0.indexOf(r),n=i?e.players.length:e.capacity,s=b=>b?e.players.findIndex(S=>S.id===b):-1,o=i?.phase||"waiting",l=b=>i?.seats?.[b],c=o==="speech"||o==="speaking"||o==="discussion",h=c?(i.spokenNumbers||i.speechNumbers||[]).map(b=>b-1):[],p=a===0&&["speech","vote","vote_result","mission","mission_result"].includes(o)?(i.selectedIds||[]).map(s).filter(b=>b>=0):[],f=o==="round_result"||o==="settlement",g=(a===1&&i?i.eliminated||[]:[]).filter(b=>b.alignment==="undercover").map(b=>s(b.playerId)),v=i?c?s(i.currentSpeakerId):a===2&&o!=="brief"?s(i.keeperId||i.actorId):a===0&&o==="select"?s(i.captainId):-1:-1,m=!i&&e.players.some(b=>b.id===t&&b.isHost),u=h.slice(),y=Array.from({length:n},(b,S)=>{let E=e.players[S],w=l(S);if(!E)return{name:"空位",avatar:-1,tag:"",out:!1};let T=!!w?.out||!!i?.aliveIds&&!i.aliveIds.includes(E.id);(i?o==="brief"&&w?.locked:E.ready)&&u.push(S);let L=E.disconnected?"离线":i?T?"出局":E.id===i.captainId&&o!=="assassination"?"队长":w?.wounded?"受伤":i.nextId===E.id?"下位":o==="vote"&&i.ballot>1&&i.eligibleVoteIds?.includes(E.id)?"候选":"":E.isHost?"房主":E.bot?"桌友":E.ready?"就绪":"",A=w&&o!=="settlement"?w.face.map(C=>({chief:"探",boss:"主",loyal:"忠",crooked:"变"})[C]||""):[];return{name:E.nickname,avatar:go(E.avatar)?E.avatar:0,tag:L,out:T,me:E.id===t,remove:!!(m&&E.bot),face:A.some(Boolean)?A:[],confirmed:A.length?Jl(w.face):""}}),d=un(i).map(b=>({from:b.from-1,to:b.to-1})).sort((b,S)=>b.from-S.from),_=a===2&&i?.events?.[i.events.length-1],M=a===1&&f&&!i.lastVote?.tied?s(i.lastVote?.eliminatedId):-1;return{id:a,n,phase:o,round:i?.round||0,seq:i?.phaseSeq||0,ordered:e.settings.speechMode==="ordered"||!e.settings.speechMode&&a===1,seats:y,team:p,done:u,caught:g,focus:v,route:d,result:M,verdict:M>=0?g.includes(M)?"caught":"miss":o==="mission_result"?i.lastMission?.success?"win":"lose":"",departure:a===0&&(o==="mission"||o==="mission_result"||o==="vote_result"&&i.lastVote?.approved===!0),action:_?{no:_.number,kind:_.code,by:s(_.by)}:null,duel:o==="duel"?[s(i.duel.from),s(i.duel.to)]:null,total:i?.missionSubmittedCount&&o==="mission"?i.missionSubmittedCount:o==="vote"&&i.voteSubmittedCount||0}}function s0(e,t,i=0){let r=Array.from({length:t},(a,n)=>({id:String(n+1),nickname:n?"桌友":"本人",avatar:n?(i+n)%10:i}));return Ql({capacity:t,settings:{gameType:e},players:r})}function o0(e,t,i){return["team","vote","target"].includes(i)?(t?.players||[]).map(r=>e.players.findIndex(a=>a.id===r)).filter(r=>r>=0):[]}function ec(e){return e.verdict?e.verdict:e.departure?"ready":["speech","speaking","discussion"].includes(e.phase)?"speak":e.phase==="vote"?"ballot":e.duel?"armed":e.phase}var iM=["#ffd579","#91f0d9","#ffb180"],ps=(e,t,i)=>Math.max(t,Math.min(i,e));function c0(e,t,i){let r=null,a=1/0;for(let n of e){if(!n||!n.visible)continue;if(t>=n.left-2&&t<=n.right+2&&i>=n.top-3&&i<=n.bottom+3)return{index:n.i,label:!0};if(t<n.x||i<n.y||t>n.x+n.w||i>n.y+n.h)continue;let s=Math.abs((t-n.cx)/(n.w/2))+Math.abs((i-n.cy)/(n.h/2));s<a&&(a=s,r={index:n.i,label:!1})}return r}function l0(e,t,i,r,a,n){e.beginPath(),e.moveTo(t+n,i),e.lineTo(t+r-n,i),e.quadraticCurveTo(t+r,i,t+r,i+n),e.lineTo(t+r,i+a-n),e.quadraticCurveTo(t+r,i+a,t+r-n,i+a),e.lineTo(t+n,i+a),e.quadraticCurveTo(t,i+a,t,i+a-n),e.lineTo(t,i+n),e.quadraticCurveTo(t,i,t+n,i),e.closePath()}function u0(){let e=new Map;function t(a,n,s){let o=s+"-"+n;return e.has(o)||(e.size>280&&e.clear(),e.set(o,Math.ceil(a.measureText(n).width))),e.get(o)}function i(a,n,s,o,l,c){let{w:h,h:p,bottom:f,head:x,scale:g,zoom:v,narrow:m,id:u}=c,{foot:y,tip:d,down:_,alpha:M,close:b,hidden:S,compact:E,walk:w}=l,T=s.seats[n],R=T.avatar<0,L=ps(y.y-d.y,20,p*.6),A=f-x<315||m&&(p<700&&s.n>=7||h<368),C=b?14:A?10.5:m?11.6:h<700?11.5:13,I=Math.round(C*1.81),P=u?Math.sign(y.x-h/2):0,k=R?"":T.out?"出局":T.tag,N=!!T.face?.length,H=k==="桌友"?"":k,V=E&&!b?Math.max(25,g*1.15):A?Math.min(h*.27,84):m?Math.min(h*.27,104):Math.min(h*.16,120),j=E&&g<44&&!b,Q=j?"":Array.from(T.name||"").slice(0,m?3:5).join(""),fe=String(n+1),he=o.done||o.picked,X=j?"":T.remove?"×":[T.me?"我":"",H].filter(Boolean).join("·"),se=j||T.remove?"":he?"✓":o.eligible?"○":"",te=se?Math.ceil(C+3):0;a.font="bold "+C+"px sans-serif";let re=Math.max(42,Math.min(L*.83,106)),Z=t(a,fe,C)+t(a,X,C)+14+(X?4:0)+te;for(;Q&&t(a,Q,C)+Z>V;)Q=Array.from(Q).slice(0,-1).join("");T.me&&H&&Q.length===1&&T.name.length>1&&(Q="");let ie=Math.max(25,Z+t(a,Q,C)-(Q?0:4)),ve=ps(L*.48,15,h*.3)+4,F=y.x+P*(ve+ie*.5),Ve=F>ie/2+3&&F+ie/2<h-3,Ke=P&&!b&&v<.28&&Ve&&(A||!m||_||s.route.length||N||s.n>=7),Ze=N?10:0,ke=ie/2,be=R?y.y-L*.43:y.y+3;Ke?be=y.y-L*.41-I/2:_&&d.y>x+I+Ze+8&&(be=d.y-I-Ze-5);let Ee=(Ke?F:y.x)-ke,Fe=Math.round(ps(be,x+1,f-I-Ze-2)),xt=Math.round(ps(Ee,2,h-ie-2)),wt=M>.04&&!S&&!w&&d.y>x-9&&y.y<f+1&&y.x>8&&y.x<h-8&&(!b||Math.abs(Ee-xt)<4);return{i:n,visible:wt,left:xt,right:xt+ie,top:Fe,bottom:Fe+I+Ze,width:ie,height:I,x:y.x-re*.5,y:d.y-4,w:re,h:L+8,cx:y.x,cy:y.y-L*.5,size:C,number:fe,nick:Q,suffix:X,symbol:se,actionWidth:te,minWidth:Math.max(25,Z-4),seat:T,mark:o,alpha:M,empty:R,files:N,accent:iM[u]}}function r(a,n,s){if(!n.visible)return;let{left:o,top:l,width:c,height:h,mark:p,seat:f,size:x,accent:g}=n;a.save(),a.globalAlpha=n.alpha*(p.dim?.78:1)*(p.focus?1:1-.64*s),a.font="bold "+x+"px sans-serif",a.textBaseline="middle",a.textAlign="left";let v=(p.picked||p.focus||p.team)&&!f.out,m=p.eligible||!p.dim&&(f.me||p.done||p.candidate||p.team);l0(a,o+.5,l+.5,c-1,h-1,Math.min(7,h*.32)),a.fillStyle=v?g:f.out?"rgba(13,21,36,.82)":"rgba(8,16,32,.93)",a.fill(),a.lineWidth=p.eligible?1.55:m?1.3:.83,a.strokeStyle=v?"#ffeac5":m?g:"rgba(229,211,184,.56)",n.empty&&a.setLineDash([3,2]),a.stroke(),a.setLineDash([]);let u=l+h*.53,y=Math.round(u),d=v?"#171927":f.out?"#bac7d2":"#fffbef",_=v?"#292132":p.done?"#96f1d5":g;if(a.fillStyle=_,a.fillText(n.number,o+5,y),n.nick&&(a.fillStyle=d,a.fillText(n.nick,o+9+t(a,n.number,x),y)),n.suffix&&(a.textAlign="right",a.fillStyle=f.remove||!v&&f.confirmed==="blocked"?"#ffb29b":_,a.fillText(n.suffix,o+c-5-n.actionWidth,y)),n.symbol){let M=o+c-5-x*.5;n.symbol==="✓"?(a.textAlign="center",a.fillStyle=_,a.fillText("✓",M,y)):(a.strokeStyle=g,a.lineWidth=1.3,a.beginPath(),a.arc(M,y,x*.32,0,Math.PI*2),a.stroke())}if(n.files){a.textAlign="center",a.font="bold 9px sans-serif";let M=o+c/2,b=l+h+4;for(let S=0;S<3;S++){let E=f.face[S];a.fillStyle=E==="主"||E==="变"?"#fba88e":E?"#94edd9":"#243345",l0(a,M+(S-1)*14-6,b-5,12,11,2),a.fill(),a.fillStyle=E?"#0b1826":"#a0b6c7",a.fillText(E||"·",M+(S-1)*14,b+.5)}}a.restore()}return{block:i,draw:r}}function h0(e,t,i,r){let a=e.filter(l=>l&&!l.empty),n=[],s=(l,c)=>Math.max(0,Math.min(l.right,c.right)-Math.max(l.left,c.left))*Math.max(0,Math.min(l.bottom,c.bottom)-Math.max(l.top,c.top)),o=a.map(l=>{let c=(l.h-8)*.29+1;return{left:l.cx-c,right:l.cx+c,top:l.y+2,bottom:l.y+l.h-2}});for(let l of e){if(!l||!l.visible)continue;let c=l.bottom-l.top,h=l.cx>t/2?1:-1,p=l.y+l.h-4,f=l.y+4,x=(l.h-8)*.32+3,g,v=1/0,m=Math.max(26,Math.ceil(l.size*(l.symbol?3.2:2.25)));for(let u of[l.width,l.minWidth,Math.min(l.width,m)]){let y=x+u/2,d=[[l.left+l.width/2,l.top],[l.cx,p+3],[l.cx+h*y,l.cy-c/2],[l.cx-h*y,l.cy-c/2],[l.cx,f-c-3],[l.cx+h*y,p-c],[l.cx-h*y,p-c],[l.cx+h*y,f],[l.cx-h*y,f],[l.cx+u*.28,p+3],[l.cx-u*.28,p+3]];for(let[_,M]of d){let b=ps(Math.round(_-u*.5),2,t-u-2),S=ps(Math.round(M),Math.ceil(i+1),Math.floor(r-c-2)),E={left:b,top:S,right:b+u,bottom:S+c,width:u},w=0;for(let T of o)w+=s(E,T)*3;for(let T of n)w+=s(E,T)*2;if(w<v&&(g=E,v=w),!v)break}if(!v)break}g.width<l.width&&(l.nick="",g.width<l.minWidth&&(l.suffix="")),Object.assign(l,g),n.push({left:l.left-2,right:l.right+2,top:l.top-2,bottom:l.bottom+2})}}function rM(e){if(e<0||e>=1.39)return null;let t=rt(e/.296)*(1-rt((e-.924)/.466)),i=rt((e-.101)/.307)*(1-rt((e-.804)/.391)),r=rt((e-.301)/.59)*Math.PI*2.8;return{look:t,arm:i,bend:i*(2.261+.238*Math.sin(r-.66)),nod:t*(.049*Math.sin((e-.095)*6.4)),turn:i*(.29+.113*Math.cos(r))}}function d0(e,t,i,r){let a=rM(i-e.hello);if(!a)return;let n=e.root.position,s=t.tx-n.x+t.depth*Math.cos(t.pitch)*Math.sin(t.angle),o=t.ty-n.y-1.13+t.depth*Math.sin(t.pitch),l=t.tz-n.z+t.depth*Math.cos(t.pitch)*Math.cos(t.angle),c=Ht(t.angle,Math.atan2(s,l),t.blend),h=Ht(t.pitch,Math.atan2(o,Math.hypot(s,l)),t.blend),p=c-e.facing,x=Sr(Math.atan2(Math.sin(p),Math.cos(p)),-1.07,1.07)*a.look;if(e.body.rotation.y=x*.31,e.head.rotation.y=e.head.rotation.y*(1-a.look)+x*.69,e.head.rotation.x=Ht(e.head.rotation.x,-Sr(h*.72,.04,.51),a.look)+a.nod,e.head.rotation.z=.052*a.look,r)return;let g=e.gun||n.x>0?-1:1,v=g===1?e.right:e.left;v.rotation.z=v.rotation.z*(1-a.arm)+g*a.bend,v.rotation.y=-g*a.turn,v.rotation.x=Ht(v.rotation.x,.073,a.arm)}function f0(e,t,i,r){let a=!!r&&r[0]===e&&r[1]===t,n=!!r&&r[0]===t&&r[1]===e;return i&&(n||!a&&e>t)?null:{both:i&&!a,weight:r&&!a?.56:1}}function p0(e,t,i,r=!1){let a=t.x-e.x,n=t.y-e.y,s=Math.hypot(a,n);if(s<.25)return null;let o=a/s,l=n/s,c=r?Math.min(3.25,s*.08):Math.min(.95,s*.06),h=r?c:Math.min(i,s*.56),p=f=>({x:e.x+f*o,y:e.y+f*l});return{start:p(c),end:p(s-h),ux:o,uy:l,length:s-c-h,angle:Math.atan2(n,a),mutual:r}}function aM(e,t){let{start:i,ux:r,uy:a,length:n}=e,s=[];for(let{left:c,right:h,top:p,bottom:f}of t){let x=0,g=n;if(Math.abs(r)<1e-6){if(i.x<c||i.x>h)continue}else{let v=(c-i.x)/r,m=(h-i.x)/r;x=Math.max(x,Math.min(v,m)),g=Math.min(g,Math.max(v,m))}if(Math.abs(a)<1e-6){if(i.y<p||i.y>f)continue}else{let v=(p-i.y)/a,m=(f-i.y)/a;x=Math.max(x,Math.min(v,m)),g=Math.min(g,Math.max(v,m))}g>x&&s.push([x,g])}let o=[],l=0;for(let[c,h]of s.sort((p,f)=>p[0]-f[0]))c>l+.25&&o.push([l,c]),l=Math.max(l,h);return l<n-.25&&o.push([l,n]),o}function m0(e,t,i,r,a){if(!t||r<.015)return;let{start:n,length:s,angle:o,mutual:l}=t,c=aM(t,i);if(!c.length)return;e.save(),e.globalAlpha=r,e.translate(n.x,n.y),e.rotate(o),e.lineCap="round",e.lineJoin="round";let h=Math.min(a?4.6:5.85,s*(l?.231:.47)),p=s<38?[2.5,3.3]:a?[4,5]:[6,7];function f(x,g){e.strokeStyle=g,e.lineWidth=x,e.setLineDash(p);for(let[y,d]of c)e.lineDashOffset=y,e.beginPath(),e.moveTo(y,0),e.lineTo(d,0),e.stroke();e.setLineDash([]),e.lineDashOffset=0;let v=(y,d,_)=>{let M=Math.min(h,_*.69);M<.65||(e.beginPath(),e.moveTo(y-d*M*1.2,M*.83),e.lineTo(y,0),e.lineTo(y-d*M*1.2,-M*.83),e.stroke())},[m,u]=c[c.length-1];u===s&&v(s,1,u-m),l&&c[0][0]===0&&v(0,-1,c[0][1])}f(a?3.6:4.2,"rgba(9,17,30,.85)"),f(a?1.8:2.04,"#cdd1d6"),e.restore()}var Yi=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Hr=(e,t,i)=>Pt(e.x+(t.x-e.x)*i,0,e.z+(t.z-e.z)*i);function v0(e,t,i){let r=Math.abs(e);return t<-2.97||t>(i?9.68:8.72)?!1:t<-1.83?r<(i?4.42:6.12):t<.55?r<=2.1:r<(i?4.17:7.29)}function g0(e,t,i,r){let a=Yi(e,t),n=t.x-e.x,s=t.z-e.z;if(a<1e-4)return!1;for(let l of r){let c=Hr(e,t,Sr(((l.x-e.x)*n+(l.z-e.z)*s)/(a*a)));if(Yi(l,c)<1.075)return!1}let o=Math.ceil(a/.068);for(let l=1;l<o;l++){let c=Hr(e,t,l/o);if(!v0(c.x,c.z,i)||c.z<.64&&c.z>-1.95&&Math.abs(c.x)>1.94)return!1}return!0}function nM(e,t,i,r){if(g0(e,t,i,r))return[e,t];let a=[],n=h=>{v0(h.x,h.z,i)&&r.every(p=>Yi(p,h)>1.08)&&a.push(h)};for(let h of[-1.84,-1.22,0,1.22,1.84])for(let p of[-2.03,-1.23,.71,1.7])n(Pt(h,0,p));for(let h of r)if(!(h.z<0))for(let p=0;p<12;p++){let f=2*Math.PI*p/12;n(Pt(h.x+1.25*Math.cos(f),0,h.z+1.25*Math.sin(f)))}let s=[e,t,...a],o=new Map([[0,0]]),l=new Map,c=new Set;for(;o.size;){let h=-1,p=1/0;for(let[x,g]of o){let v=g+Yi(s[x],t);v<p&&(p=v,h=x)}if(h===1){let x=[t];for(;h!==0;)h=l.get(h),x.unshift(s[h]);return x}let f=o.get(h);o.delete(h),c.add(h);for(let x=1;x<s.length;x++){if(c.has(x))continue;let g=f+Yi(s[h],s[x])+.018;g>=(o.get(x)??1/0)||!g0(s[h],s[x],i,r)||(l.set(x,h),o.set(x,g))}}throw Error("No safe crossing")}function sM(e){let t=[e[0]];for(let n=1;n<e.length-1;n++){let s=e[n],o=Hr(s,e[n-1],.088),l=Hr(s,e[n+1],.088),c=.166;Yi(o,s)>c&&o.copy(Hr(s,o,c/Yi(s,o))),Yi(l,s)>c&&l.copy(Hr(s,l,c/Yi(s,l)));for(let h=0;h<=4;h++){let p=h/4;t.push(Hr(Hr(o,s,p),Hr(s,l,p),p))}}t.push(e[e.length-1]);let i=0,r=[0];for(let n=1;n<t.length;n++)i+=Yi(t[n-1],t[n]),r.push(i);function a(n){let s=i*Sr(n),o=1;for(;o<r.length-1&&r[o]<s;)o++;return Hr(t[o-1],t[o],(s-r[o-1])/(r[o]-r[o-1]||1))}return{sample:a,length:i}}function cd(e,t){return rt((t-e.delay)/e.duration)}function bo(e,t){return e.sample(cd(e,t))}function ud(e,t,i,r){if(i.some(o=>o.z>-.33)&&t.every(o=>e[o].z<-.33)){let o=e.map((h,p)=>t.includes(p)?i[t.indexOf(p)]:h),l=ud(o,t,t.map(h=>e[h]),r),c=Math.max(...[...l.values()].map(h=>h.duration+h.delay));return new Map([...l].map(([h,p])=>[h,{...p,delay:c-p.duration-p.delay,sample:f=>p.sample(1-f)}]))}let a=t.map((o,l)=>({i:o,start:e[o],end:i[l]}));a.sort((o,l)=>(t.length>3?Math.abs(l.end.x)-Math.abs(o.end.x):0)||Yi(o.start,o.end)-Yi(l.start,l.end));let n=new Map,s=(o,l)=>{for(let c=0;c<Math.max(o.delay+o.duration,l.delay+l.duration);c+=1/27)if(Yi(bo(o,c),bo(l,c))<1.02)return!0;return!1};for(let{i:o,start:l,end:c}of a){let h=e.map((f,x)=>n.has(x)?n.get(x).end:f).filter((f,x)=>x!==o),p=sM(nM(l,c,r,h));p.end=c,p.delay=.105*n.size,p.duration=.53+p.length*.149;for(let f of n.values()){let x=0;for(;s(p,f)&&x++<54;)p.delay+=.095}n.set(o,p)}return n}var oM=e=>Math.max(0,Math.min(1,e)),_i=(e,t,i)=>e+(t-e)*i,tc=e=>{let t=oM(e);return t*t*(3-2*t)*.35+.325*(1-Math.cos(Math.PI*t))};function x0(e,t,i,r,a,n,s,o){let l=e/t,c=t/i,h=r?.716:l>1.6?.69:.705,p=r?a?.505:.525:t<=490?.481:n===0?.536:.549,f=Math.min(.28,(r?132:85)/t),x=1-Math.min(.305,(r?a?150:168:t<=490?84:a?114:139)/t),g=Math.max(1.73,...s.map(S=>S.height)),v=Math.max(2,...s.map(S=>2*(Math.abs(S.x)+S.radius))),m=Math.max(v/(r?.804:.737),s.length===2?4.71:5.69),u=Math.max(m/l,(g+.14)/Math.min(.41,(x-f)*.69)),y=.365+g*.5,d=(f+x)*.5+(r?.084:.039),_=u*l,M=s.length===2?.085:.06,b=Math.max(6.38,_*.89,u*.62);return{w:e,h:t,ratio:l,scale:i,overhead:c,pitch:h,horizon:p,yaw:o,focusY:y,targetH:u,distance:b,screenFocus:d,shotAngle:M,top:f,bottom:x}}function dd(e,t,i=0,r=0,a=0){let n=e,s=n.overhead*Math.pow(n.targetH/n.overhead,t)/(1+a),o=1-(1-t)**1.44,l=n.distance+(45-n.distance)*(1-t)**1.7,c=_i(n.yaw,n.shotAngle,t),h=_i(n.pitch,.086,t)+.036*Math.sin(Math.PI*t),p=-2.49*o+r;return{pitch:h,angle:c,depth:l,ratio:n.ratio,height:s,blend:t*.92,tx:i,ty:n.focusY*o,tz:p,offset:_i(n.horizon,n.screenFocus,t)}}function _0(e,t,i){return{yaw:(i?.134:.172)*Math.tanh(3.15*e),tilt:.079*Math.tanh(3.45*t)}}function y0(e,t,i=!1,r=0,a=!0){let n=e.angle,s=(a?3.02:2.36)*Math.sin(t);e.tx-=s*Math.cos(n),e.tz+=s*Math.sin(n),e.height*=1+(a?i?2.25:1.22:.32)*t*t+.88*r*r;let o=e.pitch;return e.pitch+=r,e.offset-=3.45*(Math.sin(e.pitch)-Math.sin(o))/e.height,e}function hd(e,t,i,r){let a=t-e.tx,n=i-e.ty,s=r-e.tz,o=Math.cos(e.angle),l=Math.sin(e.angle),c=Math.cos(e.pitch),h=Math.sin(e.pitch),p=a*l+s*o,f=n*h+p*c,x=1-e.blend*f/e.depth,g=x*e.height;return{x:.5+(a*o-s*l)/(g*e.ratio),y:e.offset-(n*c-p*h)/g,scale:x}}function b0(e,t){let{tx:i,ty:r,tz:a,angle:n,pitch:s,offset:o,depth:l,ratio:c,height:h,blend:p}=t;e.position.set(i+Math.sin(n)*l*Math.cos(s),r+Math.sin(s)*l,a+Math.cos(n)*l*Math.cos(s)),e.lookAt(i,r,a),e.updateMatrixWorld(),e.left=-c*h*.5,e.right=-e.left,e.top=h*.5,e.bottom=-e.top;let f=.135,x=l+79,g=-p/l,v=1-p,m=1-2*o,u=v-g*f,y=v-g*x,d=-(u+y)/(x-f),_=d*f-u;e.projectionMatrix.set(2/(c*h),0,0,0,0,2/h,m*g,m*v,0,0,d,_,0,0,g,v),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function M0(e,t,i,r,a){let n=Math.max(1.5,Math.min(2.25,1.18+i*.37)),s=.17,o=()=>{for(let l=1;l<=48;l++){let c=l/48,h=s+n*c,p=dd(e,tc(c));for(let f of t){let x=r(f,h),g=a(x.z,x.x),v=hd(p,x.x,g,x.z),m=hd(p,x.x,g+f.height+.065,x.z),u=f.radius/(p.height*p.ratio*m.scale);if(v.y>e.bottom-.009||m.y<e.top+.02||Math.min(m.x,v.x)<.045+u||Math.max(m.x,v.x)>.955-u)return!1}}return!0};for(;s<i&&!o();)s+=.0825;return{delay:s,span:n}}function S0(e,t,i){let r=i[0],a=i[i.length-1],n=i.length===1,s=t===1,o=e.ratio<.815,l=Math.sign(r.x),c=(r.x+a.x)*.5,h=(r.z+a.z)*.5,p=-l*[.235,.619,.37][t],f=a.x-r.x,x=a.z-r.z,g=!n&&Math.abs(x)>5.39;if(!n)if(Math.abs(f)<1.35)p=-l*(o?g?.484:1.14:1.115);else{let w=Math.atan2(x*Math.sign(f),Math.abs(f));if(o&&g){let T=Math.acos(Math.min(.89,4.22/Math.hypot(f,x)));p=Math.sign(w)*T-w}else p=-Math.max(-.94,Math.min(.94,w))*(o?.51:.84)}let v=n?[.279,.206,.289][t]:o?g?.708:.4:g?.369:.283,m=s?c+l*.09:c,u=s?h-.09:h,y=Math.max(...i.map(w=>w.height)),d=s?1.126:t===0?1.21:1.177,_=(e.top+e.bottom)/2+(o?g?.013:.046:.04),M=Math.hypot(a.x-r.x,a.z-r.z),b=n?5.33:Math.max(6.35,(o&&g?2.34:1.47)*M),S={pitch:v,angle:p,depth:b,ratio:e.ratio,height:1,blend:o&&g?.44:.76,tx:m,ty:d,tz:u,offset:_},E=n?Math.max(3.62/e.ratio,4.72):Math.max(y/.419,4.65);for(let w of i)for(let T of[.09,w.height+.27])for(let R of[-1,1]){let L=Math.max(w.radius,.51),A=hd(S,w.x+L*R*Math.cos(p),T,w.z-L*R*Math.sin(p));E=Math.max(E,Math.abs(A.x-.5)/(o?.405:.383),(A.y-_)/Math.max(.128,e.bottom-_-.022),(_-A.y)/Math.max(.128,_-e.top-.018))}return S.height=E,S.ids=i.map(w=>w.i),S}function w0(e,t){let i=Math.hypot(t.tx-e.tx,t.tz-e.tz);return Math.min(.89,.39+.028*i+.145*Math.abs(e.angle-t.angle)+.16*Math.abs(Math.log(t.height/e.height)))}function fd(e,t,i){let r=Math.max(0,Math.min(1,i)),a=Math.hypot(t.tx-e.tx,t.tz-e.tz),n=4*r*(1-r)*Math.min(1,a/7.7);return{pitch:_i(e.pitch,t.pitch,r)+.115*n,angle:_i(e.angle,t.angle,r),depth:_i(e.depth,t.depth,r)+1.45*n,ratio:t.ratio,height:e.height*Math.pow(t.height/e.height,r)*(1+.169*n),blend:_i(e.blend,t.blend,r)-.13*n,tx:_i(e.tx,t.tx,r),ty:_i(e.ty,t.ty,r),tz:_i(e.tz,t.tz,r),offset:_i(e.offset,t.offset,r)}}function T0(e,t,i){let r=1-(1-i)**2.03;return{pitch:_i(e.pitch,t.pitch,i),angle:_i(e.angle,t.angle,i),depth:t.depth+(e.depth-t.depth)*(1-i)**1.53,ratio:e.ratio,height:e.height*Math.pow(t.height/e.height,i),blend:_i(e.blend,t.blend,i),tx:_i(e.tx,t.tx,r),ty:_i(e.ty,t.ty,r),tz:_i(e.tz,t.tz,r),offset:_i(e.offset,t.offset,i)}}var lM=[[1185838,7891332,16427688],[332072,479339,4700339],[133148,729414,3691380]];function cM(e,t){let i=lM[t],r={top:{value:new qe(i[0])},middle:{value:new qe(i[1])},rim:{value:new qe(i[2])},time:{value:0},storm:{value:0},slope:{value:.68},power:{value:t===0?1:t===1?0:2}},a=new Pi({side:Ii,depthWrite:!1,uniforms:r,vertexShader:`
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
      }`}),n=new Bt(new mm(61,40,22),a);return n.renderOrder=-100,e.add(n),(s,o,l=0)=>{a.uniforms.time.value=s,a.uniforms.slope.value=o,a.uniforms.storm.value=l}}function uM(e,t){let i=vt(e),r=Rt(i),a=wi(183),{block:n,roof:s,drum:o}=r,l=t===2;for(let c=0;c<3;c++){let h=(l?[-10.43,-17.95,-28.52]:[-20.53,-25.92,-35.71])[c],p=l?[1.47,4.05,7.76]:[.75,2.72,4.65],f=c===2?1449275:c?1580599:l?1451580:1388868;n(0,-4.6,h,65,4.02,3.04,1513521);for(let x=-27;x<27;){let g=.82+a()*(.745+c*.39),v=h-a()*1.24,m=(.7+a()*.82)*p[c],u=ai(f,.73+a()*.61),y=l&&c>0&&a()>.53,d=1/(1+c*.2);if(n(x,-.69,v,g,m+.63,g*.78,u),l){n(x,m-.17,v,g*1.03,.127,g*.83,3752025);let M=y?m*.29:.24+a()*.42;if(n(x,m-.05,v,g*.71,M,g*.62,u),y){n(x,m+M-.08,v,g*.45,.47,g*.36,u),o(x,m+M+.35,v,.068,.86,5067623,5,.019),o(x,m+M+1.2,v,.052,.067,16738871,6,.03,!0);for(let b of[-1,1])n(x+b*g*.296,m-.01,v+g*.316,.04,M*.91,.036,16749906,0,!0)}}else s(x,m-.09,v,g+.11,.47,g*.85,g*.53,.091,2183786),c&&a()>.51&&o(x,m+.23,v,.19,.8,2314857,6,0);let _=Math.max(1,Math.floor(m/.39));for(let M of[0,1,-1]){if(!c&&M)continue;let b=(S,E,w,T,R,L,A=!1)=>{let C=M?x+M*(g*.501+w):x+S,I=M?v+S*.78:v+g*.391+w;n(C,E,I,M?.035:T,R,M?T*.74:.038,L,0,A)};for(let S=-1;S<=1;S++){let E=S*g*.255;b(E,.03,.015,g*.18,m-.18,989486);for(let w=0;w<_;w++)a()<(l?.62:.4)||b(E,.076+w*(m-.15)/_,.045,l?.099:.133,l?.088:.172,l&&a()>.23?7978205:a()>.33?16492650:16767620,!0);y&&S&&b(E+.126*g,.06,.032,.033,m-.2,7360595)}}x+=g+.12+a()*.42}}r.flush(!1),i.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.fog=!1,c.material.isMeshBasicMaterial&&c.material.color.set(l?7508924:13411211))})}function E0(e,t,i){let r=vt(e),a=cM(r,t);return t>0&&uM(r,t),a}function A0(e){let t=vt(e.body,0,.736,.52),i=Rt(t);i.block(0,-.203,0,.856,.418,.035,16764803);for(let l of[-.348,-.18,.064,.2]){let c=l<0?.073:-.15;i.tri([[l,c,.02],[l+.07,c+.103,.023],[l+.156,c,.026]],l>0?5011022:10384462)}i.block(.327,.089,.056,.052,.035,.023,11351600);for(let l of[-1,1])i.drum(l*.429,-.247,0,.041,.506,16767889,9),i.drum(l*.429,-.192,0,.046,.034,9517097,9),i.drum(l*.429,.168,0,.046,.034,9517097,9),i.block(0,.172*l,.024,.8,.012,.013,11430972);for(let l=0;l<11;l++){let c=-.35+l*.067,h=.074*Math.sin(l*.91);i.block(c,h,.034,.042,.024,.014,8861995)}i.block(.31,.012,.03,.075,.081,.025,6505536);for(let l of[-1,1])i.block(.31+.039*l,.07,.03,.034,.074,.034,6898232);i.flush(!1);let r=vt(e.body),a=Rt(r);a.drum(0,-.165,0,.034,.63,6897706,8),a.drum(0,.22,0,.05,.041,14921045,8),a.drum(0,.34,0,.096,.116,11036990,8,.133),a.drum(0,.431,0,.124,.03,16764519,8,.166),a.flush(!1);let n=vt(r,0,.46,0),s=Rt(n);s.drum(0,0,0,.113,.122,16751650,6,.142,!0),s.drum(0,.122,0,.14,.233,16760115,6,.024,!0),s.drum(.014,.04,.074,.078,.217,16774576,6,.009,!0),s.flush(!1);let o=Qt(n,0,.17,0,1.64,16753717,.66);return t.visible=r.visible=!1,(l,c,h,p,f,x)=>{let g=h===Math.floor((p-1)*.5);if(t.visible=c>.01&&g,r.visible=c>.01&&!g&&(h===0||h===p-1),!r.visible&&!t.visible)return;let v=h<p/2?-1:1,m=g?[e.left,e.right]:[v<0?e.left:e.right];for(let u of m)u.rotation.z=Ht(u.rotation.z,g?0:v*(.65+x*.1),c),u.rotation.x=Ht(u.rotation.x,-1.32-x*.18+f*.69,c);e.head.rotation.x+=c*(.14+f*.17-x*.17),g?(t.scale.setScalar(c),t.rotation.x=-.22+.018*Math.cos(l*1.4)-f*.23,t.position.y=.64+.077*x-.194*f):(r.position.set(v*(.61+.038*x),.749+x*.06-.206*f,.34-.101*f),r.rotation.z=-v*(.195+.263*f),r.scale.setScalar(c),n.scale.y=(.91+.107*Math.cos(l*11.25+h))*(1-f),n.visible=f<.985,n.rotation.z=.109*Math.sin(l*5.53+h),o.material.opacity=(.73+.067*Math.cos(l*8.8))*(1-f))}}function hM(e,{period:t,offset:i,on:r,dusk:a,idle:n}){let s=(e+i)%t;return n+(1-n)*rt(s/a)*(1-rt((s-r)/a))}function pd(e,t){let i=vt(e),r=Rt(i),a=[],n=wi(t);function s(l,c,h,p,f,x,g,v=0,m=!1){let u=10.7+n()*12.5,y={period:u,offset:n()*u,on:u*(.57+n()*.25),dusk:.78+n()*.85,idle:m?1:.009+n()*.016,last:-1};a.push(y),r.block(l,c,h,p,f,x,g,v,!0)}function o(){r.flush(!1);let l=i.children[0].geometry.getAttribute("color"),c=l.array.slice(),h=c.length/a.length;return p=>{let f=!1;for(let x=0;x<a.length;x++){let g=a[x],v=hM(p,g);if(Math.abs(g.last-v)<.0016)continue;let m=h*x;for(let u=m;u<m+h;u+=3)l.array[u]=.0028+c[u]*v,l.array[u+1]=.0051+c[u+1]*v,l.array[u+2]=.016+c[u+2]*v;f=!0,g.last=v}f&&(l.needsUpdate=!0)}}return{add:s,finish:o}}var I0=11098935,Ti=15181137,dM=1658214,fM=2329479,pM=16755782,wr=14333829,ms=1581369,R0=[12876883,13471837,10506832,12230789,9987429,13204575,13282705];function C0(e,t,i,r,a,n,s,o,l=0){let{block:c,roof:h,drum:p}=e;c(i,r,a,n,s,n*.69,o);let f=a+n*.345;c(i,r+s-.28,a,n+.13,.11,n*.69+.1,wr),c(i,r+s-.15,a,n+.21,.18,n*.69+.23,ms),h(i,r+s,a,n+.32,.64,n*.69+.29,n*.61,.13,l%3===0?fM:8404786),c(i,r+s+.59,a,n*.65,.11,.16,Ti);let x=Math.max(2,Math.floor(n/.62)),g=n/x,v=Math.max(1,Math.floor((s-.16)/1.03));for(let m=0;m<v;m++){let u=r+.31+(s-.15)*m/v;for(let y=0;y<x;y++){let d=i-n*.5+(y+.5)*g;c(d,u,f+.018,g*.57,.62,.056,ms),(m+2*y+l)%5!==0&&(t.add(d,u+.045,f+.052,g*.4,.51,.034,(y+m)%2===0?16758619:16765828,0,m===0&&y===1),c(d,u,f+.082,.032,.61,.025,5451561)),c(d,u-.093,f+.084,g*.72,.12,.14,wr),y%2&&m===v-1&&fs(e,d,u+.46,f+.06,g*.235,.06,.1,wr,7)}}l%2&&c(i+n*.32,r+s+.12,a,.33,.73,.42,10376249)}function mM(e,t,i,r){let{block:a,drum:n,beam:s}=t,o=1.2,l=-7.78,c=(g,v,m,u)=>{n(g,v,m,u*.92,.93*u,14396787,16),n(g,v+u*.91,m,u*1.03,.13,Ti,16);let y=[[0,1],[.23,.98],[.54,.81],[.73,.55],[.89,.18]];for(let d=0;d<y.length-1;d++){let[_,M]=y[d],[b,S]=y[d+1];n(g,v+u+.06+_*u,m,M*u,(b-_)*u,2128773,16,S*u);for(let E=0;E<16;E+=2){let w=(T,R)=>[g+Math.cos(Gt*E/16)*u*R,v+u+.065+T*u,m+Math.sin(Gt*E/16)*u*R];s(w(_,M),w(b,S),.023,14987367)}}n(g,v+1.88*u,m,.175*u,.21,Ti,8,.1*u),n(g,v+1.96*u,m,.061,.39,Ti,6,.02);for(let d=0;d<12;d++){let _=d*Gt/12,M=u*.92*Math.sin(_),b=u*.92*Math.cos(_);a(g+M,v+.16,m+b,u*.16,u*.46,.042,16761449,_,!0)}};a(o,.24,l,5.2,2.63,3.25,14855538),a(o,2.79,l,5.38,.21,3.47,Ti);for(let g=-3;g<=3;g++){let v=o+g*.712;a(v,.36,l+1.65,.53,1.94,.11,2701132),i.add(v,.56,l+1.72,.287,1.38,.08,g%2?16758886:16765580,0,g===0),a(v,1.41,l+1.772,.295,.04,.02,7817290),a(v+.32,.32,l+1.87,.112,2.24,.25,16179106),fs(t,v,2.08,l+1.79,.268,.074,.28,wr,9)}c(o,2.96,l,1.6),c(o-1.99,2.91,l-.06,.777),c(o+1.92,2.91,l-.09,.769);let h=-2.66,p=-7.65;a(h,.21,p,1.51,5.42,1.59,11298129);for(let g of[-1,1])a(h+g*.69,.32,p+.79,.17,4.43,.16,wr);for(let g=0;g<4;g++)a(h,.98+g*.78,p+.8,.24,.49,.063,ms),i.add(h,.99+g*.78,p+.84,.108,.43,.024,pM,0,g===3);a(h,4.33,p,1.7,.21,1.73,wr),a(h,4.54,p,1.51,1.17,1.69,dM);for(let g of[-1,1])for(let v=-1;v<2;v++)a(h+v*.61,4.58,p+g*.79,.116,1.17,.162,wr);a(h,5.61,p,1.66,.16,1.85,wr),t.roof(h,5.77,p,2.04,1.52,2.15,.087,.087,1143413),n(h,7.26,p,.035,.44,Ti,6);let f=vt(e,h,5.5,p+.7),x=Rt(f);x.drum(0,-.58,0,.298,.115,Ti,12,.28),x.drum(0,-.48,0,.267,.39,16760152,12,.135),x.drum(0,-.65,0,.075,.12,16764261,6),x.flush(),r.push((g,v)=>f.rotation.z=Math.sin(g*9)*v*.46)}function L0(e,t,i=!1){let{block:r}=e,a=i?11569775:14199160,n=i?.42:.13,s=i?10:7;for(let o=-s;o<=s;o++){let l=o*.215,c=n+Math.cos(o*Jt/(s*2+1))*(i?.522:.33);r(l,c-.34,t,.226,.34,1.32,ai(a,o%2?.96:.89));for(let h of[-1,1])r(l,c-.09,t+h*.6,.223,.146,.225,wr),!(!i&&Math.abs(o)>5)&&(o%2||r(l,c+.053,t+h*.6,.112,.33,.097,12290907),r(l,c+.367,t+h*.6,.217,.093,.155,Ti))}}function gM(e,t){let i=vt(e,-.15,-.47,4.71),r=Rt(i);for(let a=-8;a<=8;a++){let n=Math.abs(a)/8,s=Math.sin(a*.31)*.09;r.block(s,.11*n,0+a*.201,.87-.61*n*n,.19+.18*n**4,.21,ms);for(let o of[-1,1])r.block(s+o*(.397-.298*n*n),.19+.11*n+.18*n**4,a*.201,.07,.097,.205,Ti)}r.block(0,.26,0,.62,.099,.6,10237760),r.beam([-.24,.28,-.5],[.33,1,-.5],.039,Ti),r.beam([.34,1,-.5],[.36,-.19,1],.034,I0),r.beam([.05,.24,1.58],[.18,.83,1.71],.046,Ti),r.beam([.05,.24,-1.58],[-.18,.92,-1.71],.052,Ti),Ba(i,r,0,.32,-.89,.53,16762218,!0),r.flush(),t.push(a=>{i.rotation.y=.143+Math.cos(a*.29)*.074,i.rotation.z=.044*Math.sin(a*.89),i.position.y=-.53+.046*Math.sin(a*1.43),i.position.z=4.81+.37*Math.cos(a*.41)})}function vM(e,t,i,r,a,n){let s=[14189366,2918301,10046557,3507828,9716298,2396297,13994056,5596067][n],o=vt(e,i,.124,r-.47);o.rotation.y=-a*.87;let l=Rt(o);l.block(0,.03,-.27,1.76,2.01,.56,9326903),l.block(0,.14,.04,1.54,1.71,.06,5713206),l.block(0,.49,.074,1.45,1.17,.039,16758602,0,!0);for(let f=-2;f<=2;f++)l.block(.263*f,.39,.124,.055,1.39,.079,ms);for(let f=0;f<4;f++)l.block(0,.41+.29*f,.113,1.44,.043,.07,I0);for(let f of[-1,1])l.block(f*.83,.04,.12,.117,1.97,.18,5647409);l.block(0,.18,.29,1.84,.54,.59,7026480),l.block(0,.67,.36,1.96,.11,.72,wr);for(let f=-3;f<=3;f++){let x=f%2?s:16764816;l.block(f*.296,1.91,.28,.296,.086,1.33,x,[.34,0,0]),l.block(f*.296,1.54,.89,.298,.25,.093,x),l.stone(f*.22,.87,.42,.125,.128,.13,15897385,f)}for(let f of[-1,0,1]){let x=f*.426;n%4===1?(l.block(x,.75,.51,.379,.118,.34,9521220),l.block(x,.875,.52,.334,.129,.31,15978644),l.block(x,.998,.5,.355,.09,.355,3552333)):n%4===2?(l.drum(x,.789,.417,.14,.209,10044458,6,.172),l.stone(x,.971,.4,.153,.21,.141,4626798,f),l.stone(x+.055,1.087,.415,.075,.111,.091,15716699,f)):n%4===3&&(l.block(x,.792,.411,.272,.31,.25,11826492),l.block(x,.8,.54,.055,.31,.019,16765044))}l.flush();let c=vt(o,0,1.81,.178),h=Rt(c);for(let f=0;f<9;f++)h.block(0,-.121*(f+1),0,1.51,.108,.053,f%2?9064505:5779770);for(let f of[-1,1])h.block(f*.54,-1.04,.067,.09,.97,.08,Ti);h.block(0,-.68,.08,1.54,.113,.08,15381094),h.block(0,-.69,.159,.221,.266,.06,15313987),h.block(0,-.685,.194,.071,.115,.023,4993076),h.flush(!1);let p=Qt(o,0,1.22,.39,2.6,16757592,.46);return f=>{c.scale.y=Math.max(.011,f),p.material.opacity=.44*(1-f)}}function P0(e,t,i){let r=Rt(e),a=wi(293),n=[],s=ds(e,405575,1277569,16759371,-.54,-14,!1,!0),o=t?4.77:6.74,{block:l,beam:c}=r,h=vt(e,0,.135,-1.03);h.scale.set(1,.61,.766);let p=Rt(h),f=pd(h,248),x=pd(e,895);mM(h,p,f,n);for(let v of[-1,1]){for(let y=0;y<7;y++){let d=v*(4.56+y*2.31),_=-7.44-a()*1.27;C0(p,f,d,.21,_,2.26,1.94+a()*2.82,R0[(y+(v>0?1:3))%7],y+3)}p.block(v*9,-1,-7.38,18,1.22,3.8,5388106);for(let y=0;y<23;y++)p.block(v*(.4+y*.81),-.49,-5.45,.79,.75,.31,y%2?7889240:9990753),y%3===0&&Ba(h,p,v*(.4+y*.81),.24,-5.45,.72,16757581);for(let y=0;y<10;y++){let d=v*(o+1.55+.23*Math.sin(y)),_=-4.58+y*2.19,M=2+a()*.54;C0(r,x,d,.09,_,M,1.88+a()*2.06,R0[(y+(v>0?5:2))%7],y+2)}let m=1.135,u=o+1.55;l(v*(m+u)*.5,-1.3,4.33,u-m,1.38,17.6,7689050);for(let y=0;y<36;y++){let d=-4.17+y*.495,_=v*1.23;l(_,-.36,d,.23,.54,.495,y%2?wr:12423788);for(let M=0;M<9;M++){let b=1.67+.6*M;if(b>u-.25)continue;let S=b<o-.32;l(b*v,.074,d,.598,.052,.49,ai(S?4351095:6569289,.75+.39*a())),M===0&&l(b*v,.129,d,.058,.01,.49,12682825),M===4&&y%2===0&&l(b*v,.13,d,.12,.01,.12,13474402,.78)}y%6===1&&(r.drum(_,-.81,d,.086,1.21,ms,8),r.drum(_,.31,d,.1,.083,Ti,8))}}n.push(f.finish(),x.finish()),p.flush(),L0(r,-3.82,!0),L0(r,i.length<7?2.24:1.42),gM(e,n);for(let v of[-1,1]){for(let m=0;m<4;m++){let u=v*(4.78+m*2.26);Qt(e,u,1.08,-5.52,2.9,16756810,.45)}for(let m=0;m<13;m++){let u=v*(o+.2),y=-3.2+m*1.13;r.drum(u,.12,y,.24,.34,11362120,7,.29);for(let d=0;d<5;d++)r.stone(u+(a()-.5)*.54,.54+a()*.29,y+(a()-.5)*.52,.22,.24,.18,d%2?5150310:3636572,d)}}let g=i.map(({x:v,z:m,side:u},y)=>{let d=u*(t?4.42:5.98),_=vM(e,r,d,m,u,y);$i(e,d-u*.95,.161,m,3.1,2.71,16750142,.55);let M=v-u*(t?.79:1.18),b=m-.51,S=vt(e,M,.11,b),E=Rt(S);E.drum(0,0,0,.055,1.51,4271153,6),E.beam([0,1.51,0],[-u*.41,1.51,0],.041,Ti),E.flush(!1);let w=vt(S,-u*.31,1.5,0),T=Rt(w);T.drum(0,-.623,0,.165,.082,8474928,8),T.drum(0,-.546,0,.194,.331,y%2?16760153:16750918,8,.2,!0),T.drum(0,-.212,0,.16,.055,Ti,8),T.drum(0,-.16,0,.026,.16,Ti);for(let I=0;I<3;I++)T.drum(0,-.51+I*.124,0,.202,.018,13327134,8);T.drum(0,-.695,0,.032,.098,9317422,6),T.flush();let R=Qt(w,0,-.36,.15,1.99,16756808,.42),L=$i(e,v,.155,m,3.28,3.82,16695139,.11),A=Qt(e,v,.78,m,2.72,7798753,0),C=0;return(I,P)=>{let k=P.focus===y&&P.state==="speak",N=P.gone.has(y),H=N&&P.history.includes(y),V=P.active===y&&["caught","miss"].includes(P.state),j=k?.68+.26*(1-rt(P.age/1.3)):0;C=P.still||P.snapLights?j:Ht(C,j,1-Math.exp(-(k?32:12)*P.dt));let Q=C,fe=P.subjects.length&&!P.subjects.includes(y)?rt((P.shot-.17)/.55):0;S.position.y=.11-fe*1.89,w.rotation.z=.112*Math.sin(I*1.8+1.1*y),R.material.opacity=N?.05:Math.min(1,(P.spoken.has(y)?.42:.24)+Q+.07*Math.sin(I*2+y)),R.scale.setScalar(1.5+Q*1.9),L.material.opacity=N?.09:.12+Q,A.material.opacity=k?Q*.44:0,_(H?V?rt((P.age-(P.fixed?.23:1.51))/.42):1:0)}});for(let v=0;v<19;v++){let m=v/18,u=(v+1)/18,y=E=>[(E-.5)*14,2.26+5.34*(E-.5)**2,-4.72-.2*Math.cos(E*Gt)];if(r.beam(y(m),y(u),.017,3680056),v%2!==1)continue;let[d,_,M]=y(m),b=vt(e,d,_,M),S=Rt(b);Ba(b,S,0,-.49,0,.76,16757590,!1),S.flush(!1),n.push(E=>b.rotation.z=.133*Math.sin(E*1.59+v))}return r.flush(),{floor:()=>.149,step(v,m){s(v,0,m),n.forEach(u=>u(v,m.state==="speak"?1-rt(m.age):0)),g.forEach(u=>u(v,m))}}}var ic=[6.08,26.76,52.55,75.22,96.15];function xM(e,t=!1){if(t)return{power:0,rumble:-1};let i=Math.floor(e/119),r=e-i*119,a=ic.length-1;for(;a>=0&&ic[a]>r;)a--;if(a<0)return{power:0,rumble:-1};let n=r-ic[a],s=i*ic.length+a;return{power:n>=1.37?0:rt(n/.17)*(1-rt((n-.17)/1.2))**2,age:n,event:s,rumble:n>.83&&n<1.58?s:-1}}function _M(e){let t=wi(1204),i=[0,1,2].map(r=>{let a=[],n=(h,p,f,x,g)=>{let v=[[h,p,f]];for(let m=0;m<x;m++){let u=v[v.length-1];v.push([u[0]+(t()-.5)*g+.097,u[1]-.27-.36*t(),u[2]+t()*.072]),a.push(...u,...v[v.length-1])}return v},s=n(0,8,0,16,1.22);for(let h of[4,8,11])n(...s[h],4,1.54);let o=new ri;o.setAttribute("position",new zt(a,3));let l=new Fl({color:12970751,transparent:!0,opacity:0,depthWrite:!1,blending:sr,fog:!1}),c=new zh(o,l);return c.position.set([1.73,-3.76,.06][r],.05,-9.07),e.add(c),c});return r=>{i.forEach((a,n)=>{a.visible=r.power>.01&&r.event%3===n,a.visible&&(a.material.opacity=r.power*.84*(1-rt((r.age-.23)/.35)))})}}function yM(e,t,i,r,a,n){let l=[],c=[],h=[],p=vt(e,t,r,i),f=new qe(15058069),x=new qe(a),g=new ri;for(let u=0;u<=5;u++)for(let y=0;y<=11;y++){let d=y/11,_=u/5;l.push(0,0,0);let M=y<1||y===3||y===4&&u===2?f:x;if(c.push(M.r,M.g,M.b),y&&u){let b=u*12+y,S=b-1,E=S-11-1,w=E+1;h.push(b,S,E,b,E,w)}}g.setIndex(h);let v=new zt(l,3);v.setUsage(la),g.setAttribute("position",v),g.setAttribute("color",new zt(c,3));let m=new Bt(g,new uo({side:ti,vertexColors:!0,flatShading:!0}));return m.frustumCulled=!1,p.add(m),u=>{let y=.54+.22*Math.sin(.93*u+n)+.19*Math.sin(1.85*u-.4*n);for(let d=0;d<=5;d++)for(let _=0;_<=11;_++){let M=_/11,b=d/5,S=1.47-.32*Math.sin(Math.PI*b),E=6.9*M-4.9*u+.33*b+n+.86*Math.sin(1.1*u);v.setXYZ(d*12+_,-M*(S-.079*Math.sin(E)-.04*b),-.633*b-.23*M*(.98-y)+M*.066*Math.cos(E),M*(.07+Math.sin(E)*.23+y*Math.cos(E*1.42)*.049))}v.needsUpdate=!0,g.computeVertexNormals()}}function D0(e,t,i){let r=[];for(let a of[-1,1]){let n=a*(i+1.04),s=-4.16+(a>0?.26:.05),o=a>0?2.72:2.51;t.drum(n,.14,s,.101,.29,1057075,8),t.drum(n,.41,s,.032,o-.29,11637090,7,.023),t.drum(n,o+.08,s,.063,.096,16767866,7,.039,!0),r.push(yM(e,n,s,o,a>0?14242109:13519422,a*3.66))}return a=>r.forEach(n=>n(a))}function bM(e,t){let i=wi(1326),r=t?910:1420,a=t?19:33,n=Array.from({length:r},()=>[(i()-.5)*a,i()*26-12.26,i()*13.4,8.1+3.7*i(),.082+i()*.257,i()]),s=new ri,o=new ii(new Float32Array(r*6),3).setUsage(la);s.setAttribute("position",o);let l=[];for(let p of n){let f=.11+.69*p[5];l.push(f*.31,f*.49,f*.7,f*.07,f*.11,f*.19)}s.setAttribute("color",new zt(l,3));let c=new Fl({vertexColors:!0,transparent:!0,opacity:.54,blending:sr,fog:!1,depthWrite:!1}),h=new zh(s,c);return h.frustumCulled=!1,h.renderOrder=5,e.add(h),(p,f,x)=>{if(h.visible=!f.still,!h.visible)return;let g=.24+.063*Math.sin(p*.91)+.031*Math.cos(p*.43);for(let v=0;v<r;v++){let[m,u,y,d,_]=n[v],M=(y+p*d)%13.4,b=12.64-M,S=m-g*(M-7),E=u+M*.047;o.setXYZ(v*2,S,b,E),o.setXYZ(v*2+1,S+g*_,b+_,E-.047*_)}o.needsUpdate=!0,c.opacity=(.53+x.power*.14)*(1-.34*f.shot)}}function U0(e,t){let i=bM(e,t),r=_M(e),a=null,n=-1;return(s,o)=>{a===null&&(a=s);let l=xM(s-a,o.still);return i(s,o,l),r(l),l.rumble>=0&&l.rumble!==n&&(n=l.rumble,o.onThunder?.()),l.power}}var Di=1515573,hn=3359573,ac=9978426,da=13469516;var gs=16762216,N0=12749918;function k0(e,t,i,r=1){let{beam:a,block:n}=e;for(let o of[-1,1]){let l=t+1.06*o;a([l,.27,i],[t+.31*o,3.05,i],.14,12278070,!1,!0),a([l,.27,i-.7],[t+.31*o,3.05,i-.7],.14,12278070,!1,!0),a([t-.9,.8,i],[t+.42,2.64,i],.055,hn)}n(t,3,i-.36,1.95,.18,1.46,Di),n(t-.64*r,3.18,i-.41,.61,.74,1.1,10240303),n(t-.64*r,3.37,i+.17,.37,.35,.05,16758602,0,!0);let s=(o,l=0)=>[t+r*(o*5.41-.62),3.38+o*2.4+l,i];for(let o of[0,.36])a(s(0,o),s(1,o),.071,da,!1,!0);for(let o=0;o<11;o++)a(s(o/11,o%2?.36:0),s((o+1)/11,o%2?0:.36),.046,ac);a(s(.08,.33),[t,5.6,i],.091,ac),a([t,5.6,i],s(.9,.38),.018,Di),a(s(.98,.25),[t+r*4.68,4.1,i],.018,Di),n(t+r*4.68,3.86,i,.19,.27,.16,da)}function MM(e,t){let{drum:a,block:n,beam:s}=t;a(-1.18,0,-6.23,1.7,.36,hn,14),a(-1.18,.36,-6.23,1.32,.52,7693157,12,1.22);for(let g=0;g<4;g++){let v=1.13-g*.102;a(-1.18,.88+g*.86,-6.23,v,.86,g%2?11877171:13686483,14,v-.1);let m=.91+g*.86;for(let u of[.05,1.28,-1.27]){let y=-1.18+v*Math.sin(u),d=-6.23+v*Math.cos(u);n(y,m+.18,d,.18,.45,.064,Di,u),n(y+.04*Math.sin(u),m+.23,d+.04*Math.cos(u),.095,.31,.03,gs,u,!0)}}a(-1.18,4.32,-6.23,.77,.26,Di,14,1.27),a(-1.18,4.58,-6.23,1.27,.09,14787412,14),a(-1.18,4.67,-6.23,.768,.89,15308343,16,.768,!0);for(let g=0;g<14;g++){let v=Gt*g/14,m=Gt*(g+1)/14,u=(y,d,_)=>[-1.18+_*Math.sin(y),d,-6.23+_*Math.cos(y)];s(u(v,4.88,1.13),u(m,4.88,1.13),.018,Di),s(u(v,4.64,1.13),u(v,4.88,1.13),.023,Di),g%2||s(u(v,4.68,.79),u(v,5.63,.79),.063,Di)}a(-1.18,5.55,-6.23,1.06,.16,Di,14),a(-1.18,5.71,-6.23,1.07,.82,ac,14,.16),a(-1.18,6.48,-6.23,.091,.4,da,7,.03);let o=vt(e,-1.18,5.135,-6.23),l=vt(o,0,0,.969),c=Rt(l);c.block(0,-.247,-.085,.644,.49,.335,hn),c.block(0,-.216,.094,.526,.43,.047,da),c.block(0,-.164,.13,.432,.328,.029,16775116,0,!0),c.flush(!1);let h=vt(l,0,0,.15),p=Qt(h,0,0,.017,3.83,16767124,.96),f=Pt(),x=Pt();return{source:f,halo:p,aim(g){e.worldToLocal(x.copy(g)),o.rotation.y=Math.atan2(x.x- -1.18,x.z- -6.23);let v=Math.hypot(x.x- -1.18,x.z- -6.23)-l.position.z;return l.rotation.x=Math.atan2(o.position.y-x.y,v),h.getWorldPosition(f),f}}}function md(e,t,i,r,a,n){let{block:s,roof:o,beam:l}=e;s(t,0,i,r,a,2.75,n);for(let c=-2;c<=2;c++){let h=t+c*.17*r;s(h,.09,i+1.38,.058,a*.91,.096,7943983),s(h+.03,a+.03,i+.84,.039,.47,1.35,5465210,[.53,0,0])}s(t,.24,i+1.53,r+.12,.16,.17,7816515),s(t,.15,i+1.38,r+.07,.27,.14,hn),s(t,a-.2,i,r+.05,.21,2.83,Di);for(let c=0;c<5;c++){let h=t+(c-2)*r*.19;s(h,.59,i+1.422,r*.138,a-.97,.094,Di),c%3!==0&&(s(h,.73,i+1.478,r*.094,a-1.24,.039,gs,0,!0),s(h,a*.52,i+1.517,r*.097,.082,.037,hn))}o(t,a,i,r+.31,.85,3.19,r+.29,.21,3621979),s(t,a+.81,i,r+.43,.12,.26,da);for(let c=0;c<8;c++){let h=t+r*(c-3.5)/8;l([h,a,i+1.59],[h,a+.83,i+.11],.026,hn)}s(t+.23*r,a+.39,i-.2,.36,.94,.41,6895928)}function SM(e,t,i){let r=vt(e,t,-.61,i),a=Rt(r);for(let n=-7;n<=7;n++){let s=Math.abs(n)/7,o=1.59-s**3*.89;a.block(0,0,.296*n,o,.43+.28*s,.302,Di),a.block(0,.4+.28*s,.296*n,o,.12,.304,11817520),a.block(0,.52+.28*s,.296*n,o,.07,.304,13276506)}return a.block(0,.54,0,1.23,.76,1.46,8933444),a.block(0,.87,0,1.25,.31,1.48,gs,0,!0),a.block(0,1.19,0,1.43,.17,1.71,hn),a.block(.12,1.35,-.18,.43,.45,.47,11875636),a.beam([0,.64,1.06],[0,2.3,1.06],.039,13737570),a.beam([0,2.21,1.08],[0,.79,-1.83],.014,Di),Ba(r,a,0,1.95,1.08,.44,gs,!1),a.flush(),n=>{r.rotation.y=-.46+Math.cos(n*.32)*.046,r.rotation.z=Math.sin(n*1.42)*.043,r.position.y=-.62+.049*Math.sin(n*1.84)}}function rc(e,t,i,r,a){e.block(t,i,r,a,a,a,10048306);for(let n of[-1,1])e.block(t+n*a*.41,i,r+a*.52,.081,a,.07,13079383),e.block(t,i+a*(.5+.39*n),r+a*.52,a,.089,.07,13603412);e.beam([t-a*.34,i+.07,r+a*.54],[t+a*.34,i+a-.07,r+a*.54],.071,15510883,!1,!0);for(let n=-1;n<2;n++)e.block(t+n*a*.33,i+a,r,a*.302,.023,a*.98,11892040)}function wM(e,t){let i=new co(.12,1.45,1,26,1,!0),r=new Pi({transparent:!0,depthWrite:!1,side:ti,blending:sr,uniforms:{power:{value:.35}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float power;varying vec2 st;void main(){
  float a=(.062+.33*pow(st.y,1.92))*(.88+.12*cos(st.x*6.28))*smoothstep(.0,.125,st.y);
  gl_FragColor=vec4(.99,.85,.565,a*power);
  }`}),a=new Bt(i,r),n=Pt(0,1,0);return e.add(a),(s,o)=>{let l=t.clone().sub(s);a.quaternion.setFromUnitVectors(n,l.clone().normalize()),a.scale.y=l.length(),a.position.copy(s).lerp(t,.5),r.uniforms.power.value=o,a.visible=o>.001}}function F0(e,t,i){let r=wi(901),a=Rt(e),n=ds(e,464171,2711685,16756582,-.56,-13.5,!0),s=U0(e,t),o=t?2.89:4.69,{beam:l,block:c,drum:h}=a,p=D0(e,a,o);c(0,-1,-6.8,36,1.15,4.44,1976634),c(0,.09,-6.8,36,.18,4.56,3293261);for(let _=0;_<45;_++)c(_*.8-17.6,0,-4.52,.49,.23,.18,_%2?da:Di);let f=vt(e,0,.08,-1.91);f.scale.set(1,.798,.652);let x=Rt(f),g=MM(f,x);md(x,1.96,-6.78,3.78,1.99,ac),md(x,-5.51,-6.86,4.44,2.25,6374231),md(x,10.08,-7.47,4.8,1.75,5325139),k0(x,6,-6.46,-1),k0(x,-9.36,-6.4,1);for(let _=-7;_<=7;_++){let M=_*1.77;_%3===0&&Ba(f,x,M,.28,-4.69,.81,16763494,!0),Math.abs(_)>3&&(rc(x,M,.269,-5.05,.81),_%3===0&&rc(x,M,1.08,-5.05,.71)),Qt(f,M,.72,-4.36,2.62,16742461,.29)}x.flush();let v=[];for(let _ of[-1,1]){c(_*o,-.254,3.62,2.47,.29,16.95,4074293);for(let M=0;M<47;M++){let b=-4.65+.36*M;c(_*o,.001,b,2.54,.156,.354,ai(M%2?7164512:8610134,.82+r()*.24));for(let S of[-1,1]){let E=_*o+S*1.11;c(E,.156,b,.028,.011,.041,da),M%5===1&&(h(E,-.9,b,.128,1.51,4730422,9),h(E,.44,b,.142,.097,12552791,9),h(E,.56,b,.133,.06,13146986,9))}if(M%5===1&&M<46){let S=_*(o+1.11),E=.459,w=[S,E-.26,b+.9];l([S,E,b],w,.029,N0),l(w,[S,E,b+1.8],.029,N0)}}for(let M=0;M<7;M++){let b=_*(o+1.62+r()*.45),S=1.4*M-1.45;M===3||M===4||(c(b,-.34,S,1.44,.46,1.35,7818040),rc(a,b,.13,S,.88),M===2&&rc(a,b,1.04,S,.64))}for(let M of[-3.7,3.17,9.31]){let b=_*(o+1.09);Ba(e,a,b,.21,M,.87,gs,!0),$i(e,b-_*.39,.183,M,2.83,3.74,16756553,.49)}t||v.push(SM(e,8.9*_,2.25+_*1.3))}for(let _ of[-2.79,9.37]){c(0,-.315,_,o*2,.36,1.48,5388354);let M=2*o-2.61,b=Math.round(M/.36);for(let S=0;S<b;S++)c((S-(b-1)/2)*M/b,.041,_,M/b-.009,.117,1.52,S%2?7492966:5588054);for(let S of[-1,1])for(let E=0;E<10;E++){let w=(E-4.5)*M/10;c(w,.167,_+S*.69,M/10,.048,.1,E%2?15643481:3880768)}}let m=i.map(_=>{let M=_.x-.89*_.side,b=_.z+.22;a.block(M,.16,b,.169,.24,.28,Di);let S=vt(e,M,.4,b),E=Rt(S);E.block(0,0,0,.14,.16,.24,gs,0,!0),E.flush(!1);let w=Qt(S,0,.16,0,2,16763248,.5),T=$i(e,_.x,.186,_.z,3.28,3.08,16758357,.54);return{hot:w,mark:T}});a.flush();let u=Pt(i[0].x,.23,i[0].z),y=wM(e,g.source),d=Qt(e,0,0,0,2.41,16759654,.43);return{floor:()=>.188,step(_,M){let b=s(_,M);p(_),n(_,b,M),v.forEach(T=>T(_));let S=i[M.focus]||i[0],E=Pt(S.x,.38,S.z);u.lerp(E,M.still||M.snapLights?1:1-Math.exp(-6.6*M.dt));let w=1-rt(M.age/1.27);return g.aim(u),y(u,(.61+w*.32)*(1-M.shot*.38)),d.position.copy(u),d.material.opacity=.29+w*.23,g.halo.material.opacity=(.63+.066*Math.sin(_*1.22)+w*.12)*(1-M.shot*.54),m.forEach((T,R)=>{let L=R===M.focus;T.hot.material.opacity=L?.77:.05,T.mark.material.opacity=L?.66+w*.31:.02}),b}}}function O0(e){let t=vt(e.right,0,-.427,.028),i=vt(t),r=Rt(i);r.block(0,-.087,.12,.148,.151,.52,3158335),r.block(0,.044,.166,.164,.125,.69,14082787),r.block(0,.072,.49,.142,.084,.134,5595770),r.block(0,.079,.57,.087,.072,.025,2303546),r.block(0,-.241,-.02,.118,.25,.151,6895149),r.block(0,-.153,.177,.063,.082,.11,da),r.block(0,.17,.426,.053,.036,.035,Di),r.block(0,-.011,.055,.17,.061,.381,da),r.flush();for(let n of i.children)n.material=e.right.material;i.scale.setScalar(1.23),t.visible=!1;let a=vt(i,0,.084,.61);return{wrist:t,hand:i,tip:a}}function z0(e,t){let i=[];function s(d){t.block(d,.202+1.02,-3.13,.195,.55,.076,3351347);for(let w of[.202+1.071,.202+1.49])t.block(d,w,-3.13+.046,.091,.046,.027,12880970);t.beam([d,.202+1.16,-3.13],[d,.202+1.35,-3.13+.3],.046,3351347),t.beam([d,.202+1.31,-3.13],[d,.202+1.35,-3.13+.3],.037,3351347),t.beam([d,.202+.94,-3.13+.19],[d,.202+1.73,-3.13+.378],.058,7880755,!1,!0),t.drum(d,.202+1.285,-3.13+.272,.096,.106,3351347,8),t.drum(d,.202+1.58,-3.13+.353,.085,.197,3351347,8,.161),t.drum(d,.202+1.636,-3.13+.354,.126,.046,12880970,8,.142),t.drum(d,.202+1.764,-3.13+.365,.162,.069,3351347,8,.176);for(let w=0;w<5;w++){let T=w*Gt/5,R=.133*Math.cos(T),L=.133*Math.sin(T);t.drum(d+R,.202+1.791,-3.13+.36+L,.026,.109,12880970,5,.011)}let b=1.809+.202,S=Qt(e,d,b+.239,-3.13+.418,2.52,16747301,.68),E=Qt(e,d,b+.03,-3.13+.246,2.94,16349212,.31);i.push({x:d,y:b,z:-3.13+.356,halo:S,light:E,seed:i.length*2.37,power:1})}let o=new ri,l=new ii(new Float32Array(1080),3).setUsage(la),c=new ii(new Float32Array(l.array.length),3).setUsage(la);o.setAttribute("position",l),o.setAttribute("color",c),o.setAttribute("normal",new ii(new Float32Array(l.array.length),3));let h=new Bt(o,new ca({vertexColors:!0,side:ti}));h.frustumCulled=!1,e.add(h);let p=new qe(16732950),f=new qe(16755995),x=new qe(16766023),g=new qe(16774318),v=0,m=(d,_,M,b)=>{l.setXYZ(v,d,_,M),c.setXYZ(v,b.r,b.g,b.b),v++};function u(d,_,M,b,S,E,w,T){for(let L=0;L<5;L++){let A=Gt*L/5,C=Gt*(L+1)/5,I=d+S*Math.sin(A),P=M+S*Math.cos(A),k=d+S*Math.sin(C),N=M+S*Math.cos(C),H=_+.32*b,V=E*.23;m(I,_,P,w),m(k,_,N,w),m(I+V,H,P,w),m(I+V,H,P,w),m(k,_,N,w),m(k+V,H,N,w),m(I+V,H,P,w),m(k+V,H,N,w),m(d+E,_+b,M-.031,T)}}function y(d,_){v=0;for(let M of i){let{x:b,y:S,z:E,seed:w}=M,T=_.still?1:rt((_.age-.118)/.315);_.state==="lose"?M.power=1-T:_.still||_.dt===0?M.power=1-_.loss:M.power+=(1-M.power)*(1-Math.exp(-7*_.dt));let R=.082*Math.sin(d*9.22+w)+.064*Math.sin(d*14.7+.71*w),L=Math.sin(2.36*d+.37*E)*.071+.049*Math.sin(d*6.34+w),A=M.power*1.055,C=A*(.558+R+_.march*.081),I=A*.129;M.halo.material.opacity=M.power*(.72+R+_.march*.15),M.light.material.opacity=M.power*(.29+R*.39),!(A<.008)&&(u(b,S,E,C,I,A*(.084+L),p,f),u(b-I*.695,S,E+.018,C*(.67-.96*R),I*.56,A*(-.071+L),f,p),u(b+I*.792,S,E+.041,C*(.49+.81*R),I*.47,A*(.086+L),x,f),u(b,S+.013,E+I*.74,C*.682,I*.608,A*(.032+L*.61),g,x))}h.visible=v>0,o.setDrawRange(0,v),v&&(l.needsUpdate=!0,c.needsUpdate=!0)}return{sconce:s,update:y}}function H0(e,t,i){let r=new ri,a=new Float32Array(t*56*9),n=new Float32Array(a.length),s=new ii(a,3).setUsage(la),o=new ii(n,3).setUsage(la),l=new ii(new Float32Array(a.length),3);r.setAttribute("position",s),r.setAttribute("color",o),r.setAttribute("normal",l);let c=new Bt(r,new ca({vertexColors:!0,side:ti}));c.frustumCulled=!1,e.add(c);let h=(i?[1183266,3019819,4594486,8793155,2496565,12272208]:[3156803,16048036,16773327,12695731,6842757,16755516]).map(g=>new qe(g)),p=0;function f(g,v,m,u){let y=h[u];for(let d of[g,v,m])s.setXYZ(p,d.x,d.y,d.z),o.setXYZ(p,y.r,y.g,y.b),p++}function x({x:g,y:v,z:m,yaw:u,bank:y,scale:d,beat:_,fold:M}){let b=Math.cos(u),S=Math.sin(u),E=Math.cos(y),w=Math.sin(y),T=(N,H,V)=>{let j=E*N-w*H;return{x:g+d*(b*j+S*V),y:v+d*(w*N+E*H),z:m+d*(b*V-S*j)}},R=T(0,.099,.241),L=T(0,-.141,.034),A=T(0,.129,-.073),C=T(0,.016,-.412),I=Math.sin(_),P=Math.cos(_-.43),k=1-M;for(let N of[-1,1]){let H=(F,Ve,Ke)=>T(N*F,Ve,Ke),V=H(.129,.01,.035),j=H(i?.125:.188,-.064,i?-.4:-.57);f(L,R,V,0),f(V,R,A,1),f(L,V,j,i?0:3),f(A,V,j,i?4:1),f(C,j,A,0),i?(f(H(.101,.048,.132),R,H(.119,.259,.092),0),f(H(.101,.052,.119),H(.115,.231,.106),A,2)):(f(H(.065,.066,.19),R,T(0,.046,.39),5),f(L,H(.061,-.205,0),H(.108,-.207,.065),0));let Q=(F,Ve,Ke)=>H(Ht(.09+(F-.1)*.086,F,k),Ht(.05-F*.106,Ve+(.26+.71*F)*I*F*.64,k),Ht(.08-F*.546,Ke+.11*F*P,k)),fe=Q(.36,.204,.065),he=Q(.596,.29,.179),X=Q(1.04,i?.051:.172,-.269),se=Q(.824,i?.033:.08,-.195),te=Q(.72,i?-.123:.043,-.348),re=Q(.534,i?-.039:.013,-.213),Z=Q(.421,i?-.174:.014,-.357),ie=Q(.285,-.091,-.224);f(V,fe,ie,1),f(ie,fe,he,i?1:2),f(ie,he,Z,i?0:3),f(Z,he,re,i?1:3),f(he,re,te,i?2:4),f(he,te,se,i?1:0),f(he,se,X,i?0:4);let ve=Q(.592,.248,.126);f(V,fe,ve,2),f(fe,he,ve,i?3:1),f(he,X,ve,i?3:4)}}return g=>{p=0;for(let v of g)v&&v.scale>.003&&x(v);c.visible=p>0,r.setDrawRange(0,p),p&&(s.needsUpdate=!0,o.needsUpdate=!0)}}var Tr=wi(143705),V0=Array.from({length:32},(e,t)=>({start:.46+t*.047+Tr()*.109,life:1.14+.41*Tr(),x:(Tr()-.5)*.51,y:1.886+.193*Tr(),z:-3.98-.14*Tr(),arc:2.81+Tr()*4.97,rise:.61+Tr()*2.48,side:t%2?-1:1,depth:4.38+Tr()*1.31,seed:Tr()*Gt,speed:21+Tr()*10,size:.167+Tr()*.119+(t%7===4?.076:0)}));function TM(e){let t=[];for(let i of V0){let r=(e-i.start)/i.life;if(r<0||r>1)continue;let a=Math.sin(r*9+i.seed),n=rt((r-.06)/.69),s=i.size*(.68+.81*n)*rt(r/.09)*(1-rt((r-.813)/.187)),o=i.x+i.side*(i.arc*r**1.62+a*.17*n),l=i.y+1.39*r+i.rise*r**1.71+.133*n*Math.sin(14*r+i.seed),c=i.z+r*i.depth;t.push({x:o,y:l,z:c,scale:s,beat:r*i.speed+i.seed,fold:0,yaw:i.side*(.078+.47*n),bank:i.side*(.14+.29*a)})}return t}var B0=[[-1.65,3.32,-3.65],[1.65,3.32,-3.65],[-3.55,2.65,-5.61],[3.55,2.65,-5.61],[-.55,3.32,-3.65],[1.1,3.32,-3.65]];function EM(e){return[0,1,2,3].map(t=>{let i=11.6+t*.95,r=e/i+[.095,.017,.578,.857][t],a=Math.floor(r),n=(r-a)*i,s=t<2?t:4+t%2,o=t<2?3-t:2+t%2,l=B0[a%2?o:s],c=B0[a%2?s:o],h=3.11+t*.18,p=Math.min(1,n/h),f=rt(p),x=Math.sin(p*Jt),g=rt(p*8)*(1-rt((p-.81)/.19)),v=x*(1.35+t*.22)+g*.072*Math.sin(e*10.4+t),m=Math.sign(c[0]-l[0]);return{x:Ht(l[0],c[0],f),y:Ht(l[1],c[1],f)+v+.075,z:Ht(l[2],c[2],f)+x*(1.69+.22*t),yaw:m*(.72+g*.52)+.13*Math.sin(e*1.84+t),bank:g*Math.cos(Jt*p)*.246,scale:.368+t*.021,beat:e*(11.38+t*.47)+t*.531,fold:1-g}})}function G0(e){let t=H0(e,V0.length,!0),i=H0(e,4,!1);return(r,a)=>{let s=(a.still?0:1-rt(a.shot*2.2))*(1-rt(a.loss*2));i(s>0?EM(r).map(o=>({...o,scale:o.scale*s})):[]),t(!a.still&&a.state==="lose"?TM(a.age):[])}}function $0(e,t){let i=-t-8;return-.28+Math.min(4,i*.206)+.56*Math.sin(e*.39+t*.33)+.26*Math.sin(e*.82-t*.27)+.33*Math.cos(e*.24-t*.69)}function W0(e){let t=vt(e),i=wi(2702),r=Rt(t),{drum:a,beam:n,stone:s,tri:o}=r,l=(p,f,x,g,v)=>{a(p,f-.38*g,x,.081*g,1.19*g,3157303,5,.047*g);let m=4;for(let u=0;u<m;u++){let y=(.56-.083*u)*g,d=f+(.18+.38*u)*g,_=i()*Jt;a(p,d,x,y,g*(.81-.031*u),ai(v,.82+u*.136),7,y*.09,!1,_),a(p,d-.07*g,x,y*.65,g*.11,ai(v,.57),7,y*.97,!1,_)}},c=(p,f,x,g,v)=>{a(p,f-.37,x,.136*g,1.48*g,4928561,5,.073*g);for(let m=0;m<5;m++){let u=m*Gt/5,y=p+Math.cos(u)*g*.41,d=x+Math.sin(u)*g*.44;n([p,f+.36*g,x],[y,f+.87*g,d],.041*g,3681589),s(y,f+(1.06+i()*.31)*g,d,.54*g,.65*g,.61*g,ai(v,.82+i()*.42),u)}s(p,f+1.52*g,x,.724*g,.72*g,.71*g,ai(v,1.38),.29)};for(let p=-30;p<30;p++)for(let f=0;f<21;f++){let x=(v,m)=>[v*1.55,$0(v*1.55,-7.3-m*1.36),-7.3-m*1.36],g=ai(f<3?4607285:1851205,.8+i()*.4);o([x(p,f),x(p+1,f),x(p+1,f+1)],g),o([x(p+1,f+1),x(p,f+1),x(p,f)],g)}let h=[{z:-22,h:2.19,t:[2504275,2570581,3230050],step:2.25},{z:-18.4,h:2.08,t:[2374222,2048075,3560298],step:1.87},{z:-15.45,h:1.85,t:[1786184,1261123,2511708],step:1.37},{z:-13.12,h:1.72,t:[2115396,3434078,1851717],step:1.14},{z:-11.28,h:1.51,t:[2318667,2314572,2643027],step:1.05},{z:-9.55,h:1.23,t:[3428161,4285255,6321990],step:1.18}];for(let[p,f]of h.entries())for(let x=-28;x<28;x+=f.step*(i()*.43+.78)){let g=f.z+i()*1.33-.5,v=$0(x,g)-.15,m=f.h*(.54+i()*.58+Math.abs(Math.sin(x*.47))*.3),u=f.t[Math.floor(i()*3)];p>2&&i()<.23&&Math.abs(x)>3.8?c(x,v,g,m*.92,i()>.5?10764330:11363113):l(x,v,g,m,u)}for(let p of[-1,1])for(let f=0;f<42;f++){let x=p*(11+i()*13),g=-7.5+i()*5.4,v=.69+i()*1.78;s(x,-.44,g,v*1.31,v*.96,v*1.34,4542794,f),f%6===0?c(x,.31,g,v*.72,12609585):l(x,.12,g,v*.78,f%2?2311236:3366226)}r.flush(!1)}var sc=11569266,vs=16768930,q0=16761699,cr=14660708,AM=2574195,X0=2303044,RM=3746881,CM=7970130,Mo=[6247523,5785172,7953764,7692139,9663331];function dn(e,t,i,r,a,n,s,o=!1){let{drum:l,box:c,block:h,beam:p}=e,f=10,x=i+n;l(t,i,r,a*1.12,.41,8938588,f,a),l(t,i+.4,r,a,n-.38,13872518,f,a*.91),l(t,x-.32,r,a*.96,.095,14922603,f,a*1.04),l(t,x-.1,r,a*1.05,.16,vs,f,a*1.18),l(t,x+.06,r,a*1.19,.14,X0,f,a*1.26),l(t,x+.18,r,a*1.26,.09,cr,f,a*1.25);for(let v=0;v<f;v++){let m=(v+.5)*Gt/f,u=Math.cos(m),y=Math.sin(m),d=t+a*.9*y,_=r+a*.9*u;h(d,x-a*1.38,_,a*.25,a*.88,a*.05,RM,m),(v%3||o)&&h(d+y*.027,x-a*1.29,_+u*.027,a*.13,a*.65,a*.052,q0,m,!0),n>2.55&&(h(d,x-a*2.5,_,a*.21,a*.47,a*.11,6047829,m),h(d+y*.065,x-a*2.5,_+u*.065,a*.08,a*.4,a*.03,16760938,m,!0))}for(let v=0;v<3;v++)l(t,i+.5+v*.27,r,a*(1.01-v*.008),.038,11831657,f);for(let v=0;v<f;v+=2){let m=Gt*v/f;h(t+a*.977*Math.sin(m),i+.06,r+a*.977*Math.cos(m),.12,n-.37,.16,14335125,m)}let g=x+.27;l(t,g,r,a*1.25,s*.26,AM,f,a*.77),l(t,g+.26*s,r,a*.79,s*.68,3101827,f,a*.11);for(let v=0;v<4;v++){let m=.29+v*.143,u=a*(.8-(m-.26)*1.016);l(t,g+m*s,r,u+.025,.057,4612487,f,u+.015)}l(t,g+.94*s,r,a*.145,.2,cr,f,.01);for(let v=0;v<f;v+=2){let m=v*Gt/f,u=(y,d)=>[t+Math.sin(m)*a*d,y,r+Math.cos(m)*a*d];p(u(g,1.252),u(g+s*.26,.795),.018,cr),p(u(g+s*.26,.795),u(g+s*.94,.11),.016,cr)}return l(t,g+s,r,.025,o?.72:.29,16170337,6,.018),g+s}function LM(e,t,i,r,a,n){let{block:s}=e;s(t,r,n,i,a,1.44,sc),s(t,r+a-.18,n,i+.1,.15,1.54,vs),s(t,r+a-.4,n,i+.11,.12,1.58,9267029);for(let l=0;l<6;l++)for(let c=0;c<12;c++){if((l+5)*(c+11)%4===0)continue;let h=t-i/2+(c+.5+l%2*.38)*i/12;s(h,r+.12+l*.34,n+.721,.46,.31,.022,ai(11834240,.81+(c+36)*l%13*.028))}let o=Math.max(1,Math.round(i/.64));for(let l=0;l<o;l++){let c=t-i/2+(l+.5)*i/o;s(c,r+a,n+.54,.36,.42,.46,14859405),l%2===1&&(s(c,r+.55,n+.735,.14,.68,.06,4666440),s(c,r+.68,n+.77,.066,.45,.04,16495441,0,!0),s(c-.54,r,n+.81,.18,a-.45,.29,13411451))}}function j0(e,t,i,r,a,n,s){e.block(t,i-n,r,a,n,.044,s),e.tri([[t-a*.5,i-n,r+.001],[t+a*.5,i-n,r+.001],[t,i-n-.35,r+.001]],s),e.block(t,i,r,a+.24,.08,.12,cr);for(let l of[-1,1])e.block(t+l*(a*.5-.04),i-n,r+.031,.033,n,.023,cr);let o=i-n*.49;e.tri([[t,o+.28,r+.034],[t-.129,o,r+.034],[t,o-.28,r+.034],[t+.129,o,r+.034]],vs,!0),e.block(t,o-.02,r+.04,.43,.04,.025,cr)}function IM(e,t,i){let{block:a,drum:n,beam:s}=t;for(let b of[-1,1]){LM(t,5.8*b,6,.33,2.66,-4.65-1.5),dn(t,5.72*b,.24,-4.65-1.33,.88,3.26,1.46),dn(t,9.83*b,.09,-4.65-1.98,1.1,3.14,2),dn(t,3.5*b,.37,-4.65-2.37,.62,3.65,1.83),a(1.96*b,.31,-4.65,1.16,3.25,2.35,12884597),a(1.7*b,.33,-4.65+1.26,.32,2.14,.44,15710845),a(1.7*b,2.28,-4.65+1.25,.48,.18,.62,vs),a(1.64*b,.28,-4.65+1.3,.47,.35,.61,sc);let S=dn(t,2.58*b,.34,-4.65+.05,.72,3.12,1.67);i.push(rd(e,2.58*b,S+.32,-4.65,11872056,.76,.32,b)),j0(t,b*2.58,3.02,-4.65+.82,.65,1.17,9450308)}a(0,3.15,-4.65,3.8,.6,2.84,11831141),a(0,3.74,-4.65,4.52,.19,2.45,12292202),t.roof(0,3.92,-4.65-.1,4.19,1.21,1.85,3.51,.16,2111589),a(0,5.13,-4.65-.12,3.77,.08,.19,cr);for(let b=-2;b<=2;b++){let S=b*.73;a(S,4.02,-4.65+.71,.38,.52,.21,13078627),a(S,4.14,-4.65+.84,.18,.29,.065,q0,0,!0),t.roof(S,4.54,-4.65+.68,.52,.26,.61,.12,.18,3161438)}for(let b of[-1,1])j0(t,b*1.85,3.78,-4.65+1.32,.54,1.31,10039602);t.tri([[-.25,3.55,-4.65+1.57],[0,3.81,-4.65+1.57],[.25,3.55,-4.65+1.57],[0,3.26,-4.65+1.57]],16764785,!0);for(let b=-3;b<=3;b++)a(b*.55,3.91,-4.65+1,.33,.32,.52,13014897);a(0,3.385,-4.65,3.04,.2,2.27,12028529);for(let b=0;b<21;b++){let S=Jt*b/21,E=Jt*(b+1)/21,w=(T,R)=>[R*Math.cos(T),2.02+R*Math.sin(T),-4.65+1.465];t.tri([w(S,1.36),w(S,1.6),w(E,1.6),w(E,1.36)],b%2?16305807:13931367)}fs(t,0,1.99,-4.65+1.175,1.36,.28,.5,16306331,17);let o=vt(e),l=Rt(o),c=-4.65-.5;l.block(0,.21,c,2.78,3.09,.12,13525293,0,!0);for(let b=0;b<8;b++)l.block(0,.293+b*.075,-4.65+.82-b*.175,2.67,.091,.191,ai(16762485,.74+b*.045),0,!0),l.block(0,.369+b*.075,-4.65+.921-b*.175,2.5,.016,.015,16768920,0,!0);let h=[];for(let b=0;b<25;b++){let S=Jt*b/24;h.push([1.12*Math.cos(S),1.96+1.12*Math.sin(S),c+.08])}l.tri(h,16764006,!0),l.block(0,.86,c+.063,2.23,1.11,.04,16762213,0,!0);let p=[];for(let b of[-1,1]){for(let T=0;T<3;T++){let R=b*(.69+.237*T);l.block(R,.865,c+.147,.11,1.24-.053*T,.099,11818795),l.block(R,.87,c+.204,.027,1.18,.021,16771730,0,!0)}let S=vt(e,b*1.332,.285,-4.65+1.112);p.push({leaf:S,sign:b});let E=Rt(S),w=-b;for(let T=0;T<7;T++){let R=(T+.5)*.19,L=1.77+Math.sqrt(Math.max(.025,1.355**2-(1.332-R)**2));E.block(w*R,0,0,.19,L,.115,T%2?6896948:7685688),E.block(w*(R-.092),.002,.06,.009,L-.004,.011,4926514)}for(let T=0;T<3;T++){E.block(w*.664,.22+T*.72,.082,1.328,.103,.078,3220787);for(let R of[.185,.53,.89,1.18])E.block(w*R,.238+T*.72,.131,.064,.064,.035,cr)}E.block(w*1.301,0,.08,.058,3.08,.071,cr),E.drum(w*1.1,.897,.156,.086,.155,cr,6),E.flush()}for(let b=0;b<8;b++){let S=b*Jt/4,E=(w,T)=>[T*Math.cos(w),1.95+T*Math.sin(w),c+.177];l.tri([E(S,0),E(S-.28,.253),E(S,b%2?.39:.606),E(S+.28,.253)],16773045,!0)}l.flush(!1);let f=o.children.map(({geometry:b,material:S})=>{let E=b.getAttribute("color"),w=E.array.slice(),T=new Float32Array(w.length);for(let R=0;R<w.length;R+=3){let L=w[R+1],A=b.getAttribute("position"),C=A.getY(R/3),I=A.getX(R/3),P=(1-.49*Math.min(1,Math.abs(I)/1.2))*(1-.21*Math.min(1,Math.abs(C-1.65))),k=L>.79,N=L>.68;T[R]=S.isMeshBasicMaterial?k?.045:N?.97:(.082+1.43*L*L)*P:.078,T[R+1]=k?.002:N?.089:.006+.016*L,T[R+2]=k?.018:N?.052:.031+.033*L}return{paint:E,gold:w,crimson:T}}),x=-1,g=new qe(16719941),v=new qe(16749363),m=Qt(e,0,2.52,-4.65+1.61,5.38,16713254,0),u=[-1,1].map(b=>Qt(e,b*1.17,1.77,-4.65+1.57,2.14,16714274,0));for(let b=0;b<11;b++){let S=Gt*b/11,E=Gt*(b+1)/11,w=(T,R)=>[Math.cos(T)*R,4.59+Math.sin(T)*R,-4.65+.98];t.tri([w(S,0),w(S,.42),w(E,.42)],b%2?14977848:16768124,!0),s(w(S,.43),w(E,.43),.047,cr),s(w(S,.05),w(S,.4),.022,X0)}for(let b of[-1,1]){for(let S=0;S<4;S++){let E=b*(3.21+S*.62);a(E,.33,-4.65-.68,.42,1.71,.21,6768199),a(E,.58,-4.65-.56,.28,1.27,.1,3745081),a(E,.66,-4.65-.503,.17,1.07,.04,16757580,0,!0),a(E,1.15,-4.65-.473,.19,.061,.03,7422516),fs(t,E,2.05,-4.65-.67,.18,.057,.25,vs,7)}for(let S=0;S<23;S++){let E=b*(2.92+S*.19),w=1.81+.3*Math.sin(S*.73);S%4&&t.stone(E,w,-4.65-.71,.17,.42+.14*(S%3),.17,S%3?4544306:8623432,S*.41)}}let y=Qt(e,0,1.58,-4.65+1.63,5.1,16753203,.1),d=$i(e,0,.39,-4.65+2.38,5,4,16756304,.24),_=new ym(16749363,4.5,6,1.35);e.add(_),_.position.set(0,1.9,-4.65+2.35),a(-.44,.44,-4.65-2.22,4.75,3.83,2.29,sc),t.roof(-.44,4.23,-4.65-2.22,4.92,.68,2.4,4.49,.1,3425643),dn(t,1.22,.54,-4.65-2.57,.74,3.72,1.87);let M=dn(t,-.74,.32,-4.65-1.8,.96,4.98,1.96,!0);return i.push(rd(e,-.74,M+.72,-4.65-1.8,12595768,1.27,.5)),dn(t,-1.23,.31,-4.65-3.22,.52,3.8,1.24),(b,S,E,w,T)=>{if(E!==x){for(let{paint:A,gold:C,crimson:I}of f){for(let P=0;P<C.length;P++)A.array[P]=Ht(C[P],I[P],E);A.needsUpdate=!0}x=E,_.color.copy(v).lerp(g,E),y.material.color.copy(_.color),d.material.color.copy(_.color)}for(let{leaf:A,sign:C}of p)A.rotation.y=-C*S*1.448;let R=T?0:rt((w-.14)/.61)*(1-rt((w-1.13)/1.47)),L=E*S*(.63+.33*R+(T?0:.04*Math.sin(b*5.4)));y.material.opacity=(.111+.37*S)*(1-.7*E),d.material.opacity=.16+S*.68,m.material.opacity=L*.35,u.forEach(A=>A.material.opacity=L*.3),_.intensity=2+S*(8.15-3.1*E)+L*4.4}}function nc(e,t,i,r,a,n){e.drum(t,i,r,.12*a,a*.7,4664628,6);let s=n(),o=s>.72?[1453628,1593420,2650196]:s>.26?[1455672,2122583,5870940]:[2702660,3234640,5864257];for(let l=0;l<3;l++)e.drum(t,i+(.29+l*.46)*a,r,(.65-.12*l)*a,(.99-.07*l)*a,o[l],7,0,!1,n()*.82)}function PM(e,t,i,r,a,n){e.drum(t,i,r,.19*a,a*1.46,7355698,6,.12*a);for(let s=0;s<5;s++){let o=s*Gt/5,l=Math.cos(o)*.51*a,c=Math.sin(o)*.52*a;e.beam([t,i+.66*a,r],[t+l,i+1.32*a,r+c],.074*a,6108463),e.stone(t+l,i+1.45*a,r+c,.71*a,.7*a,.74*a,s%2?12143661:14709293,o)}e.stone(t,i+1.94*a,r,a*.91,.79*a,a*.9,15834425,.22);for(let s=0;s<5;s++)e.stone(t+(n()-.5)*a*1.55,i+(1.82+n()*.4)*a,r+(n()-.5)*a*1.6,a*.39,a*.31,a*.45,16760149,s)}function Z0(e,t){W0(e);let i=Rt(e),r=wi(181),a=[],n=z0(e,i),{block:s,drum:o,beam:l}=i,c=ds(e,869984,4230297,16562544,-.77,-9.95),h=vt(e,0,.07,0),p=Rt(h),f=IM(h,p,a),x=G0(e);for(let d of[-1,1])n.sconce(d*2.054);p.flush(),h.scale.set(1,.766,1),s(0,-2.3,-6.24,22,2.61,5.54,7821413),s(0,.24,-5.15,20,.09,4.2,10912103);for(let d=0;d<11;d++){let _=.34-d*.026;for(let M=-2;M<=2;M++)s(M*1.01,_-.15,-3.18+.34*d,.995,.15,.33,ai(14923136,.83+r()*.21));s(0,_+.012,-3.18+.34*d,2.69,.012,.338,8991549);for(let M of[-1,1])s(1.178*M,_+.026,-3.18+.34*d,.053,.012,.336,14987105);for(let M of[-1,1])d===2||d===3||(s(M*2.61,_-.38,-3.18+d*.34,.32,.63,.35,9925471),s(M*2.61,_+.23,-3.18+d*.34,.39,.12,.35,15118464))}for(let d of[-1,1]){let _=t?4.82:6.52,M=.5*(_+2.45);s(M*d,-.74,-2.55,_-2.4,.95,2.13,7229522);for(let b=0;b<5;b++){let S=-3.41+b*.416;s(d*M,.143,S,_-2.45,.14+(4-b)*.02,.403,b%2?11637880:11438196)}s(d*M,.126,-1.39,_-2.45,.27,.22,14267261);for(let b=0;b<5;b++){let S=d*(2.86+b*(_-3.26)/4);s(S,.32,-1.38,.22,.26,.21,13410418)}$i(e,d*(_-.9),.357,-2.4,2.82,2.16,16760648,.22)}let g=t?4.94:8.44,v=t?11.35:9.3;s(0,-1.43,(v+.02)*.5,g*2,1.48,v+.18,7498072),s(0,.033,(v+.02)*.5,g*2,.046,v+.18,6516300);let m=Math.ceil(v/.58);for(let d=0;d<m;d++){let _=.18+d*.58;for(let M=-11;M<=11;M++){let b=(M+(d%2?.5:0))*.805;if(Math.abs(b)>g-.31)continue;let S=Math.abs(b),E=S<2.09||[.8,4.45,7.86].some(R=>Math.abs(_-R)<1.15),w=E?10649712:6709611,T=Math.abs(S-2.13)<.29;S>g-1.3&&!E&&r()<.43||s(b,.076,_,.804,.04+r()*.013,.578,ai(T?11769461:w,.86+r()*.24))}}for(let d=0;d<18;d++)for(let _ of[-1,1]){let M=.34+d*.523;if(M>v)continue;let b=_*1.62;s(b,.132,M,.038,.008,.52,12883552),d%3===0&&s(b,.137,M,.144,.01,.144,14922852,.78539)}let u=t?4.3:3.83;for(let d=0;d<8;d++){let _=d*Jt/4,M=(S,E,w)=>[S*Math.sin(_+E),w,u+S*Math.cos(_+E)],b=d%2?1.31:1.89;i.tri([M(.09,0,.14),M(.62,-.4,.14),M(b,0,.14)],11175783),i.tri([M(.09,0,.14),M(b,0,.14),M(.62,.4,.14)],7624536)}for(let d of[-1,1]){for(let _=0;_<21;_++){let M=-6.95+_*.93,b=d*((M<-.4?10.4:g)+r()*.9),S=M<-.4?1.23:r()*.53;i.stone(b,S-1.7,M,1.6,1.82,1.9,Mo[_%5],r()*Jt),i.stone(b,S-.06,M,1.15,.34,1.62,ai(CM,.77+r()*.28),_),(_+(d<0?1:0))%6===1?PM(i,b+d*.37,S,M,.89+r()*.46,r):_%4!==2&&nc(i,b+d*.31,S,M,.75+r()*.72,r)}for(let _=0;_<13;_++){let M=d*(3.3+_*.8);i.stone(M,-.58,-4.18,1.04,1.26,1.09,Mo[_%Mo.length],r()*3),_%3===1&&M*d>6&&nc(i,M,.49,-4.12,.6+r()*.48,r)}for(let _=0;_<11;_++){let M=.62+_*.89;if(M>v)continue;let b=d*(g-.19);if(s(b,.09,M,.31,.25,.83,8480340),s(b,.34,M,.36,.06,.85,13019e3),_%3===1)for(let S=0;S<8;S++){let E=r()*6.28,w=r()*.63;i.stone(b+Math.sin(E)*w,.26,M+Math.cos(E)*w,.24,.24,.2,ai(6920536,.7+r()*.5),E)}}for(let _ of[.35,3.62,6.93,9.9]){if(_>v)continue;let M=d*(g-.38);s(M,.1,_,.47,.7,.48,sc),s(M,.8,_,.56,.11,.58,vs)}for(let _=0;_<80;_++){let M=d*(g-1.07+r()*1.35),b=r()*v,S=.12+r()*.19;i.stone(M,.126,b,.085,S,.1,r()<.25?16169030:6782542,r()*Gt)}for(let _=0;_<24;_++){let M=d*(1+r()*12);if(i.stone(M,-.99,v+.1+r()*1.8,1.4,1.06+r(),1.79,Mo[_%5],r()*Gt),_%6===0){let b=r()+.74,S=!t&&Math.abs(M)<g;nc(i,M,.06,v+1.22,S?.26*b:b,r)}}}for(let d=0;d<27;d++){let _=(r()>.5?1:-1)*(10.8+r()*11),M=r()*13-7;i.stone(_,-.59,M,2,1.3+r()*2,2.8,Mo[d%4],r()*Gt),nc(i,_,1.4,M,.77+r()*1.1,r)}i.flush();let y=[];for(let d=0;d<10;d++){let _=(d%2?1:-1)*(.68+r()*.39);$i(e,_,.27,-1.7+r()*.47,.49,.36,16764015,.14)}for(let d=0;d<8;d++){let _=-.16-d*.365,M=ld(_)+.048,b=$i(e,0,M,_,1.5,.42,16760656,0);y.push(b)}return{floor:ld,step(d,_){c(d);let M=_.gate||0;f(d,M,_.loss,_.age,_.still),x(d,_),n.update(d,_),a.forEach(b=>b(d)),y.forEach((b,S)=>b.material.opacity=rt(_.march*1.6-S*.085)*(.46+M*.42)*(1-_.loss))}}}var xs=[{sky:12111615,bounce:12940649,key:16765847,fog:12287364,accent:16761417,light:2.49,ambient:1.03},{sky:7916287,bounce:16755826,key:16766098,fog:480106,accent:6422495,light:1.91,ambient:1.27},{sky:9484525,bounce:6314640,key:10076668,fog:1585738,accent:16758113,light:1.31,ambient:1.08}];function Y0(e,t){let i=new kl,r=new as(-12,12,8,-8,.05,120),a=new Bh(16770748,2.2);a.position.set(-12,16,1),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:48}),a.shadow.bias=-36e-5,a.shadow.normalBias=.022;let n=new xm(14939391,15438952,1.9),s=new Bh(9364223,1.63);s.position.set(4,8,11),i.add(a,n,s);let o=0,l=0,c=0,h=0,p=1,f=!1,x=!1,g=0,v=null,m=0,u=0,y=null,d="",_,M,b,S,E=[],w=[],T=[],R="",L=0,A=-1,C=new Set,I=[],P=[],k=new Set,N=[],H=0,V=0,j=0,Q=0,fe=!1,he=0,X=null,se=null,te=!1,re=0,Z=null,ie=!1,ve=0,F=0,Ve=0,Ke=0,Ze,ke=[],be=null,Ee=-9,Fe=0,xt=null,wt=-1,ft=[],z=null,U,K=!1,le=!0,de=u0(),oe=()=>f?.012:m===0?.097:.038,ze=[Z0,P0,F0];function ge(B){let Me=B.clone().project(r);return{x:(Me.x+1)*o*.5,y:(1-Me.y)*l*.5}}function He(){fe=!1,V=oe(),Q=0}function We(){ke=T.map(xe=>({i:xe,x:E[xe].target.x,height:E[xe].height,radius:E[xe].radius})),Ze=x0(o,l,p,f,x,m,ke,H);let B=(c+7)/l,Me=(h-24)/l,De=Math.max(...w.map(xe=>xe.z)),Ue=Math.sin(Ze.pitch)*De*p/l;Ze.horizon=Math.min(Ze.horizon+.038,Me-Ue-.012),Ze.top=B,Ze.bottom=Me,Ze.screenFocus=(B+Me)*.5+.034,Ze.targetH=Math.max(Ze.targetH,2.55/Math.max(.36,(Me-B)*.75)),be&&(be.eye=Ce(be.ids))}function me(B,Me,De=0){if(te||ie){Z=null,re=0;return}if(Math.abs(B-re)<1e-4){Z=null,re=B;return}Z={from:re,to:B,span:Me,start:g+De}}function Ce(B){return S0(Ze,m,B.map(Me=>({i:Me,...w[Me],height:E[Me].height,radius:E[Me].radius})))}function Xe(B){if(te||ie)return;if(!B){if(!be)return;if(re<.001){re=0,be=Z=null;return}(Z?.to!==0||Z.start>g)&&(me(0,Math.max(.24,.48*re)),Z&&(Z.eye=X));return}He();let Me=Ce(B.ids),De=!!(be&&X&&re>5e-4),Ue=B.action==="speech",xe=De?w0(X,Me):Ue?.92:Math.max(1.14,1.02+Math.abs(Me.angle-Ze.yaw)*.49);be={...B,eye:Me,span:Ue?1.02:xe},De?Z={from:re,to:1,start:g,span:xe,eye:X}:(re=0,me(1,xe,Ue?.045:.09))}function Ye(){if(!Z||g<Z.start)return;let B=Sr((g-Z.start)/Z.span);Z.progress=tc(B),re=Ht(Z.from,Z.to,Z.progress),!(B<1)&&(Z=null,re===0?be=null:be&&me(0,be.span+.135,be.hold))}function Ie(){Ze.yaw=H;let B=dd(Ze,m===0&&!be?re:0);if(y0(B,(H-oe())*(1-re),m===0&&u>=6,j*(1-re),f),m===0&&!be&&F>0){let xe=F*ve*re;B.height*=1+(f?.047:.236)*xe,B.ty+=(f?.19:.405)*xe}let Me=Z?.eye,De=Z?.recover,Ue=De&&g<De.start+.44?fd(De.eye,B,tc((g-De.start)/.44)):Me?fd(Me,Z.to===1&&be?be.eye:B,Z.progress||0):be?T0(B,be.eye,re):B;X=Ue,b0(r,Ue),i.fog&&(i.fog.color.set(m===0?7828106:xs[m].fog),i.fog.near=Ue.depth+(m===0?1.7:1.84),i.fog.far=Ue.depth+(m===0?17:20))}function ct(B,Me,De=!0){let Ue=b.floor(Me.z,Me.x);B.root.position.set(Me.x,Ue,Me.z),B.home=Pt(Me.x,Ue,Me.z),B.face=-Math.atan2(Me.x,8)*.74,B.facing=B.root.rotation.y=B.face,B.target=B.home.clone(),B.start=B.home.clone(),B.mark.position.set(0,.015,0),B.motion=null}function $(){M&&ad(M),M=vt(i),_=nd();let B=xs[m];n.color.set(B.sky),n.groundColor.set(B.bounce),n.intensity=B.ambient,a.color.set(B.key),a.intensity=B.light,a.position.set(m===1?9:-11,15,2.6),s.intensity=m===0?1.91:1.68,s.color.set(m===0?10220031:m===1?8899071:16765081),i.fog=new rm(B.fog,47.7,69.5),S=E0(M,m,f),w=i0(m,u,f),b=ze[m](M,f,w),E=w.map((Me,De)=>{let Ue=y.seats[De].avatar>=0,xe=qm(M,y.seats[De].avatar,a0(m,u,f),m===2);xe.i=De,xe.vacant=!Ue;let ut=new on().setFromObject(xe.body,!0);return xe.height=ut.max.y,xe.radius=Math.max(.526,(ut.max.x-ut.min.x)*.55),m===0&&(xe.props=A0(xe)),m===2&&(xe.gun=O0(xe)),xe.shadow=$i(xe.root,0,.012,0,1.34,.89,1839653,.64,!0),xe.mark=$i(xe.root,0,.03,0,2.9,2.46,B.accent,0),ct(xe,Me),xe}),Le=Qt(M,0,m===0?1.18:1.37,m===0?-3.16:-3.85,5.34,B.accent,0),ft=[]}let Le;function we(B,Me,De,Ue,xe=!1){if(!(B>0&&Me>0))return;let ut=f;o=B,l=Me,c=Math.max(0,De),h=l-Math.max(0,Ue);let D=xe?l+Math.min(214,o*.54):l;f=o/D<.815||o<535&&o<D*1.03,x=l<665,p=Math.min(n0(o,D),(h-c-29)/12.8),p=Math.max(8,p),y&&(ut!==f?($(),Be()):We())}function Ge(B,Me=!1){let De=B?r0(T.length,f):T.map(D=>E[D].home),Ue=E.map(D=>D.root.position.clone()),xe=De.map(D=>Pt(D.x,b.floor(D.z,D.x),D.z)),ut=Me||te?null:ud(Ue,T,xe,f);he=0,T.forEach((D,G)=>{let Y=E[D];if(Y.start.copy(Ue[D]),Y.target.copy(xe[G]),Y.motion=null,Y.hello=null,!ut)Y.root.position.copy(Y.target);else{let J=ut.get(D);Y.motion={trip:J,at:g},he=Math.max(he,J.delay+J.duration)}})}function pe(B=!1){T.sort((Me,De)=>od(w[Me],w[De])),Ge(!0,B)}function ce(){He(),H=oe(),j=re=0,Z=be=X=null,v=null}function Be(){ce(),le=!0,K=!1,L=g-12,he=Fe=0,Ee=-9,xt=null;for(let B of E)ct(B,w[B.i]),B.hello=B.ping=null,B.fadeLevel=0;_=nd(),R=ec(y),y.departure&&!y.verdict&&pe(!0),y.verdict&&(K=!0),ve=Ve=["win","lose"].includes(R)?1:0,F=Ke=R==="lose"?1:0,We()}function Je(B){R=B,Ke=F,Ve=ve,L=g}function Yt(){He();let B=!!be&&re>.001;if(pe(te),We(),Je("march"),be=null,te||ie)return;if(B){for(let De of T)E[De].motion.at+=.46;he+=.46}let Me=M0(Ze,ke,he,(De,Ue)=>{let xe=E[De.i];return xe.motion?bo(xe.motion.trip,Math.max(0,Ue+g-xe.motion.at)):xe.target},b.floor);B&&(re=0,Z=null),me(1,Me.span,Math.max(B?.48:0,Me.delay)),B&&(Z.recover={eye:X,start:g}),he=Math.max(he,Me.span+Me.delay)+.08}function Dt(){K=!0;let B=T.slice().sort((De,Ue)=>od(w[De],w[Ue]));if(T=B,!B.length)return;try{Ge(!1,te)}catch{for(let De of B)ct(E[De],w[De]);return}let Me=Math.max(1,he/1.38);for(let De of B)if(E[De].motion){let Ue=E[De].motion.trip;Ue.duration/=Me,Ue.delay/=Me}}function ji(){(re||be||Z)&&ce();for(let B of E)(B.motion||B.root.position.distanceToSquared(B.home)>1e-4)&&ct(B,w[B.i]),B.fadeLevel=0}function ir(B,Me={}){if(!B||B.n<1||B.id<0||B.id>2)return;let De=y,Ue=B.id+"|"+B.n+"|"+B.seats.map(Ae=>Ae.avatar).join("."),xe=d!==Ue;if(!xe&&!Me.restore&&De&&B.seq<De.seq)return;let D=xe||!De||De.phase==="waiting"&&B.phase!=="waiting"||Me.restore;d=Ue,y=B,m=B.id,u=B.n;let G=N,Y=!!z;N=Me.chosen||[],z=Me.interactive||null;let J=!!Me.still,W=!!Me.lock,ue=J&&!te||W&&!ie;if(te=J,ie=W,A=B.focus,C=new Set(B.seats.map((Ae,at)=>Ae.out?at:-1).filter(Ae=>Ae>=0)),P=B.route,k=new Set(B.done),I=B.caught,T=B.team.slice(),se=B.result<0?null:B.result,xe&&$(),D){Be();return}ue&&(ce(),te&&B.departure&&pe(!0));let ye=De.phase!==B.phase||B.seq!==De.seq;z&&(!Y||ye)&&ji();let _e=ec(B)==="speak",Pe=B.done.filter(Ae=>!De.done.includes(Ae));for(let Ae of Pe)E[Ae].ping=g,_e&&!B.ordered&&!te&&(E[Ae].hello=g);if(B.phase==="select")for(let Ae of N)G.includes(Ae)||(E[Ae].ping=g,Cr(Ae));B.total>De.total&&B.phase===De.phase&&(Ee=g);let $e=B.action&&B.action.no!==De.action?.no;if(!ye&&!$e&&B.focus===De.focus)return;if(We(),B.departure){if(B.verdict)K=!1,(!De.departure||R==="march")&&pe(!0),be=null,We(),Je(B.verdict),!te&&!ie&&(re<.95?me(1,.55):Z=null);else if(!De.departure)try{Yt()}catch{pe(!0),Je("ready"),ce()}return}De.departure&&(ji(),K=!1);let et=ec(B);if(Je(et),!z)if(_e&&B.ordered&&A>=0&&!Me.aiming)Xe({ids:[A],hold:1.72,action:"speech"});else if(m===1&&B.verdict&&se!=null)Xe({ids:[se],hold:1.3,action:B.verdict});else if(m===2&&B.duel&&B.duel.every(Ae=>Ae>=0))(!De.duel||B.duel.join()!=De.duel.join())&&Xe({ids:B.duel,hold:1.25,action:"pair"});else if(m===2&&$e){let Ae=B.action.by;Ae>=0&&(E[Ae].ping=g);let at=P.find(_t=>_t.from===Ae);wt=Ae,xt=null,Fe=g+1.04,at&&["take","aim","taser"].includes(B.action.kind)?(xt=at.to,Fe=g+2.32,Xe({ids:[at.from,at.to],hold:.86,action:"pair"})):Xe(null)}else Xe(null)}function Cr(B){let Me=E[B];Me&&!Me.vacant&&!te&&!C.has(B)&&!Me.motion&&(Me.hello==null||g-Me.hello>=1.36)&&(Me.hello=g)}function Vs(B,Me){if(ie||te||R==="march")return;if(re>.001||be){Xe(null);return}fe=!0;let De=_0(B,Me,f);V=oe()+De.yaw,Q=De.tilt}function $o(){(be||re>0)&&Xe(null)}function Wo(B){if(!be)return!1;if(B.gun&&P.some(G=>G.from===B.i))return!0;let Me=r.top-r.bottom,De=G=>ge(G.root.position.clone().add(Pt(0,G.height*.55,0))),Ue=De(B),xe=l/Me,ut=ge(B.root.position).y-ge(B.root.position.clone().add(Pt(0,B.height,0))).y,D=be.ids.map(G=>De(E[G]));if(be.action==="speech"){let G=E[be.ids[0]],Y=ge(G.root.position),J=ge(G.root.position.clone().add(Pt(0,G.height,0)));if((Ue.x<ut*.33||Ue.x>o-ut*.33)&&ut>(Y.y-J.y)*.865)return!0}if(D.length===2){let[G,Y]=D,J=Y.x-G.x,W=Y.y-G.y,ue=Sr(((Ue.x-G.x)*J+(Ue.y-G.y)*W)/(J*J+W*W||1)),ye=Math.hypot(Ue.x-G.x-ue*J,Ue.y-G.y-ue*W),_e=w[be.ids[0]].side===w[be.ids[1]].side,Pe=w[be.ids[0]].z,$e=w[be.ids[1]].z;if(_e&&w[B.i].side===w[be.ids[0]].side&&w[B.i].z>Math.min(Pe,$e)&&w[B.i].z<Math.max(Pe,$e)||ye<Math.max(xe*1.43,ut*.76+10)||ut>xe*1.98||Ue.y>l*.63||Math.abs(Pe-$e)>5.5)return!0}return Ue.y+ut*.45>l*.78||ut>l*.52?!0:D.some(G=>Math.abs(G.x-Ue.x)<xe*1.61&&Math.abs(G.y-Ue.y)<xe*2.16)}function Tn(B,Me,De,Ue){let xe=B.i,ut=B.root.position,D=!z&&T.includes(xe)||m===0&&R==="select"&&N.includes(xe),G=xe===A&&!z,Y=m===0&&!be&&["march","ready","win","lose","back"].includes(R),J=Y?D:!!be?.ids.includes(xe),W=J?0:rt((re-.18)/.46),ue=re>.055&&be,ye=!J&&ue&&Wo(B),_e=Y||ye?W:0,$e=be?.action==="speech"&&re>.18&&!te?Ht(B.fadeLevel||0,_e,1-Math.exp(-De*(J?27:19))):_e,et=B.fadeLevel=$e>.994?1:$e<.006?0:$e,Ae=et>=1;B.root.visible=!Ae&&!B.vacant;let at=J?0:rt((re-.024)/.164);if(B.shadow.material.opacity=.64*(1-et),B.fade&&B.fade(1-et),Ae){ft[xe]=null,B.cover=null;return}let _t=m===2&&P.find(jt=>jt.from===xe),kt=_t&&E[_t.to].root.position,Ut=0,yt=B.face;if(B.motion){let{trip:jt,at:$s}=B.motion,pr=Me-$s,An=cd(jt,pr);if(ut.copy(bo(jt,pr)),pr>=jt.delay&&An<1){Ut=Math.sin(An*jt.length*5.17)*Math.min(1,Math.sin(Jt*An)*4);let yf=jt.sample(An-.018),bf=jt.sample(An+.018);yt=Math.atan2(bf.x-yf.x,bf.z-yf.z)}ut.y=b.floor(ut.z,ut.x)+.069*Math.abs(Ut),(An>=1||te)&&(B.motion=null,ut.copy(B.target))}else Y&&D&&!K&&(yt=-B.target.x*.27);m===1&&(yt=B.face*1.6,J&&(yt=Ht(yt,-Math.sign(ut.x)*.92,re))),m!==1&&be?.action==="speech"&&J&&(yt=Ht(B.face,be.eye.angle,re)),_t&&(yt=Math.atan2(kt.x-ut.x,kt.z-ut.z));let je=yt-B.facing;B.facing+=Math.atan2(Math.sin(je),Math.cos(je))*(te?1:1-Math.exp(-11*De)),B.root.rotation.y=B.facing;let ei=te?0:Math.sin(Me*1.59+xe*1.72),fr=B.ping!=null&&Me-B.ping<.89&&!te?Math.pow(1-(Me-B.ping)/.89,2):0,Si=C.has(xe);if(B.head.rotation.z=B.body.rotation.y=B.left.rotation.y=B.right.rotation.y=0,B.head.rotation.y=Si?-.42:ei*.065,B.head.rotation.x=Si?.29:ei*.025,B.body.position.y=Si?-.028:ei*.009,B.left.rotation.z=-.115-(R==="speak"&&G?.19:0),R==="speak"&&G&&!te&&(B.left.rotation.z-=re*(.216+.082*Math.sin(3.8*Me))),B.right.rotation.z=.13,B.left.rotation.x=Ut*.62,B.right.rotation.x=-Ut*.62,B.gun){let jt=_t?1:0;B.cock=te?jt:Ht(B.cock||0,jt,1-Math.exp(-11*De)),B.right.rotation.z=.15*(1-B.cock),B.right.rotation.x=-B.cock*Jt*.492,B.gun.wrist.visible=!!_t}if(!te&&!Si&&B.hello!=null&&!B.motion&&(Me-B.hello>=1.39?B.hello=null:d0(B,X,Me,D&&Y)),B.props){let jt=Y&&D&&!B.motion&&!K?rt((re-.62)/.29):0;B.props(te?0:Me,jt,T.indexOf(xe),T.length,F,ve*(1-F))}B.footA.rotation.x=-Ut*.71,B.footB.rotation.x=Ut*.71;let Lr=!!z&&z.includes(xe);B.mark.material.opacity=Si?0:(D||G?.71:Lr?.22:0)+fr*.43;let li=ge(ut),Kr=ge(ut.clone().add(Pt(0,B.height+.03,0))),Wt=_t&&ge(kt.clone().add(Pt(0,.86,0))).y>li.y-2,ki=Math.max(9,(li.y-Kr.y)*.395)+2;B.cover=B.root.visible?{left:li.x-ki,right:li.x+ki,top:Kr.y-3,bottom:li.y+2}:null;let Gi={picked:N.includes(xe),team:!z&&T.includes(xe),focus:G||J&&re>.81,candidate:y.seats[xe].tag==="候选",done:k.has(xe),eligible:Lr,dim:!!z&&!Lr},di=re>.82&&J;ft[xe]=de.block(U,xe,y,Gi,{foot:li,tip:Kr,down:Wt,alpha:1-at,close:di,hidden:at>=1,compact:Y&&D,walk:!!B.motion},{w:o,h:l,bottom:h,head:c,scale:p,zoom:re,narrow:f,id:m})}function Gs(B=!1){if(m!==2||!P.length)return;M.updateMatrixWorld(!0);let Me=new Map;for(let Ue of P){let xe=E[Ue.from],ut=E[Ue.to],D=xe.gun;if(!xe?.root.visible||!ut)continue;let G=P.some(at=>at.to===Ue.from&&at.from===Ue.to),Y=D.wrist.getWorldPosition(Pt()),J=G?ut.gun.wrist.getWorldPosition(Pt()):ut.root.position.clone().add(Pt(0,.873,0)),W=J.clone().sub(Y).normalize(),ue=Pt(0,1,0).cross(W).normalize(),ye=W.clone().cross(ue),_e=new Nt().makeBasis(ue,ye,W);if(D.hand.quaternion.setFromRotationMatrix(_e).premultiply(D.wrist.getWorldQuaternion(new _r).invert()),D.hand.updateMatrixWorld(!0),!ut.root.visible)continue;let Pe=ge(D.tip.getWorldPosition(Pt())),$e=ge(J),et=Pt().setFromMatrixColumn(r.matrixWorld,0).multiplyScalar(.56),Ae=ge(J.clone().add(et));Me.set(Ue.from,{a:Pe,b:$e,reciprocal:G,inset:Math.hypot($e.x-Ae.x,$e.y-Ae.y)+1.4})}if(B)return;let De=ft.map(Ue=>Ue?.visible?{left:Ue.left-2,right:Ue.right+2,top:Ue.top-2,bottom:Ue.bottom+2}:null);for(let Ue of P){let xe=Me.get(Ue.from);if(!xe)continue;let ut=f0(Ue.from,Ue.to,xe.reciprocal,y.duel);if(!ut)continue;let D=be&&be.ids.includes(Ue.from)&&be.ids.includes(Ue.to),G=Ue.from===A||xe.reciprocal&&Ue.to===A,Y=(D?1:1-rt(re/.44))*(P.length>2&&!G?.75:1);if(Y<.015)continue;let J=xe.reciprocal?Me.get(Ue.to)?.a:xe.b;if(!J)continue;let W=[];for(let ye of E)ye.i!==Ue.from&&ye.i!==Ue.to&&ye.root.visible&&ye.cover&&W.push(ye.cover),De[ye.i]&&W.push(De[ye.i]);let ue=xe.reciprocal?3:xe.inset;m0(U,p0(xe.a,J,ue,ut.both),W,Y*ut.weight,f)}}function En(B,Me){if(!y||!Me||!o||!l)return[];U=Me;let De=v==null?0:Sr((B-v)/1e3,0,.175);g+=De,v=B;let Ue=g,xe=g-L;Ye(),R==="march"&&xe>=he&&(Je("ready"),xe=0),m===0&&(R==="win"||R==="lose")&&!K&&(xe>1.16&&re>.001&&!Z&&me(0,1.02),xe>=1.53&&Dt());let ut=1-Math.exp(-(fe?13:8.4)*De);if(H+=ut*(V-H),j+=ut*(Q-j),m===0){let _e=R==="win"||R==="lose";ve=Ht(Ve,_e?1:0,te?1:rt(xe/(_e?1.06:.66))),F=Ht(Ke,R==="lose"?1:0,te?1:rt(xe/(_e?.46:.73)))}if(m===0){let _e=F*ve;n.intensity=xs[0].ambient*(1-.49*_e),a.intensity=xs[0].light*(1-.42*_e),s.intensity=1.91*(1-.17*_e)}Ie();let D=R==="march"?rt(xe/Math.max(.1,he)):["ready","win","lose"].includes(R)?1:0,G=!te&&m===2&&g<Fe,Y=b.step(te?0:g,{shot:re,eye:X,w:o,h:l,header:c,gate:ve,publicAim:G?xt:null,march:D,loss:F,focus:G?wt:A,selected:T,gone:C,state:G?xt==null?"noted":"armed":R,history:I,age:xe,active:se,spoken:k,still:te,snapLights:le,dt:De,subjects:be?.ids||[],fixed:te||ie,onThunder:t});if(le=!1,S&&S(te?0:g,X.pitch,Y),m===2){let _e=Y*(1-.33*re);n.intensity=xs[2].ambient+_e*.87,a.intensity=xs[2].light+_e*1.51,s.intensity=1.044+_e*.067}Le.material.opacity=m<2&&!te&&g-Ee<1.04?.84*(1-rt((g-Ee)/1.04)):0;for(let _e of E)Tn(_e,Ue,De,xe);h0(ft,o,c,h);let W=m===1&&xe<4.4&&se!=null&&(R==="caught"||R==="miss")?E[se]:null,ue=_(Ue,!!W,W?.root.position,te,ie||te,W?.height),ye=()=>{Gs();for(let _e of ft)_e&&de.draw(U,_e,ue?.power||0)};return m===2&&P.length&&Gs(!0),e(i,r,m,Ue,ue,re,Y),ye(),ft}function jo(){v=null,He()}function qo(){M&&ad(M),M=null,E=[],y=null,ft=[],U=null,a.shadow.dispose?.()}return{accept:ir,resize:we,frame:En,wave:Cr,pan:Vs,release:He,pause:jo,overview:$o,dispose:qo,hit:(B,Me)=>c0(ft,B,Me),zoom:()=>re,active:()=>!te&&(!!Z||!!be||R==="march"||!!fe||E.some(B=>B.motion||B.hello!=null)||g-L<2.5),view:()=>({phase:R,zoom:re,focus:A,gate:ve,loss:F,actors:E.map(B=>[B.root.position.x,B.root.position.z])})}}function gd(e,{paused:t,thunder:i,preview:r=!1}={}){let a=e.parentElement,n=e.closest(".parlor"),s=document.createElement("canvas"),o=document.createElement("canvas"),l=o.getContext("2d");e.replaceChildren(s,o);let c=null,h,p,f,x=!0,g=!1,v=0,m=0,u=!0,y=null,d=null,_=[],M,b=0,S=0,E=0,w=0,T=0,R=!0,L=!1,A=1,C=[];function I(Z,ie,ve,F){Z.addEventListener(ie,ve,F),C.push(()=>Z.removeEventListener(ie,ve,F))}function P(Z){if(c){try{h.dispose?.(),c.dispose()}catch{}c=null}if(Z){let ie=document.createElement("canvas");e.replaceChildren(ie,o),[p,h]=Qm(ie)}else{let ie={alpha:!0,antialias:!0,powerPreference:"high-performance"},ve=s.getContext("webgl2",ie);if(!ve)throw Error("Use software surface");c=p=new Em({canvas:s,context:ve,...ie}),c.shadowMap.enabled=!0,c.shadowMap.type=Ch,c.outputColorSpace=xi,c.setClearColor(0,0),h=Km(c)}e.dataset.surface=c?"gl":"cpu",S=0,E=0,u=!0}try{P(!1)}catch{P(!0)}f=Y0((...Z)=>h(...Z),i);function k(){let Z=e.getBoundingClientRect(),ie=Math.round(Z.width),ve=Math.round(Z.height);if(!ve||!ie)return!1;let F=r?null:a.querySelector(".board-inner");if(!r&&!F)return!1;let Ve=F?.getBoundingClientRect()||Z;return w=Math.max(0,Ve.top-Z.top),T=Math.max(0,Z.bottom-Ve.bottom),A=Math.min(devicePixelRatio||1,2,1700/Math.max(ie,ve)),(S!==ie||E!==ve)&&(S=ie,E=ve,p.setPixelRatio(c?Math.min(A,1.75):A),p.setSize(ie,ve,!1),o.width=Math.round(A*ie),o.height=Math.round(A*ve)),f.resize(ie,ve,w,T),d&&(d.style.cssText="left:"+(Z.left-Ve.left)+"px;top:"+(Z.top-Ve.top)+"px;width:"+ie+"px;height:"+ve+"px"),u=!1,!0}function N(Z){for(let[ie,ve]of _.entries()){let F=Z[ie],Ve=!!F?.visible;if(ve.hidden===Ve&&(ve.hidden=!Ve),!Ve)continue;let Ke=Math.floor(Math.min(F.left,F.x)),Ze=Math.floor(Math.min(F.top,F.y)),ke=Math.ceil(Math.max(F.right,F.x+F.w)),be=Math.ceil(Math.max(F.bottom,F.y+F.h)),Ee="left:"+Ke+"px;top:"+Ze+"px;width:"+(ke-Ke)+"px;height:"+(be-Ze)+"px";ve._bounds!==Ee&&(ve._bounds=Ee,ve.style.cssText=Ee)}}function H(){v&&cancelAnimationFrame(v),v=0,R=!1,f.pause(),M=null}function V(){return document.hidden||t?.()||!e.isConnected}function j(){if(x){if(c)try{P(!0),Q(performance.now());return}catch{}H(),g=!0,e.hidden=!0,a.classList.remove("painted");for(let Z of _)Z.hidden=!1,Z.style.cssText=""}}function Q(Z){if(u&&!k())return;l.setTransform(A,0,0,A,0,0),l.clearRect(0,0,S,E);let ie=f.frame(Z,l);r||N(ie),a.classList.add("painted"),e.dataset.camera=f.zoom()>.06?"focus":"overview",m=Z}function fe(Z){if(v=0,!x||g)return;if(V())return H();let ie=y?.options.still?6:c?f.active()?40:24:12;if(u||Z-m>=1e3/ie)try{Q(Z)}catch(ve){console.warn("Scene fallback",ve.name),j()}!g&&!y?.options.still&&he()}function he(){!x||g||!y||V()||(R||(R=!0,u=!0),v||(v=requestAnimationFrame(fe)))}let X=typeof ResizeObserver<"u"?new ResizeObserver(()=>{u=!0,he()}):null;X?.observe(e);function se(Z,ie={}){if(!x)return;let ve=a.querySelector(".scene-keys");if(d!==ve&&(X?.disconnect(),X?.observe(e),d=ve,d&&X?.observe(d.parentElement),_=d?[...d.children]:[],u=!0),!g){y?.options.chosen?.length&&!ie.chosen?.length&&V()&&l.clearRect(0,0,o.width,o.height),y={view:Z,options:ie};try{if(u&&!k())return;f.accept(Z,{...ie,restore:ie.restore||L}),L=!1,V()||Q(performance.now())}catch(F){console.warn("Scene update fallback",F.name),j()}he()}}function te(Z){let ie=e.getBoundingClientRect();return[Z.clientX-ie.left,Z.clientY-ie.top]}I(a,"pointerdown",Z=>{!Z.isPrimary||Z.button!==0||Z.target.closest(".seat")||!r&&!Z.target.closest(".board-inner")||(M={x:Z.clientX,y:Z.clientY,k:Z.pointerId})}),I(a,"pointermove",Z=>{if(!M||Z.pointerId!==M.k)return;let ie=Z.clientX-M.x,ve=Z.clientY-M.y;Math.hypot(ie,ve)<5&&!M.gesture||(M.gesture||a.setPointerCapture?.(Z.pointerId),M.gesture=!0,f.pan(ie/S,ve/E))});let re=()=>{M&&(M.gesture&&(b=performance.now()+308),M=null,f.release())};return I(a,"pointercancel",re),I(a,"pointerup",re),I(a,"lostpointercapture",re),I(a,"click",Z=>{if(g||V()||Z.detail===0||!r&&!Z.target.closest(".board-inner"))return;if(performance.now()<b){Z.stopPropagation();return}let ie=_.indexOf(Z.target.closest(".seat")),ve=f.hit(...te(Z))||(ie<0?null:{index:ie,label:!1});if(!ve){f.zoom()>.01&&f.overview(),Z.stopPropagation();return}let F=_[ve.index];if(r||!ve.label&&!y.options.aiming&&(F?.dataset.act==="guestInfo"||F?.dataset.act==="seat"||F?.dataset.act==="removeBot"||!F?.dataset.act)){f.wave(ve.index),Z.stopPropagation(),he();return}if(!F||F.tagName!=="BUTTON"||F.disabled){Z.stopPropagation();return}Z.target.closest(".seat")!==F&&(Z.stopPropagation(),F.click())},!0),I(s,"webglcontextlost",Z=>{Z.preventDefault(),x&&c&&j()}),I(document,"visibilitychange",()=>{document.hidden?(L=!0,H()):(y&&se(y.view,{...y.options,restore:!0}),he())}),I(window,"resize",()=>{u=!0,he()}),{update:se,overview:f.overview,refresh(){V()?H():he()},dispose(){x&&(x=!1,H(),X?.disconnect(),C.forEach(Z=>Z()),f.dispose(),h.dispose?.(),c&&(c.dispose(),c.forceContextLoss?.()),e.replaceChildren(),a.classList.remove("painted"))}}}var oc=[[0,"night","今夜玩哪一局？"],[5,"dawn","早安，开一局？"],[10,"day","今天玩哪一局？"],[17,"dusk","傍晚，来一局？"],[20,"night","今晚玩哪一局？"]];function So(e=new Date){let t=e.getHours(),i=oc.length-1;for(;i&&t<oc[i][0];)i--;let[,r,a]=oc[i];return{id:r,title:a,file:(r==="night"?"wintergarden":r)+".webp"}}function K0(e,t=()=>new Date){let i=null;function r(){i!==null&&clearTimeout(i),i=null}function a(){r();let n=t(),s=new Date(n.getTime()),o=oc.find(([l])=>l>n.getHours());s.setHours(o?o[0]:24,0,0,0),i=setTimeout(a,Math.max(50,s.getTime()-n.getTime()+25)),typeof i?.unref=="function"&&i.unref(),e(So(n))}return{start:a,stop:r}}var J0={pawn:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM8 4h4v4H8zM4 8h4v4H4zm4 4h4v4H8zm-4 4h4v4H4zM16 4h4v4h-4zm-4 4h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4z"/>',cube:'<path d="M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z"/>  <path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"/>',photo:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/>  <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>',expand:'<path d="M4 13h16v-2H4zm7-8h2V3h-2zM9 7h4V5H9zm4 0h2V5h-2zm2 2h2V7h-2zM7 9h8V7H7zm4 10h2v2h-2zm-2-2h4v2H9zm4 0h2v2h-2zm2-2h2v2h-2zm-8 0h8v2H7z"/>',pivot:'<path d="M17 5h2v2h-2zM5 17h2v2H5zm6-14h2v6h-2zM9 1h2v8H9zm0 8h2v2H9zm10 8H9v2h10zM5 7H3v10h2z"/>  <path d="M13 15h-2v6h2zm2-2h-2v8h2zm0 8h-2v2h2zM5 5h10v2H5zm14 12h2V7h-2z"/>',people:'<path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"/>',clock:'<path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"/>',history:'<path d="M6 2h14v2H6zm0 18h14v2H6zM20 4h2v16h-2zM4 4h2v16H4z"/>  <path d="M2 7h6v2H2zm0 4h6v2H2zm0 4h6v2H2zM16 4h2v16h-2z"/>',speaker:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>',mute:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>',book:'<path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"/>',arrow:'<path d="M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z"/>  <path d="M14 15V7h2v8zm-2 2V5h2v12z"/>',right:'<path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"/>',down:'<path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"/>',back:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/>  <path d="M10 15V7H8v8zm2 2V5h-2v12z"/>',close:'<path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/>',key:'<path d="M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"/>',ticket:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"/>',check:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>',plus:'<path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>',copy:'<path d="M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"/>',chat:'<path d="M20 2H4v2h16zm0 14H6v2h14zm2-12h-2v12h2zM4 4H2v18h2zm2 14H4v2h2zm0-6h4v2H6zm0-4h8v2H6z"/>',send:'<path d="M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z"/>',star:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4z"/>',cards:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>',eye:'<path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>',lock:'<path d="M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"/>',replay:'<path d="M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"/>',flag:'<path d="M4 2h2v20H4z"/>  <path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>',play:'<path d="M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"/>',crown:'<path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/>  <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/>',shuffle:'<path d="M10 19H2v-2h8v2Zm12 0h-8v-2h8v2Zm-10-2h-2v-6h2v6Zm6-10h2v2h2v2h-2v2h-2v2h-2v-4h-4V9h4V5h2v2ZM8 11H2V9h6v2Z"/>',spy:'<path d="M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z"/>',shield:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>',mask:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',dossier:'<path d="M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"/>',case:'<path d="M2 8h2v12H2zm18 0h2v12h-2zM4 6h16v2H4zm0 14h16v2H4zM8 4h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2z"/>',focus:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',menu:'<path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"/>',pair:'<path d="M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"/>',moon:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',undo:'<path d="M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"/>',trophy:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>'};var Tt={avalon:{name:"阿瓦隆",type:"阵营推理",time:"30–60",min:5,max:10,intro:"三次远征成功，守住梅林。",steps:[["秘密身份","好人要完成三次任务，邪恶阵营要破坏三次。梅林认得大部分坏人，却不能暴露自己。"],["组队与投票","队长点棋子选人，讨论后分别点「发言完毕」，再投票。同意过半才出发。连续三次否决后，下一支队伍讨论完直接出发。"],["执行任务","队员秘密出牌。好人只能出成功，坏人可选失败。通常有一张失败牌就失败，7 人及以上的第四轮需要两张。"],["最后的机会","好人完成三次任务后，刺客还有一次机会指出梅林。命中则邪恶阵营翻盘，猜错则好人获胜。"]],hint:"第一次玩？当好人就观察投票，当坏人也可以先帮忙完成任务。"},undercover:{name:"谁是卧底",type:"语言推理",time:"10–20",min:3,max:8,intro:"说出线索，找出拿到不同词的人。",steps:[["看自己的暗号","多数人拿到同一个词，卧底拿到另一个相近的词。只有暗号是确定的，谁都可能是卧底。"],["描述暗号","每人说一个特征，不要直接说出暗号。说完请点「发言完毕」。线上依次发言，线下自行决定先后。"],["投出怀疑对象","点一位玩家，再确认投票。最高票出局，平票时只在并列玩家中重投。出局后可以旁观。"],["揭晓胜负","找出所有卧底，平民获胜。场上卧底人数达到平民人数，卧底获胜。"]],hint:"第一句可以从使用场景说起，给自己留一点余地。"},cipher:{name:"无间风云",type:"警匪推理",time:"15–30",min:4,max:8,intro:"查清身份，保住己方首领。",steps:[["确认阵营","每人三张底牌。探长带领忠警，主谋带领黑警，首领牌优先。没有首领牌，就看忠诚与变节哪种更多。"],["轮到你做一件事","调查一张暗牌，或领一件装备，或抢枪牌并指向另一人。领装备和抢枪牌都要亮一张自己的暗牌，全部已亮则免。也可先点「讨论」，说完请点「发言完毕」。"],["瞄准与开枪","拿枪牌时先选目标，下次轮到你才能开枪。若选择调查或领装备，行动后可以改指。开枪后最多等 24 秒，全员表态后提前结算。开枪者可在结算前撤回。"],["保护首领","没有人阻止时，目标亮出全部底牌。普通成员出局，首领第一次受伤并补装备，第二次出局。对方首领出局即胜。一人集齐两张首领牌则独赢。"],["使用装备","共 16 种装备，每人只留一件。有人开枪时，「证人保护」能阻止开枪，旁观者可用「替身通行证」代替目标。选「不干预」后就不能再用装备。"],["咖啡接手","在别人的回合打出咖啡，等对方结束后轮到你，再从你的位置继续。"]],hint:"初次试玩先查一张牌。只看到一张忠诚，还不能确定对方是忠警。"}},yi={good:"好人",evil:"邪恶",civilian:"平民",undercover:"卧底",honest:"忠警",crooked:"黑警",solo:"双面人"},ae=(e,t=20)=>`<svg class="glyph" aria-hidden="true" width="${t}" height="${t}" fill="currentColor" viewBox="0 0 24 24">${J0[e]||""}</svg>`,Se=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function bi(e,t=""){let i=gi(e);return`<span aria-hidden="true" class="portrait ${t}" data-animal="${i.name}"><img class="portrait-strip${i.masked?" masked-strip":""}" alt="" draggable="false" src="${i.masked?"./art/cast-venice.jpg":"./art/guests.jpg"}" style="left:-${i.x}%;top:-${i.y}%"></span>`}var fn=e=>`<span aria-hidden="true" class="illustration ${e}"></span>`,lc=e=>`<span class="metadata">${ae("people",17)} ${e.min}–${e.max} 人<i></i>${ae("clock",16)} ${e.time} 分钟</span>`,wo=()=>'<span class="trim" aria-hidden="true"></span>';function Q0(e){let t=Tt[e];return`<div class="guide ${e}"><div class="guide-banner"><div class="minor-heading">${ae("book")} 游戏规则</div>
    <h2 id="dialog-title">${t.name}${e==="cipher"?" · 雾港对峙":""}</h2>${lc(t)}
    <p>${t.intro}</p></div>
    <ol>${t.steps.map(([i,r])=>`<li><div><strong>${i}</strong><p>${r}</p></div></li>`).join("")}</ol>
    <aside>${ae("star",16)}${t.hint}</aside></div>`}var ee=(e,t,i="plain",r=!1,a="")=>`<button type="button" class="${i}" data-act="${e}" ${r?"disabled":""} ${a}>${t}</button>`,pn=(e,t,i,r="")=>ee(e,ae(t),"tool",!1,`aria-label="${i}" title="${i}" ${r}`);function To(e){return`<canvas width="640" height="548" data-realm="${e}" class="miniature" aria-hidden="true"></canvas>`}var cc=e=>'<span class="exhibit">'+To(e)+"</span>";var DM=(e,t)=>typeof e=="string"&&e.startsWith(t)&&/^[A-Za-z0-9_-]{32}$/.test(e.slice(t.length));function UM(e){let t=crypto.getRandomValues(new Uint8Array(24));return e+btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}function vd(e,t,i){let r=["avalon","undercover","cipher"].includes(i)?"invite-"+i+".html":"",a=new URL("./"+r,e);return a.searchParams.set("room",String(t)),a.href}async function uc(e,t,i=""){let r=new AbortController,a=setTimeout(()=>r.abort(),i?15e3:8500);try{let n={"Content-Type":"application/json"};i&&(n["X-Roundtable-Book"]=i);let s=await fetch(e,{method:"POST",headers:n,body:JSON.stringify(t),signal:r.signal,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"}),o=await s.json();if(s.status>=500)throw Error("暂时无法连接房间服务。");if(!s.ok||!o.ok)throw Object.assign(new Error(o.error||"操作没有完成，请重试"),{code:o.errorCode||"REQUEST",active:o.active});return o}finally{clearTimeout(a)}}function _s(e){return Object.assign(new Error(e),{code:"STORAGE"})}function e1(e,t){if(!e)return null;let i=new URL(e),r=["127.0.0.1","localhost"].includes(i.hostname);if(i.protocol!=="https:"&&!r)throw Error("请使用安全的连接。");let a="WX1.",n=m=>DM(m,a),s=i.href,o="roundtable.wechat.v1";function l(){try{let m=t().getItem(o);return n(m)?m:null}catch{return null}}function c(m){if(!n(m))throw _s("存档码格式不正确。");try{if(t().setItem(o,m),l()===m)return}catch{}throw _s("请允许当前浏览器保存网站数据，再使用云存档。")}let h=l();function p(){if(!h){let m=l()||UM(a);c(m),h=m}if(l()!==h)throw _s("此设备已切换存档，请刷新页面。");return h}async function f(m){let u=p(),y=await uc(s,m,u);if(h!==u||l()!==u)throw _s("此设备已切换存档，请刷新页面。");return y}async function x(m){let u=m.trim();if(!n(u))throw _s("请输入以 "+a+" 开头的完整个人存档码。");let y=await uc(s,{op:"book"},u);if(!y.profile)throw _s("找不到这份存档，请核对后重试。");return{key:u,profile:y.profile,active:y.active}}function g(m){c(m),h=m}function v(){h&&h===l()&&t().removeItem(o),h=null}return{call:f,preview:x,use:g,forget:v,storageName:o,exists:()=>!!h,key:()=>h&&l()===h?h:null}}function hc(){let e=crypto.getRandomValues(new Uint8Array(1))[0]%Mr.length;return{avatar:e,nickname:Mr[e]}}function t1(){return'<span class="edition" title="微信和网页共用同一张桌">微信同桌</span>'}function xd(e){return!e||!Tt[e.id]?"":ee("resume",ae("replay",16)+"继续"+Tt[e.id].name+" · "+Se(e.code),"resume-room")}function i1(e){return`<div class="archive-bar"><div class="archive-note">${ae(e?"check":"key",17)}
    <span>${e?"已连接云存档":"保存名片或开局时建立云存档"}</span></div>
    ${ee("archive",e?"备份与恢复":"找回存档","inline")}</div>`}function r1(e,t){return`<div class="sheet archive">
    <div class="minor-heading">${ae("lock",17)} 仅自己可见</div><h2 id="dialog-title">个人云存档</h2>
    <p class="note">微信与网页共用同一份 WX1 存档。</p>
    ${t?`<div class="archive-person">${bi(e.avatar)}
      <div><b>${Se(e.nickname)}</b><small>个人资料和已结束的对局自动保存</small></div></div>
      <p>换设备前请备份个人存档码。凭它就能找回名片和战绩，这也是唯一的恢复凭证。</p>
      <div class="archive-warning">${ae("lock",18)}<span>请保存在安全的地方。邀请朋友只需要房间号，别把存档码发给任何人。</span></div>
      ${ee("copyBook",ae("copy",18)+"复制个人存档码","primary")}
      ${ee("revealBook",ae("eye",16)+"显示存档码","secondary",!1,'aria-pressed="false"')}
      <div class="secret-output" hidden><input id="backup-value" aria-label="我的个人存档码" readonly autocomplete="off" spellcheck="false"></div>`:"<p>已经玩过？输入之前备份的个人存档码，在这里继续使用自己的头像、昵称和对局记录。</p>"}
    ${ee("restoreBook",ae("key",17)+(t?"使用其他存档":"输入个人存档码"),t?"secondary":"primary")}
    <p class="privacy-note">无需注册。昵称和头像会显示给同桌玩家。个人记录保存游戏、时间、人数、自己的身份和赛果，不保存聊天内容与他人身份。房间闲置约四小时后失效。</p>
    <div class="archive-actions">
       ${ee("editCard","返回名片","inline")}
       ${t?ee("bookOptions","存档管理","inline"):""}
    </div></div>`}function a1(e){return`<form class="sheet archive" id="restore-book">
    <div class="minor-heading">${ae("key",17)} 跨设备恢复</div><h2 id="dialog-title">找回个人存档</h2>
    <p>请在原设备上点右上角头像，打开「备份与恢复」并复制存档码。</p>
    <label for="restore-value">个人存档码</label>
    <input id="restore-value" type="password" class="field" name="pass" maxlength="90" placeholder="WX1. …" autocomplete="off" autocapitalize="none" spellcheck="false" required>
    ${e?"<small>这会切换本机的存档。请先备份当前存档码，原记录会保留在云端。</small>":""}
    <button class="primary">核对存档</button>${ee("archive","返回","secondary")}</form>`}function n1(e){return`<div class="sheet archive"><h2 id="dialog-title">使用这份存档？</h2>
    <div class="archive-person">${bi(e.avatar)}<strong>${Se(e.nickname)}</strong></div>
    <p>确认后，本设备将同步这份名片和对局记录。</p>
    ${ee("useBook","确认使用","primary")}${ee("archive","取消","secondary")}</div>`}function s1(){return`<div class="sheet archive"><h2 id="dialog-title">存档管理</h2>
    <p>退出后本机将不再关联这份云存档。请先备份存档码，否则无法找回。</p>
    ${ee("archive","返回备份","primary")}
    ${ee("forgetBook","仅在本机退出","secondary")}
    ${ee("erasePrompt","删除我的云存档","danger")}</div>`}function o1(){return`<form class="sheet archive" id="erase-book">
    <h2 id="dialog-title">删除云存档？</h2>
    <p>删除后，所有设备上的这份名片、战绩和存档码都将失效。此操作无法撤销。</p>
    <label for="confirm-erase">请输入「删除」以确认</label>
    <input id="confirm-erase" name="confirm" class="field" required autocomplete="off" pattern="删除" maxlength="2">
    <button class="danger" disabled>永久删除</button>
    ${ee("archive","取消","secondary")}</form>`}function l1(e){return`<div class="sheet archive"><h2 id="dialog-title">已在另一张桌边</h2>
    <p>${Se(Tt[e.id]?.name)} · ${Se(e.code)}。一份存档只能占一个座位，回到原桌后可以继续或离开。</p>
    ${ee("resume","回到原桌","primary")}${ee("close","返回大厅","secondary")}</div>`}var NM=e=>new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1});function _d(e,t,i=1){let{wins:r,total:a,entries:n,before:s}=t,o=n.map(l=>{let c=Tt[l.id],h=l.role||yi[l.side];if(!c)return"";let p=Se(l.count)+" 人",f=l.seconds<60?"不到 1 分钟":Math.max(1,Math.round(l.seconds/60))+" 分钟",x=l.id==="avalon"?"任务 "+l.trace.filter(g=>g==="win").length+" 成 "+l.trace.filter(g=>g==="loss").length+" 败":"共 "+l.rounds+(l.id==="cipher"?" 回合":" 轮");return`<details class="past-game ${l.id}">
      <summary>
        <span class="mini-art">${fn(l.id)}</span>
        <span class="past-name"><b>${c.name}</b><small>${NM(l.at)} · ${p}</small></span>
        <span class="past-label ${l.won?"victory":""}">${l.won?"胜利":"落败"}<small>${Se(h)}</small></span>
        ${ae("down",15)}
      </summary>
      <div class="past-result">${Se(yi[l.winner])}胜利 · ${x}<small>${f}${l.practice?" · 单人试玩":""}${l.reason?" · "+Se(l.reason):""}</small></div>
    </details>`}).join("");return`<div class="sheet archive results">
    <h2 id="dialog-title">对局记录</h2>
    <div class="stats">
      ${bi(e.avatar)}
      <div><b>${Se(e.nickname)}</b><small>${a?"云端记录":"个人名片"}</small></div>
      <span><strong>${a}</strong>总局数</span><span><strong>${r}</strong>获胜</span>
    </div>
    ${a?`<div class="past-list">${o}</div>`:`<div class="empty">${ae("history",37)}<p>还没有完成的对局</p><small>每次结算都会自动记录你的身份和赛果。</small>${ee("close","去选一局","secondary")}</div>`}
    ${i>1||s?`<div class="book-pages">${ee("newer","上一页","inline",i===1)}<span>${i}</span>${ee("older","下一页","inline",!s)}</div>`:""}
    ${ee("archive",ae("key",16)+"存档备份与恢复","inline archive-link")}</div>`}function dc(e=0){let t=null,i=e;return{advance(r){return t!==null&&(i+=Math.max(0,Math.min(160,r-t))),t=r,i},read(){return i},pause(){t=null}}}function Er(e,t){let i=Math.min(1,Math.max(0,e/t));return i*i*(3-2*i)}function fc(e=0){let t=dc(e),i=dc(e),r=t;return{focus(a){let n=a?i:t;return n===r?!1:(r.pause(),r=n,r.pause(),!0)},read:()=>r.read(),pause:()=>r.pause(),advance:a=>r.advance(a)}}function c1(e,t,i="",r=!1){if(e&&e.posture===t&&e.mark===i)return e;let a={posture:t,mark:i,pose:null,lighting:[0,0,0,0],move:null};if(!e?.pose||r||i==="private"||e.mark==="private"||e.mark==="nominated"&&i!=="voting"||e.mark==="voting"&&!i)return a;let n=i==="joining"||i==="nominated",s=i==="runoff"&&e.mark!=="runoff";return!n&&!s&&e.posture===t&&!e.move||(a.move={from:e.pose.slice(),glow:e.lighting[3],raised:n,candidate:s,start:null}),a}function u1(e,t,i,r){let a=e.move;a&&a.start==null&&(a.start=i);let n=a?Math.max(0,i-a.start):0;if(!a||r||n>=(a.raised||a.candidate?660:230))return e.pose=t,e.move=null,e.lighting[3]=0,t;let s=Er(n,220),o=t.map((h,p)=>a.from[p]+(h-a.from[p])*s),l=a.raised?.92:a.candidate?.48:0,c=n<85?a.glow+(l-a.glow)*Er(n,85):l*(1-Er(n-85,575));return e.lighting[3]=c,a.raised&&(o[2]+=.32*Math.sin(Math.PI*Er(n,395))),e.pose=o,o}var ys=[{id:"lens",title:"显影镜",effect:"查验另一人的一张暗牌，不消耗本轮行动。",when:"任意行动阶段"},{id:"press",title:"记者证",effect:"选一张你亲自查过、仍然有效的暗牌，向全桌公开。",when:"任意行动阶段"},{id:"veil",title:"化名册",effect:"收回你的一张普通明牌，重新混排自己的暗牌。已受伤时不可用。",when:"任意行动阶段"},{id:"swap",title:"调包信",effect:"交换自己与另一人各一张暗牌。可能更换阵营，集齐两张首领牌可独赢。",when:"任意行动阶段"},{id:"seal",title:"封存令",effect:"让另一位持牌者交回枪牌，解除其指向。",when:"任意行动阶段"},{id:"witness",title:"证人保护",effect:"阻止本次开枪，开枪者交回枪牌。已表态后不能再用。",when:"开枪后、结算前"},{id:"shift",title:"换班表",effect:"改变轮转方向，此后按新方向行动。",when:"任意行动阶段"},{id:"aid",title:"急救箱",effect:"移除一名在场首领的受伤标记。已经亮出的牌仍然公开。",when:"任意行动阶段"},{id:"return",title:"接应车",effect:"令一名出局的普通成员以公开身份回到桌边。",when:"任意行动阶段"},{id:"mirror",title:"替身通行证",effect:"仅旁观者可在表态前替代目标。每次开枪限改一次，倒计时继续。",when:"开枪后、结算前"},{id:"split",title:"密令改签",effect:"把自己的一张普通暗牌在忠诚与变节间翻转，可能换队。首领牌不能改签。",when:"任意行动阶段"},{id:"coffee",title:"咖啡",effect:"当前回合结束后由你行动，再从你的位置按当前方向轮转。已有接手人时不能用。",when:"其他玩家的回合"},{id:"bag",title:"证物袋",effect:"把一位桌友的装备交给另一位桌友，不能交给自己。收到第二件时由接收者选留一件。",when:"任意行动阶段"},{id:"polygraph",title:"测谎仪",effect:"与另一人互查全部暗牌。双方只在各自的私人笔记里看到结果。",when:"任意行动阶段"},{id:"serum",title:"吐真剂",effect:"指定一位还有暗牌的玩家，由对方自己选一张公开。可以指定自己。",when:"任意行动阶段"},{id:"taser",title:"电击器",effect:"自己行动且没有枪牌时，从另一人接手枪牌并立即选定指向。本回合不能开枪。",when:"自己的行动阶段"}];var Ao=ys.map(e=>e.id),Ro=["quest","sunstone","bloodstone","approve","reject","mark","chest","crown","ballot","lantern"],kM=new Set(Ao.concat(Ro)),yd=new Map,it=14723153,qt=11366206,ni=16771258,Xt=1974580,Eo=4605272,pc=7484711,Ms=1209198,bd=7662559,Ss=16742739,mn=9644353,bs=2181233,FM=5517387;function f1(e){return kM.has(e)?(yd.has(e)||yd.set(e,za(e,t=>OM(t,e))),yd.get(e)):null}function OM(e,t){let{drum:i,box:r,beam:a,face:n,joint:s,at:o}=e,l=(g,v,m,u,y,d,_,M=0)=>r(g,v-y*.5,m,u,y,d,_,M),c=(g,v,m,u,y=0)=>a(g,v,m,u,8,y),h=(g,v,m,u,y,d,_=0,M=24)=>a([g,v,m],[g,v,m+y],u,d,M,_),p=(g,v,m,u,y,d)=>{let _=[[g-u,v,m],[g,v+y,m],[g+u,v,m],[g,v-y,m]];for(let M=0;M<4;M++)n([_[M],_[(M+1)%4],[g,v,m+u*.6]],d,M===0?Qe:Zt)};function f(g,v,m,u){for(let y of[-1,1])for(let d of[-1,1])l(y*(g-12),v+d*(u-6),m,25,9,9,it,O),l(y*(g-6),v+d*(u-13),m,9,25,9,it,O)}function x(g,v,m,u=it){l(g,v,m,26,35,10,u,O),l(g,v,m+6,13,16,4,Xt),l(g,v+5,m+10,7,17,4,it)}if(t==="lens"){c([-134,-80,0],[-15,68,0],21,qt,O),c([-133,-81,0],[-64,6,0],23,pc),c([-144,-95,0],[-133,-81,0],26,it,O),c([-71,-3,0],[-61,10,0],28,it,O),h(41,119,-19,107,37,it,O),h(41,119,18,95,5,Xt),h(41,119,23,85,6,2777963,Zt),h(41,119,29,77,4,4697780,Zt),h(41,119,-23,89,6,3843763,Zt);for(let g=0;g<3;g++)c([8+g*18,171-g*6,36],[-11+g*16,143-g*11,36],5-g,12386292,Qe);p(93,69,32,7,11,ni)}else if(t==="press"){l(0,56,0,254,166,97,Xt),l(0,129,1,258,36,100,9603207,O),l(0,-24,0,256,16,100,qt,O),l(-61,169,4,78,63,58,Eo),l(-61,173,34,54,26,7,ni,Qe),l(61,129,52,42,26,12,bs,Zt),i(87,146,2,19,18,mn,12,19,O);for(let g=0;g<4;g++)h(10,49,40+g*21,76-g*5,22,[qt,Eo,it,Xt][g],O);h(10,49,126,44,7,bs,Zt),h(10,49,135,32,4,2700627,Zt),h(-2,66,139,10,2,9556450,Qe);for(let g=0;g<3;g++)l(-97+g*9,36,52,4,91,6,5327186);for(let g=0;g<4;g++)l(-68+g*39,44,-51,25,37,9,Eo)}else if(t==="veil"){l(0,67,0,191,254,51,Xt),l(4,70,0,192,243,44,ni);for(let g of[-27,27])l(0,70,g,208,262,13,bs);l(-89,70,0,31,260,74,4470098);for(let g of[-40,-18,155,176])l(-89,g,0,34,8,77,it,O);f(98,70,36,125);for(let g of[-1,1]){c([8,44,38],[g*67,112,38],11,it,O);for(let v=0;v<3;v++)l(7+g*(35+12*v),83-v*17,39,28,7,9,it,O)}p(8,66,48,19,40,ni),l(27,-56,1,19,49,6,mn)}else if(t==="swap"){l(0,60,0,299,187,28,14067058),l(0,61,10,288,180,20,ni),n([[-146,149,25],[146,149,25],[0,34,32]],16500621);for(let g of[-1,1])c([g*143,151,26],[0,34,34],3,qt),c([g*141,-24,26],[g*36,57,25],2,qt);h(0,43,27,39,12,mn,0,13),h(0,43,40,30,8,12399928,O,12),p(0,43,50,13,21,ni),l(0,60,-18,266,159,4,13469532),l(0,61,-22,255,149,4,ni)}else if(t==="seal")l(0,-42,0,211,55,138,qt,O),l(0,-60,0,218,15,146,5317420),l(0,-12,0,196,17,129,it,O),i(0,-5,0,60,27,it,12,39,O),i(0,22,0,43,42,pc,12,27),i(0,64,0,27,64,9650476,12,60),i(0,127,0,60,45,10570036,12,48),i(0,172,0,48,15,it,12,33,O),i(0,59,0,34,8,it,12,33,O),p(0,-37,71,16,22,ni);else if(t==="witness"){for(let g=0;g<3;g++){let v=126-14*g,m=g*13;l(0,120,m,2*v,129-g*15,19,[qt,ni,bs][g],g<2?O:0),n([[-v,66+g*2,m+10],[v,66+g*2,m+10],[0,-86+14*g,m+10]],[qt,ni,bs][g])}h(0,82,37,54,13,1583428);for(let g=0;g<5;g++){let v=nt*g/5,m=u=>[Math.sin(u)*77,82+Math.cos(u)*77,54];n([[0,82,64],m(v),m(v+2*nt/5)],g%2?it:ni,O)}p(0,82,63,25,30,it);for(let g of[-1,1])for(let v=0;v<3;v++)l(g*(84-v*12),96-v*26,41,8,21,6,it,O)}else if(t==="shift"){h(0,207,-10,28,17,it,O),h(0,207,8,15,4,Xt),l(0,176,1,36,26,41,qt,O),h(0,55,-22,124,48,qt,O),h(0,55,27,121,9,it,O),h(0,55,37,107,8,1452089);for(let g=0;g<12;g++){let v=Math.sin(g*nt/12),m=Math.cos(g*nt/12);c([v*80,55+m*80,49],[v*97,55+m*97,49],4,ni,O)}s(4,0,55,57,()=>c([0,55,57],[4,120,57],4,16412756,Qe)),c([4,55,54],[-42,78,54],5,it,O),h(0,55,58,13,8,it,O)}else if(t==="bag"){l(0,43,0,218,204,64,7553066),l(0,54,5,228,173,69,13210712),l(0,85,40,222,116,9,9786423),n([[-111,134,47],[111,134,47],[94,87,47],[0,31,48],[-94,87,47]],15910797);for(let g of[-1,1])c([0,33,50],[g*96,90,50],3,qt,O),l(g*79,39,1,15,198,79,6173994),x(g*79,12,45),l(g*50,161,0,14,52,20,Xt),l(g*50,144,0,24,18,24,it,O);l(0,188,0,110,18,22,pc),l(0,192,0,74,18,26,6765610),h(0,43,48,36,9,8659254,0,12),h(0,43,58,29,5,13579584,0,12),p(0,43,64,12,16,it)}else if(t==="polygraph"){l(0,56,-5,262,220,94,Xt),l(0,56,42,245,200,12,qt,O),l(0,56,50,237,192,11,4281957),l(0,86,55,211,111,13,Xt),l(0,86,63,194,96,5,931899);for(let v=-3;v<=3;v++)l(v*24,86,67,1.6,93,2,2909027);for(let v=-1;v<=1;v++)l(0,86+v*25,67,192,1.6,2,2909027);let g=[[-95,80],[-64,80],[-47,103],[-31,80],[-15,80],[2,125],[20,49],[36,94],[52,80],[93,80]];g.slice(1).forEach(([v,m],u)=>c([...g[u],71],[v,m,71],3.4,8323019,Qe));for(let v of[-80,80])h(v,-4,56,21,16,Xt,O),h(v,-4,72,16,3,it,O),l(v,-4,77,4,16,3,Xt);for(let v of[-1,0,1])l(v*23,-5,60,14,11,6,v?Ms:Ss,Qe);for(let v of[-89,89])l(v,-61,0,41,14,71,qt,O)}else if(t==="serum"){i(0,-74,0,66,17,qt,12,77,O),i(0,-57,0,76,127,3771804,12,83,Zt),i(0,70,0,83,49,9629413,12,35,Zt),i(0,119,0,34,48,3771804,12,34,Zt),i(0,160,0,43,17,it,12,43,O),i(0,177,0,27,31,11890492,10,33),i(0,207,0,34,5,15316860,10),i(0,-19,0,81,61,16768949,12,84),p(0,10,86,18,25,1794662);for(let m of[-36,-22])c([m,58,74],[m,72,74],3,ni,Qe);for(let m of[-.4,2.9])o(0,0,0,m,()=>l(-52,-39,58,6,17,6,9629413,Qe))}else if(t==="taser"){l(0,53,0,168,268,67,Xt),l(0,60,0,184,220,79,13991465),l(0,69,41,152,172,13,3419448);for(let g of[-1,1])l(84*g,70,45,9,180,6,it,O),l(53*g,188,0,33,25,45,qt,O),l(53*g,205,0,22,12,33,9761773,Qe);for(let g=-2;g<=2;g++)l(g*22,-50,37,10,28,7,Eo);n([[6,144,50],[-51,55,50],[-6,55,50],[41,144,50]],16764214,Qe),n([[-8,83,51],[50,83,51],[-26,-5,51]],16771695,Qe),l(0,72,-43,111,120,8,Eo);for(let g=-2;g<=2;g++)l(0,72+g*18,-49,90,6,6,Xt)}else if(t==="coffee"){for(let[u,y,d,_,M]of[[-92,119,10,2311766,139],[-82,139,9,it,141],[-73,141,5,16770490,134]])i(-13,u,0,y,d,_,24,M,_===it?O:0);i(-19,-68,0,58,13,qt,16,63,O),i(-19,-55,0,63,107,16770490,16,91),i(-19,-29,0,71,51,2311766,16,84);for(let[u,y]of[[-31,71],[22,85]])i(-19,u,0,y,5,it,16,y+1,O);i(-19,52,0,93,10,qt,16,93,O),i(-19,62,0,93,4,ni,16,91),i(-19,66,0,79,1,4858905,20),i(-19,67,0,71,1,9585442,20),i(-21,68,-3,61,1,4857877,20);let m=[[61,42,0],[111,44,0],[127,24,0],[126,-6,0],[105,-25,0],[45,-38,0]];m.slice(1).forEach((u,y)=>c(m[y],u,12,16770490,O)),e.at(-19,-2,80,0,()=>p(0,0,0,17,20,it));for(let[u,y]of[[-46,118],[10,159]]){let d=[[u,82,2],[u-10,99,2],[u+10,116,1],[u+11,y+6,1],[u-8,y+23,0]];d.slice(1).forEach((_,M)=>c(d[M],_,5-M*.65,16768949,Qe))}}else if(t==="aid"||t==="chest"){let g=t==="aid";l(0,46,0,242,177,125,g?Ms:pc),l(0,93,0,245,8,127,Xt),l(0,-42,0,242,12,125,qt,O);for(let m of[-1,1])l(m*46,147,0,13,36,26,it,O),l(m*95,49,0,13,185,132,g?8830130:zM),x(m*79,87,68);l(0,169,0,103,23,28,Xt),g?(l(0,25,68,115,32,9,h1),l(0,25,68,32,115,9,h1)):(l(0,30,66,90,73,12,qt,O),l(0,30,73,71,53,6,Xt),p(0,30,77,16,22,it))}else if(t==="return"){l(0,24,0,320,88,146,15635526,O),l(0,1,0,326,25,156,Xt),l(-8,96,0,185,71,118,3560040,Zt),l(-8,135,0,201,13,127,it,O),l(-8,152,0,51,21,27,p1,Qe);for(let g of[-1,1]){for(let v of[-1,1])h(v*99,0,g===1?72:-93,45,21,Xt),h(v*99,0,g===1?94:-101,28,9,qt,O),h(v*99,0,g===1?103:-106,12,4,9082531,O),l(g*160,39,v*49,7,21,28,g>0?ni:Ss,Qe);l(-6,103,g*60,11,62,8,it,O);for(let v=0;v<9;v++)l(v*17-74,51+v%2*10,g*73,16,10,5,Xt)}}else if(t==="mirror"){h(0,62,-18,121,36,qt,O,12),h(0,62,20,114,7,bs,Zt,12);for(let g of[-1,1])l(g*53,86,36,90,87,20,ni),l(g*48,81,49,48,26,9,Xt),l(g*72,136,43,63,17,14,it,O),l(g*40,37,42,47,23,15,d1),l(g*83,158,40,14,51,13,it,O);l(0,60,45,36,112,33,d1),p(0,118,55,18,31,bd),l(0,-64,-8,26,56,26,it,O)}else if(t==="split")for(let g of[-1,1])o(g*53,g*18,g*29,g*.32,()=>{l(0,67,0,156,232,18,it,O),l(0,67,0,140,216,21,g===1?mn:Ms),p(0,67,14,37,57,g===1?Ss:bd),f(65,67,14,97)});else HM(e,t,l,h,p,c)}var zM=5385522,h1=15988970,p1=16768642,d1=14259532;function HM(e,t,i,r,a,n){let{drum:s,at:o,beam:l}=e;if(t==="quest"){i(0,60,0,191,210,12,15911303);for(let c of[-1,1]){n([-114,63+c*110,0],[114,63+c*110,0],22,15314284);for(let h of[-1,1])n([h*108,63+c*110,0],[h*129,63+c*110,0],27,it,O)}for(let c=0;c<3;c++)i(-11,139-c*17,8,122-c*31,6,7,11627078);r(10,28,9,40,13,mn),a(10,28,24,18,26,it)}else if(t==="sunstone"||t==="bloodstone"){let c=t==="sunstone",h=c?4514765:16734277;s(0,-74,0,110,22,Xt,10,113),s(0,-52,0,115,14,it,10,103,O),s(0,-38,0,95,17,c?Ms:mn,10,80,O),s(0,-26,0,36,104,c?2139034:13186881,6,83,Zt),s(0,78,0,83,148,h,6,0,Zt);for(let p=0;p<5;p++)o(0,0,0,p*nt/5,()=>{s(0,-26,86,26,69,it,4,0,O),a(0,-40,108,10,13,h)})}else if(["approve","reject","mark"].includes(t)){let c=t==="approve"?Ms:t==="reject"?mn:FM;if(r(0,62,-22,131,47,qt,O),r(0,62,25,132,8,it,O),r(0,62,34,115,6,c),t==="approve")n([-64,63,52],[-15,12,52],15,ni,O),n([-15,12,52],[71,112,52],15,ni,O);else if(t==="reject")for(let h of[-1,1])n([-59*h,124,51],[59*h,1,51],15,ni,O);else{r(0,62,41,76,6,Ss,Qe),r(0,62,47,61,6,c),a(0,62,55,18,22,Ss);for(let h=0;h<4;h++){let p=nt*h/4;n([Math.cos(p)*49,62+Math.sin(p)*49,57],[Math.cos(p)*95,62+Math.sin(p)*95,57],6,it,O)}}}else if(t==="crown"){s(0,-33,0,112,61,qt,12,121,O),s(0,-20,0,121,33,it,12,121,O);for(let c=0;c<8;c++)o(0,0,0,nt*c/8,()=>{e.roof(0,20,107,96,c%2?100:146,39,9,13,it,O),s(0,c%2?115:160,107,13,18,ni,6,9,O),a(0,56,127,16,22,c%2?bd:Ss)})}else if(t==="ballot")i(0,23,0,211,133,146,Ms),i(0,82,0,227,23,159,qt,O),i(0,94,0,139,7,22,Xt),i(0,129,0,109,111,9,ni),i(0,171,0,114,9,10,it),a(0,18,75,20,27,it);else if(t==="lantern"){s(0,-64,0,91,33,Xt,8,79),s(0,-33,0,84,14,it,8,85,O),s(0,-17,0,62,146,p1,8,61,Qe);for(let c=0;c<8;c++)o(0,0,0,c*nt/8,()=>i(0,48,67,10,171,10,qt,O));s(0,122,0,95,52,it,8,41,O),s(0,174,0,42,16,Xt,8,38),r(0,209,-6,26,13,it,O),r(0,209,7,16,4,Xt)}}function Co(e){let t=e[0],i=e[1],r=e[2];return Math.sqrt(t*t+i*i+r*r)}function Ed(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function BM(e,t,i,r){return e[0]=t,e[1]=i,e[2]=r,e}function m1(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e}function g1(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e}function VM(e,t,i){return e[0]=t[0]*i[0],e[1]=t[1]*i[1],e[2]=t[2]*i[2],e}function GM(e,t,i){return e[0]=t[0]/i[0],e[1]=t[1]/i[1],e[2]=t[2]/i[2],e}function Md(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e}function $M(e,t){let i=t[0]-e[0],r=t[1]-e[1],a=t[2]-e[2];return Math.sqrt(i*i+r*r+a*a)}function WM(e,t){let i=t[0]-e[0],r=t[1]-e[1],a=t[2]-e[2];return i*i+r*r+a*a}function v1(e){let t=e[0],i=e[1],r=e[2];return t*t+i*i+r*r}function jM(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function qM(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}function Ad(e,t){let i=t[0],r=t[1],a=t[2],n=i*i+r*r+a*a;return n>0&&(n=1/Math.sqrt(n)),e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e}function L1(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function x1(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[0],o=i[1],l=i[2];return e[0]=a*l-n*o,e[1]=n*s-r*l,e[2]=r*o-a*s,e}function XM(e,t,i,r){let a=t[0],n=t[1],s=t[2];return e[0]=a+r*(i[0]-a),e[1]=n+r*(i[1]-n),e[2]=s+r*(i[2]-s),e}function ZM(e,t,i,r,a){let n=Math.exp(-r*a),s=t[0],o=t[1],l=t[2];return e[0]=i[0]+(s-i[0])*n,e[1]=i[1]+(o-i[1])*n,e[2]=i[2]+(l-i[2])*n,e}function YM(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[3]*r+i[7]*a+i[11]*n+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*a+i[8]*n+i[12])/s,e[1]=(i[1]*r+i[5]*a+i[9]*n+i[13])/s,e[2]=(i[2]*r+i[6]*a+i[10]*n+i[14])/s,e}function KM(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[3]*r+i[7]*a+i[11]*n+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*a+i[8]*n)/s,e[1]=(i[1]*r+i[5]*a+i[9]*n)/s,e[2]=(i[2]*r+i[6]*a+i[10]*n)/s,e}function JM(e,t,i){let r=t[0],a=t[1],n=t[2];return e[0]=r*i[0]+a*i[3]+n*i[6],e[1]=r*i[1]+a*i[4]+n*i[7],e[2]=r*i[2]+a*i[5]+n*i[8],e}function QM(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[0],o=i[1],l=i[2],c=i[3],h=o*n-l*a,p=l*r-s*n,f=s*a-o*r,x=o*f-l*p,g=l*h-s*f,v=s*p-o*h,m=c*2;return h*=m,p*=m,f*=m,x*=2,g*=2,v*=2,e[0]=r+h+x,e[1]=a+p+g,e[2]=n+f+v,e}var e4=(function(){let e=[0,0,0],t=[0,0,0];return function(i,r){Ed(e,i),Ed(t,r),Ad(e,e),Ad(t,t);let a=L1(e,t);return a>1?0:a<-1?Math.PI:Math.acos(a)}})();function t4(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}var fa=class I1 extends Array{constructor(t=0,i=t,r=t){return super(t,i,r),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,i=t,r=t){return t.length?this.copy(t):(BM(this,t,i,r),this)}copy(t){return Ed(this,t),this}add(t,i){return i?m1(this,t,i):m1(this,this,t),this}sub(t,i){return i?g1(this,t,i):g1(this,this,t),this}multiply(t){return t.length?VM(this,this,t):Md(this,this,t),this}divide(t){return t.length?GM(this,this,t):Md(this,this,1/t),this}inverse(t=this){return qM(this,t),this}len(){return Co(this)}distance(t){return t?$M(this,t):Co(this)}squaredLen(){return v1(this)}squaredDistance(t){return t?WM(this,t):v1(this)}negate(t=this){return jM(this,t),this}cross(t,i){return i?x1(this,t,i):x1(this,this,t),this}scale(t){return Md(this,this,t),this}normalize(){return Ad(this,this),this}dot(t){return L1(this,t)}equals(t){return t4(this,t)}applyMatrix3(t){return JM(this,this,t),this}applyMatrix4(t){return YM(this,this,t),this}scaleRotateMatrix4(t){return KM(this,this,t),this}applyQuaternion(t){return QM(this,this,t),this}angle(t){return e4(this,t)}lerp(t,i){return XM(this,this,t,i),this}smoothLerp(t,i,r){return ZM(this,this,t,i,r),this}clone(){return new I1(this[0],this[1],this[2])}fromArray(t,i=0){return this[0]=t[i],this[1]=t[i+1],this[2]=t[i+2],this}toArray(t=[],i=0){return t[i]=this[0],t[i+1]=this[1],t[i+2]=this[2],t}transformDirection(t){let i=this[0],r=this[1],a=this[2];return this[0]=t[0]*i+t[4]*r+t[8]*a,this[1]=t[1]*i+t[5]*r+t[9]*a,this[2]=t[2]*i+t[6]*r+t[10]*a,this.normalize()}},_1=new fa,i4=1,r4=1,y1=!1,P1=class{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=i4++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let i in t)this.addAttribute(i,t[i])}addAttribute(e,t){if(this.attributes[e]=t,t.id=r4++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){let t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:i,type:r})=>{if(!this.attributes[i]){console.warn(`active attribute ${i} not being supplied`);return}let a=this.attributes[i];this.gl.bindBuffer(a.target,a.buffer),this.glState.boundBuffer=a.buffer;let n=1;r===35674&&(n=2),r===35675&&(n=3),r===35676&&(n=4);let s=a.size/n,o=n===1?0:n*n*4,l=n===1?0:n*4;for(let c=0;c<n;c++)this.gl.vertexAttribPointer(t+c,s,a.type,a.normalized,a.stride+o,a.offset+c*l),this.gl.enableVertexAttribArray(t+c),this.gl.renderer.vertexAttribDivisor(t+c,a.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((r,{name:a})=>{let n=this.attributes[a];n.needsUpdate&&this.updateAttribute(n)});let i=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(i=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){let e=this.attributes.position;if(e.data)return e;if(!y1)return console.warn("No position buffer data found to compute bounds"),y1=!0}computeBoundingBox(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||(this.bounds={min:new fa,max:new fa,center:new fa,scale:new fa,radius:1/0});let r=this.bounds.min,a=this.bounds.max,n=this.bounds.center,s=this.bounds.scale;r.set(1/0),a.set(-1/0);for(let o=0,l=t.length;o<l;o+=i){let c=t[o],h=t[o+1],p=t[o+2];r.x=Math.min(c,r.x),r.y=Math.min(h,r.y),r.z=Math.min(p,r.z),a.x=Math.max(c,a.x),a.y=Math.max(h,a.y),a.z=Math.max(p,a.z)}s.sub(a,r),n.add(r,a).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||this.computeBoundingBox(e);let r=0;for(let a=0,n=t.length;a<n;a+=i)_1.fromArray(t,a),r=Math.max(r,this.bounds.center.squaredDistance(_1));this.bounds.radius=Math.sqrt(r)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}},a4=1,b1={},D1=class{constructor(e,{vertex:t,fragment:i,uniforms:r={},transparent:a=!1,cullFace:n=e.BACK,frontFace:s=e.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=r,this.id=a4++,t||console.warn("vertex shader not supplied"),i||console.warn("fragment shader not supplied"),this.transparent=a,this.cullFace=n,this.frontFace=s,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:i})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${M1(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${M1(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let i=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let n=0;n<i;n++){let s=this.gl.getActiveUniform(this.program,n);this.uniformLocations.set(s,this.gl.getUniformLocation(this.program,s.name));let o=s.name.match(/(\w+)/g);s.uniformName=o[0],s.nameComponents=o.slice(1)}this.attributeLocations=new Map;let r=[],a=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let n=0;n<a;n++){let s=this.gl.getActiveAttrib(this.program,n),o=this.gl.getAttribLocation(this.program,s.name);o!==-1&&(r[o]=s.name,this.attributeLocations.set(s,o))}this.attributeOrder=r.join("")}setBlendFunc(e,t,i,r){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=i,this.blendFunc.dstAlpha=r,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,i){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=i}setStencilOp(e,t,i){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=i}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((i,r)=>{let a=this.uniforms[r.uniformName];for(let n of r.nameComponents){if(!a)break;if(n in a)a=a[n];else{if(Array.isArray(a.value))break;a=void 0;break}}if(!a)return S1(`Active uniform ${r.name} has not been supplied`);if(a&&a.value===void 0)return S1(`${r.name} uniform is missing a value parameter`);if(a.value.texture)return t=t+1,a.value.update(t),Sd(this.gl,r.type,i,t);if(a.value.length&&a.value[0].texture){let n=[];return a.value.forEach(s=>{t=t+1,s.update(t),n.push(t)}),Sd(this.gl,r.type,i,n)}Sd(this.gl,r.type,i,a.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function Sd(e,t,i,r){r=r.length?n4(r):r;let a=e.renderer.state.uniformLocations.get(i);if(r.length)if(a===void 0||a.length!==r.length)e.renderer.state.uniformLocations.set(i,r.slice(0));else{if(s4(a,r))return;a.set?a.set(r):o4(a,r),e.renderer.state.uniformLocations.set(i,a)}else{if(a===r)return;e.renderer.state.uniformLocations.set(i,r)}switch(t){case 5126:return r.length?e.uniform1fv(i,r):e.uniform1f(i,r);case 35664:return e.uniform2fv(i,r);case 35665:return e.uniform3fv(i,r);case 35666:return e.uniform4fv(i,r);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return r.length?e.uniform1iv(i,r):e.uniform1i(i,r);case 35671:case 35667:return e.uniform2iv(i,r);case 35672:case 35668:return e.uniform3iv(i,r);case 35673:case 35669:return e.uniform4iv(i,r);case 35674:return e.uniformMatrix2fv(i,!1,r);case 35675:return e.uniformMatrix3fv(i,!1,r);case 35676:return e.uniformMatrix4fv(i,!1,r)}}function M1(e){let t=e.split(`
`);for(let i=0;i<t.length;i++)t[i]=i+1+": "+t[i];return t.join(`
`)}function n4(e){let t=e.length,i=e[0].length;if(i===void 0)return e;let r=t*i,a=b1[r];a||(b1[r]=a=new Float32Array(r));for(let n=0;n<t;n++)a.set(e[n],n*i);return a}function s4(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function o4(e,t){for(let i=0,r=e.length;i<r;i++)e[i]=t[i]}var wd=0;function S1(e){wd>100||(console.warn(e),wd++,wd>100&&console.warn("More than 100 program warnings - stopping logs."))}var Td=new fa,l4=1,U1=class{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:i=150,dpr:r=1,alpha:a=!1,depth:n=!0,stencil:s=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:h="default",autoClear:p=!0,webgl:f=2}={}){let x={alpha:a,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h};this.dpr=r,this.alpha=a,this.color=!0,this.depth=n,this.stencil=s,this.premultipliedAlpha=l,this.autoClear=p,this.id=l4++,f===2&&(this.gl=e.getContext("webgl2",x)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",x)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,i),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,i=0,r=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=i,this.state.viewport.y=r,this.gl.viewport(i,r,e,t))}setScissor(e,t,i=0,r=0){this.gl.scissor(i,r,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,i,r){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===i&&this.state.blendFunc.dstAlpha===r||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=i,this.state.blendFunc.dstAlpha=r,i!==void 0?this.gl.blendFuncSeparate(e,t,i,r):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,i){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===i||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=i||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,i||0))}setStencilOp(e,t,i){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===i||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=i,this.gl.stencilOp(e,t,i))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,i){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][i].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:i,sort:r}){let a=[];if(t&&i&&t.updateFrustum(),e.traverse(n=>{if(!n.visible)return!0;n.draw&&(i&&n.frustumCulled&&t&&!t.frustumIntersectsMesh(n)||a.push(n))}),r){let n=[],s=[],o=[];a.forEach(l=>{l.program.transparent?l.program.depthTest?s.push(l):o.push(l):n.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!t)&&(l.worldMatrix.getTranslation(Td),Td.applyMatrix4(t.projectionViewMatrix),l.zDepth=Td.z)}),n.sort(this.sortOpaque),s.sort(this.sortTransparent),o.sort(this.sortUI),a=n.concat(s,o)}return a}render({scene:e,camera:t,target:i=null,update:r=!0,sort:a=!0,frustumCull:n=!0,clear:s}){i===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(i),this.setViewport(i.width,i.height)),(s||this.autoClear&&s!==!1)&&(this.depth&&(!i||i.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!i||i.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),r&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:n,sort:a}).forEach(o=>{o.draw({camera:t})})}};function c4(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function u4(e,t,i,r,a){return e[0]=t,e[1]=i,e[2]=r,e[3]=a,e}function h4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i*i+r*r+a*a+n*n;return s>0&&(s=1/Math.sqrt(s)),e[0]=i*s,e[1]=r*s,e[2]=a*s,e[3]=n*s,e}function d4(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function f4(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e}function p4(e,t,i){i=i*.5;let r=Math.sin(i);return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=Math.cos(i),e}function w1(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=i[0],l=i[1],c=i[2],h=i[3];return e[0]=r*h+s*o+a*c-n*l,e[1]=a*h+s*l+n*o-r*c,e[2]=n*h+s*c+r*l-a*o,e[3]=s*h-r*o-a*l-n*c,e}function m4(e,t,i){i*=.5;let r=t[0],a=t[1],n=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+s*o,e[1]=a*l+n*o,e[2]=n*l-a*o,e[3]=s*l-r*o,e}function g4(e,t,i){i*=.5;let r=t[0],a=t[1],n=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l-n*o,e[1]=a*l+s*o,e[2]=n*l+r*o,e[3]=s*l-a*o,e}function v4(e,t,i){i*=.5;let r=t[0],a=t[1],n=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+a*o,e[1]=a*l-r*o,e[2]=n*l+s*o,e[3]=s*l-n*o,e}function x4(e,t,i,r){let a=t[0],n=t[1],s=t[2],o=t[3],l=i[0],c=i[1],h=i[2],p=i[3],f,x,g,v,m;return x=a*l+n*c+s*h+o*p,x<0&&(x=-x,l=-l,c=-c,h=-h,p=-p),1-x>1e-6?(f=Math.acos(x),g=Math.sin(f),v=Math.sin((1-r)*f)/g,m=Math.sin(r*f)/g):(v=1-r,m=r),e[0]=v*a+m*l,e[1]=v*n+m*c,e[2]=v*s+m*h,e[3]=v*o+m*p,e}function _4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i*i+r*r+a*a+n*n,o=s?1/s:0;return e[0]=-i*o,e[1]=-r*o,e[2]=-a*o,e[3]=n*o,e}function y4(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e}function b4(e,t){let i=t[0]+t[4]+t[8],r;if(i>0)r=Math.sqrt(i+1),e[3]=.5*r,r=.5/r,e[0]=(t[5]-t[7])*r,e[1]=(t[6]-t[2])*r,e[2]=(t[1]-t[3])*r;else{let a=0;t[4]>t[0]&&(a=1),t[8]>t[a*3+a]&&(a=2);let n=(a+1)%3,s=(a+2)%3;r=Math.sqrt(t[a*3+a]-t[n*3+n]-t[s*3+s]+1),e[a]=.5*r,r=.5/r,e[3]=(t[n*3+s]-t[s*3+n])*r,e[n]=(t[n*3+a]+t[a*3+n])*r,e[s]=(t[s*3+a]+t[a*3+s])*r}return e}function M4(e,t,i="YXZ"){let r=Math.sin(t[0]*.5),a=Math.cos(t[0]*.5),n=Math.sin(t[1]*.5),s=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return i==="XYZ"?(e[0]=r*s*l+a*n*o,e[1]=a*n*l-r*s*o,e[2]=a*s*o+r*n*l,e[3]=a*s*l-r*n*o):i==="YXZ"?(e[0]=r*s*l+a*n*o,e[1]=a*n*l-r*s*o,e[2]=a*s*o-r*n*l,e[3]=a*s*l+r*n*o):i==="ZXY"?(e[0]=r*s*l-a*n*o,e[1]=a*n*l+r*s*o,e[2]=a*s*o+r*n*l,e[3]=a*s*l-r*n*o):i==="ZYX"?(e[0]=r*s*l-a*n*o,e[1]=a*n*l+r*s*o,e[2]=a*s*o-r*n*l,e[3]=a*s*l+r*n*o):i==="YZX"?(e[0]=r*s*l+a*n*o,e[1]=a*n*l+r*s*o,e[2]=a*s*o-r*n*l,e[3]=a*s*l-r*n*o):i==="XZY"&&(e[0]=r*s*l-a*n*o,e[1]=a*n*l-r*s*o,e[2]=a*s*o+r*n*l,e[3]=a*s*l+r*n*o),e}var S4=c4,w4=u4,T4=d4,E4=h4,A4=class extends Array{constructor(e=0,t=0,i=0,r=1){super(e,t,i,r),this.onChange=()=>{},this._target=this;let a=["0","1","2","3"];return new Proxy(this,{set(n,s){let o=Reflect.set(...arguments);return o&&a.includes(s)&&n.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return f4(this._target),this.onChange(),this}set(e,t,i,r){return e.length?this.copy(e):(w4(this._target,e,t,i,r),this.onChange(),this)}rotateX(e){return m4(this._target,this._target,e),this.onChange(),this}rotateY(e){return g4(this._target,this._target,e),this.onChange(),this}rotateZ(e){return v4(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return _4(this._target,e),this.onChange(),this}conjugate(e=this._target){return y4(this._target,e),this.onChange(),this}copy(e){return S4(this._target,e),this.onChange(),this}normalize(e=this._target){return E4(this._target,e),this.onChange(),this}multiply(e,t){return t?w1(this._target,e,t):w1(this._target,this._target,e),this.onChange(),this}dot(e){return T4(this._target,e)}fromMatrix3(e){return b4(this._target,e),this.onChange(),this}fromEuler(e,t){return M4(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return p4(this._target,e,t),this.onChange(),this}slerp(e,t){return x4(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}},R4=1e-6;function C4(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function L4(e,t,i,r,a,n,s,o,l,c,h,p,f,x,g,v,m){return e[0]=t,e[1]=i,e[2]=r,e[3]=a,e[4]=n,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e[9]=h,e[10]=p,e[11]=f,e[12]=x,e[13]=g,e[14]=v,e[15]=m,e}function I4(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function P4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],x=t[11],g=t[12],v=t[13],m=t[14],u=t[15],y=i*o-r*s,d=i*l-a*s,_=i*c-n*s,M=r*l-a*o,b=r*c-n*o,S=a*c-n*l,E=h*v-p*g,w=h*m-f*g,T=h*u-x*g,R=p*m-f*v,L=p*u-x*v,A=f*u-x*m,C=y*A-d*L+_*R+M*T-b*w+S*E;return C?(C=1/C,e[0]=(o*A-l*L+c*R)*C,e[1]=(a*L-r*A-n*R)*C,e[2]=(v*S-m*b+u*M)*C,e[3]=(f*b-p*S-x*M)*C,e[4]=(l*T-s*A-c*w)*C,e[5]=(i*A-a*T+n*w)*C,e[6]=(m*_-g*S-u*d)*C,e[7]=(h*S-f*_+x*d)*C,e[8]=(s*L-o*T+c*E)*C,e[9]=(r*T-i*L-n*E)*C,e[10]=(g*b-v*_+u*y)*C,e[11]=(p*_-h*b-x*y)*C,e[12]=(o*w-s*R-l*E)*C,e[13]=(i*R-r*w+a*E)*C,e[14]=(v*d-g*M-m*y)*C,e[15]=(h*M-p*d+f*y)*C,e):null}function N1(e){let t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],p=e[10],f=e[11],x=e[12],g=e[13],v=e[14],m=e[15],u=t*s-i*n,y=t*o-r*n,d=t*l-a*n,_=i*o-r*s,M=i*l-a*s,b=r*l-a*o,S=c*g-h*x,E=c*v-p*x,w=c*m-f*x,T=h*v-p*g,R=h*m-f*g,L=p*m-f*v;return u*L-y*R+d*T+_*w-M*E+b*S}function T1(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=t[9],x=t[10],g=t[11],v=t[12],m=t[13],u=t[14],y=t[15],d=i[0],_=i[1],M=i[2],b=i[3];return e[0]=d*r+_*o+M*p+b*v,e[1]=d*a+_*l+M*f+b*m,e[2]=d*n+_*c+M*x+b*u,e[3]=d*s+_*h+M*g+b*y,d=i[4],_=i[5],M=i[6],b=i[7],e[4]=d*r+_*o+M*p+b*v,e[5]=d*a+_*l+M*f+b*m,e[6]=d*n+_*c+M*x+b*u,e[7]=d*s+_*h+M*g+b*y,d=i[8],_=i[9],M=i[10],b=i[11],e[8]=d*r+_*o+M*p+b*v,e[9]=d*a+_*l+M*f+b*m,e[10]=d*n+_*c+M*x+b*u,e[11]=d*s+_*h+M*g+b*y,d=i[12],_=i[13],M=i[14],b=i[15],e[12]=d*r+_*o+M*p+b*v,e[13]=d*a+_*l+M*f+b*m,e[14]=d*n+_*c+M*x+b*u,e[15]=d*s+_*h+M*g+b*y,e}function D4(e,t,i){let r=i[0],a=i[1],n=i[2],s,o,l,c,h,p,f,x,g,v,m,u;return t===e?(e[12]=t[0]*r+t[4]*a+t[8]*n+t[12],e[13]=t[1]*r+t[5]*a+t[9]*n+t[13],e[14]=t[2]*r+t[6]*a+t[10]*n+t[14],e[15]=t[3]*r+t[7]*a+t[11]*n+t[15]):(s=t[0],o=t[1],l=t[2],c=t[3],h=t[4],p=t[5],f=t[6],x=t[7],g=t[8],v=t[9],m=t[10],u=t[11],e[0]=s,e[1]=o,e[2]=l,e[3]=c,e[4]=h,e[5]=p,e[6]=f,e[7]=x,e[8]=g,e[9]=v,e[10]=m,e[11]=u,e[12]=s*r+h*a+g*n+t[12],e[13]=o*r+p*a+v*n+t[13],e[14]=l*r+f*a+m*n+t[14],e[15]=c*r+x*a+u*n+t[15]),e}function U4(e,t,i){let r=i[0],a=i[1],n=i[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*a,e[5]=t[5]*a,e[6]=t[6]*a,e[7]=t[7]*a,e[8]=t[8]*n,e[9]=t[9]*n,e[10]=t[10]*n,e[11]=t[11]*n,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function N4(e,t,i,r){let a=r[0],n=r[1],s=r[2],o=Math.hypot(a,n,s),l,c,h,p,f,x,g,v,m,u,y,d,_,M,b,S,E,w,T,R,L,A,C,I;return Math.abs(o)<R4?null:(o=1/o,a*=o,n*=o,s*=o,l=Math.sin(i),c=Math.cos(i),h=1-c,p=t[0],f=t[1],x=t[2],g=t[3],v=t[4],m=t[5],u=t[6],y=t[7],d=t[8],_=t[9],M=t[10],b=t[11],S=a*a*h+c,E=n*a*h+s*l,w=s*a*h-n*l,T=a*n*h-s*l,R=n*n*h+c,L=s*n*h+a*l,A=a*s*h+n*l,C=n*s*h-a*l,I=s*s*h+c,e[0]=p*S+v*E+d*w,e[1]=f*S+m*E+_*w,e[2]=x*S+u*E+M*w,e[3]=g*S+y*E+b*w,e[4]=p*T+v*R+d*L,e[5]=f*T+m*R+_*L,e[6]=x*T+u*R+M*L,e[7]=g*T+y*R+b*L,e[8]=p*A+v*C+d*I,e[9]=f*A+m*C+_*I,e[10]=x*A+u*C+M*I,e[11]=g*A+y*C+b*I,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function k4(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function k1(e,t){let i=t[0],r=t[1],a=t[2],n=t[4],s=t[5],o=t[6],l=t[8],c=t[9],h=t[10];return e[0]=Math.hypot(i,r,a),e[1]=Math.hypot(n,s,o),e[2]=Math.hypot(l,c,h),e}function F4(e){let t=e[0],i=e[1],r=e[2],a=e[4],n=e[5],s=e[6],o=e[8],l=e[9],c=e[10],h=t*t+i*i+r*r,p=a*a+n*n+s*s,f=o*o+l*l+c*c;return Math.sqrt(Math.max(h,p,f))}var F1=(function(){let e=[1,1,1];return function(t,i){let r=e;k1(r,i);let a=1/r[0],n=1/r[1],s=1/r[2],o=i[0]*a,l=i[1]*n,c=i[2]*s,h=i[4]*a,p=i[5]*n,f=i[6]*s,x=i[8]*a,g=i[9]*n,v=i[10]*s,m=o+p+v,u=0;return m>0?(u=Math.sqrt(m+1)*2,t[3]=.25*u,t[0]=(f-g)/u,t[1]=(x-c)/u,t[2]=(l-h)/u):o>p&&o>v?(u=Math.sqrt(1+o-p-v)*2,t[3]=(f-g)/u,t[0]=.25*u,t[1]=(l+h)/u,t[2]=(x+c)/u):p>v?(u=Math.sqrt(1+p-o-v)*2,t[3]=(x-c)/u,t[0]=(l+h)/u,t[1]=.25*u,t[2]=(f+g)/u):(u=Math.sqrt(1+v-o-p)*2,t[3]=(l-h)/u,t[0]=(x+c)/u,t[1]=(f+g)/u,t[2]=.25*u),t}})();function O4(e,t,i,r){let a=Co([e[0],e[1],e[2]]),n=Co([e[4],e[5],e[6]]),s=Co([e[8],e[9],e[10]]);N1(e)<0&&(a=-a),i[0]=e[12],i[1]=e[13],i[2]=e[14];let o=e.slice(),l=1/a,c=1/n,h=1/s;o[0]*=l,o[1]*=l,o[2]*=l,o[4]*=c,o[5]*=c,o[6]*=c,o[8]*=h,o[9]*=h,o[10]*=h,F1(t,o),r[0]=a,r[1]=n,r[2]=s}function z4(e,t,i,r){let a=e,n=t[0],s=t[1],o=t[2],l=t[3],c=n+n,h=s+s,p=o+o,f=n*c,x=n*h,g=n*p,v=s*h,m=s*p,u=o*p,y=l*c,d=l*h,_=l*p,M=r[0],b=r[1],S=r[2];return a[0]=(1-(v+u))*M,a[1]=(x+_)*M,a[2]=(g-d)*M,a[3]=0,a[4]=(x-_)*b,a[5]=(1-(f+u))*b,a[6]=(m+y)*b,a[7]=0,a[8]=(g+d)*S,a[9]=(m-y)*S,a[10]=(1-(f+v))*S,a[11]=0,a[12]=i[0],a[13]=i[1],a[14]=i[2],a[15]=1,a}function H4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i+i,o=r+r,l=a+a,c=i*s,h=r*s,p=r*o,f=a*s,x=a*o,g=a*l,v=n*s,m=n*o,u=n*l;return e[0]=1-p-g,e[1]=h+u,e[2]=f-m,e[3]=0,e[4]=h-u,e[5]=1-c-g,e[6]=x+v,e[7]=0,e[8]=f+m,e[9]=x-v,e[10]=1-c-p,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function B4(e,t,i,r,a){let n=1/Math.tan(t/2),s=1/(r-a);return e[0]=n/i,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=n,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(a+r)*s,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*a*r*s,e[15]=0,e}function V4(e,t,i,r,a,n,s){let o=1/(t-i),l=1/(r-a),c=1/(n-s);return e[0]=-2*o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+i)*o,e[13]=(a+r)*l,e[14]=(s+n)*c,e[15]=1,e}function G4(e,t,i,r){let a=t[0],n=t[1],s=t[2],o=r[0],l=r[1],c=r[2],h=a-i[0],p=n-i[1],f=s-i[2],x=h*h+p*p+f*f;x===0?f=1:(x=1/Math.sqrt(x),h*=x,p*=x,f*=x);let g=l*f-c*p,v=c*h-o*f,m=o*p-l*h;return x=g*g+v*v+m*m,x===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,g=l*f-c*p,v=c*h-o*f,m=o*p-l*h,x=g*g+v*v+m*m),x=1/Math.sqrt(x),g*=x,v*=x,m*=x,e[0]=g,e[1]=v,e[2]=m,e[3]=0,e[4]=p*m-f*v,e[5]=f*g-h*m,e[6]=h*v-p*g,e[7]=0,e[8]=h,e[9]=p,e[10]=f,e[11]=0,e[12]=a,e[13]=n,e[14]=s,e[15]=1,e}function E1(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e[3]=t[3]+i[3],e[4]=t[4]+i[4],e[5]=t[5]+i[5],e[6]=t[6]+i[6],e[7]=t[7]+i[7],e[8]=t[8]+i[8],e[9]=t[9]+i[9],e[10]=t[10]+i[10],e[11]=t[11]+i[11],e[12]=t[12]+i[12],e[13]=t[13]+i[13],e[14]=t[14]+i[14],e[15]=t[15]+i[15],e}function A1(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e[3]=t[3]-i[3],e[4]=t[4]-i[4],e[5]=t[5]-i[5],e[6]=t[6]-i[6],e[7]=t[7]-i[7],e[8]=t[8]-i[8],e[9]=t[9]-i[9],e[10]=t[10]-i[10],e[11]=t[11]-i[11],e[12]=t[12]-i[12],e[13]=t[13]-i[13],e[14]=t[14]-i[14],e[15]=t[15]-i[15],e}function $4(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*i,e[9]=t[9]*i,e[10]=t[10]*i,e[11]=t[11]*i,e[12]=t[12]*i,e[13]=t[13]*i,e[14]=t[14]*i,e[15]=t[15]*i,e}var mc=class extends Array{constructor(e=1,t=0,i=0,r=0,a=0,n=1,s=0,o=0,l=0,c=0,h=1,p=0,f=0,x=0,g=0,v=1){return super(e,t,i,r,a,n,s,o,l,c,h,p,f,x,g,v),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,i,r,a,n,s,o,l,c,h,p,f,x,g,v){return e.length?this.copy(e):(L4(this,e,t,i,r,a,n,s,o,l,c,h,p,f,x,g,v),this)}translate(e,t=this){return D4(this,t,e),this}rotate(e,t,i=this){return N4(this,i,e,t),this}scale(e,t=this){return U4(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?E1(this,e,t):E1(this,this,e),this}sub(e,t){return t?A1(this,e,t):A1(this,this,e),this}multiply(e,t){return e.length?t?T1(this,e,t):T1(this,this,e):$4(this,this,e),this}identity(){return I4(this),this}copy(e){return C4(this,e),this}fromPerspective({fov:e,aspect:t,near:i,far:r}={}){return B4(this,e,t,i,r),this}fromOrthogonal({left:e,right:t,bottom:i,top:r,near:a,far:n}){return V4(this,e,t,i,r,a,n),this}fromQuaternion(e){return H4(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return P4(this,e),this}compose(e,t,i){return z4(this,e,t,i),this}decompose(e,t,i){return O4(this,e,t,i),this}getRotation(e){return F1(e,this),this}getTranslation(e){return k4(e,this),this}getScaling(e){return k1(e,this),this}getMaxScaleOnAxis(){return F4(this)}lookAt(e,t,i){return G4(this,e,t,i),this}determinant(){return N1(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}};function W4(e,t,i="YXZ"){return i==="XYZ"?(e[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(e[0]=Math.atan2(-t[9],t[10]),e[2]=Math.atan2(-t[4],t[0])):(e[0]=Math.atan2(t[6],t[5]),e[2]=0)):i==="YXZ"?(e[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(e[1]=Math.atan2(t[8],t[10]),e[2]=Math.atan2(t[1],t[5])):(e[1]=Math.atan2(-t[2],t[0]),e[2]=0)):i==="ZXY"?(e[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(e[1]=Math.atan2(-t[2],t[10]),e[2]=Math.atan2(-t[4],t[5])):(e[1]=0,e[2]=Math.atan2(t[1],t[0]))):i==="ZYX"?(e[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(e[0]=Math.atan2(t[6],t[10]),e[2]=Math.atan2(t[1],t[0])):(e[0]=0,e[2]=Math.atan2(-t[4],t[5]))):i==="YZX"?(e[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(e[0]=Math.atan2(-t[9],t[5]),e[1]=Math.atan2(-t[2],t[0])):(e[0]=0,e[1]=Math.atan2(t[8],t[10]))):i==="XZY"&&(e[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(e[0]=Math.atan2(t[6],t[5]),e[1]=Math.atan2(t[8],t[0])):(e[0]=Math.atan2(-t[9],t[10]),e[1]=0)),e}var R1=new mc,j4=class extends Array{constructor(e=0,t=e,i=e,r="YXZ"){super(e,t,i),this.order=r,this.onChange=()=>{},this._target=this;let a=["0","1","2"];return new Proxy(this,{set(n,s){let o=Reflect.set(...arguments);return o&&a.includes(s)&&n.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,i=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=i,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return W4(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,i){return R1.fromQuaternion(e),this._target.fromRotationMatrix(R1,t),i||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}},q4=class{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new mc,this.worldMatrix=new mc,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new fa,this.quaternion=new A4,this.scale=new fa(1),this.rotation=new j4,this.up=new fa(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,i=this.children.length;t<i;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,i=this.children.length;t<i;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}};function X4(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}function Z4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i+i,o=r+r,l=a+a,c=i*s,h=r*s,p=r*o,f=a*s,x=a*o,g=a*l,v=n*s,m=n*o,u=n*l;return e[0]=1-p-g,e[3]=h-u,e[6]=f+m,e[1]=h+u,e[4]=1-c-g,e[7]=x-v,e[2]=f-m,e[5]=x+v,e[8]=1-c-p,e}function Y4(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function K4(e,t,i,r,a,n,s,o,l,c){return e[0]=t,e[1]=i,e[2]=r,e[3]=a,e[4]=n,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e}function J4(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}function Q4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*s-o*c,f=-h*n+o*l,x=c*n-s*l,g=i*p+r*f+a*x;return g?(g=1/g,e[0]=p*g,e[1]=(-h*r+a*c)*g,e[2]=(o*r-a*s)*g,e[3]=f*g,e[4]=(h*i-a*l)*g,e[5]=(-o*i+a*n)*g,e[6]=x*g,e[7]=(-c*i+r*l)*g,e[8]=(s*i-r*n)*g,e):null}function C1(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=i[0],x=i[1],g=i[2],v=i[3],m=i[4],u=i[5],y=i[6],d=i[7],_=i[8];return e[0]=f*r+x*s+g*c,e[1]=f*a+x*o+g*h,e[2]=f*n+x*l+g*p,e[3]=v*r+m*s+u*c,e[4]=v*a+m*o+u*h,e[5]=v*n+m*l+u*p,e[6]=y*r+d*s+_*c,e[7]=y*a+d*o+_*h,e[8]=y*n+d*l+_*p,e}function eS(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=i[0],x=i[1];return e[0]=r,e[1]=a,e[2]=n,e[3]=s,e[4]=o,e[5]=l,e[6]=f*r+x*s+c,e[7]=f*a+x*o+h,e[8]=f*n+x*l+p,e}function tS(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=Math.sin(i),x=Math.cos(i);return e[0]=x*r+f*s,e[1]=x*a+f*o,e[2]=x*n+f*l,e[3]=x*s-f*r,e[4]=x*o-f*a,e[5]=x*l-f*n,e[6]=c,e[7]=h,e[8]=p,e}function iS(e,t,i){let r=i[0],a=i[1];return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=a*t[3],e[4]=a*t[4],e[5]=a*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function rS(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],x=t[11],g=t[12],v=t[13],m=t[14],u=t[15],y=i*o-r*s,d=i*l-a*s,_=i*c-n*s,M=r*l-a*o,b=r*c-n*o,S=a*c-n*l,E=h*v-p*g,w=h*m-f*g,T=h*u-x*g,R=p*m-f*v,L=p*u-x*v,A=f*u-x*m,C=y*A-d*L+_*R+M*T-b*w+S*E;return C?(C=1/C,e[0]=(o*A-l*L+c*R)*C,e[1]=(l*T-s*A-c*w)*C,e[2]=(s*L-o*T+c*E)*C,e[3]=(a*L-r*A-n*R)*C,e[4]=(i*A-a*T+n*w)*C,e[5]=(r*T-i*L-n*E)*C,e[6]=(v*S-m*b+u*M)*C,e[7]=(m*_-g*S-u*d)*C,e[8]=(g*b-v*_+u*y)*C,e):null}var aS=class extends Array{constructor(e=1,t=0,i=0,r=0,a=1,n=0,s=0,o=0,l=1){return super(e,t,i,r,a,n,s,o,l),this}set(e,t,i,r,a,n,s,o,l){return e.length?this.copy(e):(K4(this,e,t,i,r,a,n,s,o,l),this)}translate(e,t=this){return eS(this,t,e),this}rotate(e,t=this){return tS(this,t,e),this}scale(e,t=this){return iS(this,t,e),this}multiply(e,t){return t?C1(this,e,t):C1(this,this,e),this}identity(){return J4(this),this}copy(e){return Y4(this,e),this}fromMatrix4(e){return X4(this,e),this}fromQuaternion(e){return Z4(this,e),this}fromBasis(e,t,i){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],i[0],i[1],i[2]),this}inverse(e=this){return Q4(this,e),this}getNormalMatrix(e){return rS(this,e),this}},nS=0,O1=class extends q4{constructor(e,{geometry:t,program:i,mode:r=e.TRIANGLES,frustumCulled:a=!0,renderOrder:n=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=nS++,this.geometry=t,this.program=i,this.mode=r,this.frustumCulled=a,this.renderOrder=n,this.modelViewMatrix=new mc,this.normalMatrix=new aS,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}))}};var si=640,Hi=548,vc=360,gc=1.21;function xc(e,t){return[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)]}function Ts([e,t,i],[r,a,n,s]){let o=e*a+i*r;return[si/2+(e*r-i*a)*gc,vc-(t*n-o*s)*gc,t*s+o*n]}var sS=`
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
}`,oS=`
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
}`;function H1(e,t){let i={alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"},r=e.getContext("webgl2",i)||e.getContext("webgl",i);if(!r)return null;let a=new U1({...i,canvas:e,width:si,height:Hi}),n=new D1(r,{vertex:sS,fragment:oS,cullFace:null,uniforms:{orbit:{value:[1,0,1,0]},pose:{value:cn},lighting:{value:cn}}});if(!r.getProgramParameter(n.program,r.LINK_STATUS))return null;let s=new Map;function o(l){s.get(l).geometry.remove(),s.delete(l)}return e.addEventListener("webglcontextlost",l=>{l.preventDefault(),t()},{once:!0}),(l,c,h=cn,p=cn)=>{if(r.isContextLost())return null;if(!s.has(l)){if(l.transient)for(let x of s.keys())x.transient&&o(x);s.size>=24&&o(s.keys().next().value);let f=new P1(r,Im(l));s.set(l,new O1(r,{geometry:f,program:n,frustumCulled:!1}))}return n.uniforms.orbit.value=c,n.uniforms.pose.value=h,n.uniforms.lighting.value=p,a.render({scene:s.get(l),sort:!1,frustumCull:!1,update:!1}),e}}var ws=e=>Math.max(0,Math.min(255,e+.5))|0,lS=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function z1(e,t,i){return lS?4278190080|ws(i)<<16|ws(t)<<8|ws(e):ws(e)<<24|ws(t)<<16|ws(i)<<8|255}function cS(e,t,i,r){let[a,n,s]=i,[o,l,c,h]=t,p=a*l+s*o,f=a*o-s*l,x=n*c-p*h,g=n*h+p*c,v=Math.max(0,-f*.56+x*.74+g*.36),m=.53+.45*v+.16*Math.max(n,0),u=9*(1-v),y=u,d=u*1.48,[_,M,b]=e.rgb,S=e.material;if(r&&(!e.bone||e.bone[3]<3)){let[E,w,T,R]=r,L=S===Qe;_+=E*(L?255-_:.1*_+22)+w*(L?255-_:12-.4*_)+T*(L?147-_:-.34*_),M+=E*(L?244-M:17)+w*(L?87-M:3-.52*M)+T*(L?221-M:-.19*M),b+=E*(L?162-b:-.1*b)+w*(L?53-b:26-.28*b)+T*(L?242-b:37);let A=R*(L?.64:S===po?.2:.36);_+=A*(_+66),M+=A*(M+48),b+=A*(b+24)}if(S===Qe||S===po)return z1(_,M,b);if(S===Gl&&(m=.87+.2*v,u=y=d=0),S===O||S===Zt){let E=Math.pow(Math.max(0,-f*.29+x*.39+g*.875),14);if(S===O)m*=1.12,u+=173*E,y+=117*E,d+=79*E;else{let w=E+.12*Math.max(0,1-g);u+=76*w,y+=161*w,d+=178*w}}if(e.bone){let E=Math.max(0,f*.83+x*.55+g*.03)*(1-Math.max(_,M,b)/255);u+=18*E,y+=23.5*E,d+=35*E}return z1(_*m+u,M*m+y,b*m+d)}function B1(e,t=.8){let i=e.width=Math.round(si*t),r=e.height=Math.round(Hi*t),a=e.getContext("2d"),n=a.createImageData(i,r),s=new Uint32Array(n.data.buffer),o=new Float32Array(i*r);function l(h,p,f,x){let g=h[0],v=p[0],m=f[0],u=h[1],y=p[1],d=f[1],_=Math.max(0,Math.ceil(Math.min(g,v,m))),M=Math.min(i-1,Math.floor(Math.max(g,v,m))),b=Math.max(0,Math.ceil(Math.min(u,y,d))),S=Math.min(r-1,Math.floor(Math.max(u,y,d)));if(_>M||b>S)return;let E=(v-g)*(d-u)-(y-u)*(m-g);if(Math.abs(E)<.001)return;let w=(d-u)/E,T=(g-m)/E,R=(u-y)/E,L=(v-g)/E,A=p[2]-h[2],C=f[2]-h[2];for(let I=b;I<=S;I++){let P=(_-g)*w+(I-u)*T,k=(_-g)*R+(I-u)*L,N=I*i+_;for(let H=_;H<=M;H++,P+=w,k+=R,N++){if(P<-1e-5||k<-1e-5||P+k>1.00001)continue;let V=h[2]+P*A+k*C;V>=o[N]&&(o[N]=V,s[N]=x)}}}let c=[];return(h,p,f=cn,x=null)=>{let[g,v,m,u]=p;s.fill(0),o.fill(-1e5);for(let y of h.faces){let d=ss(y.normal,y.bone,f,!0);if(!y.double&&d[1]*u+(d[0]*v+d[2]*g)*m<-1e-4)continue;let _=cS(y,p,d,x);for(let M=0;M<y.vertices.length;M++){let[b,S,E]=ss(y.vertices[M],y.bone,f),w=b*v+E*g,T=c[M]||(c[M]=[0,0,0]);T[0]=(si/2+(b*g-E*v)*gc)*t,T[1]=(vc-(S*m-w*u)*gc)*t,T[2]=S*u+w*m}for(let M=1;M<y.vertices.length-1;M++)l(c[0],c[M],c[M+1],_)}return a.putImageData(n,0,0),e}}var uS=new Set([...Xl,...Ao,...Ro]);function Mi(e,t="still",i=0,r="idle",a=""){return uS.has(e)?`<span class="piece-body ${t==="spin"?"portable":""}" aria-hidden="true" style="--still:url('./art/pieces/${e}.webp')">
    <canvas width="256" height="219" class="piece-mesh" data-piece="${e}" data-mode="${t}" data-side="${i}" data-pose="${r}"${a?' data-mark="'+a+'"':""}></canvas>
  </span>`:""}var _c=(e,t,i)=>Math.max(t,Math.min(e,i)),hS=e=>e==="sunstone"||e==="bloodstone",dS=new Set(Xl);function fS(e,t,i){let r=Math.sin(t);return e==="cheer"?[r*.19,-1.95+r*.18,2.1+r*.3,0]:e==="signal"?[r*.2,-.17,2.21+r*.27,0]:e==="ready"?[r*.14,-.18,1.36+r*.15,0]:e==="quiet"?[-.42,0,0,0]:[i?.18*r:0,-.12,.14+(i?.036*r:0),0]}function V1(e,t){let i=fc(),r=[],a=0,n=null,s=0,o=!1,l=new Map,c=new WeakMap;function h(d){let{canvas:_,mode:M}=d,S=M==="spin"?640:M==="moment"?410:M==="token"?244:M==="seat"?190:138;return _.width!==S&&(_.width=S,_.height=Math.round(S*Hi/si)),d}function p(d){let _=d.dataset.piece,M=d.dataset.mode,b=Number(d.dataset.side),S=dS.has(_),E=M==="spin",w=M==="seat",[T,R]=S?Hm(_):[0,hS(_)?.22:.13],L=w?b*.44:S?T:b||(["lens","press","return"].includes(_)?-.37:.29),A={canvas:d,ctx:d.getContext("2d"),id:_,mode:M,key:"",free:E,human:S,isSeat:w,posture:d.dataset.pose,begin:i.read(),home:L,restPitch:R,yaw:L,goal:L,pitch:R,tilt:R,hover:0,over:!1,velocity:0,model:S?us(_):f1(_)};return c.set(d,A),h(A)}function f(d,_,M){let{canvas:b,id:S,human:E,mode:w,posture:T,free:R,model:L,ctx:A}=d,C=d===n?.slot;if(!L||!b.isConnected)return!1;let I=!t.matches;R&&o&&!C&&I&&(d.goal-=M*.53),!C&&Math.abs(d.velocity)>.01&&(d.goal+=d.velocity*M,d.velocity*=Math.exp(-5*M));let P=C||!I?1:1-Math.exp(-15*M);d.yaw+=(d.goal+d.hover-d.yaw)*P,d.pitch+=(d.tilt-d.pitch)*P;let k=Math.abs(d.goal+d.hover-d.yaw)>.002||Math.abs(d.tilt-d.pitch)>.002||Math.abs(d.velocity)>.01||C,N=w==="moment"&&I,H=I&&(N||d.over||R||T==="signal"||T==="cheer"),V=H?_*.0033:0,j=_c((_-d.begin)/1480,0,1),Q=d.yaw+(N?Math.PI*2*(1-Math.pow(1-j,3)):0),fe=xc(Q,d.pitch),he=E?fS(d.over&&d.isSeat?"signal":T,V,R):[0,0,0,S==="shift"?-V*.62:0];d.hand&&(he=u1(d.hand,he,_,!I)),or[S]&&(he[0]*=.55,he[1]*=.27,he[2]*=.27);let X=[S,w,Q.toFixed(3),d.pitch.toFixed(3),...he.map(Z=>Z.toFixed(2)),d.hand?.lighting[3].toFixed(3)].join("|");if(X===d.key)return k||!!d.hand?.move;d.key=X;let se=!H&&!k&&!R&&!d.hand?.move,te=se&&l.get(X),re=te||e(L,fe,he,d.hand?.lighting);if(A.clearRect(0,0,b.width,b.height),A.drawImage(re,0,0,b.width,b.height),!te&&or[S]&&fe[0]>.45)for(let Z of L.glows){let[ie,ve]=Ts(Z.at,fe),F=b.width/si,Ve=A.createRadialGradient(ie*F,ve*F,0,ie*F,ve*F,Z.r*F*1.6),Ke="#"+Z.color.toString(16).padStart(6,"0");Ve.addColorStop(0,Ke+"a6"),Ve.addColorStop(1,Ke+"00"),A.save(),A.globalCompositeOperation="screen",A.fillStyle=Ve,A.fillRect(ie*F-Z.r*2*F,ve*F-Z.r*2*F,4*Z.r*F,4*Z.r*F),A.restore()}if(se&&!te){let Z=document.createElement("canvas");Z.width=b.width,Z.height=b.height,Z.getContext("2d").drawImage(b,0,0),l.size>=52&&l.delete(l.keys().next().value),l.set(X,Z)}return b.classList.remove("unavailable"),b.classList.add("sculpted"),k||!!d.hand?.move}function x(d){if(a=0,document.hidden||!r.length)return;let _=n||o?17:33;if(s&&d-s<_-1){a=requestAnimationFrame(x);return}let M=_c(s?(d-s)/1e3:.016,.001,.12),b=t.matches?i.read():i.advance(d),S=!1;s=d;for(let w of r)try{f(w,b,M)&&(S=!0)}catch{w.key="",w.canvas.classList.remove("sculpted"),w.canvas.classList.add("unavailable")}let E=r.some(w=>w.canvas.isConnected&&(w.human&&(w.free||w.over||w.posture==="signal"||w.posture==="cheer")||w.id==="shift"&&(w.free||w.over)||w.mode==="moment"&&b-w.begin<1520));!t.matches&&(S||o||n||E)?a=requestAnimationFrame(x):i.pause()}function g(){!a&&r.length&&!document.hidden&&(a=requestAnimationFrame(x))}function v(d,_=!1){i.focus(_),a&&cancelAnimationFrame(a),a=0;let M=Array.from(d.querySelectorAll("canvas[data-piece]")).filter(b=>b.getClientRects().length);r=M.map(b=>{let S=c.get(b)||p(b);return S.isSeat&&(S.posture=b.dataset.pose,S.hand=c1(S.hand,S.posture,b.dataset.mark,t.matches||document.hidden)),S}),n&&!M.includes(n.canvas)&&(n=null),(t.matches||!r.some(b=>b.free))&&(o=!1),s=0,r.length?x(performance.now()):i.pause()}function m(d=0){for(let _ of r.filter(M=>M.free))_.velocity=0,d?_.goal+=d:(_.goal=_.home+Math.round((_.yaw-_.home)/(Math.PI*2))*Math.PI*2,_.tilt=_.restPitch);g()}function u(d){return o=d&&!t.matches&&r.some(_=>_.free),g(),o}document.addEventListener("pointerdown",d=>{if(!d.isPrimary||d.button!==0||n)return;let _=d.target.closest("canvas[data-piece]"),M=c.get(_);if(!M?.free)return;let b=Math.max(100,_.getBoundingClientRect().width);n={slot:M,canvas:_,pointer:d.pointerId,x:d.clientX,y:d.clientY,angle:M.yaw,pitch:M.pitch,width:b,time:performance.now(),last:d.clientX,moved:!1,speed:0},M.velocity=0,M.goal=M.yaw}),document.addEventListener("pointermove",d=>{let _=n;if(!_||d.pointerId!==_.pointer){if(t.matches||d.pointerType!=="mouse")return;let S=d.target.closest(".seat,.cast-seat,.avatar-option,.actions button");for(let E of r){if(E.free)continue;let w=S&&S.contains(E.canvas);!!w!==E.over&&(E.over=!!w,E.hover=w?.37:0,g())}return}let M=d.clientX-_.x;if(Math.abs(M)<4&&!_.moved)return;if(!_.moved){try{_.canvas.setPointerCapture(_.pointer)}catch{n=null;return}_.canvas.classList.add("held"),_.moved=!0}let b=performance.now();_.speed=(d.clientX-_.last)*5500/(_.width*Math.max(8,b-_.time)),_.last=d.clientX,_.time=b,_.slot.goal=_.angle-M*5.5/_.width,_.slot.tilt=_c(_.pitch+(d.clientY-_.y)*.8/_.width,-.14,.52),t.matches&&(s=0),g()},{passive:!0});function y(d){if(!n||d.pointerId!==n.pointer)return;let{slot:_,canvas:M,speed:b,moved:S}=n;n=null,M.classList.remove("held"),M.hasPointerCapture(d.pointerId)&&M.releasePointerCapture(d.pointerId),S&&d.type==="pointerup"&&!t.matches&&(_.velocity=_c(-b,-5,5)),g()}for(let d of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(d,y);return document.addEventListener("visibilitychange",()=>{document.hidden&&(a&&cancelAnimationFrame(a),a=s=0,i.pause(),n?.canvas.classList.remove("held"),n=null)}),{sync:v,auto:u,turn:m}}var pS='<span class="brand"><img alt="" width="43" height="43" src="./art/mark.svg">圆桌密令</span>',bc=e=>pn("sound",e?"speaker":"mute",e?"关闭音效":"开启音效",`aria-pressed="${e}"`),G1={avalon:"crown",undercover:"moon",cipher:"spy"};function $1(e,t){let i=t?"<small>"+(t.linked?"云存档":"我的名片")+"</small>":"";return bi(e.avatar)+"<span>"+Se(e.nickname)+i+"</span>"+ae("down",16)}function W1(e,t,i,r){let a=e.querySelector("main.lobby.theatre");if(!a||a.classList.contains("miniatures")!==i)return!1;let n=e.querySelector(".masthead .profile"),s=a.querySelector(".lobby-foot");if(!n||!s)return!1;let o=$1(t,r);n.dataset.identity!==o&&(n.innerHTML=o,n.dataset.identity=o);let l=s.querySelector(".resume-room"),c=r?.active;return c?(!l||!l.textContent.includes(c.code)||!l.textContent.includes(Tt[c.id]?.name))&&(l?.remove(),s.insertAdjacentHTML("afterbegin",xd(c))):l?.remove(),!0}function Rd(e,t){let i=e?"人物海报":"立体场景",r=ee("artMode",ae(e?"photo":"cube",18)+"<span>"+i+"</span>","art-mode",!1,'aria-label="切换到'+i+'" title="切换到'+i+'"');return`<section class="sheet hall-options"><h2 id="dialog-title">更多</h2>
    ${ee("history",ae("history",20)+"对局记录","secondary")}
    ${ee("models",ae("pawn",20)+"模型馆","secondary")}
    ${r}
    ${ee("sound",ae(t?"speaker":"mute",19)+(t?"关闭音效":"开启音效"),"secondary")}</section>`}function j1(e,t,i=!0,r=null,a=So()){return`<img class="hall-sky" alt="" aria-hidden="true" fetchpriority="high" data-sky="${a.id}" src="./art/night/${a.file}"><header class="masthead${r?" is-online":""}"><div class="bar"><div class="logo-line">${pS}${r?t1():""}</div>
    <nav aria-label="桌游工具">
      ${ee("toolbox",ae("menu",20)+"更多","hall-more",!1,'aria-label="更多" title="对局记录、模型馆、外观与音效" aria-haspopup="dialog"')}
      ${ee("profile",$1(e,r),"profile",!1,'aria-label="编辑头像和昵称" title="编辑头像和昵称"')}
    </nav></div></header>
    <main class="lobby theatre ${i?"miniatures":"portraits"}">
      <div class="welcome"><span class="flourish"></span><h1>${a.title}</h1><span class="flourish"></span></div>
      <div class="posters">${Object.entries(Tt).map(([n,s])=>`
        <article class="poster ${n}">
          <button class="cover" type="button" data-act="choose" data-id="${n}" aria-label="选择${s.name}" aria-describedby="details-${n}">
            ${i?'<span class="vista"></span>'+cc(n):fn(n)}
            <span class="shade"></span><span class="foil"></span>${wo()}
            <span class="genre">${ae(G1[n],17)}${s.type}</span>

            <span class="cover-text" id="details-${n}">
              <strong>${s.name}</strong>${lc(s)}
              <span class="open-label">开桌 ${ae("arrow",17)}</span>
            </span>
          </button>

        </article>`).join("")}
      </div>
      <div class="lobby-foot">${r?.active?xd(r.active):""}${ee("join",ae("ticket",21)+"输入房间号加入"+ae("arrow",18),"join-entry")}</div>
    </main>`}function yc(e,t,i,r){return`<label class="choice-row"><span><strong>${t}</strong><small>${i}</small></span>
    <input data-opt="${e}" type="checkbox" role="switch" ${r?"checked":""}></label>`}function Cd({id:e,count:t,options:i}){if(e==="avalon"){let r=t===10?4:t>=7?3:2,a=i.advanced&&r>2?r===4?"含莫德雷德和奥伯伦":"含莫德雷德":"经典阵容";return`好人 ${t-r} 人　邪恶 ${r} 人 <span>${a}</span>`}if(e==="undercover"){let r=t>=7&&i.double?2:1;return`平民 ${t-r} 人　卧底 ${r} 人 <span>${t>=7?"可选双卧底":"7 人起可选双卧底"}</span>`}return"每人 3 张底牌 <span>探长与主谋各 1 人</span>"}function Ld(e){let t=e?.gameType,i=e?.playerCount;if(!Object.hasOwn(Tt,t)||!Number.isInteger(i)||i<Tt[t].min||i>Tt[t].max)return null;let r=e.speechMode==="free"||e.speechMode==="ordered"?{speechMode:e.speechMode}:{};return t==="avalon"?{...r,gameType:t,playerCount:i,rolePreset:i>=7&&e.rolePreset==="advanced"?"advanced":"classic",hiddenVote:e.hiddenVote===!0,earlyAssassin:e.earlyAssassin===!0}:t==="undercover"?{...r,gameType:t,playerCount:i,undercoverCount:i>=7&&e.undercoverCount===2?2:1}:{...r,gameType:t,playerCount:i}}function q1(e){let t=Ld(e);if(!t)return null;let{gameType:i,playerCount:r}=t;return{id:i,count:r,options:{free:t.speechMode==="free",advanced:t.rolePreset==="advanced",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,double:t.undercoverCount===2},expanded:!1}}function X1(e){let t=e?Tt[e.id].name+" · "+e.count+" 人":"";return`<div class="sheet expired ${e?.id||""}">
    <div class="minor-heading">${ae("clock",16)} ${t||"重新入座"}</div>
    <h2 id="dialog-title">座位已失效</h2>
    <p>房间已关闭或座位已被替换。若朋友还在桌边，可以向房主确认最新房间号。</p>
    ${e?ee("restoreTable",ae("cards",19)+"沿用设置开新桌","primary"):""}
    ${ee("join",ae("ticket",19)+"输入房间号加入",e?"secondary":"primary")}
    ${ee("close","返回大厅","inline")}
  </div>`}function pa(e,t){let{id:i,count:r,options:a}=e,n=Tt[i],s=Array.from({length:n.max-n.min+1},(h,p)=>p+n.min),o={avalon:1,cipher:4}[i],l={avalon:"角色图鉴",cipher:"雾港装备 · 16"}[i],c=o==null?"":ee("browse",ae(o===4?"case":"pair",17)+l,"inline",!1,'data-i="'+o+'"');return`<div class="configuration ${i}">
    <div class="config-art ${i}">
      <div class="setting"><h2 id="dialog-title">${n.name}</h2>${lc(n)}</div>
      <div class="party-preview">${To(i)}</div>
      ${ee("world",ae("expand",16)+"看棋盘","zoom-art",!1,'aria-label="放大场景" data-id="'+i+'"')}
    </div>
    <div class="config-main">
      <div class="between"><span class="minor-heading">${ae(G1[i])} ${i==="cipher"?"雾港对峙 · 独立玩法":"开桌准备"}</span>
        ${ee("rules",ae("book",16)+" 玩法","inline")}</div>
      <h3>${n.intro}</h3>
      <div class="roster">
        <div class="between"><strong>本桌人数 <small>含自己</small></strong>${c}</div>
        <div class="count-chooser" role="group" aria-label="选择人数">
          ${s.map(h=>ee("setCount",String(h),"",!1,`data-i="${h}" aria-label="${h} 人" aria-pressed="${h===r}"`)).join("")}
        </div>
        <small class="lineup" aria-live="polite">${Cd(e)}</small>
      </div>
      <div class="speech-options" role="group" aria-label="发言方式">
        ${ee("speechMode","线上 · 依次发言","",!1,'data-id="ordered" aria-pressed="'+!a.free+'"')}
        ${ee("speechMode","线下 · 自由发言","",!1,'data-id="free" aria-pressed="'+!!a.free+'"')}
      </div>
      ${i==="avalon"?`<details ${e.expanded?"open":""}><summary>进阶设置 ${ae("down",17)}</summary>
        ${r>=7?yc("advanced","进阶角色","7 人起加入莫德雷德，10 人再加入奥伯伦",a.advanced):""}
        ${yc("hiddenVote","隐藏投票","只显示票数，不公布个人选择",a.hiddenVote)}
        ${yc("earlyAssassin","提前刺杀","猜错梅林则好人立即获胜",a.earlyAssassin)}
        </details>`:i==="undercover"&&r>=7?yc("double","两名卧底","平民需找出两名卧底",a.double):""}

      <div class="config-buttons">
        ${ee("create",ae("people",19)+"和朋友开桌","primary")}
        ${ee("quick",ae("play",18)+"单人试玩","secondary")}
        <p class="note">试玩将自动加入 ${r-1} 位虚拟桌友</p>
        ${i==="cipher"?`<div class="guide-entry"><span>Good Cop Bad Cop 实体版</span>
          <div>${ee("manual",ae("people",16)+"实体桌助手","inline")}${ee("library",ae("book",15)+"16 张装备","inline")}</div></div>`:""}
      </div>
    </div></div>`}function Id(e){return`<div class="pawn-preview">${Mi(gi(e).model,"spin",-.28)}</div>
    <span class="pawn-name">${lr[e]} · 左右拖动可旋转</span>`}function Pd(e,t){return lr.map((i,r)=>gi(r).masked===t?ee("avatar",bi(r),"avatar-option",!1,`title="${i}" aria-label="${i}" aria-pressed="${r===e}" data-i="${r}"`):"").join("")}function Z1(e,t=null){return`<form id="profile" class="sheet">
    <h2 id="dialog-title">你的桌边名片</h2>
    <div id="pawn-choice">${Id(e.avatar)}</div>
    <div class="look-tabs" role="group" aria-label="头像系列">
      ${["动物","面具"].map((i,r)=>ee("avatarGroup",i,"look-tab",!1,'data-i="'+r+'" aria-pressed="'+(Number(gi(e.avatar).masked)===r)+'"')).join("")}
    </div>
    <div class="avatars" id="looks">${Pd(e.avatar,gi(e.avatar).masked)}</div>
    <label for="nickname">昵称</label>
    <input class="field" id="nickname" name="nickname" maxlength="10" autocomplete="nickname" placeholder="输入昵称" value="${Se(e.nickname)}" required>
    <button class="primary">保存名片</button>${t?i1(t.linked):""}</form>`}function Mc(e,t,i=!1){return`<form id="join" class="sheet"><div class="minor-heading">${ae("ticket")} 好友邀请</div>
    <h2 id="dialog-title">加入房间</h2>

    <p class="note">${i?t?"收到好友邀请。确认昵称后就能入座。":"输入朋友分享的六位房间号。微信和网页都能加入。":"请向房主索取这个网页版的 6 位房间号。"}</p>
    <input id="room-number" name="code" required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" class="field code" placeholder="000000" aria-label="6 位房间号" autocomplete="off" value="${Se(t)}">
    <label for="nickname">我的昵称</label>
    <div class="identity-edit">${bi(e.avatar)}<input class="field" name="nickname" id="nickname" value="${Se(e.nickname)}" required maxlength="10"></div>
    <button class="primary" ${t.length===6?"":"disabled"}>加入房间 ${ae("arrow",18)}</button>
  </form>`}function Y1(e){return`<div class="sheet"><h2 id="dialog-title">对局记录</h2><p class="note">仅保留本机最近 30 局的公开结果。</p>
    ${e.length?`<div class="history-list">${e.map(({id:t,at:i,score:r,count:a,winner:n,trace:s})=>`<div class="history-card ${t}">
       <span class="mini-art">${fn(t)}</span>
       <div><strong>${Tt[t].name}</strong><small>${Se(i)}　${Se(a)} 人</small></div>
       <div><strong>${Se(n)}</strong><small>${Se(r)}</small>
         ${Array.isArray(s)&&s.length?'<div class="history-trace" aria-label="历轮任务">'+s.slice(0,5).map(o=>o==="win"?'<i title="成功">'+ae("check",12)+"</i>":'<i class="lost" title="失败">'+ae("close",12)+"</i>").join("")+"</div>":""}
       </div></div>`).join("")}</div>`:`<div class="empty">${ae("history",39)}<p>还没有完成的对局</p>${ee("close","去选一局","secondary")}</div>`}
  </div>`}var Ei=Object.freeze({done:"发言完毕",end:"结束讨论",undo:"撤销确认",again:"再次点击可撤销选择",vote:"确认投票",revote:"重新投票",voted:"你已投票",free:"自由发言",ordered:"依次发言",turn:"轮到你发言",out:"你已出局"}),Dd="说完请点「"+Ei.done+"」",Sc=Object.freeze({sending:"正在提交选票",checking:"正在核对投票状态",retry:"未收到选票，请重新选择"});function wc(e){return!!e&&(typeof e.approved=="boolean"||!!e.players?.length||!!e.mode||!!e.early)}function Tc(e,t){let i=e?.room.game;return!!i&&i.phase==="vote"&&i.phaseId===t&&e.room.status==="playing"&&!!e.privateView&&e.privateView.alive!==!1&&!e.privateView.voted}var mS=e=>e==="speech"||e==="speaking"||e==="discussion";function K1(e,t){let i=e?.room,r=t?.room,a=r?.game,n=a?.lastVote;if(i?.status!=="playing"||r?.status!=="settled"||a?.gameType!=="undercover"||i.game?.gameId!==a.gameId||!n?.eliminatedId||n.tied)return null;let s=r.players.findIndex(l=>l.id===n.eliminatedId);if(s<0||!["undercover","civilian"].includes(n.eliminatedAlignment))return null;let o=n.eliminatedAlignment==="undercover";return{title:o?"抓到卧底":"未抓到卧底",detail:s+1+" 号 "+r.players[s].nickname+" 出局",type:"result",finding:o?"caught":"miss",label:"查看结果"}}function Es(e){let{room:t,privateView:i,me:r}=e,a=t.game;if(!a||!mS(a.phase)||!i)return null;let n=i.alive!==!1&&(!a.aliveIds||a.aliveIds.includes(r)),s=!!i.speechDone,o=t.settings.speechMode==="free"||!t.settings.speechMode&&a.phase==="speech",c=(a.aliveIds?.length??a.seats?.filter(f=>!f.out).length??t.players.length)-(a.spokenCount??a.speechDoneCount??0),h=n&&!s&&(o||a.currentSpeakerId===r),p="还差 "+c+" 人发言";return{can:h,free:o,progress:p,undo:n&&s&&t.settings.speechMode==="free",finish:n&&a.phase==="discussion"&&!!i.actions?.endTalk,detail:n?h?Dd+" · "+p:s&&a.phase==="discussion"&&i.actions?.endTalk?"已确认 · "+p+"，结束将跳过其余发言":s?"已确认 · "+p:p:Ei.out+" · "+p}}var J1={select:"正在组队",speech:"队伍讨论",vote:"投票中",mission:"执行中",vote_result:"投票结束"};function Q1(e,t=0,i=""){let r=e.game;if(r?.gameType!=="avalon"||!Number.isInteger(t)||t<0||t>5)return null;let a=e.players.length,n=e.status==="playing"&&!r.winner,s=p=>e.players.findIndex(f=>f.id===p)+1,o=p=>(p||[]).map(s).filter(Boolean).map(f=>({n:f,name:e.players[f-1].nickname})),l=r.missionResults||[],c=l.filter(p=>p.success).length,h=[];for(let p=5;p>0;p--){if(t?t!==p:p>r.round)continue;let f=l.find(T=>T.round===p),x=n&&p===r.round&&!!J1[r.phase]&&!f,g=(r.voteResults||[]).filter(T=>T.round===p),v=g.find(T=>T.approved),m=x&&["speech","vote","mission"].includes(r.phase),u=o(f?.teamIds||v?.teamIds||(m?r.selectedIds:[])),y=s(f?.captainId||v?.captainId||(x?r.captainId:null)),d=f?!!f.direct:!!(m&&r.forceNext),_=r.missionSizes[p-1],M=f?.threshold||(p===4&&a>=7?2:1),b=f?f.success?"won":"lost":x?"live":"future",S=f?f.success?"任务成功":"任务失败":x?J1[r.phase]:n&&r.phase!=="assassination"?"尚未开始":"未执行",E="";x&&(r.phase==="select"&&(E=r.forceNext?"本次直接出发":"已否决 "+(r.rejectCount||0)+" / 3"),r.phase==="speech"&&(E="已发言 "+r.speechDoneCount+" / "+a),r.phase==="vote"&&(E="已投票 "+r.voteSubmittedCount+" / "+a),r.phase==="mission"&&(E="已出牌 "+r.missionSubmittedCount+" / "+_),r.phase==="vote_result"&&g.length&&(S=v?"提名通过":"提名未通过"));let w=g.map((T,R)=>{let L=p+"-"+(R+1),A=!e.settings.hiddenVote&&Array.isArray(T.choices)&&T.choices.length>0,C=P=>A?o(T.choices.filter(k=>k.approved===P).map(k=>k.playerId)):[],I=T.approve+T.reject;return{key:L,number:R+1,approved:T.approved,approve:T.approve,reject:T.reject,captain:s(T.captainId),width:I?Math.round(100*T.approve/I):0,team:T.approved&&u.length?[]:o(T.teamIds),visible:A,yes:C(!0),no:C(!1),open:A&&i===L}}).reverse();h.push({k:p,round:p,title:S,state:b,current:x,progress:E,team:u,captain:y,direct:d,required:_,threshold:M,rule:M===2?"两张失败牌才会失败":"一张失败牌即失败",teamLabel:m&&!v&&!d?"提名队员":"出发队员",missing:!!f&&!u.length,completed:!!f,failCards:f?.failCards??0,reports:w})}return{expedition:!0,round:t,items:h,won:c,lost:l.length-c,opened:i,heading:r.winner?"本局结束":r.phase==="assassination"?"终局 · 寻找梅林":""}}var Nd={select:"组队",speech:"讨论",discussion:"讨论",vote:"投票",vote_result:"投票结果",mission:"任务",mission_result:"任务结果",assassination:"终局",speaking:"描述",round_result:"揭晓",brief:"确认底牌",turn:"行动",aim:"调整指向",keep:"选择装备",disclose:"公开底牌",duel:"开枪",settlement:"终局"},tg=(e,t)=>e.players.findIndex(i=>i.id===t)+1;function Ai(e,t){let i=tg(e,t);return i?i+" 号 "+Se(e.players[i-1].nickname):"桌友"}var gS=(e,t)=>t.map(i=>Ai(e,i)).join("、");function ig(e,t=null){let i=e.game;if(!i||i.gameType!=="avalon")return"";let r=i.phase==="select"&&Array.isArray(t);if(!r&&!["speech","vote","vote_result","mission","mission_result"].includes(i.phase))return"";let a=r?t:i.selectedIds;if(!a.length&&!r)return"";let n=Array.from({length:i.required},(s,o)=>{let l=a[o],c=tg(e,l);return c?`<span class="crew-seat" title="${Ai(e,l)}"><i>${c}</i><b>${Se(e.players[c-1].nickname)}</b></span>`:'<span class="slot-empty" aria-label="待选">'+ae("plus",14)+"</span>"});return`<div class="crew" aria-label="${r?"正在选择":"本轮队伍"}" data-slots="${i.required}">
    ${n.join("")}${r&&a.length?ee("clearTeam",ae("undo",15)+"重选","redo-pick",!1,'aria-label="重新选择队员"'):""}</div>`}function eg(e){let t=e.game;if(!t)return"已有 "+e.players.length+" 人入座";let i=(r,a,n)=>r+" "+a+" / "+n;switch(t.phase){case"select":return Ai(e,t.captainId)+" 选择 "+t.required+" 名队员";case"speech":case"discussion":return i("已发言",t.speechDoneCount,t.seats?.filter(r=>!r.out).length??e.players.length);case"vote":return i("已投票",t.voteSubmittedCount,t.aliveIds?.length||e.players.length);case"mission":return i("已出牌",t.missionSubmittedCount,t.required);case"speaking":return t.currentSpeakerId?Ai(e,t.currentSpeakerId)+" 发言中":i("已发言",t.spokenCount,t.aliveIds.length);case"assassination":return"等待刺客指出梅林";case"vote_result":return t.lastVote.approved?"提名通过":"提名未通过";case"mission_result":return t.lastMission.success?"远征成功":"远征失败";case"round_result":return t.lastVote.tied?"最高票并列":Ai(e,t.lastVote.eliminatedId)+" 出局";case"settlement":return yi[t.winner]+"胜利";case"duel":return Ai(e,t.duel.from)+" 向 "+Ai(e,t.duel.to)+" 开枪";case"disclose":return"等待"+Ai(e,t.keeperId)+"选择公开牌";case"keep":return"等待"+Ai(e,t.keeperId)+"保留装备";case"turn":case"aim":return"轮到 "+Ai(e,t.actorId);default:return Nd[t.phase]||"正在进行"}}function Ac(e,t=0){return e?.gameType!=="avalon"?"":`<div class="rounds" role="group" aria-label="远征记录">${e.missionSizes.map((i,r)=>{let a=e.missionResults[r],n=a?a.success?"sunstone":"bloodstone":"quest",s=!e.winner&&e.phase!=="assassination"&&e.round===r+1,o=a?a.success?"good":"bad":s?"current":"",l="第 "+(r+1)+" 轮 · "+i+" 人"+(a?a.success?" · 成功":" · 失败":s?" · 本轮":"");return ee("round",Mi(n,"icon")+"<b>"+(a?ae(a.success?"check":"close",14):i)+"</b>","stamp "+o,!1,`data-i="${r+1}" title="${l}" aria-label="查看${l}"${t?' aria-pressed="'+(t===r+1)+'"':s?' aria-current="step"':""}`)}).join("")}</div>`}function kd(e){if(!e)return"";let t=e.gameType==="cipher",i=`<span class="progress-title">第<b>${t?e.turn:e.round}</b>${t?"回合":"轮"}<em>${Nd[e.phase]||"揭晓"}</em></span>`,r=e.gameType==="avalon"?Ac(e):`<div class="score">${t&&e.phase!=="brief"&&!e.duel?`<span>${e.direction===1?"顺":"逆"}时针 · 公池 ${e.supply} / ${e.capacity}</span>`:ae("people",16)+" 在场 "+(t?e.seats.filter(a=>!a.out).length:e.aliveIds.length)+" 人"}</div>`;return`<div class="timeline">${i}${r}</div>`}var Ec=(e,t,i="")=>`<div class="record ${i}"><b>${e}</b><p>${t}</p></div>`;function Ud(e,t){let i=e.map(r=>r.n+" 号 "+Se(r.name)).join("、");return`<div class="quest-people" aria-label="${t}　${i}">${e.map(r=>`<span title="${r.n} 号 ${Se(r.name)}"><i>${r.n}</i><b>${Se(r.name)}</b></span>`).join("")}</div>`}function vS(e){let t=`<span class="vote-count" aria-label="同意 ${e.approve}　反对 ${e.reject}"><span class="agree">同意 <b>${e.approve}</b></span><span class="oppose">反对 <b>${e.reject}</b></span></span>`,r=`<span class="totals">${`<span class="balance" aria-hidden="true"><i style="width:${e.width}%"></i></span>`}${t}</span>`,a=(n,s)=>s.length?`<div class="ballot-side"><small>${n}</small>${Ud(s,n)}</div>`:"";return`<section class="vote-line">
    <div class="report-heading"><strong>提名 ${e.number}</strong>${e.captain?`<small>${e.captain} 号队长</small>`:""}<span class="verdict ${e.approved?"agree":"oppose"}">${e.approved?"通过":"否决"}</span></div>
    ${e.team.length?Ud(e.team,"提名"):""}
    ${e.visible?`<details data-report="${e.key}"><summary>${r}<span class="fold-votes">票型 ${ae("down",13)}</span></summary>
    ${a("同意",e.yes)}${a("反对",e.no)}</details>`:`<div class="hidden-tally">${r}<small>隐藏投票</small></div>`}
  </section>`}function rg(e,t){let i=Q1(e,t);if(!i)return"";let r=a=>a.team.length?`<div class="quest-team"><small>${a.teamLabel}</small>${Ud(a.team,"队员")}</div>`:a.missing?'<small class="roster-gap">这轮未留存出发名单</small>':"";return`<div class="sheet journal avalon quest-log">
    <div class="minor-heading">${ae("flag",16)} 阿瓦隆 · ${e.players.length} 人</div>
    <div class="quest-heading"><h2 id="dialog-title">远征记录</h2><div class="quest-score"><span class="agree">成功 <b>${i.won}</b></span><span class="oppose">失败 <b>${i.lost}</b></span></div></div>
    <div class="quest-nav">${ee("log","全部","all-rounds",!1,'aria-pressed="'+!t+'"')}${Ac(e.game,t)}</div>
    ${!t&&i.heading?`<p class="end-caption">${i.heading}</p>`:""}
    ${i.items.map(a=>`<article class="quest-block ${a.state}">
      <div class="quest-title"><small>第 ${a.round} 轮</small><strong>${a.title}</strong>
        ${a.completed?`<span class="quest-fails">失败牌 <b>${a.failCards}</b> 张</span>`:`<small class="quest-live">${a.progress}</small>`}</div>
      <div class="quest-rule">${a.captain?a.captain+" 号队长 · ":""}${a.required} 人 · ${a.rule}${a.direct?" · 直接出发":""}</div>
      ${r(a)}${a.reports.map(vS).join("")}
    </article>`).join("")}
    ${ee("close",e.game.winner?"回到结算":"回到桌面","secondary")}
  </div>`}function xS(e){let t=e.game;if(!t)return Ec("等待开桌",eg(e),"live");let i=t.gameType,r=e.status==="settled"?"本局结束":(i==="cipher"?"第 "+t.turn+" 回合":"第 "+t.round+" 轮")+" · "+Nd[t.phase],a=i==="avalon"&&t.selectedIds.length&&["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?"<br>队员　"+gS(e,t.selectedIds):"";return Ec(r,eg(e)+a,"live")}function Rc({room:e},t){return t?rg(e,t):""}function Cc({room:e}){let t=e.game,i=e.settings.gameType,r=[];return t?.gameType==="avalon"?rg(e,0):(t?.gameType==="cipher"?t.events.forEach(a=>r.push(Ec("第 "+a.turn+" 回合",Se(a.text)))):t&&t.voteResults.forEach(a=>r.push(Ec(`第 ${a.round} 轮${a.ballot>1?" · 重投":""} · ${a.tied?"平票重投":Ai(e,a.eliminatedId)+" 出局"+(a.eliminatedAlignment?" · "+yi[a.eliminatedAlignment]:"")}`,a.tally.map(n=>Ai(e,n.playerId)+"　"+n.count+" 票").join("<br>")))),`<div class="sheet journal ${i}"><h2 id="dialog-title">本局记录</h2><p>${Tt[i].name} · ${e.players.length} 人在座</p>
    ${xS(e)}${r.reverse().join("")}${ee("close",t?.winner?"回到结算":"回到桌面","secondary")}</div>`)}var _S={9:[[50,13.5],[71,18],[90.5,40],[84,70],[62,86],[38,86],[16,70],[9.5,40],[29,18]],10:[[50,13.5],[71,18],[90.5,35],[90.5,65],[71,82],[50,86.5],[29,82],[9.5,65],[9.5,35],[29,18]]},yS={7:[[50,14],[75,18],[90,51],[67,84],[33,84],[10,51],[25,18]],8:[[50,14],[72,17],[90.5,50],[72,83],[50,86],[28,83],[9.5,50],[28,17]]};function Fd(e,t,i=!1){let r=i?yS[t]:_S[t];if(r)return r[e];let a=2*Math.PI*e/t;return[50+41*Math.sin(a),50-(i?37:38)*Math.cos(a)]}var gn={chief:"探长",boss:"主谋",loyal:"忠诚",crooked:"变节"},Br="ABC",bS={chief:"你是忠警首领。让同伴信任你，一起找出主谋。",boss:"你是黑警首领。隐藏身份，找出对面的探长。",officer:"保护探长。查出主谋，让主谋出局。",insider:"保护主谋。找出探长，让探长出局。"};function Lc(e,t="spin"){return Ao.indexOf(e)<0?"":`<span aria-hidden="true" class="prop-art">${Mi(e,t)}</span>`}function Od(e,t=""){return`<span class="actor actor-avalon" data-art="${e.key}"><img class="figure" draggable="false" alt="${Se(t)}" src="${e.painting}"></span>`}function zd(e){return`<span class="court-seal" aria-hidden="true">
    <img class="personal-seal" draggable="false" alt="" src="${e.seal}">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" focusable="false">
      <path d="M-7-48a48.5 48.5 0 0 0-41 41m0 14a48.5 48.5 0 0 0 41 41m14 0a48.5 48.5 0 0 0 41-41m0-14a48.5 48.5 0 0 0-41-41"/>
      <path fill="currentColor" stroke="none" d="M0-59l3 10-3 6-3-6zM0 59l3-10-3-6-3 6zM-55 0l6-2 4 2-4 2zM55 0l-6-2-4 2 4 2z"/>
    </svg>
  </span>`}function As(e,t,i=0){if(e==="avalon"){let a=Wl[t.role];return a?`<span class="print" aria-hidden="true">${Od(a)}</span>
      <span class="crest-light" aria-hidden="true">${zd(a)}</span>`:""}if(e==="cipher"&&t.roleKey==="double")return'<span class="actor two-faces" aria-hidden="true">'+As("cipher",{roleKey:"chief"})+As("cipher",{roleKey:"boss"})+"</span>";if(e!=="cipher")return"";let r=zr[t.roleKey]?.[0]??0;return`<span class="actor actor-${e}" aria-hidden="true" style="--x:${r%4*100/3}%;--y:${Math.floor(r/4)*100}%"></span>`}function ag(e){return'<span class="actor mask-art" aria-hidden="true" style="--x:'+e%4*100/3+"%;--y:"+Math.floor(e/4)*100+'%"></span>'}function vn(e,t,i=!1){return`<span class="file-chip ${e||"unknown"}"><b>${Br[t]}</b><span>${gn[e]||"未公开"}</span>${e?"<small>"+(i?"明牌":"暗牌")+"</small>":""}</span>`}function Ic(e){return e==="avalon"?"我的身份":e==="undercover"?"我的暗号":"我的档案"}var MS={avalon:["日蚀王庭","圆桌已经集结，你的誓言只属于自己。"],undercover:["假面之夜","记住你的暗号，别让其他人看到。"],cipher:["雾港警署","翻开档案，确认你真正效忠的一方。"]};function SS(e,t,i="reveal"){return`<div class="sheet secret ${t}">
    <div class="minor-heading">${ae("lock",15)} 仅你可见</div>
    <button type="button" data-act="${i}" class="sealed card-back" aria-label="轻触卡背翻开">
      <span class="foil"></span>${wo()}<span class="token">${ae({avalon:"shield",undercover:"mask",cipher:"spy"}[t],44)}</span>
      <span class="back-setting">${MS[t][0]}</span>
      <strong id="dialog-title">${e}</strong>
      <small>请避开他人视线</small>
      <span class="back-crown" aria-hidden="true">${ae("star",14)}${ae("star",22)}${ae("star",14)}</span>
    </button>
    ${ee(i,ae("eye",18)+"翻开查看","primary")}
    <small class="peek-hint">回桌后长按「${e}」速览，松手即藏。</small>
  </div>`}function wS(e,t,i){let r=e.room.game.seats.find(s=>s.id===e.me),a=!!e.privateView.actions.lock;return`<div class="file-row">${[...t].map((s,o)=>{let l=e.privateView.files[Number(s)],c=r.face[Number(s)],h=vn(l,o,c);return a?ee("sortFile",h,i===o?"lifting":"",!1,`aria-label="交换 ${Br[o]} ${gn[l]}" data-i="${o}" aria-pressed="${i===o}"`):h}).join("")}</div>
    ${a?"<small>"+(i==null?"可点两张牌互换位置，确认后锁定。":"再点一张牌，与 "+Br[i]+" 交换。")+"</small>":""}`}function Ki(e,t,i="012",r=null){let{room:a,privateView:n}=e,s=a.settings.gameType,o=a.game;if(!t)return SS(Ic(s),s);let l=a.players.findIndex(u=>u.id===e.me);if(s==="undercover")return`<div class="sheet secret faceup undercover word-card">
    <div class="code-window">
      <span class="confidential">${ae("lock",14)}仅你可见</span>
      <span class="code-label">你的暗号</span>
      <h2 id="dialog-title" class="code-word">${Se(n.word)}</h2>
      <span class="code-rule" aria-hidden="true"></span>
    </div>
    <div class="role-copy"><p>描述一个特征，别直接说出暗号。</p><small>你也可能是卧底。</small></div>
    ${ee("close",ae("lock",18)+"收起，回到桌面","primary")}
  </div>`;let c=s==="avalon",h=s==="cipher",p=n.role,f=c?n.alignment+"阵营":yi[n.alignment]+"阵营",x="";c?x=`<p class="calling">${Se(n.summary)}</p><div class="knowledge">
      <b>${Se(n.knowledgeTitle)}</b>
      ${n.knowledgePlayers.length?`<div class="knows">${n.knowledgePlayers.map(u=>`<span><em>${u.seatNumber}</em> ${Se(u.nickname)}</span>`).join("")}</div>`:""}
      <small>${Se(n.caveat)}</small></div>`:x=`<p>${bS[n.roleKey]||""}</p>${wS(e,i,r)}
      ${n.hand.length?`<div class="gear-line">${Lc(n.hand[0].id,"icon")}<span><b>${Se(n.hand[0].title)}</b> · ${Se(n.hand[0].effect)}</span></div>`:""}`;let g=n.canAssassinate&&a.settings.earlyAssassin&&["select","speech","vote"].includes(o.phase),v=h&&n.actions.lock,m=c?n.alignment==="邪恶":h&&n.alignment==="crooked";return`<div class="sheet secret faceup ${s} ${m?"enemy":""}">
    <div class="role-window">
      ${Hd(s,n,l)}
      <div class="role-overlay" aria-hidden="true"></div><span class="foil"></span>${wo()}
      <span class="confidential" title="离开窗口或 30 秒无操作时自动收起">${ae("lock",14)}仅你可见</span>
      <div class="role-live"><span class="affiliation">${f}</span><h2 id="dialog-title">${Se(p)}</h2></div>
    </div>
    <div class="role-copy">${x}</div>
    ${ee(v?"lock":"close",ae("lock",18)+(v?"确认底牌，入场":"收起，回到桌面"),"primary")}
    ${g?ee("early","提前刺杀","danger"):""}
  </div>`}function Hd(e,t,i){let r=Jh(e,t,i),a=As(e,t,i);return r?`${e==="avalon"?a:`<div class="print">${a}</div>`}
    <div class="figure-display">${Mi(r,"spin",-.32)}</div>
    <div class="face-controls">
      ${ee("togglePrint",ae("photo",15)+"<span>原画</span>","print-toggle",!1,'aria-label="查看原画" aria-pressed="false"')}</div>`:a}function ng(e,t,i,r){let a=e==="undercover"?gi(r).model:Jh(e,t,i);return`<span class="final-portrait ${e}">${a?Mi(a,"token",-.19):As(e,t,i)}</span>`}var Pc={inspect:"调查",draw:"领装备",take:"拿枪牌",aim:"确认指向",fire:"开枪",showFile:"公开底牌",gear:"使用装备",withdraw:"撤回开枪",pass:"不干预",vouch:"替人担保",keep:"保留装备"},Dc=(e,t)=>Se(e.room.players.find(i=>i.id===t)?.nickname||"桌友"),Vr=(e,t)=>e.room.players.findIndex(i=>i.id===t)+1,Va=(e,t)=>Vr(e,t)+" 号 · "+Dc(e,t),ma=(e,t,i="secondary",r="")=>{let a={inspect:"lens",draw:"chest",take:"mark",fire:"mark",vouch:"witness"}[e];return ee("move",(a?Mi(a,"icon"):r?ae(r,17):"")+(t||Pc[e]),i,!1,'data-command="'+e+'"')},Bi=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),sg=e=>`<div class="ack">${ae("check",16)}${e}</div>`,TS=e=>Math.max(0,Math.ceil((e.until-Date.now())/1e3)),pA=Object.fromEntries(ys.map(e=>[e.id,e.title]));function ES(e,t,i){if(i.actions.gear)return"使用装备";let r=i.hand[0]?.id;if(r==="coffee"){if(e.nextId)return"已有下一位行动者";if(t===e.actorId)return"等其他人行动时使用"}return r==="taser"?e.actorId!==t?"限自己的行动阶段":e.seats.find(a=>a.id===t)?.markId?"已有枪牌，不能接手":"暂无可接手的枪牌":r==="bag"&&e.phase==="turn"?"需要两位其他在场玩家和一件装备":"暂无合适时机或目标"}function og(e,t){let{room:i,privateView:r,me:a}=e,n=i.game,s=r.actions,o=t.mode&&s[t.mode];if(!r.alive)return Bi("你已出局","留在桌边旁观，阵营获胜时你也能赢。");if(t.mode!=="fire"&&o&&o.some(f=>f.targetId)){let f={bag:"先点装备持有人，再选接收人。",taser:"先选一位持枪牌的玩家，再选新指向。",serum:"点选一人，由该玩家自行选牌公开。",polygraph:"选一位互查对象。结果只记入双方的私人笔记。"},x={inspect:"点选一名玩家，再私下查看一张暗牌。",take:o.some(g=>g.own!=null)?"点选一名玩家，再选自己的底牌公开。":"底牌已全部公开，点选一名玩家。",aim:"点选新目标，确认前保持原指向。",gear:f[r.hand[0]?.id]||r.hand[0]?.effect};return Bi(t.mode==="gear"?r.hand[0].title:t.mode==="take"?"枪牌要指向谁？":t.mode==="aim"?"改指哪一位？":Pc[t.mode]+" · 点选玩家",x[t.mode],ee("cancelMove","取消选择","secondary"),"select-agent")}if(n.phase==="brief")return s.lock?Bi("确认你的秘密身份","每人三张底牌，只有你能看到自己的完整档案。",ee("private","查看档案","primary")):Bi("等待其他人入场","向桌友隐藏你的身份，开局后不要展示自己的屏幕。",sg("已就绪"));let l=n.seats.find(f=>f.id===a);if(n.phase==="duel"){let f=n.duel,x=Vr(e,f.from),g=Vr(e,f.to),v=f.to===a?x+" 号向你开枪":f.from===a?"你"+yo(g):Kl(x,g);if(s.withdraw)return Bi(v,"全员表态或时间到即结算。结算前可以撤回。",ma("withdraw",null,"secondary"));if(!s.pass)return Bi(v,"等待其他人表态或倒计时结束。",sg("已表态"));let m=s.gear?ee("equipment","用装备","primary"):"",u=s.vouch?"亮一张暗牌可以救下对方。每人仅能担保一次。":s.gear?"可先用「"+r.hand[0].title+"」，表态后不能再用。":"全员表态或时间到即结算。";return Bi(v,u,ma("pass",null,s.gear||s.vouch?"secondary":"primary")+m+(s.vouch?ma("vouch",null,"primary"):""))}if(n.phase==="disclose")return s.showFile?Bi("吐真剂 · 轮到你亮牌","自行选择一张暗牌，确认后全桌可见。",ma("showFile","选择公开的牌","primary","eye")):Bi("等待"+Va(e,n.keeperId)+"亮牌","选牌公开后，继续当前回合。");if(n.phase==="keep")return s.keep?Bi("两件装备只留一件","选好之前，其他行动暂时暂停。",ee("equipment","选择保留","primary")):Bi("等待"+Dc(e,n.keeperId)+"挑选装备","每人只能保留一件。");if(n.phase==="aim")return s.aim?Bi("要更换指向吗？","当前指向 "+Va(e,l.markId),ma("aim","更换目标")+ee("sameAim","保持指向","primary")):Bi("等待"+Dc(e,n.actorId)+"确认指向","确认后轮到下一位。");if(n.actorId!==a)return Bi(Va(e,n.actorId)+" 行动中",l.markId?"你正指向 "+Vr(e,l.markId)+" 号。":"等待对方行动，可查看档案或装备。");let c=(s.inspect?ma("inspect",null,"primary"):"")+(s.draw?ma("draw"):"")+(s.take?ma("take"):"")+(s.fire?ma("fire",yo(Vr(e,l.markId)),"danger"):""),h=un(n,a).filter(f=>f.incoming),p=n.borrowed?"已用电击器，本回合不能开枪。":h.length?h.map(f=>f.from).join("、")+" 号正指向你。":l.markId?"你正指向 "+Vr(e,l.markId)+" 号，调查或领装备后可以改指。":n.supply?"选一项行动。调查结果仅你可见。":"枪牌已领完，可以调查或领装备。";return Bi("轮到你行动",p,c+(s.discuss?ee("discuss","讨论","secondary"):""))}function lg(e,t){if(e.phase==="duel"){let i=e.duel;return`<span>${i.passed.length} / ${e.seats.filter(r=>!r.out).length-1} 已表态</span><strong class="versus">${Kl(Vr(t,i.from),Vr(t,i.to))}</strong>
      <span class="timer" data-until="${i.until}">${t.privateView?.remainingMs==null?TS(i):Math.ceil(t.privateView.remainingMs/1e3)} 秒</span>`}return e.phase==="brief"?`<span>档案确认</span><strong>${e.seats.filter(i=>i.locked).length} / ${e.seats.length}</strong><span>等待入场</span>`:`<span>${e.direction===1?"顺时针":"逆时针"} · 枪牌</span>
    <div class="pool">${Array.from({length:e.capacity},(i,r)=>`<i class="${r<e.supply?"available":""}">${ae("focus",17)}</i>`).join("")}</div>
    <span aria-label="公池剩余 ${e.supply} 枚，共 ${e.capacity} 枚">${e.supply} / ${e.capacity}</span>`}function cg(e,t,i){let r=t.seats.find(c=>c.id===e.id);if(r.out)return{out:!0,tag:"出局"};let a=(t.keeperId||t.actorId)===e.id,n=t.phase==="brief"?r.locked?"已就绪":"":t.duel?.to===e.id?"开枪目标":a?t.phase==="keep"?"选装备":t.phase==="disclose"?"选明牌":"行动中":t.nextId===e.id?"下一位":r.wounded?"受伤":"",s=un(t,i.me),o=s.find(c=>c.from===Vr(i,e.id)),l=s.filter(c=>c.to===Vr(i,e.id));return{active:a,tag:n,mark:o?.to||0,incoming:l.map(c=>c.from),wounded:r.wounded,threatened:t.duel?.to===e.id}}function ug(e,t){let i=e.seats.find(a=>a.id===t),r={chief:"探",boss:"主",loyal:"忠",crooked:"变"};return`<span class="strips" aria-label="公开底牌">${i.face.map((a,n)=>`<i class="${a||""}" title="${Br[n]} ${gn[a]||"未公开"}">${r[a]||Br[n]}</i>`).join("")}</span>`}function hg(e,t){let i=un(e,t);if(!i.length)return"";let r=i.map((a,n)=>`<span class="route-pair${n===0?" focus-route":""}${a.live?" showdown":e.duel?"":a.mine?" own":a.incoming?" incoming":""}" aria-label="${a.label}">${a.live?"<strong>开枪</strong>":""}<b>${a.from}</b><i>→</i><b>${a.to}</b></span>`).join("");return`<div class="marker-ledger" role="group" aria-label="枪牌指向">${e.duel?"":"<strong>枪牌指向</strong>"}${r}</div>`}var AS=(e,t)=>e.privateView.actions[t]||[],Bd=(e,t,i,r,a,n=!1)=>ee(e,r,"slot-option"+(a?" chosen":""),n,`data-key="${t}" data-i="${i}" aria-pressed="${a}"`),RS=(e,t,i)=>`<p class="pick-title">${t[0]?.item==="veil"?"选一张自己的普通明牌":"选一张自己的暗牌"}</p><div class="file-row">${e.privateView.files.map((r,a)=>Bd("pickFile","own",a,vn(r,a,!!e.room.game.seats.find(n=>n.id===e.me).face[a]),i===a,!t.some(n=>n.own===a))).join("")}</div>`,CS={showFile:"吐真剂生效，请选择一张自己的暗牌公开。",inspect:"查验结果仅你可见，自动存进私人笔记。",draw:"如手中已有装备，抽完后必须二选一。",take:"拿枪牌后先瞄准，下次轮到你才能开枪。",fire:"其他人最多有 24 秒用装备或表态。结算前可以撤回。",vouch:"消耗本局唯一的担保机会，阻止本次开枪。",aim:"确认后本回合结束。",withdraw:"撤回后交回枪牌，本回合结束。"};function Uc(e,t){let{mode:i,player:r,slot:a,own:n}=t,s=i==="gear",o=AS(e,i).filter(E=>!E.targetId||E.targetId===r),l=e.room.players[t.recipient]?.id,c=o.find(E=>(E.slot==null||E.slot===a)&&(E.own==null||E.own===n)&&(!E.recipientId||E.recipientId===l)),h=e.room.players.flatMap((E,w)=>o.some(T=>T.recipientId===E.id)?[{i:w,n:w+1,name:E.nickname}]:[]),p=o[0]?.item==="taser"?"接手后指向谁？":"转交给谁？",f=h.length?`<p class="pick-title">${p}</p>
    <div class="recipient-row">${h.map(E=>Bd("pickFile","recipient",E.i,"<b>"+E.n+"</b> <span>"+Se(E.name)+"</span>",t.recipient===E.i)).join("")}</div>`:"",x=r&&e.room.game.seats.find(E=>E.id===r),g=o.some(E=>E.own!=null),v=o.some(E=>E.slot!=null),m=g&&["vouch","draw","take","showFile"].includes(i),u=e0(e.room.game,e.me,i,r),y=u?`<div class="proposed-target"><small>${u.caption} · 确认后生效</small><strong>${u.from} 号　→　${u.to} 号</strong><span>${Dc(e,r)}</span></div>`:x?`<div class="suspect-line">${bi(e.room.players.find(E=>E.id===r).avatar)}<span>${Va(e,r)}</span></div>`:"",d=s?e.privateView.hand[0].effect:CS[i]||"",_=s?e.privateView.hand[0].title:Pc[i],M=v?`<p class="pick-title">点选对方一张暗牌</p>
    <div class="file-row">${x.face.map((E,w)=>{let T=e.privateView.notes.find(A=>A.targetId===r&&A.slot===w),R=T?T.value:E,L=`<span class="file-chip ${R||"unknown"}"><b>${Br[w]}</b><span>${gn[R]||"未查验"}</span>
        <small>${E?"公开":T?"你查过":"暗牌"}</small></span>`;return Bd("pickFile","slot",w,L,w===a,!o.some(A=>A.slot===w))}).join("")}</div>`:"",b=m?"确认后全桌将看见"+(n==null?"你选的底牌":" "+Br[n]+"「"+gn[e.privateView.files[n]]+"」")+"。":"";return{html:`<div class="sheet action-sheet cipher">
    <div class="minor-heading">${ae("lock",15)} 仅你可见</div>
    <h2 id="dialog-title">${_}</h2>${s&&!v&&!g&&!h.length?'<div class="confirm-gear">'+Lc(e.privateView.hand[0].id)+"</div>":""}<p>${d}</p>${y}${f}${M}
    ${g?RS(e,o,n):""}
    ${b?`<p class="alert-cost">${ae("eye",17)} <span data-cost>${b}</span></p>`:""}
    ${ee("commit",u?u.confirm:"确认"+(s?"使用":Pc[i]),i==="fire"?"danger":"primary",!c)}
    ${ee("cancelMove","取消","secondary")}</div>`,ready:c,plan:u,message:b,recipients:h,routeTitle:p}}function Lo(e,t=!1){let i=e.privateView,r=!!i.actions.keep,a=r?"二选一，未保留的装备放回牌库底。":"装备不占一次常规行动。用完即交回牌库。";return`<div class="sheet gear-sheet cipher">
    <div class="minor-heading">${ae("case",16)} 仅你可见</div>
    <h2 id="dialog-title">${r?"选择保留一件":"我的装备"}</h2>
    <p>${i.hand.length?a:"手中没有装备。轮到你时，可以选择领装备。"}</p>
    <div class="kit-list ${r?"two":""}">${i.hand.map((n,s)=>`<div class="${t&&s===i.hand.length-1?"just-drawn":""}">
      ${r?`<span class="kit-label">${s?e.room.game.received?"新收到":"新抽到":"原有"}</span>`:""}
      ${Lc(n.id)}<h3>${Se(n.title)}</h3><small>${Se(n.when)}</small><p>${Se(n.effect)}</p>
      ${r?ee("keep","保留"+n.title,"primary",!1,`data-id="${n.id}"`):ee("move",ES(e.room.game,e.me,i),"primary",!i.actions.gear,'data-command="gear"')}
    </div>`).join("")}</div></div>`}function dg(e,t){let r=(e.room.game.seats.find(n=>n.id===t)?.face||[]).map((n,s)=>n||e.privateView.notes.find(o=>o.targetId===t&&o.slot===s)?.value),a=Jl(r);return a==="blocked"?"三张已核对 · 确认黑警阵营":a==="clear"?"三张已核对 · 未发现黑警":"线索不足，暂不能确认阵营"}function Nc(e){return`<div class="sheet cipher"><div class="minor-heading">${ae("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">查验笔记</h2>
    <p>只保留仍有效的线索。换牌、改签、重排或公开后，旧线索会移除。</p>
    ${e.privateView.notes.map((t,i,r)=>`<div class="record note-row"><div><b>${Va(e,t.targetId)}</b>
      ${r.findIndex(a=>a.targetId===t.targetId)===i?"<small>"+dg(e,t.targetId)+"</small>":""}
      <small>第 ${t.turn} 回合 · ${Br[t.slot]} 位</small></div>
      <strong class="label-${t.value}">${gn[t.value]}</strong></div>`).join("")||"<p>还没有线索。选「调查」后，点一位玩家。</p>"}
    ${ee("close","收好笔记","secondary")}</div>`}function fg(e,t){return`<div class="sheet cipher find"><div class="minor-heading">${ae("lock",16)} 已记入私人笔记</div>
    <h2 id="dialog-title">查验结果</h2><p>${Va(e,t.targetId)} 的 ${Br[t.slot]} 位</p>
    <div class="evidence-card slot-${t.slot}">${vn(t.value,t.slot)}<i class="scan-line" aria-hidden="true"></i></div>
    <p>${dg(e,t.targetId)}。请勿展示屏幕。</p>
    ${ee("close","收起情报","primary")}</div>`}function pg(e,t){let i=e.room.game,r=i.seats.find(n=>n.id===t),a=e.privateView.actions.inspect?.some(n=>n.targetId===t);return`<div class="sheet cipher">
    <div class="guest-object suspect">${Mi(gi(e.room.players.find(n=>n.id===t).avatar).model,"spin",-.29)}</div>
    <h2 id="dialog-title">${Va(e,t)}</h2>
    <p>${r.out?"已出局":r.wounded?"首领受伤":"在场"}　·　${r.markId?"枪牌指向 "+Va(e,i.duel?.from===r.id?i.duel.to:r.markId):"没有枪牌"}</p>
    <div class="file-row">${r.face.map((n,s)=>vn(n,s,!!n)).join("")}</div>
    ${r.vouched==null?"":"<p>"+(r.vouched?"已替人担保":"尚未担保")+" · "+(r.protected?"已被担保过":"未被担保")+"</p>"}
    ${a?ee("checkSeat","调查该玩家","primary",!1,'data-id="'+t+'"'):ee("close","回到桌边","secondary")}</div>`}function mg(){return`<div class="sheet cipher">
    <div class="minor-heading">${ae("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">继续选择装备</h2>
    <p>你有两件装备待取舍。避开他人视线，再打开装备箱。</p>
    ${ee("equipment",ae("case",18)+"挑选装备","primary")}
  </div>`}var LS=(e,t)=>Se(e.players.find(i=>i.id===t)?.nickname||"桌友"),IS=(e,t)=>t.map(i=>Ai(e,i)).join("、"),Ji=(e,t,i="primary",r=!1)=>{let a={success:"sunstone",sabotage:"bloodstone",approve:"approve",reject:"reject",team:"quest",vote:"ballot"}[e];return ee(e,(a?Mi(a,"icon"):"")+t,i,r)},ui=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),Vd=e=>`<div class="ack">${ae("check",17)} ${e}</div>`;function PS(e,t){let{room:i}=e,r=i.game,a=t.free?Ei.free:t.can?Ei.turn:Ai(i,r.currentSpeakerId)+" 发言",n=(t.finish?ee("endTalk",ae("people",16)+Ei.end,"secondary end-talk",!1,'title="结束全桌讨论，回到你的行动"'):"")+(t.can?Ji("speak",Ei.done):t.undo?Ji("undoSpeech",Ei.undo,"secondary"):"");return ui(a,t.detail,n,"discussion")}var DS=e=>Ji("target","确认刺杀","danger",!e),ga=e=>e.room.players.find(t=>t.id===e.me);function US({room:e,privateView:t,me:i},r){let a=e.game,n=o=>Ai(e,o),s=r.players;if(r.early||a.phase==="assassination")return t.canAssassinate?ui("谁是梅林？",s[0]?"已选 "+n(s[0])+" · "+Ei.again:"点选一位玩家。猜错则好人立即获胜。",(r.early?Ji("cancelEarly","取消","secondary"):"")+DS(s.length),"target"):ui("刺客正在寻找梅林","等待刺杀结果，猜错则好人获胜。");switch(a.phase){case"select":return i===a.captainId?ui("选出 "+a.required+" 名远征队员",s.length?Ei.again:a.forceNext?"本次无需投票，发言后直接出发":"你是队长，也可以选自己。",Ji("team","确认队伍","primary",s.length!==a.required),"team"):ui("队长正在选人",n(a.captainId)+" 要选出 "+a.required+" 名队员");case"vote":{if(t.voted)return ui("等待其他人投票","已投票 "+a.voteSubmittedCount+" / "+e.players.length,Vd(Ei.voted));let o=typeof r.approved=="boolean",l=(c,h)=>ee(c?"approve":"reject",(r.approved===c?ae("check",15):"")+h,"secondary ballot-option"+(r.approved===c?" marked":""),!1,'aria-pressed="'+(r.approved===c)+'"');return ui("同意这支队伍吗？",o?Ei.again:r.ballot==="retry"?Sc.retry:(e.settings.hiddenVote?"匿名投票":"结束后公开票型")+"，"+(Math.floor(e.players.length/2)+1)+" 票同意即通过。",l(!1,"反对")+l(!0,"同意")+ee("submitVote",Ei.vote,"primary",!o),"team-ballot")}case"vote_result":return ui(a.lastVote.approved?"提名通过":"提名未通过",`${a.lastVote.approve} 票同意 · ${a.lastVote.reject} 票反对`,"","result");case"mission":{let o=a.threshold===2?"本轮需要两张失败牌才失败。":"一张失败牌即可使任务失败。";return a.selectedIds.includes(i)?ui(t.missionSubmitted?"任务执行中":"秘密选择任务牌",o+"不公开出牌人。",t.missionSubmitted?Vd("已提交任务牌"):(t.canFailMission?Ji("sabotage","失败","danger"):"")+Ji("success","成功")):ui("等待任务队员","你不在队伍中。"+o)}case"mission_result":return ui(a.lastMission.success?"任务成功":"任务失败",`失败牌 ${a.lastMission.failCards} 张 · 已成功 ${a.successCount} 次`,"","result")}return ui("正在入席","等待开局")}function NS({room:e,privateView:t,me:i},r){let a=e.game;if(a.phase==="vote"){if(!t.alive)return ui("等待在场玩家投票","你已出局，本轮仅可旁观。");if(t.voted)return ui("等待其他人投票","已投票 "+a.voteSubmittedCount+" / "+a.aliveIds.length,Vd(Ei.voted));let s=r.players[0];return ui(a.ballot>1?"平票重投":"投给谁？",s?"已选 "+Ai(e,s)+" · "+Ei.again:r.ballot==="retry"?Sc.retry:a.ballot>1?"只能投给 "+a.eligibleVoteIds.filter(o=>o!==i).map(o=>e.players.findIndex(l=>l.id===o)+1).sort((o,l)=>o-l).join("、")+" 号":"点选一名在场玩家，不能投给自己。",Ji("vote",a.ballot>1?Ei.revote:Ei.vote,"primary",!s),"vote")}let n=a.lastVote;return n.tied?ui("最高票并列",IS(e,n.tiedIds)+" 进入重投","","result"):{...ui(n.eliminatedAlignment==="undercover"?"抓到卧底":"未抓到卧底",LS(e,n.eliminatedId)+" 出局，继续下一轮。","","result"),finding:n.eliminatedAlignment==="undercover"?"caught":"miss"}}function kS(e,t,i){let{room:r,me:a}=e,n=r.game,s=!n,o=s?r.capacity:r.players.length,l=n&&r.settings.gameType==="cipher",c=Array.from({length:o},(h,p)=>{let[f,x]=Fd(p,o,l),g=`style="left:${f}%;top:${x}%"`,v=r.players[p];if(!v)return ee("invite",'<span class="seat-face">'+(p+1)+"</span>空位","seat vacant",!1,g+' aria-label="'+(p+1)+' 号空位，邀请朋友"');let m=l?cg(v,n,e):null,u=v.id===a,y=m?.out||n?.aliveIds&&!n.aliveIds.includes(v.id),d=y&&!l?yi[n?.eliminated?.find(j=>j.playerId===v.id)?.alignment]:"",_=v.id===n?.currentSpeakerId,M=v.id===n?.captainId&&n.phase!=="assassination",b=["vote","team","target"].includes(i.type),S=b&&t.players.includes(v.id),E=l&&t.mode&&e.privateView.actions[t.mode]?.some(j=>j.targetId===v.id),w=n?.selectedIds?.includes(v.id)&&n.phase!=="select"&&!t.early&&n.phase!=="assassination",T=n?.phase==="vote"&&n.ballot>1&&n.eligibleVoteIds?.includes(v.id),R=i.type==="team"&&!S&&t.players.length>=n.required,L=l?!t.mode||E:i.type==="team"||i.type==="vote"&&!u&&n.eligibleVoteIds.includes(v.id)||i.type==="target"&&!u,A=l?m.tag:s?v.isHost?"房主":v.ready?"已准备":"未准备":y?d||"已出局":M?"队长":_?"发言中":T?"候选":"",C=!s&&!l&&!b&&!L,I=l?(m.mark?" · 指向"+m.mark+"号":"")+(m.incoming?.length?" · 被"+m.incoming.join("、")+"号指向":""):"",P=p+1+"号 "+Se(v.nickname)+I+(u?"（我）":"")+(A?" · "+A:"")+(d?" · 已出局":"")+(w?" · 队员":""),k=s&&ga(e).isHost&&v.bot,N='<i data-piece="'+gi(v.avatar).model+'"></i>',H=`<span class="seat-status">
        ${A?`<span class="seat-tag">${A}</span>`:""}
        ${S||w?'<span class="seat-mark" aria-hidden="true">'+ae(S?"check":"people",14)+"</span>":""}
        ${m?.wounded&&A!=="受伤"?'<span class="wound" aria-label="受伤">伤</span>':""}
        ${k?'<span class="remove-mark">'+ae("close",14)+"</span>":""}
      </span>
      <span class="seat-face">${N}</span>
      ${l?ug(n,v.id):""}
      <span class="seat-caption"><span class="seat-number" aria-hidden="true">${p+1}</span><b>${Se(v.nickname)}</b>${u?"<em>我</em>":""}</span>`,V=`seat ${m?.mark?"holder":""} ${L&&b?"selectable":""} ${m?.active?"acting":""} ${m?.incoming?.length?"has-incoming":""} ${m?.threatened?"threatened":""} ${E?"eligible":""} ${S||w?"picked":""} ${y?"out":""} ${_?"speaking":""} ${u?"mine":""} ${T?"candidate":""}`;return L||k||C?ee(k?"removeBot":C?"guestInfo":"seat",H,V,R,g+` data-id="${v.id}"${b?' aria-pressed="'+S+'"':""} aria-label="${k?"移除":C?"查看棋子 ":l&&!t.mode?"查看":S?"取消选择":R?"队员已选满，":"选择"}${P}"`):`<div class="${V}" ${g} title="${P}${v.bot?" · 虚拟桌友":""}">${H}</div>`});return`<div class="scene-keys" data-board="${r.settings.gameType}" aria-label="玩家座位">${c.join("")}</div>`}function FS(e){let{room:t}=e,i=ga(e),a=(t.settings.undercoverCount===2?7:Tt[t.settings.gameType].min)-t.players.length,n=t.players.filter(s=>!s.ready).length;return i.isHost?ui(a>0?"还差 "+a+" 人可以开局":n?"还差 "+n+" 人准备":"全员就绪",t.settings.undercoverCount===2&&a>0?"双卧底至少需要 7 人。可以添加虚拟桌友。":t.players.some(s=>s.bot)?"点带 × 的名牌移除虚拟桌友。":"分享房间号，或添加虚拟桌友。",(t.players.length<t.capacity?Ji("addBot",ae("plus",17)+"虚拟桌友","secondary"):"")+Ji("start","开始对局","primary",a>0||!!n)):ui("等待房主开局",i.ready?"你已准备好，可以和桌友聊聊天。":"准备好后请点下方按钮。",Ji("ready",i.ready?"取消准备":"准备",i.ready?"secondary":"primary"))}function Io(e,t){if(e.room.status==="waiting")return FS(e);if(e.room.game?.phase==="vote"&&!e.privateView?.voted&&["sending","checking"].includes(t.ballot)){let r=e.room.game;return ui(Sc[t.ballot],"已投票 "+r.voteSubmittedCount+" / "+(r.aliveIds?.length||e.room.players.length),"","submitting")}let i=Es(e);return i?PS(e,i):{avalon:US,undercover:NS,cipher:og}[e.room.settings.gameType](e,t)}function gg(e,t,i=null){if(i)return`<section class="stage final-moment">
    ${kd(e.room.game)}<div class="board-inner"></div>
    <div class="directive reveal"><div class="instruction" aria-live="polite"><h2 class="finding ${i.finding}">${i.title}</h2>
    <p>${Se(i.detail)} · ${kc(e).winner}</p></div>
    <div class="actions">${ee("results",i.label,"primary")}</div></div>
  </section>`;if(e.room.status==="settled")return HS(e);let{room:r}=e,a=r.game,n=r.settings.gameType,s=!a,o=Io(e,t),l=`<div class="invite"><small>${r.settings.speechMode==="free"?"自由发言":r.settings.speechMode==="ordered"?"依次发言":"房间号"}</small>${ee("copy",e.code+ae("copy",18),"room-code",!1,'aria-label="复制房间号 '+e.code+'"')}${ee("invite","邀请","invite-friends")}</div>`,c=r.players.find(x=>x.disconnected&&!x.bot&&x.id!==e.me&&(ga(e).isHost||x.isHost)),h=c?ee("replacePrompt",Se(c.nickname)+" 已离线 · "+(s?"移出座位":"交给虚拟桌友")+ae("right",14),"absent",!1,'data-id="'+c.id+'"'):"",p=n==="cipher"&&a?.events?.at(-1),f=n==="cipher"&&a?hg(a,e.me):"";return`<section class="stage ${a?"":"waiting"} ${a?.phase==="duel"?"showdown":""} ${o.buttons&&!o.buttons.startsWith("<div")?"new-turn":""}">
    ${h}
    ${a?kd(a):l}${a?.duel?'<div class="scene-clock">'+lg(a,e)+"</div>":""}${a?.duel?'<div class="deadline-line" aria-hidden="true"></div>':""}
    <div class="board-inner">${kS(e,t,o)}</div>
    ${f||(p?`<button class="radio-log" data-act="log">${ae("history",15)} <span>${Se(p.text)}</span> ${ae("right",14)}</button>`:"")}
    <div class="directive ${o.type==="result"?"reveal":""}">
      <div class="instruction" aria-live="polite"><h2${o.finding?' class="finding '+o.finding+'"':""}>${o.title}</h2>${t.early?"":ig(r,o.type==="team"?t.players:null)}<p>${o.detail}</p></div>
      <div class="actions">${o.buttons||'<div class="pending"><i></i><i></i><i></i></div>'}</div>
    </div>
  </section>`}function vg(e,t){let i=e.room.settings.gameType,r=Tt[i],a=(n,s,o)=>ee(n,ae(s,18)+"<span>"+o+"</span>","tool labeled",!1,'aria-label="'+o+'" title="'+o+'"');return`<div class="parlor scene-room ${i}">
    <div class="world-stage" aria-hidden="true"></div>
    <header class="table-bar"><div>${pn("exit","back","离开房间")}<h1>${r.name}</h1>
      <span class="table-id">${ee("copy",ae("ticket",17)+e.code,"inline",!1,'title="复制房间号"')}</span></div>
      <nav>${ee("camera",ae("cube",18),"tool scene-camera",!1,'aria-label="固定视角" title="固定视角" aria-pressed="false"')}${bc(t)}${i==="cipher"&&e.room.status==="playing"?a("notes","dossier","查验笔记"):""}${a("rules","book","玩法说明")}${a("log","history","本局记录")}${ee("discussion",ae("chat"),"tool mobile-chat",!1,'aria-label="查看讨论"')}</nav>
    </header>
    <main class="table-layout">
      <div class="play-surface"><div class="scenery" aria-hidden="true"></div><div id="game-area"></div></div>
      <aside class="sidebar">
        <div id="personal"></div>
        <button class="chat-shade" data-act="dismiss-chat" tabindex="-1" aria-label="回到牌桌"></button>
        <section class="conversation" aria-label="同桌讨论" tabindex="-1"><header><strong>${ae("chat",18)} 同桌讨论</strong><small id="roster"></small>${pn("dismiss-chat","close","收起讨论")}</header>
          <button class="chat-context" type="button" data-act="dismiss-chat" hidden></button>
          <div id="messages" tabindex="0" role="log" aria-label="桌友消息"></div>
          <form id="talk"><input name="message" maxlength="100" placeholder="说点什么…" autocomplete="off" aria-label="讨论消息">
          <button aria-label="发送消息">${ae("send",18)}</button></form>
        </section>
        <button class="chat-preview" data-act="discussion"></button>
      </aside>
    </main>
  </div>`}function xg(e,t){let i=e.room.players.find(r=>r.id===t.playerId);return i?`<div class="message">${bi(i.avatar)}<div><small><em>${e.room.players.indexOf(i)+1}</em> ${Se(i.nickname)}${i.id===e.me?" · 我":i.bot?" · 虚拟桌友":""}</small><p>${Se(t.text)}</p></div></div>`:""}function kc(e){let t=e.room.game,i=t.gameType==="avalon"?t.missionResults.map(r=>r.success?"win":"loss"):[];return{winner:yi[t.winner]+"胜利",trace:i,score:t.gameType==="avalon"?`任务 ${t.successCount} 成 ${t.failCount} 败`:t.gameType==="cipher"?`共 ${t.turn} 回合`:`共 ${t.round} 轮`}}function OS(e){return e.wordReveal?(e.lastVote?.eliminatedAlignment==="undercover"?"抓到卧底 · ":e.lastVote?.eliminatedAlignment==="civilian"?"未抓到卧底 · ":"")+"平民词「"+e.wordReveal.civilianWord+"」　卧底词「"+e.wordReveal.undercoverWord+"」":e.gameType!=="avalon"?e.winReason:e.failCount>=3?"三次远征失败，邪恶阵营获胜。":e.assassinationEarly?e.winner==="evil"?"刺客提前认出梅林，邪恶阵营获胜。":"刺客提前出手猜错了人，好人阵营获胜。":e.successCount>=3?e.winner==="evil"?"三次远征成功，刺客最终认出梅林，邪恶阵营翻盘。":"三次远征成功，刺客没能认出梅林。":e.winReason}function zS(e){if(!ga(e).isHost)return"<small>等待房主开始下一局</small>";let t=e.room.players.length,i=e.room.settings.gameType,r=Object.entries(Tt).filter(([s])=>s!==i).map(([,s])=>s);if(r.some(s=>t>=s.min&&t<=s.max))return ee("switch",ae("shuffle",16)+"换个游戏","inline");let a=Math.min(...r.map(s=>s.min)),n=Math.max(...r.map(s=>s.max));return'<small class="switch-limit">'+(t<a?"其他游戏至少需要 "+a+" 人。":"其他游戏最多支持 "+n+" 人。")+"可返回大厅调整人数。</small>"}function HS(e){let t=e.room.game,{winner:i,score:r}=kc(e),a=t.roleReveals.find(o=>o.playerId===e.me),n=a?(a.alignment===t.winner?"你赢了":"本局落败")+" · "+(a.role||yi[a.alignment]):"",s=OS(t);return`<section class="finish">
    <div class="laurels">
      ${cc(t.gameType)}
      <div class="verdict"><span class="genre">${r}</span><h2>${i}</h2><span class="personal">${Se(n)}</span></div>
    </div>
    <div class="epilogue"><p>${Se(s)}</p></div>
    ${Ac(t)}
    <small class="cast-tip">${t.gameType==="undercover"?"点玩家":"点角色"}查看回顾 ${ae("right",14)}</small>
    <div class="cast" data-total="${t.roleReveals.length}">${t.roleReveals.map((o,l)=>{let c=e.room.players.find(f=>f.id===o.playerId),h=o.alignment===t.winner?'<i class="medal" aria-label="获胜">'+ae("crown",14)+"</i>":"",p=c.id===e.me?"我":Se(c.nickname);return ee("curtain",ng(t.gameType,o,l,c.avatar)+h+"<b>"+p+"</b><small>"+Se(o.role||yi[o.alignment])+"</small>","cast-seat "+(o.alignment===t.winner?"won":"")+(c.id===e.me?" human":""),!1,`data-i="${l}" style="--rank:${l}" aria-label="查看${l+1}号 ${Se(c.nickname)} ${Se(o.role||yi[o.alignment])} ${h?"获胜 ":""}的个人回顾"`)}).join("")}</div>
    <div class="actions">${Ji("home","返回大厅","secondary")}${ga(e).isHost?Ji("rematch",ae("replay",17)+"再来一局"):""}</div>
    ${zS(e)}
  </section>`}function _g(e,t){let i=e.room.game,r=e.room.players.findIndex(o=>o.id===t);if(r<0||!i||e.room.status!=="playing")return"";let a=e.room.players[r],n=[];if(e.room.settings.gameType==="avalon")i.captainId===t&&n.push("本轮队长"),i.selectedIds?.includes(t)&&n.push("本轮队员");else if(i.currentSpeakerId===t&&n.push("发言中"),i.aliveIds&&!i.aliveIds.includes(t)){let o=i.eliminated?.find(l=>l.playerId===t);n.push(o?"第 "+o.round+" 轮出局 · "+yi[o.alignment]:"已出局")}n.length||n.push("在场");let s=e.messages.filter(o=>o.playerId===t).at(-1);return`<div class="sheet public-guest ${e.room.settings.gameType}">
    <div class="minor-heading">${ae("people",15)} 公开棋子 · ${r+1} 号</div>
    <div class="guest-object">${Mi(gi(a.avatar).model,"spin",-.33)}</div>
    <h2 id="dialog-title">${Se(a.nickname)}</h2>
    <p>${n.join(" · ")}${a.bot?" · 虚拟桌友":""}</p>
    ${s?`<blockquote>“${Se(s.text)}”</blockquote>`:""}
    ${ee("close","回到桌面","secondary")}</div>`}var dt,Rs=!0,va="lobby",xn,yg=!1,Mg={lobby:[293.66,440,587.33],avalon:[196,293.66,392,493.88,587.33],undercover:[220,329.63,440,523.25,659.26],cipher:[164.81,246.94,329.63,392,493.88]},bg={select:[1,2],open:[0,1,2],phase:[1,3],duel:[2,0,2,0],done:[0,1,2,3,4],send:[3],cancel:[2,0],crest:[1,3,4],dim:[1,0],rescue:[4,2,3]};function Ga(e,t,i,r,a,n="sine",s=.009){let o=dt.createOscillator(),l=dt.createGain();o.type=n,o.frequency.setValueAtTime(e,t),l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(r,t+s),l.gain.exponentialRampToValueAtTime(1e-5,t+i),o.connect(l).connect(a),o.start(t),o.stop(t+i+.05)}var Fc;function BS(e){if(!dt||!["open","select","duel","done","rescue","crest","dim"].includes(e))return;if(!Fc){Fc=dt.createBuffer(1,Math.ceil(dt.sampleRate*.32),dt.sampleRate);let o=Fc.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}let t=e==="open",i=dt.createBufferSource(),r=dt.createBiquadFilter(),a=dt.createGain(),n=dt.currentTime;i.buffer=Fc,r.type="bandpass",r.Q.value=.84,r.frequency.setValueAtTime(t?730:1680,n),r.frequency.exponentialRampToValueAtTime(t?4200:320,n+(t?.14:.06)),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(t?.035:.018,n+(t?.055:.006)),a.gain.exponentialRampToValueAtTime(1e-4,n+(t?.25:.115)),i.connect(r).connect(a).connect(dt.destination),i.start(n),i.stop(n+.31);let s=e==="dim"?.79:e==="duel"?.65:1;Ga(340*s,n+.025,.12,.014,dt.destination,"triangle",.002),Ga(207*s,n+.05,.16,.019,dt.destination,"sine",.002)}function Gd(){if(!xn)return;let{bus:e,room:t,loop:i,clock:r}=xn;xn=null,clearInterval(r);let a=dt.currentTime;e.gain.cancelScheduledValues(a),e.gain.setTargetAtTime(1e-5,a,.055),t.stop(a+.24),i.stop(a+.24),setTimeout(()=>e.disconnect(),500)}function VS(){if(!dt||Rs||document.hidden||xn||va==="lobby")return;let e=dt.createGain(),t=dt.currentTime;e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.6,t+1),e.connect(dt.destination);let i=Mg[va],r=dt.createBuffer(1,2*dt.sampleRate,dt.sampleRate),a=r.getChannelData(0),n=0;for(let p=0;p<a.length;p++)n=.985*n+.015*(Math.random()*2-1),a[p]=(va==="cipher"?n+.13*(Math.random()-.5):n)*.085;let s=dt.createBufferSource();s.buffer=r,s.loop=!0,s.connect(e),s.start();let o=dt.createOscillator(),l=dt.createGain();o.frequency.value=i[0]/2,l.gain.value=.011,o.connect(l).connect(e),o.start();let c=0;function h(){let p=dt.currentTime,f=i[[0,1,3,1,2,4][c++%6]];Ga(f,p,5,.013,e,"sine",1),Ga(f*1.5,p+.18,4,.008,e,"sine",.6),va==="undercover"&&Ga(f*2,p+1.1,2.8,.009,e,"sine",.18)}h(),xn={room:s,loop:o,bus:e,clock:setInterval(h,4800)}}function Oc(){if(!(Rs||document.hidden))try{if(!dt&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;dt||=new AudioContext,dt.state==="suspended"&&dt.resume().catch(()=>{}),VS()}catch{}}function $d(e){Rs=!e,yg||(yg=!0,document.addEventListener("visibilitychange",()=>{document.hidden?(Gd(),dt?.suspend().catch(()=>{})):dt&&Oc()}),document.addEventListener("pointerdown",()=>{(!dt||dt.state==="suspended")&&Oc()},{passive:!0})),Rs&&(Gd(),dt?.suspend().catch(()=>{}))}function Po(e){va!==e&&Gd(),va=e,document.body.dataset.world=e,dt&&Oc()}function Sg(){if(!dt||Rs||document.hidden||va!=="cipher"||!xn)return;let e=dt.currentTime;for(let t of[48,63,81,104])Ga(t,e+Math.random()*.09,1.46,.043,xn.bus,"sine",.09)}function Et(e="select"){if(Rs||document.hidden||(Oc(),!dt))return;let t=Mg[va],i=dt.currentTime;BS(e);for(let[r,a]of(bg[e]||bg.select).entries()){let n=t[a%t.length]*(e==="duel"?.5:1.4),s=i+r*(e==="done"?.105:.063);Ga(n,s,.58,.035,dt.destination,va==="avalon"?"triangle":"sine"),Ga(n*2,s,.23,.006,dt.destination)}}function wg(e){let t=e.getContext("2d"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=dc(),a,n=[],s=0,o=0;function l(){e.width=innerWidth,e.height=innerHeight,a=Array.from({length:Math.min(80,Math.ceil(innerWidth/17))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,t:Math.random()*8,v:Math.random()+.3})),p()}function c(f){if(s=0,document.hidden||i.matches||(s=requestAnimationFrame(c),o&&f-o<(n.length?24:40)))return;let x=Math.min(o?(f-o)/1e3:.016,.12),g=r.advance(f);o=f,t.clearRect(0,0,innerWidth,innerHeight);let v=document.body.dataset.world,m=v==="cipher";t.fillStyle=v==="undercover"?"#93ffef":v==="avalon"?"#ffbb55":"#ffda87";for(let u of a){if(m){if(u.y+=x*200*u.v,u.y>innerHeight&&(u.y-=innerHeight),u.y>=.54*innerHeight)continue;t.globalAlpha=(.07+.05*u.v)*Er(Math.min(u.y,.54*innerHeight-u.y),30),t.fillRect(u.x,u.y,.8,8*u.v);continue}u.y-=x*u.v*(v==="avalon"?15:8),u.x+=x*Math.sin(g*6e-4+u.t)*7,u.y<0&&(u.y+=innerHeight),t.globalAlpha=(.21+.18*Math.sin(u.t+g*.001*u.v))*Er(Math.min(u.y,innerHeight-u.y),27),t.fillRect(u.x,u.y,1.3*u.v,(v==="avalon"?2.2:1.3)*u.v)}n=n.filter(u=>u.life>0);for(let u of n)u.x+=u.vx*x,u.y+=u.vy*x,u.vy+=250*x,u.life-=x,t.globalAlpha=Math.max(0,u.life),t.fillStyle=u.color,t.fillRect(u.x,u.y,u.r,u.r)}function h(){document.hidden||i.matches||s||(s=requestAnimationFrame(c))}function p(){cancelAnimationFrame(s),s=o=0,r.pause(),n=[],t.clearRect(0,0,innerWidth,innerHeight),h()}return document.addEventListener("pointerdown",h,{passive:!0}),document.addEventListener("keydown",h),window.addEventListener("focus",h),window.addEventListener("resize",l),document.addEventListener("visibilitychange",p),i.addEventListener?.("change",p),l(),(f,x,g=16)=>{if(!(document.hidden||i.matches)){h(),n.length>144&&(n=n.slice(-144));for(let v=0;v<g;v++){let m=Math.random()*2*Math.PI,u=(30+Math.random()*110)*(g>30?2:1);n.push({x:f,y:x,vx:Math.cos(m)*u,vy:Math.sin(m)*u-80,life:.5+Math.random()*.45,r:1+Math.random()*2.5,color:["#ffe7a6","#d7f4dc","#eba759"][v%3]})}}}}var Wd=[["勒索信","Blackmail","换牌","选自己以外的两名在场玩家，各取一张底牌对调，保留原有的明暗状态。重新判断阵营，集齐两张首领牌者立即独赢。"],["咖啡","Coffee","顺序","在别人的回合使用。该回合结束后由你接手，再从你这里按当前方向继续。"],["除颤器","Defibrillator","救援","让已经出局的普通角色重返桌面。首领出局时对局已结束。"],["证物袋","Evidence Bag","转交","选一张别人手中的装备，交给另一位桌友，不能交给自己。超出上限时由接收人先弃到上限，不能先用一张来免弃。"],["闪光弹","Flashbang","洗牌","选一位玩家，由这位玩家混排自己的三张底牌并重新摆放。旧位置的查验笔记不再可靠。"],["警犬组","K-9 Unit","枪牌","让一个持有枪牌的席位交回该标记。"],["金属探测器","Metal Detector","调查","按顺序分别调查每个持有枪牌的席位，各查一张暗牌。"],["栽赃证据","Planted Evidence","变节","指定一人，也可以选自己。此人所有普通底牌的阵营反向解读，持续至终局，首领牌不变。"],["测谎仪","Polygraph","调查","你先逐张私查对方的全部暗牌，然后对方同样查看你的全部暗牌。"],["审查报告","Report Audit","公开","每个还有暗牌的玩家各自选一张公开。此牌见于第一、二版。"],["禁制令","Restraining Order","开枪","有人开枪时使用。持枪者必须改指另一名合法目标，并继续执行开枪行动。只剩两人时无法改指。"],["烟雾弹","Smoke Grenade","顺序","反转之后的轮转方向。"],["监控摄像机","Surveillance Camera","调查","有人完成调查时立即使用，公开刚被查过的那张底牌。"],["电击器","Taser","枪牌","限自己回合且没有枪牌时。把别人的枪牌移到自己面前，本回合不能开枪。"],["吐真剂","Truth Serum","公开","指定一位玩家，由那位玩家自己选一张暗牌公开。"],["窃听器","Wiretap","调查","选两名不同玩家，各自查验一张暗牌，结果只有你知道。"]],Eg=[["逸马 · 2016 中文玩法","https://gameurlife.pixnet.net/blog/posts/10326772276"],["2Plus · 中文版配件","https://2plus.com.tw/product/q096-good-cop-bad-cop/"],["发行方 · 逐牌检索","https://pullthepingames.com/CardSearch?Game=GoodCopBadCop"],["设计者 · 版本差异","https://forum.boardgamearena.com/viewtopic.php?p=145544"]];function Ag(e){return"https://pullthepingames.com/CardSearch/ComponentDetails?id=GoodCopBadCop_"+e.replace(/[^A-Za-z0-9]/g,"")}var jd={"Report Audit":"第三、四版基础套牌没有这张装备。","Surveillance Camera":"第四版变为持续回查。这里按早期版本，只公开这一次调查的牌。","Truth Serum":"第四版改为由出牌者挑选具体牌位。早期版由被指定的玩家选牌。"},GS=["勒索 交換 換牌","咖啡 順序 插隊","心臟除顫器 心脏除颤器 復活 复活","證物袋 移交 轉交","閃光彈 混洗","警犬 警犬隊 警犬組 收槍","金屬探測器 調查","栽贓證據 倒戈 變節","測謊儀 調查","審查報告 審核報告 公開","禁制令 轉向","煙霧彈 反轉 換方向","監視器 監控攝像機 监视器 監控鏡頭 攝影機 监控摄像头 調查 公開","電擊器 電擊槍 轉移","吐真劑 自白劑 自白剂 公開","竊聽器 調查"],Tg=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·-]/g,"");function Rg(e){let t=Tg(e);return Wd.filter((i,r)=>Tg([...i,GS[r]].join(" ")).includes(t))}function qd(e){return{turn:1,actor:0,direction:1,coffee:null,count:e,players:Array.from({length:e},(t,i)=>({name:i+1+" 号",status:"active",to:null,up:[!1,!1,!1]}))}}var zc=e=>Math.ceil(e.count/2)-e.players.filter(t=>t.to!==null).length,Qi=e=>e?.status!=="out";function Lg(e,t,i,r){let a=JSON.parse(JSON.stringify(e)),n=a.players[i];if(!n)return e;let s=Number(r);switch(t){case"name":if(!String(r).trim())return e;n.name=Array.from(String(r).trim()).slice(0,10).join("");break;case"face":if(![0,1,2].includes(s))return e;n.up[s]=!n.up[s];break;case"to":if(s===-1)n.to=null;else if(Qi(n)&&a.players[s]&&Qi(a.players[s])&&s!==i&&(zc(a)>0||n.to!==null))n.to=s;else return e;break;case"state":if(!["out","hurt","active"].includes(r))return e;n.status=r,Qi(n)&&!Qi(a.players[a.actor])&&(a.actor=i),Qi(n)||(a.coffee===i&&(a.coffee=null),n.to=null,a.players.forEach(o=>{o.to===i&&(o.to=null)}),a.actor===i&&(a.actor=Cg(a),a.coffee=null));break;case"reverse":a.direction*=-1;break;case"coffee":if(!Qi(n)||i===a.actor)return e;a.coffee=a.coffee===i?null:i;break;case"give":if(!Qi(n))return e;a.actor=i,a.coffee=null;break;case"next":a.actor=Cg(a),a.coffee=null,a.turn++;break;default:return e}return a}function Cg(e){if(e.coffee!=null&&Qi(e.players[e.coffee]))return e.coffee;for(let t=1;t<=e.count;t++){let i=(e.actor+e.direction*t+e.count)%e.count;if(Qi(e.players[i]))return i}return e.actor}function Xd(e,t){let i=e.players[e.actor];return`<div class="parlor cipher manual">
    <header class="table-bar"><div>${pn("exitManual","back","返回开桌")}<h1>无间风云</h1><span class="physical-tag">实体桌</span></div>
      <nav>${ee("library",ae("book",17)+"装备速查","inline")}</nav></header>
    <main class="surface-cloth">
      <div class="manual-info"><strong>第 ${e.turn} 回合</strong><span>枪牌余 ${zc(e)} / ${Math.ceil(e.count/2)}</span>
        ${ee("pf-reverse",ae("replay",16)+(e.direction===1?"顺时针":"逆时针"),"inline")}</div>
      <h2>${Qi(i)?"轮到 "+Se(i.name):"等待调整座位"}</h2>
      <p>${e.coffee!=null?"咖啡 · 下一位 "+Se(e.players[e.coffee].name):"用实体牌发牌，点座位记录公开信息。"}</p>
      <div class="manual-cast">${e.players.map((r,a)=>ee("pf-edit",`
        <span class="manual-avatar">${Mi("guest"+a,"seat",-.15,r.status==="out"?"quiet":e.actor===a?"signal":"idle")}${r.name===a+1+" 号"?"":"<i>"+(a+1)+"</i>"}</span><b>${Se(r.name)}</b><span class="strips">${r.up.map((n,s)=>`<i class="${n?"open":""}">${n?"明":"ABC"[s]}</i>`).join("")}</span>
        <small>${r.status==="out"?"出局":r.status==="hurt"?"受伤":"在场"}${r.to!==null?" · → "+(r.to+1)+" 号":""}</small>`,"manual-seat "+(a===e.actor?"current ":"")+(r.status==="out"?"out":""),!1,`data-i="${a}"`)).join("")}
      </div>
      <div class="actions">${ee("pf-undo",ae("back",16)+"撤销","secondary",!t)}
        ${ee("pf-next","下一位"+ae("arrow",17),"primary",!e.players.some(Qi))}</div>
      ${ee("pf-reset","重新摆桌","inline")}
    </main></div>`}function Zd(e,t){let i=e.players[t];return`<div class="sheet cipher">
    <div class="minor-heading">实体桌 · ${t+1} 号位</div><h2 id="dialog-title">公开标记</h2>
    <form id="seat-name"><input class="field" name="nickname" value="${Se(i.name)}" maxlength="10" aria-label="席位称呼" required><button type="submit" class="secondary">改名</button></form>
    <p class="row-title">状态</p><div class="manual-row">${["在场","受伤","出局"].map((r,a)=>{let n=["active","hurt","out"][a];return ee("pf-state",r,i.status===n?"chosen":"",!1,`data-value="${n}" aria-pressed="${i.status===n}"`)}).join("")}</div>
    <p class="row-title">已公开的底牌</p><div class="manual-row">${i.up.map((r,a)=>ee("pf-face","ABC"[a]+(r?" · 明":" · 暗"),r?"chosen":"",!1,`data-value="${a}" aria-pressed="${r}"`)).join("")}</div>
    ${Qi(i)?`<p class="row-title">枪牌指向 · 剩余 ${zc(e)}</p><div class="manual-row">${e.players.map((r,a)=>a===t||!Qi(r)?"":ee("pf-to",Se(r.name),i.to===a?"chosen":"",i.to===null&&!zc(e),`data-value="${a}" aria-pressed="${i.to===a}"`)).join("")}${i.to!=null?ee("pf-to","归还","",!1,'data-value="-1"'):""}</div>
    ${e.actor!==t?ee("pf-coffee",e.coffee===t?"取消咖啡标记":"咖啡 · 下回合接手","secondary"):""}
    ${ee("pf-give","设为当前行动者","secondary",e.actor===t)}`:""}
    ${ee("close","完成","primary")}</div>`}function Ig(){return`<div class="sheet library cipher">
    <div class="minor-heading">Good Cop Bad Cop · 实体桌参考</div>
    <h2 id="dialog-title">装备速查</h2>
    <p>早期基础版 16 张，按手中卡面和人数标识使用。雾港联机也有 16 种，牌表和时机不同。</p>
    <div class="catalog-filter"><input id="find-item" class="field" type="search" placeholder="搜牌名、用途或效果" autocomplete="off" aria-label="搜索实体装备">
    <div class="lookup-meta"><span>点牌名看用法</span><output id="match-count" for="find-item">16 / 16</output></div></div>
    <div class="equipment-index">${Wd.map(([e,t,i,r])=>`
      <details data-item="${Se(t)}"><summary><strong>${e}</strong><small>${t}</small><span>${i}</span>${ae("down",15)}</summary>
        <p>${r}</p>
        ${jd[t]?'<p class="edition-note">'+jd[t]+"</p>":""}
        <a class="issuer" href="${Ag(t)}" target="_blank" rel="noreferrer noopener">查阅发行方说明 ${ae("right",14)}</a></details>`).join("")}
      <p class="no-hits" hidden>基础清单未找到匹配项，请核对版本或尝试英文名。</p>
    </div>
    <footer>资料来源 ${Eg.map(([e,t])=>`<a href="${t}" target="_blank" rel="noreferrer noopener">${e}</a>`).join("")}</footer></div>`}function Pg({canOpen:e,reveal:t,conceal:i,target:r=document,windowTarget:a=window}){let n=null,s=null,o=l=>{if(!n||l?.pointerId!=null&&n.pointer!==l.pointerId)return;let c=n;n=null,clearTimeout(c.delay),c.button.classList.remove("peeking"),c.open&&(s=c.button,i())};r.addEventListener("pointerdown",l=>{if(s=null,n){o();return}let c=l.target.closest("button.private-action");if(!c||!l.isPrimary||l.button!==0||c.disabled)return;let h=e();if(!h)return;let p={button:c,deal:h,pointer:l.pointerId,x:l.clientX,y:l.clientY,open:!1};n=p,c.classList.add("peeking"),p.delay=setTimeout(()=>{if(n!==p||!c.isConnected||e()!==h)return o();p.open=!0,t()},420)},!0),r.addEventListener("pointermove",l=>{n?.pointer===l.pointerId&&!n.open&&Math.hypot(l.clientX-n.x,l.clientY-n.y)>9&&o()},{capture:!0,passive:!0});for(let l of["pointerup","pointercancel"])r.addEventListener(l,o,!0);return r.addEventListener("visibilitychange",()=>{r.hidden&&o()}),a.addEventListener("pagehide",()=>o()),a.addEventListener("blur",()=>o()),r.documentElement.addEventListener("pointerleave",o),r.addEventListener("contextmenu",l=>{(n||l.target.closest("button.private-action"))&&l.preventDefault()}),r.addEventListener("click",l=>{s&&l.detail!==0&&(l.preventDefault(),l.stopImmediatePropagation()),s=null},!0),o}function Dg({hide:e,hasDraft:t=()=>!1,timeout:i=3e4,target:r=document,win:a=window,channelFactory:n=s=>new BroadcastChannel(s)}){let s,o=!1,l=0,c=0,h=()=>{!o&&!t()||(p(),e())};function p(){o=!1,clearTimeout(l),l=0}function f(){clearTimeout(l),o&&(l=setTimeout(h,i))}function x(){if(r.hidden)return;let v=Date.now();if(!(v-c<280)){c=v;try{s?.postMessage("focus")}catch{}}}function g(){if(!s){try{s=n("roundtable-cover"),s.onmessage=v=>{v.data==="focus"&&h()}}catch{}x()}}return r.addEventListener("visibilitychange",()=>{r.hidden?h():x()}),r.addEventListener("pointerdown",()=>{f(),x()},{capture:!0,passive:!0}),r.addEventListener("keydown",()=>{f(),x()},!0),r.addEventListener("scroll",f,{capture:!0,passive:!0}),a.addEventListener("blur",h),a.addEventListener("focus",x),a.addEventListener("pagehide",()=>{h(),s?.close(),s=null}),a.addEventListener("pageshow",g),g(),{arm(){o||(o=!0,r.hidden?h():f())},disarm:p}}var $S=["任务卷轴","成功水晶","失败水晶","同意票","反对票","指向标记","装备箱","王冠","票箱","发言灯"],WS=["卷轴上的数字是这一轮需要的远征人数。","远征成功，桌上留下一枚青色水晶。","远征失败，桌上留下一枚红色水晶。","支持队长提出的队伍。同意票过半才通过。","不同意队伍时投出。票数平分也不会通过。","只记录公开指向。还没有提交的目标不会被别人看见。","雾港中每人保留一件装备。","终局揭晓胜负，点击任何角色可看个人回顾。","在卧底局中选出怀疑的对象，最高票并列则重投。","轮到你时，给出一句不直接说出词语的描述。"],Cs=[{label:"棋子",theme:"avalon",items:Mr.map((e,t)=>["guest"+t,e,"棋子跟随头像，不透露你的身份。"])},{label:"王庭",theme:"avalon",items:Object.values(or).map(e=>[e.key,e.name,e.goal])},{label:"面具",theme:"undercover",items:cs.map(([e],t)=>["mask"+t,e+"面具","三款游戏通用的玩家外观，与身份无关。"])},{label:"雾港",theme:"cipher",items:[["chief","探长","忠警首领。找出主谋，争取同伴信任。"],["boss","主谋","黑警首领。隐藏身份，找出探长。"],["officer","忠警","查出主谋，保护探长。"],["insider","黑警","保护主谋，让探长出局。"],["double","双面人","同时持有两张首领牌的玩家独自获胜。"]]},{label:"装备",theme:"cipher",items:ys.map(({id:e,title:t,when:i,effect:r})=>[e,t,i+" · "+r])},{label:"任务",theme:"avalon",items:Ro.map((e,t)=>[e,$S[t],WS[t]])}];function jS(e,t,i,r){let a=or[i];if(a)return{caption:a.signature,art:`<div class="folio-painting">${Od(a,r+"原画")}</div>
      <div class="binding">${zd(a)}</div>`};if(e===0||e===2||e===3){let n=e===0?bi(t):e===2?ag(t):As("cipher",{roleKey:i});return{caption:e===0?Um[t]:e===2?cs[t][1]:zr[i][1],art:`<div class="folio-plate" role="img" aria-label="${r}原画">${n}</div>
        <div class="binding">${ae("star",21)}</div>`}}return null}function Ug(e,t,i,r,a=!0){let n=Cs[e],s=n.items,[o,l,c]=s[t],h=Zl(e,t),p=or[o],f=jS(e,t,o,l),x=!!f&&a,g=(v,m,u,y)=>ee("pickModel",u,y,!1,'data-i="'+v+'" aria-label="'+m+'"');return`<div class="collection chapter-${e} ${n.theme} ${f?"royal-archive":""} ${x?"compare":""}" data-token="${o}">
    <div class="cab-title">${ae("pawn",20)}模型馆 <small>${Cs.reduce((v,m)=>v+m.items.length,0)} 件</small></div>
    <div class="cab-sections">${Cs.map(({label:v},m)=>ee("section",v,"",!1,'data-i="'+m+'" aria-pressed="'+(m===e)+'"')).join("")}</div>
    ${f?`<div class="pair-mode">
      ${ee("compare","立体与原画","",!1,'data-i="1" aria-pressed="'+x+'"')}
      ${ee("compare","只看棋子","",!1,'data-i="0" aria-pressed="'+!x+'"')}</div>`:""}
    <div class="turntable">
      ${g((t+s.length-1)%s.length,"上一件",ae("back",18),"tool prev")}
      <div class="orb"></div>
      ${x?f.art:""}
      <div class="folio-figure">${Mi(o,"spin")}</div>
      ${g((t+1)%s.length,"下一件",ae("arrow",18),"tool next")}
    </div>
    <div class="cab-heading" aria-live="polite" aria-atomic="true">${p?`<span class="royal-team ${p.side}">${p.side==="good"?"好人":"邪恶"}</span>`:""}<h2 id="dialog-title">${l}</h2><small>${t+1} / ${s.length}</small></div>
    <p>${f?`<strong>${f.caption}</strong> <span>${c}</span>`:c}</p>
    <div class="cab-controls">
      ${r?"":ee("spinPiece",ae("pivot",18)+"<span>自动旋转</span>","inline",!1,'aria-pressed="false"')}
      ${ee("homePiece",ae("replay",17)+"回正","inline")}
      ${h>=0?ee("adopt",h===i?"已选用":"选作头像和棋子","inline adopt",h===i,'data-i="'+h+'"'):""}
    </div>
    <div class="drawers" aria-label="选择模型">${s.map(([v,m],u)=>ee("pickModel",'<img src="./art/pieces/'+v+'.webp" alt="">'+(f?"<span>"+m+"</span>":""),"model-chip",!1,'aria-label="'+m+'" title="'+m+'" data-i="'+u+'" aria-pressed="'+(u===t)+'"')).join("")}</div>
    <small class="cab-help">${x?"左侧原画 · 右侧可拖动旋转":"拖动模型旋转 · 左右切换"}</small>
  </div>`}function Ng(e,t,i){let r=e?.game,a=r?.roleReveals?.[i];if(e?.status!=="settled"||!a)return"";let n=a.playerId,s=e.players.find(_=>_.id===n),o=e.settings.gameType,l=a.role||yi[a.alignment],c=r.winner===a.alignment,h=[],p="";if(o==="avalon"){let _=r.voteResults.filter(S=>S.teamIds.includes(n)),M=_.filter(S=>S.approved).length;r.voteResults.length&&h.push(_.length?"曾在 "+_.length+" 次提名中入选，其中 "+M+" 次通过。":"这局没有入选过参与投票的队伍。");let b=r.voteResults.flatMap(S=>S.choices||[]).filter(S=>S.playerId===n);b.length?h.push("公开投票中，同意 "+b.filter(S=>S.approved).length+" 次，反对 "+b.filter(S=>!S.approved).length+" 次。"):r.voteResults.length&&h.push("本局采用隐藏投票，只公布总票数。"),r.voteResults.length||h.push("本局在首次投票前结束。")}else if(o==="undercover"){let _=a.alignment==="undercover"?r.wordReveal.undercoverWord:r.wordReveal.civilianWord,M=r.eliminated.find(S=>S.playerId===n),b=r.voteResults.reduce((S,E)=>S+(E.tally.find(w=>w.playerId===n)?.count||0),0);h.push("暗号「"+_+"」 · "+(M?"第 "+M.round+" 轮出局":"留在了最后")+"。"),h.push("全局收到 "+b+" 票，含平票后的重投。")}else{p='<div class="file-row">'+r.seats.find(b=>b.id===n).face.map((b,S)=>vn(b,S,!0)).join("")+"</div>";let M=r.events.filter(b=>b.by===n||b.target===n).slice(-3);for(let b of M)h.push("第 "+b.turn+" 回合 · "+b.text);M.length||h.push("本局没有相关的公开行动记录。")}let f=t.filter(_=>_.playerId===n).at(-1),x=r.roleReveals.length,g=(_,M,b)=>ee("curtain",ae(b,19),"tool",!1,'aria-label="'+M+'" data-i="'+(i+_+x)%x+'"'),v=o==="avalon",m=v&&a.alignment==="evil",u=o==="undercover"?"":yi[a.alignment]+"阵营",y=v?u:`${i+1} 号 · ${Se(s.nickname)}${u?" · "+u:""}`,d=`<div class="turn-page">${g(-1,"上一位","back")}
    ${v?`<b>${Se(s.nickname)}</b>`:""}<span>${i+1} / ${x}</span>
    ${g(1,"下一位","arrow")}</div>`;return o==="undercover"?`<div class="sheet recap undercover word-recap">
      <div class="recap-person">${bi(s.avatar)}<div><small>${y}</small><h2 id="dialog-title">${Se(l)} · ${c?"获胜":"落败"}</h2></div></div>
      <div class="role-copy">${h.map(_=>"<p>"+Se(_)+"</p>").join("")}${f?"<blockquote>“"+Se(f.text)+"”</blockquote>":""}</div>
      ${d}${ee("close","回到结算","secondary")}
    </div>`:`<div class="sheet secret faceup recap ${o} ${c?"winner":""}${m?" enemy":""}" data-seat="${i}">
    <div class="role-window">
      ${Hd(o,a,i)}<div class="role-overlay"></div><span class="foil"></span>
      <span class="confidential">${ae(c?"crown":"book",15)}${c?"获胜":"个人回顾"}</span>
      <div class="role-live"><span class="affiliation">${y}</span>
        <h2 id="dialog-title">${Se(l)}</h2></div>
    </div>
    ${v?d:""}
    <div class="role-copy">${p}${h.map(_=>"<p>"+Se(_)+"</p>").join("")}
      ${f?"<blockquote>“"+Se(f.text)+"”</blockquote>":""}</div>
    ${v?"":d}
    ${ee("close","回到结算","secondary")}
  </div>`}var Bc=10380867,ur=15841890,Ui=16767627,Uo=1842476,Wi=16764530,_n=8384228,Hc=16734012,qS={avalon:{rock:5588545,stone:15055475,base:3616836,edge:16300370,water:4032143,bright:16767866},undercover:{rock:2114635,stone:7391930,base:1125434,edge:14791533,water:1402741,bright:9764850},cipher:{rock:2434619,stone:13396818,base:2236727,edge:13533271,water:3159628,bright:16740430}},Gr={avalon:{title:"日蚀王庭",name:"阿瓦隆",yaw:-.42,pitch:.4,sky:"#ffb44b",light:"#ffdc85",dark:"#54251b"},undercover:{title:"假面之夜",name:"谁是卧底",yaw:-.35,pitch:.37,sky:"#46dfd3",light:"#b2fff5",dark:"#0a464e"},cipher:{title:"雾港警署",name:"无间风云",yaw:.38,pitch:.38,sky:"#ff5049",light:"#ffd7a2",dark:"#641525"}};function XS(e,t){let{drum:i,at:r,box:a}=e,n=qS[t];i(0,-57,0,123,13,Bc,24,153,O),i(0,-44,0,156,7,n.base,24,158),i(0,-37,0,160,4,ur,32,171,O),i(0,-33,0,171,20,n.base,32,187),i(0,-16,0,185,4,n.edge,32,190,O),i(0,-12,0,189,10,Uo,40,189),i(0,-3,0,190,3,Ui,48,188,O),i(0,0,0,184,1,n.water,48,184,po);let s=Oa(208),o={avalon:[8436653,2910580,3571856,16109193],undercover:[3185049,1261399,1997184,16502149],cipher:[6699077,1910585,8533048,16747097]}[t];for(let l=0;l<320;l++){let c=s()*nt,h=60+s()*112,p=Math.cos(c)*h,f=Math.sin(c)*h,x=2+s()*14,g=.5+s()*1.6,v=o[l%13===0?3:l%3];e.face([[p-x,1.2,f],[p,1.2,f+g],[p+x,1.2,f],[p,1.2,f-g]],v,l%13===0?Qe:0)}for(let l=0;l<36;l++)r(0,0,0,nt*l/36,()=>{let c=l%3===0;a(0,c?-11:-9,189,c?5:2,c?7:3,2,c?n.bright:n.edge,c?Qe:O),c&&a(0,-29,180,17,8,3,n.edge,O)})}function Ls(e,t,i,r,a,n=3233600){let{drum:s}=e;s(t,i,r,a*.05,a*.45,5718832,5);for(let o=0;o<3;o++)s(t,i+a*(.18+o*.2),r,a*(.23-o*.035),a*.42,o===2?n+791046:n,7,0)}function xa(e,t,i,r,a=1,n=Wi){let{drum:s,glow:o}=e;s(t,i,r,3*a,20*a,Bc,6,1.4*a,O),s(t,i+18*a,r,3*a,8*a,n,6,4*a,Qe),s(t,i+26*a,r,5*a,5*a,ur,6,0,O),o(t,i+22*a,r,24*a,n,.77)}function Do(e,t,i,r,a,n,s,o,l=!1){for(let c=0;c<a;c++)e.at(0,0,0,nt*c/a,()=>{e.pane(0,t,i,n+3,s+2,Uo,0),e.pane(0,t+1,i+.6,n,s,o),l&&e.face([[-n/2,t+s,i+.6],[n/2,t+s,i+.6],[0,t+s+6,i+.6]],o,Qe),c%2===0&&e.glow(0,t+s*.5,r,n*2.3,o,.42)})}function ZS(e,t){let{at:i,drum:r,box:a,glow:n,beam:s,flag:o,accent:l}=e,c=Oa(781),h=3360090,p=14069369,f=15648130;r(0,1,-13,127,43,6837579,14,114,0,9275991);for(let g=0;g<18;g++){let v=g*nt/18,m=112+c()*19,u=15+c()*28,y=Math.cos(v)*m,d=Math.sin(v)*m-13;d>58&&Math.abs(y)<42||(r(y,1,d,24+c()*10,u,c()>.4?10188628:7561547,6,18+c()*11,0,8881736,v),g%3!==1&&Ls(e,y,u,d,27+c()*24))}r(0,42,-14,108,5,f,12,106,O),r(0,47,-14,100,4,8546379,12,99,0,13738352);function x(g,v,m,u,y,d,_=Wi,M=!1){i(g,m,v,0,()=>{let b=u>=20?10:8;r(0,0,0,u+4,7,Bc,b,u+2,O),r(0,7,0,u,y-7,p,b,u*.88),r(0,y-8,0,u,4,Ui,b,u,O),r(0,y-4,0,u,5,6638404,b,u+3),r(0,y,0,u+4,4,f,b,u+3,O),Do(e,y-27,u*.93,u,b,u*.19,12,_,!0),y>80&&(r(0,y-50,0,u,3,ur,b,u,O),Do(e,y-81,u*.94,u,b,u*.17,17,16689225,!0)),r(0,y+4,0,u+6,d*.78,h,b,u*.21),r(0,y+4+d*.78,0,u*.27,d*.22,ur,b,0,O);for(let S=0;S<b;S+=2){let E=nt*S/b;s([Math.sin(E)*(u+5),y+5,Math.cos(E)*(u+5)],[0,y+d+5,0],.95,Ui,3,O)}r(0,y+d+3,0,1.3,M?24:8,Ui,5,1,O),M?o(0,y+d+26,0,36,"#c23c28"):n(0,y+d+11,0,8,Ui,.53)})}r(-7,50,-34,56,56,9855821,8,51),r(-7,106,-34,54,6,Ui,8,55,O),x(-7,-34,109,30,75,59,Wi,!0);for(let g=0;g<10;g++)i(-7,0,-34,g*nt/10,()=>{a(0,109,28,4,46,4,15122291,O),a(0,51,54,6,58,6,14724200),e.pane(7,65,54,4,25,16767857)});x(46,-48,52,16,92,44),x(-58,-31,50,19,77,48),x(12,-80,52,15,85,46),x(-87,10,42,14,53,36),x(76,16,47,20,63,54);for(let g=-3;g<=3;g++)g&&i(0,0,-11,g*.355,()=>{a(0,49,82,30,26,12,p),a(0,74,82,32,3,15,ur,O);for(let v=-1;v<=1;v++)a(v*10,77,83,5,6,11,f);e.pane(0,56,88.4,4,12,16752190)});for(let g of[-1,1])x(25*g,61,49,14,45,31);a(0,50,55,29,40,17,10972479),a(0,87,55,30,4,19,ur,O),e.pane(0,50,64,17,25,16756032),e.face([[-8.5,75,64],[8.5,75,64],[0,83,64]],Wi,Qe),n(0,65,68,47,16757572,.92),t?.gate&&t.gate(e);for(let g=0;g<11;g++)a(0,42-g*3.5,76+8.4*g,28,7,9,10519392,0,15715205);for(let g of[-17,17])if(s([g,55,75],[g,20,163],2.4,ur,5,O),!t?.gate)for(let v=0;v<4;v++)xa(e,g,48-v*11,81+25*v,.64);for(let[g,v,m]of[[-99,47,41],[85,57,42],[-58,62,50],[26,84,34],[-95,-60,45]])Ls(e,g,43,v,m),Ls(e,g-12,44,v+4,m*.7,4744522);for(let g=0;g<8;g++){let v=g*2.41;r(160*Math.cos(v),.8,160*Math.sin(v),9+g%3,7,6447187,5,4)}l("birds",0,0,0,{count:5})}function YS(e,t){let{at:i,drum:r,box:a,roof:n,beam:s,pane:o,flag:l,glow:c,accent:h}=e,p=15190943,f=3310983,x=9684910,g=1324617;function v(y,d,_,M,b,S){a(y,d,_,M,b,S,g),a(y,d+b,_,M+4,4,S+5,ur,O,x)}function m(y,d,_,M){let b=0;for(let S=1;S<=5;S++){let E=S*Math.PI/10,w=M*(Math.sin(E)-Math.sin(b));r(y,d+M*Math.sin(b),_,M*Math.cos(b),w,f,16,S===5?0:M*Math.cos(E),Zt);for(let T=0;T<8;T++){let R=T*nt/8,L=A=>[y+(M+1)*Math.cos(R)*Math.cos(A),d+(M+1)*Math.sin(A),_+(M+1)*Math.sin(R)*Math.cos(A)];s(L(b),L(E),1.15,Ui,4,O)}b=E}r(y,d+M,_,M*.22,4,ur,10,M*.24,O),r(y,d+M+4,_,M*.15,10,_n,8,M*.13,Qe),r(y,d+M+14,_,M*.18,13,Ui,8,0,O),c(y,d+M+10,_,22,_n,.75)}function u(y,d,_,M,b,S){for(let E=0;E<=M;E++){let w=y+b*E;r(w,d,_,3,S,p,8,2.7),a(w,d+S-6,_,8,6,8,Ui,O),E<M&&(s([w,d+S-6,_],[w+b*.5,d+S+1,_],2,p),s([w+b*.5,d+S+1,_],[w+b,d+S-6,_],2,p),o(w+b/2,d+4,_-5,7,S*.54,Wi),c(w+b/2,d+11,_,17,Wi,.64))}a(y+M*b/2,d+S,_,M*b+8,5,8,p,O)}v(0,1,-36,209,15,131),v(-74,1,11,88,9,74),v(93,1,5,58,9,61),r(8,20,-42,64,65,g,12,62),r(8,82,-42,65,6,p,16,65,O),r(8,88,-42,58,29,6068114,16,57),i(8,88,-42,0,()=>Do(e,4,58,58,16,7,17,_n,!0)),r(8,115,-42,61,6,Ui,16,61,O),m(8,121,-42,57),a(2,19,6,118,46,54,g),a(2,63,6,128,7,61,p),n(2,70,6,122,25,59,27,8,f,Zt),u(-50,20,42,6,18,38);for(let y of[-46,54])r(y,62,16,22,31,g,12,21),i(y,62,16,0,()=>Do(e,7,22,22,8,5,15,Wi)),r(y,90,16,24,5,Ui,12,24,O),m(y,95,16,22);i(-81,13,4,0,()=>{a(0,0,0,31,138,31,10450519);for(let y of[-15,15])for(let d of[-15,15])a(y,0,d,4,140,4,p);for(let y=0;y<4;y++)i(0,0,0,y*nt/4,()=>{for(let d=0;d<3;d++)o(0,35+27*d,15.7,5,12,3288120,0);o(0,109,15.7,14,14,_n)});a(0,135,0,40,7,40,Ui,O),t?.bell?t.bell(e):a(0,142,0,22,37,22,Wi,Qe);for(let y of[-13,13])for(let d of[-13,13])a(y,141,d,5,34,5,p);a(0,174,0,38,6,38,Ui,O),n(0,180,0,43,56,43,0,0,2653053,Zt),s([0,236,0],[0,254,0],1.5,Ui,5,O),l(0,253,0,27,"#50dfbc"),c(0,156,0,54,Wi,.86)}),i(83,19,-39,0,()=>{a(0,0,0,36,58,55,g),u(-14,0,33,2,14,34),m(0,58,0,27)}),i(8,0,-42,Math.PI,()=>{Do(e,33,63,64,16,7,27,Wi,!0);for(let y=0;y<16;y++)i(0,0,0,(y+.5)*nt/16,()=>{a(0,20,63,4,62,4,p),a(0,66,63,7,9,7,ur,O)})});for(let y of[-112,-124,-135])xa(e,-42,1,y,.95,_n);for(let y of[-77,-50,32,58])Ls(e,y,9,-99,31+Math.abs(y)/4,1527372);for(let y=-6;y<=6;y++){let d=14+28*Math.cos(y/6*Math.PI/2),_=y*15;a(_,d-5,75,15.5,6,28,7180162,0,p),y%3===0&&a(_,1,75,11,d-5,22,4681841);for(let M of[62,88])a(_,d,M,2.7,9,2.7,ur,O),y<6&&s([_,d+9,M],[_+15,23+28*Math.cos((y+1)/6*Math.PI/2),M],1.7,ur,4,O);y%4===0&&xa(e,_,d,88,.72,_n)}for(let y=0;y<5;y++)Ls(e,115+y*6,1,45-y*20,37+y%2*17,1267546),Ls(e,-128+y*5,1,-45-y*13,28+y*4,2313549);for(let y of[-120,125]){let d=()=>{let _=[[-48,20,0],[-38,7,0],[-19,5,0],[19,5,0],[38,8,0],[47,19,0]];for(let M=0;M<_.length-1;M++){let[b,S]=_[M],[E,w]=_[M+1];a((b+E)/2,0,0,E-b,Math.min(S,w),10,Uo);for(let T of[-1,1])s([b,S,T*5],[E,w,T*5],1.4,Ui,4,O)}a(0,5,0,18,6,12,10631232),xa(e,27,8,0,.62)};y===125&&t?.gondola?t.gondola(e,d):i(y===125?10:0,1,y,.12,d)}for(let y=0;y<5;y++)xa(e,Math.cos(y*1.25)*149,2,Math.sin(y*1.25)*147,.77,y%2?Wi:_n);h("lanterns",0,0,0,{count:12})}function KS(e,t){let{at:i,drum:r,box:a,beam:n,roof:s,pane:o,face:l,glow:c,accent:h}=e,p=4666949,f=2639448,x=2368314,g=Oa(218),v=16733006;function m(u,y,d,_,M,b,S,E=0){i(u,0,y,0,()=>{if(a(0,6,0,d,M-6,_,b,0,6636372),a(0,M-5,0,d+1.6,4,_+1.6,Uo),a(0,M,0,d*.74,5,_*.78,4999256),E===1){for(let w=0;w<3;w++)a(0,M+w*8,0,d*(.8-.18*w),9,_*(.8-.18*w),8606036);n([0,M+20,0],[0,M+48,0],1.1,Bc,5,O),r(0,M+45,0,2.3,4,v,5,1,Qe),c(0,M+47,0,19,Hc,.85)}else if(E===2){a(0,M-.4,0,d+1.2,2,_+1.2,v,Qe);for(let w of[-1,1])a(w*d*.47,13,_*.501,1.5,M-12,2,v,Qe)}for(let w=0;w<4;w++)i(0,0,0,nt*w/4,()=>{let T=w%2===0?d:_,R=(w%2===0?_:d)/2+.28;for(let L=0;L<S;L++){let A=(L-(S-1)/2)*(T-6)/S;o(A,12,R-.18,(T-8)/S*.76,M-18,1515055,0);for(let C=19;C<M-9;C+=11){if(g()<.51)continue;let I=g();o(A,C,R,(T-6)/S*.59,4.5,I<.56?16757607:I<.8?v:7061217,Qe)}}if(E===3)for(let L=0;L<2;L++){let A=L*M*.41+11,C=(L+1)*M*.41+11;for(let I of[-1,1])n([-I*T*.49,A,R+1],[I*T*.49,C,R+1],1.17,16762020,4,Qe)}})})}r(0,1,-52,112,9,p,14,111),a(0,1,-9,254,12,84,f),a(0,11,-9,253,2.6,84,15114861,O);for(let u of[[-101,-42,28,33,107,f,3,1],[-68,-82,31,30,161,p,4,2],[-31,-56,37,37,210,x,4,3],[7,-95,24,28,134,f,3,0],[51,-64,46,43,221,p,5,1],[94,-42,29,32,150,x,3,2],[2,-38,33,39,103,p,4,0],[-75,-20,34,30,72,p,3,0],[61,-14,35,36,94,f,4,2],[112,-11,26,35,63,p,3,0],[-100,15,22,21,44,f,3,2],[22,1,33,28,61,Uo,3,1]])m(...u);for(let u=-5;u<=5;u+=2)xa(e,u*22,13,33,.69,16760691);a(0,13,28,247,3,3,v,Qe),i(-33,13,8,0,()=>{r(0,0,0,16,63,11301203,8,11);for(let u=0;u<3;u++)r(0,15+u*17,0,15-u,4,Hc,8,14-u,Qe);r(0,61,0,15,6,x,10),r(0,67,0,9,14,16768151,10,10,Qe),r(0,81,0,15,17,8731445,8,0),c(0,74,0,50,16760696,.96),h("beacon",0,75,0),t?.lens&&t.lens(e)}),i(-16,1,98,-.09,()=>{let u=[[-55,0,-9],[46,0,-9],[51,0,0],[46,0,9],[-55,0,9],[-58,0,0]],y=[[-72,15,-15],[58,15,-15],[71,15,0],[58,15,15],[-72,15,15],[-78,15,0]];e.loft(u,y,5317677,0,13398336),a(26,15,0,38,13,21,8860466),a(26,28,0,46,4,25,2367795);for(let _=0;_<6;_++)o(_*6+11,19,11,3.8,5,Wi,Qe);function d(_,M,b,S){n([_,14,0],[_,M+7,0],1.8,3941669,6);let E=6;for(let w=0;w<E;w++){let T=(I,P)=>{let k=I/E;return[_+(P?1:-.21)*b*(1-.62*k)+Math.sin(k*3.14)*6,S+k*(M-S)+(P?-10:2),5+Math.sin(k*3.14)*4]},R=T(w,!1),L=T(w,!0),A=T(w+1,!0),C=T(w+1,!1);l([R,L,A,C],w%2?15418932:16738112,Gl),n(R,L,1.25,8267811,4),n(R,C,1,Ui,4,O),n(L,A,.9,Wi,4,O)}c(_,M+5,0,12,Wi,.72)}d(-45,94,24,34),d(-13,131,35,38),xa(e,-62,16,4,.72,Hc),xa(e,51,16,1,.68)});for(let u=0;u<4;u++){let y=121+u*10,d=77-u*16;t?.dock?t.dock(e,y,d,u):xa(e,y,1,d,.67,Hc)}h("storm",0,0,0)}var kg={avalon:ZS,undercover:YS,cipher:KS},Yd=new Map;function JS(e,t){if(!Object.hasOwn(kg,e))throw Error("Unknown miniature");return za(e,i=>{XS(i,e),kg[e](i,t)})}function No(e){return Yd.has(e)||Yd.set(e,JS(e)),Yd.get(e)}var QS={avalon:{edge:16306033,accent:16764004,rim:11759674,wood:6370857,felt:4731696,line:9987385,base:2627626},undercover:{edge:15385974,accent:7468231,rim:4427397,wood:2441028,felt:805196,line:3968899,base:1254197},cipher:{edge:15044967,accent:16740949,rim:10048836,wood:4665402,felt:3548215,line:9917006,base:2299946}},Kd={avalon:["merlin","mordred"],undercover:[],cipher:["chief","boss"]},Jd=new Map;function Fg(e){if(!Object.hasOwn(Kd,e))return null;if(!Kd[e].length)return No(e);if(!Jd.has(e)){let t=No(e),i=QS[e],r=za(e,a=>{let n=Gr[e].yaw;a.at(0,0,0,-n,()=>{for(let s of[-1,1]){let o=s*166,l=78,c=e==="avalon"?.442:.404;a.drum(o,-21,l,36,17,i.wood,16,47),a.drum(o,-4,l,48,7,i.edge,16,49,O),a.drum(o,3,l,47,8,i.base,16,45),e==="avalon"&&(a.drum(o,10.6,l,41,1.4,s<0?16765825:16744006,16,41,Qe),a.glow(o,15,l,33,s<0?16762462:16737329,.45));let h=e==="avalon"?[0,-.04,.04,0]:[0,-.14,.14,0];a.place(us(Kd[e][s>0?1:0]),o,11+111*c,l,s*.32,c,h),a.glow(o,14,l,18,i.accent,.41)}})});Jd.set(e,{...t,faces:t.faces.concat(r.faces),glows:t.glows.concat(r.glows)})}return Jd.get(e)}function Is(e){let t=e?.game;if(!t||e.status!=="playing")return null;let i=e.settings.gameType;if(i==="avalon"){let a=Array.from({length:5},(n,s)=>{let o=t.missionResults[s];return o?o.success?"win":"loss":t.round===s+1?"active":"dark"});return{id:i,beads:a,caption:"远征记录 · 青灯成功，红灯失败，金灯是本轮。"}}if(i==="undercover"){let a=e.players.map(n=>t.aliveIds.includes(n.id)?t.phase==="speaking"&&t.currentSpeakerId===n.id?"active":"win":"dark");return{id:i,beads:a,caption:"每盏灯代表一个座位。金灯正在发言，暗灯已出局。"}}let r=Array.from({length:t.capacity},(a,n)=>n<t.supply?"active":"dark");return{id:i,beads:r,caption:"亮灯表示公池里剩余的枪牌。"}}function Og(e,t,i){let r=t.length,a=Math.min(.335,1.38/Math.max(r-1,1));e.save();for(let n=0;n<r;n++){let s=(n-(r-1)/2)*a,o=320+199*Math.sin(s),l=346+77*Math.cos(s),c=t[n],h={active:"#ffe19a",dark:"#2f2735",win:"#77ffdc",loss:"#ff5e54"}[c],p=c==="active";if(c!=="dark"){let x=p?31+5*Math.sin(i*2.1):22,g=e.createRadialGradient(o,l,0,o,l,x);g.addColorStop(0,h+"ee"),g.addColorStop(1,h+"00"),e.fillStyle=g,e.fillRect(o-x,l-x,x*2,x*2)}e.save(),e.translate(o,l),e.rotate(Math.PI*.25),e.fillStyle="#160e17",e.fillRect(-12,-12,24,24),e.lineWidth=1.5,e.strokeStyle=c==="dark"?"#998478":"#ffebbd",e.strokeRect(-12,-12,24,24),e.fillStyle=h;let f=p?9:7;e.fillRect(-f,-f,f*2,f*2),e.restore()}e.restore()}function Qd(e,t,i,r){e.beginPath(),e.arc(t,i,r,0,nt)}function _a(e,t,i,r,a,n=.7){let s=e.createRadialGradient(t,i,0,t,i,r);s.addColorStop(0,a),s.addColorStop(.38,a+"80"),s.addColorStop(1,a+"00"),e.globalAlpha=n,e.fillStyle=s,e.fillRect(t-r,i-r,r*2,r*2),e.globalAlpha=1}function ef(e,t,i,r,a){e.fillStyle=a,e.beginPath(),e.moveTo(t,i-r),e.lineTo(t+r*.19,i-r*.17),e.lineTo(t+r*.83,i),e.lineTo(t+r*.18,i+r*.17),e.lineTo(t,i+r),e.lineTo(t-r*.17,i+r*.18),e.lineTo(t-r*.87,i),e.lineTo(t-r*.17,i-r*.15),e.closePath(),e.fill()}function Hg(e,t){let i=Gr[t],{light:r,sky:a}=i,n=t==="avalon",s=t==="undercover",o=n?244:s?383:276,l=n?147:s?145:168,c=n?90:s?96:121;e.save(),_a(e,si/2,255,292,a,.38),_a(e,o,l,183,a,.68),e.globalAlpha=1;let h=e.createLinearGradient(0,l-c,0,l+c);if(h.addColorStop(0,s?"#fff7dd":n?"#ffe690":"#ffb585"),h.addColorStop(.42,r),h.addColorStop(1,a),Qd(e,o,l,c),e.fillStyle=h,e.fill(),e.save(),e.clip(),n){Qd(e,o+14,l-11,c*.92);let f=e.createRadialGradient(o+14,l-16,0,o+10,l-8,c);f.addColorStop(0,"#2a2333"),f.addColorStop(.8,"#603326"),f.addColorStop(1,"#ba6d32"),e.fillStyle=f,e.fill()}else if(s){let f=Oa(385);for(let x=0;x<19;x++)e.fillStyle=x%2===0?"#1e9fa31a":"#fdf5c143",Qd(e,o+(f()-.5)*182,l+(f()-.5)*180,2+f()*27),e.fill()}else{e.fillStyle="#9d233568";for(let f=0;f<17;f++)e.fillRect(o-c,l-42+f*10,2*c,1+f*.38)}e.restore();for(let f=0;f<3;f++){e.beginPath();let x=c+9+f*(f===1?7:19);e.arc(o,l,x,-Math.PI*.99,-Math.PI*.08),e.strokeStyle=r+(f===0?"ca":"80"),e.setLineDash(f===2?[2,7]:[]),e.lineWidth=f===2?2:1,e.stroke()}e.setLineDash([]);let p=Oa(781);for(let f=0;f<68;f++){let x=p()*nt,g=136+p()*127,v=320+g*Math.cos(x),m=246+g*Math.sin(x)*.83;e.globalAlpha=.37+p()*.6,ef(e,v,m,f%9===0?6:p()*2.4,r)}e.globalAlpha=1,e.strokeStyle=r+"61",e.beginPath(),e.ellipse(320,373,260,95,0,0,nt),e.stroke(),e.setLineDash([4,9]),e.beginPath(),e.ellipse(320,373,269,100,0,0,nt),e.stroke(),e.restore()}function Bg(e,t,i,r){if(!r)return;let a=t.id,n=Gr[a];e.save(),e.clearRect(0,0,si,Hi),e.drawImage(r,0,0,si,Hi),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,95,0,485);s.addColorStop(0,n.light+"18"),s.addColorStop(.47,n.dark+"18"),s.addColorStop(.82,"#14172530"),s.addColorStop(1,"#090b2155"),e.fillStyle=s,e.fillRect(0,0,si,Hi);let o=e.createLinearGradient(60,280,570,280);o.addColorStop(0,n.sky+"1d"),o.addColorStop(.48,"#1d183000"),o.addColorStop(.85,"#05091b36"),o.addColorStop(1,n.light+"1e"),e.fillStyle=o,e.fillRect(0,0,si,Hi),e.globalCompositeOperation="screen";for(let l of t.glows){let[c,h,p]=Ts(l.at,i);if(p<-10&&l.at[1]<145)continue;let f="#"+l.color.toString(16).padStart(6,"0");_a(e,c,h,l.r*1.46,f,l.strength*.78)}_a(e,178,235,146,n.sky,.14),_a(e,336,440,90,n.light,.16),e.restore()}function e5(e,t,i,r){let[a,n]=Ts(t.at,i),s=t.length*1.17;e.save(),e.translate(a,n),e.beginPath();let o=l=>3.7*Math.sin(l*.73-r*4)*l/14+l*.43;for(let l=0;l<2;l++)for(let c=0;c<=14;c++){let h=l?14-c:c;e.lineTo(s*h/14,o(h)+(l?(1-h/17)*14:0))}e.closePath(),e.fillStyle=t.color,e.fill(),e.lineWidth=1,e.strokeStyle="#ffdc8f",e.stroke(),e.restore()}function t5(e,t,i,r){let[a,n,s]=Ts(t.at,i);if(s<-22||i[0]<.06)return;let o=-.46+Math.sin(r*.61)*.42;e.save(),e.translate(a,n),e.rotate(o),e.globalCompositeOperation="screen";let l=e.createLinearGradient(0,0,235,0);l.addColorStop(0,"#ffe2aadd"),l.addColorStop(.27,"#ffb38d59"),l.addColorStop(1,"#ff876900"),e.fillStyle=l,e.beginPath(),e.moveTo(0,-4),e.lineTo(232,-44),e.lineTo(232,46),e.lineTo(0,4),e.fill(),_a(e,0,0,19,"#fff7d8",1),e.restore()}function i5(e,t,i,r,a){e.beginPath(),e.moveTo(t-r,i+a),e.quadraticCurveTo(t-r*.6,i-3,t,i),e.quadraticCurveTo(t+r*.45,i-3,t+r,i+a*.83),e.lineWidth=2,e.strokeStyle="#34242a",e.stroke()}var zg=(()=>{let e=Oa(5917);return Array.from({length:64},()=>[e(),e(),e()])})();function Vg(e,t,i,r,a=0){let{light:n,sky:s}=Gr[t.id];e.save();for(let x of t.flags)e5(e,x,i,r);for(let x of t.accents)if(x.type==="beacon"&&t5(e,x,i,r),x.type==="birds")for(let g=0;g<x.count;g++){let v=(g*13+r*23)%390;e.globalAlpha=Er(Math.min(v,390-v),45),i5(e,119+v,131-g*8+20*Math.sin(v*.025+g*.22),5+g*.7,Math.sin(g+r*6)*4),e.globalAlpha=1}let o=t.id==="cipher",l=t.id==="undercover";for(let x=0;x<zg.length;x++){let[g,v,m]=zg[x],u=(v*414+(o?r*210*(.7+m):-r*(13+12*m))%414+414)%414,y=76+g*484+(o?-u*.093:Math.sin(v*29+r*.86)*18),d=Math.sin(u/414*Math.PI);e.globalAlpha=d*(.3+.55*m),o?(e.fillStyle="#ffcbb951",e.beginPath(),e.moveTo(y,u),e.lineTo(y+1.35,u-15*m),e.lineTo(y+1.5,u-10*m),e.fill()):l&&x%9===0?(_a(e,y,u,18,"#ffb84c",d*.7),e.globalAlpha=d,e.fillStyle="#ffca73",e.fillRect(y-2.7,u-4,5.4,8)):ef(e,y,u,1.6+m*2.3,n)}e.globalAlpha=1;let c=r*.65,h=si/2+227*Math.cos(c),p=vc+227*i[3]*Math.sin(c),f=Er(Math.sin(c),.32);f>0&&(e.globalCompositeOperation="screen",_a(e,h,p,31,s,.7*f),e.globalAlpha=f,ef(e,h,p,11,"#fffad9"),e.globalAlpha=1),a&&(e.globalCompositeOperation="screen",e.strokeStyle=n,e.globalAlpha=a*.79,e.lineWidth=2,e.beginPath(),e.ellipse(320,375,214+83*(1-a),86+36*(1-a),0,0,nt),e.stroke(),_a(e,320,273,220,s,a*.38)),e.restore()}var Vc=(e,t,i)=>Math.min(i,Math.max(t,e)),Gc=(e=si,t=Hi)=>{let i=document.createElement("canvas");return i.width=e,i.height=t,i};function Gg(){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Map,i=new WeakMap,r=fc(2250),a=[],n=1,s=0,o=0,l=!0,c,h,p,f,x=!1,g=!1,v=null,m=V1(d,e),u=()=>document.hidden||!a.length;function y(){c=null;for(let N of t.values())N.key="";w()}function d(N,H,V,j){let Q;if(c===void 0){c=null;try{c=H1(Gc(),y)}catch{c=null}}try{Q=c?.(N,H,V,j)}catch{c=null}return Q||(h||=B1(Gc(),.86),Q=h(N,H,V,j)),Q}function _(N){let H=xc(N.yaw,N.pitch),V=d(N.model,H);Bg(N.island.getContext("2d"),N.model,H,V),N.camera=H,N.key=N.yaw+"_"+N.pitch}function M(N,H=!1){let V=H?"cover-"+N:N;if(t.has(V))return t.get(V);let j=Gr[N],Q={id:N,theme:j,model:H?Fg(N):No(N),key:"",sky:Gc(),island:Gc(),yaw:j.yaw,pitch:j.pitch,goal:j.yaw,target:j.pitch,rate:0,pulse:-2e3};return Hg(Q.sky.getContext("2d"),N),t.set(V,Q),Q}function b(N,H){let V=N.getBoundingClientRect(),j=Math.min(2,Math.max(devicePixelRatio||1,1.33)),Q=Vc(Math.ceil(Math.min(N.clientWidth||V.width,(N.clientHeight||V.height)*si/Hi)*j),156,si);N.width!==Q&&(N.width=Q,N.height=Math.round(Hi*Q/si)),H.ctx.setTransform(N.width/si,0,0,N.height/Hi,0,0)}function S(N,H,V){let{state:j,canvas:Q,ctx:fe}=N,he=r.read()/1e3,X=p?.s!==j;g&&N.zoom&&X&&!e.matches&&(j.goal+=V*.28),X&&Math.abs(j.rate)>.008&&(j.goal+=j.rate*V,j.rate*=Math.exp(-5*V));let se=j.goal-j.yaw,te=j.target-j.pitch,re=e.matches||!X?1:1-Math.exp(-13*V);j.yaw+=Math.abs(se)<5e-4?se:se*re,j.pitch+=Math.abs(te)<5e-4?te:te*re,j.key!==j.yaw+"_"+j.pitch&&_(j),fe.clearRect(0,0,si,Hi),fe.drawImage(j.sky,0,0),fe.drawImage(j.island,0,0);let ie=Math.max(0,1-(H-j.pulse)/1e3);Vg(fe,j.model,j.camera,e.matches?2.25:he,e.matches?0:ie),v?.id===j.id&&Og(fe,v.beads,e.matches?0:he),Q.classList.add("painted")}function E(N){if(s=0,u()){r.pause();return}let V=!!p||g||a.some(({state:X})=>Math.abs(X.goal-X.yaw)>.002)?x?38:17:1e3/(x?16:30);if(!l&&N-o<V-2){s=requestAnimationFrame(E);return}let j=performance.now(),Q=Vc(o?(N-o)/1e3:.016,.001,.12);o=N,e.matches||r.advance(N);let fe=!1;for(let X of a)if(X.canvas.isConnected)try{S(X,N,Q),fe=!0}catch{X.canvas.classList.remove("painted")}l=!1;let he=performance.now()-j;n=.87*n+.13*he,n>15&&(x=!0),n<5&&(x=!1),!e.matches&&fe?s=requestAnimationFrame(E):r.pause()}function w(){!u()&&!s&&(s=requestAnimationFrame(E))}function T(){let N=document.querySelector("dialog[open]"),H=N||document;if(r.focus(!!N)&&(o=0,N))for(let{state:j,canvas:Q}of a)j.goal=j.yaw,j.target=j.pitch,j.rate=0,Q.classList.remove("held");m.sync(H,!!N);let V=Array.from(H.querySelectorAll("canvas[data-realm]")).filter(j=>j.getClientRects().length);V.some(j=>j.closest(".observatory"))||(g=!1),p&&!V.includes(p.canvas)&&(p=null),a=V.map(j=>{let Q=i.get(j);return Q||(Q={canvas:j,state:M(j.dataset.realm,!!j.closest(".exhibit")),ctx:j.getContext("2d"),zoom:!!j.closest(".observatory")},i.set(j,Q)),b(j,Q),Q}),l=!0,a.length?a.some(j=>!j.state.camera||!j.canvas.classList.contains("painted"))&&!document.hidden?(s&&cancelAnimationFrame(s),E(performance.now())):w():(cancelAnimationFrame(s),s=0,o=0,r.pause())}let R=N=>a.find(H=>H.zoom&&H.state.id===N)?.state||M(N);function L(N,H){let V=R(N);V.goal+=H,V.rate=0,V.pulse=performance.now(),l=!0,w()}function A(N){let H=R(N),V=Math.round((H.goal-H.theme.yaw)/(2*Math.PI));H.goal=H.theme.yaw+V*2*Math.PI,H.target=H.theme.pitch,H.rate=0,l=!0,w()}function C(N){return g=N&&!e.matches,w(),g}function I(N){let H=t.get(N);!H||e.matches||(H.pulse=performance.now(),w())}function P(N){if(!p||N.pointerId!==p.pointer)return;let{s:H,canvas:V,drag:j,velocity:Q}=p;p=null,j&&N.type==="pointerup"&&(f={button:V.closest("button")||V,time:performance.now()},H.rate=e.matches?0:Vc(Q,-3.8,3.8)),V.classList.remove("held"),V.hasPointerCapture(N.pointerId)&&V.releasePointerCapture(N.pointerId),l=!0,w()}document.addEventListener("pointerdown",N=>{if(f=null,N.button!==0||!N.isPrimary||p)return;let H=N.target.closest("canvas[data-realm]"),V=i.get(H);if(!V)return;let j=V.state,Q=H.getBoundingClientRect();p={canvas:H,s:j,pointer:N.pointerId,x:N.clientX,y:N.clientY,yaw:j.yaw,pitch:j.pitch,last:N.clientX,at:performance.now(),drag:!1,velocity:0,width:Math.max(100,Q.width)},j.rate=0,j.goal=j.yaw,j.pulse=performance.now(),w()}),document.addEventListener("pointermove",N=>{let H=p;if(H&&N.pointerId===H.pointer){let V=N.clientX-H.x,j=N.clientY-H.y;if(!H.drag&&Math.abs(V)<6)return;if(!H.canvas.isConnected||!H.canvas.getClientRects().length){p=null;return}if(!H.drag){H.drag=!0;try{H.canvas.setPointerCapture(N.pointerId)}catch{p=null;return}H.canvas.classList.add("held")}let Q=performance.now();H.velocity=(N.clientX-H.last)*4200/(H.width*Math.max(8,Q-H.at)),H.last=N.clientX,H.at=Q,H.s.goal=H.yaw+V*4.2/H.width,H.s.target=Vc(H.pitch+j*.55/H.width,.18,.56),l=!0,w();return}},{passive:!0}),document.addEventListener("pointerup",P),document.addEventListener("pointercancel",P),document.addEventListener("lostpointercapture",P),document.addEventListener("click",N=>{f&&performance.now()-f.time<550&&f.button.contains(N.target)&&N.detail!==0&&(N.preventDefault(),N.stopImmediatePropagation()),f=null},!0),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(s),s=o=0,r.pause(),p?.canvas.classList.remove("held"),p=null):T()}),e.addEventListener?.("change",()=>{e.matches&&(g=!1),T()}),window.addEventListener("resize",T,{passive:!0});function k(N){v=Is(N)}return{sync:T,spin:L,reset:A,auto:C,pulse:I,score:k,pieces:m}}function $g(e,t){let i=e?.room.game,r=t?.room.game;if(!i||!r||i.gameId!==r.gameId||t.room.status!=="playing")return{};if(r.gameType==="avalon"&&r.missionResults.length>i.missionResults.length)return{seal:r.missionResults.length};if(r.gameType==="undercover"&&r.phase==="vote"&&r.ballot>1&&i.phase!=="vote")return{runoff:!0};if(i.phaseId!==r.phaseId||i.phase!==r.phase)return{};let a={vote:"voted",mission:"missionSubmitted",speech:"speechDone",speaking:"speechDone",discussion:"speechDone"}[r.phase];return a&&!e.privateView?.[a]&&t.privateView?.[a]?{received:!0}:{}}function Wg(e,t,i){if(!e||!t||e.gameId!==t.gameId||t.phaseId===e.phaseId||t.seats?.find(n=>n.id===i)?.out)return"";let r=t.duel,a=e.duel;if(r)return!a||a.to!==r.to?"duel":"";if(t.phase==="keep"||t.phase==="disclose")return t.keeperId===i?"phase":"";if(t.phase==="discussion")return t.actorId===i?"send":"phase";if(t.phase==="turn"&&t.actorId===i&&(t.actorId!==e.actorId||e.phase==="brief"||a))return"phase";if(a){let n=t.events||[],s=n[n.length-1]?.code;return["vouch","witness","withdraw"].includes(s)?"rescue":"dim"}return t.phase==="aim"?t.actorId===i?"send":"":t.phase==="turn"&&(e.actorId!==t.actorId||e.phase==="discussion")&&e.actorId===i?"send":""}function tf(e,t){return e==="inspect"||e==="gear"&&t?.item==="lens"?"find":e==="gear"&&t?.item==="polygraph"?"notes":e==="draw"?"equipment":e==="keep"?"kept":""}function jg(e,t,i){if(!t||!i||t.gameId!==i.gameId||t.phase===i.phase)return"";let r={selectTeam:"组队已确认",finishSpeech:"发言完毕",speechDone:"发言完毕",vote:"你已投票",mission:"任务牌已提交",showFile:"已公开底牌",lock:"档案已确认",keep:"装备已保留"}[e],a={speech:"开始讨论",vote:"开始投票",speaking:"下一位发言",vote_result:"查看投票结果",round_result:"查看揭晓",mission:"执行任务",mission_result:"查看任务结果",turn:"继续行动",aim:"确认指向",settlement:"查看结果"}[i.phase];return r&&a?r+" · "+a:""}function qg(e,t){return e.privateView.notes.find(i=>i.targetId===t.targetId&&i.slot===t.slot)}function Xg(e,t){return!e?.hand||!t?.hand?!1:!!e.actions?.keep==!!t.actions?.keep&&!!e.actions?.gear==!!t.actions?.gear&&e.hand.length===t.hand.length&&e.hand.every((i,r)=>i.id===t.hand[r].id)}var r5={avalon:"王庭已点亮烽火，谁值得托付下一次远征？",undercover:"月色隐去面孔，只有言语会留下痕迹。",cipher:"灯塔扫过雾港。今晚，谁会替你作证？"};function ko(e,t,i,r="",a=t,n=0){if(a)return`<div class="observatory scene-look ${e}" data-id="${e}">
    <h2 id="dialog-title">${Tt[e].name}${n?" · "+n+" 人":""}</h2>
    <div class="preview-port"><div class="scene-preview complete-board" data-ensemble="${e}"></div></div>
    <div class="preview-bar"><small>拖动空地调整视角</small>${ee("close",t?"回到桌面":"返回开桌设置","secondary")}</div>
  </div>`;let s=(o,l,c)=>ee("rotate",ae(l,19),"tool rotate-world",!1,'aria-label="'+o+'" data-dir="'+c+'"');return`<div class="observatory ${e}" data-id="${e}">
    ${t||n?`<div class="exhibit-tabs">${ee("showTable","对局场景","inline",!1,'aria-pressed="'+a+'"')}${ee("showIsland","场景模型","inline",!1,'aria-pressed="'+!a+'"')}</div>`:`<div class="small-type">${Tt[e].name}</div>`}
    <h2 id="dialog-title">${Gr[e].title}${a&&n?" · "+n+" 人桌":""}</h2>
    <div class="globe"><div class="plinth-shadow"></div>${To(e)}</div>
    <div class="orbit-controls">
    ${s("向左转动场景","back","-1")}
    ${i?"":ee("autoOrbit",ae("pivot",18)+"<span>自动旋转</span>","inline auto-orbit",!1,'aria-pressed="false"')}
    ${s("向右转动场景","arrow","1")}
    ${s("恢复默认视角","replay","0")}
    </div>
    <small>左右拖动或用方向键转动</small>
    <p class="${r?"legend":""}">${r||r5[e]}</p>
    ${ee("close",t?"回到桌面":"返回开桌设置","secondary")}
  </div>`}var Zg=e=>Math.max(-1,Math.min(1,e));function Yg(e){let t,i,r=0,a=0,n=0,s=0,o=0,l=0,c=0,h=!1;function p(){if(t)for(let m of["--rx","--ry","--mx","--my","--gloss"])t.style.removeProperty(m);cancelAnimationFrame(i),i=0,s=o=l=c=a=n=0,t=null}function f(m){if(i=0,!t?.isConnected||document.hidden||e.matches)return p();let u=Math.max(.002,Math.min(.032,(m-r)/1e3));r=m;for(let y=0;y<2;y++){let d=u*.5;l+=(290*(a-s)-27*l)*d,c+=(290*(n-o)-27*c)*d,s+=l*d,o+=c*d}t.style.setProperty("--mx",50+50*s+"%"),t.style.setProperty("--my",50+50*o+"%"),t.style.setProperty("--rx",-o*4.2+"deg"),t.style.setProperty("--ry",s*6.4+"deg"),t.style.setProperty("--gloss",h?".9":"0"),Math.abs(s-a)+Math.abs(o-n)+Math.abs(l)+Math.abs(c)>.005?i=requestAnimationFrame(f):h||p()}function x(m,u,y){m&&m!==t&&(p(),t=m),t&&(h=!!m,a=u,n=y,i||(r=performance.now()-16,i=requestAnimationFrame(f)))}function g(m){if(e.matches||document.hidden||!m.isPrimary)return;let u=m.target.closest(".poster,.role-window,.card-back,.kit-list>div");if(u&&!u.querySelector(".miniature.held,.piece-mesh.held")){let y=u.getBoundingClientRect();x(u,Zg(2*(m.clientX-y.left)/y.width-1),Zg(2*(m.clientY-y.top)/y.height-1))}else h&&x(null,0,0)}function v(){h&&x(null,0,0)}return document.addEventListener("pointermove",g,{passive:!0}),document.addEventListener("pointerdown",g,{passive:!0}),document.addEventListener("pointerup",m=>{m.pointerType!=="mouse"&&v()}),document.documentElement.addEventListener("pointerleave",v),document.addEventListener("pointercancel",v),document.addEventListener("visibilitychange",p),e.addEventListener?.("change",p),p}var lt=e=>document.querySelector(e),Te=lt("#panel"),Vi=lt("#shell");function a5({target:e}){e?.classList?.contains("portrait-strip")&&e.naturalWidth>0&&(e.classList.add("ready"),e.parentElement?.classList.add("has-art"))}document.addEventListener("load",a5,!0);window.addEventListener("online",()=>{for(let e of document.querySelectorAll(".portrait-strip:not(.ready)"))e.complete&&!e.naturalWidth&&(e.src=e.src)});var e2=location.pathname.replace(/invite-(avalon|undercover|cipher)\.html$/,""),st=e1(lt('meta[name="roundtable-service"]')?.content,()=>localStorage),nf=st?"rt.wechat.":"rt.",er=0,Rr=null,Fs=null,ks=0,Oo=!1,Ds=[null],zo=null,n5=wg(lt("#dust")),Ri=matchMedia("(prefers-reduced-motion: reduce)"),dr=Gg(),t2=matchMedia("(max-width:860px)"),ff=Yg(Ri),Kg=0,ya=null,$c=null,sf=null,Us=tr("fixedView",!1),Zr=null,Zc=0;function i2(){clearTimeout(Zc),Zr&&(Zr=null,ne?.room.status==="settled"&&Ni())}function pf(){ya?.dispose(),ya=null}function s5(){let e=Te.open&&Te.querySelector(".scene-preview")||null;if(e!==sf&&($c?.dispose(),$c=null,sf=e,e&&($c=gd(e,{preview:!0}))),e&&St){let t=ne?Ql(ne.room,ne.me):s0(St.id,St.count,Ct.avatar);$c.update(t,{still:Ri.matches})}}function o5(){return Te.open||document.body.classList.contains("chat-open")}function Yc(e){let t=lt(".play-surface");if(!t)return;let i=ne.room.status==="settled"&&!Zr;t.classList.toggle("result-page",i);let r=lt(".scene-camera");if(r){r.hidden=i;let o=Us||Ri.matches,l=Ri.matches?"已减少动态效果":o?"开启自动运镜":"固定视角";r.disabled=Ri.matches,r.title=l,r.setAttribute("aria-label",l),r.setAttribute("aria-pressed",String(o))}if(i)return pf();let a=Zr?"result":Io(ne,tt).type,n=!!tt.mode||["team","vote","target"].includes(a),s=[...t.querySelectorAll(".scene-keys .seat")];ya||(ya=gd(t.querySelector(".scenery"),{paused:o5,thunder:Sg})),ya.update(Ql(ne.room,ne.me),{restore:e,still:Ri.matches,lock:Us,aiming:n,chosen:o0(ne.room,tt,a),interactive:n?s.map((o,l)=>o.tagName==="BUTTON"&&!o.disabled?l:-1).filter(o=>o>=0):null}),(tt.mode||tt.early)&&ya.overview?.()}function ja(){cancelAnimationFrame(Kg),Kg=requestAnimationFrame(()=>{ya?.refresh();try{s5()}catch{sf?.classList.add("unavailable")}try{dr.sync()}catch{document.body.classList.add("static-worlds")}})}function tr(e,t,i="localStorage"){try{return JSON.parse(window[i].getItem(nf+e))??t}catch{return t}}function oi(e,t,i="localStorage"){try{t===null?window[i].removeItem(nf+e):window[i].setItem(nf+e,JSON.stringify(t))}catch{}}function l5(){return[...crypto.getRandomValues(new Uint8Array(20))].map(e=>e.toString(16).padStart(2,"0")).join("")}function c5(){if(!st)return{nickname:"赤狐",avatar:0};try{for(let e of["seat","preset","paper-open"])sessionStorage.removeItem("rt.night."+e);if(!st.exists()){let e=JSON.parse(localStorage.getItem("rt.night.profile")||"null");if(typeof e?.nickname=="string"&&e.nickname.trim()&&Number.isInteger(e.avatar)&&lr[e.avatar])return{nickname:Array.from(e.nickname.trim()).slice(0,10).join(""),avatar:e.avatar}}}catch{}return hc()}var Ct=tr("profile",c5());st&&st.exists()&&(er=tr("revision",0));var Ar=tr("sound",!1),bn=tr("scenic",!0)!==!1,ne=null,St=null,Ns=null,Ne="",Vo="",Kc="",Ma=null,Jg,of,Fo,hi=tr("seat",null,"sessionStorage"),tt={},lf,rf=!1,Ho=0,Wa=0,Jc=-1,$a="012",$r=null,$t=null,Wr=[],Wc=0,qc,yn,Mn,r2=0,jc=null,Xc="",Ps=0,Xr=0,Sn=0,a2=!0,Qc="";$d(Ar);var Os=Dg({hide:u5,hasDraft:()=>ne?.room.status==="playing"&&wc(tt)});function u5(){if(wc(tt)&&lt("#game-area")?.contains(document.activeElement)&&document.activeElement.blur(),["archive","restoreBook","confirmBook","eraseBook"].includes(Ne)){Fs=null,Lt();return}let e=Ne==="revealed";uf(),Ne&&["move","notes","find","equipment","assassinate","peek"].includes(Ne)&&Lt(),$a="012",$r=null,e&&ne?.room.status==="playing"&&Oe("private",Ki(ne,!1)),ne?.room.status==="playing"&&wc(tt)&&(wa(),Ni())}function Vt(e){clearTimeout(Jg);let t=lt("#alerts");t.replaceChildren(),Te.querySelector(".local-alert")?.remove();let i=Te.open?document.createElement("div"):t;Te.open&&(i.className="local-alert",i.role="status",Te.append(i)),i.textContent=e,Jg=setTimeout(()=>{i===t?i.replaceChildren():i.remove()},ne&&e.includes(" · ")?1500:3100)}function Lt(){Mn=null,Fs=null,Os.disarm(),Ne==="move"&&ne&&(wa(),Ni()),Ne="",yn=null,Te.close(),Te.replaceChildren(),ff(),ja(),of?.isConnected&&of.focus({preventScroll:!0})}function jr(e=0,t=0){if(!Cs[e]?.items[t]||ne||$t)return;Xr=e,Sn=t,dr.pieces.auto(!1),Oe("models",Ug(Xr,Sn,Ct.avatar,Ri.matches,a2));let i=Te.querySelector(".model-chip[aria-pressed=true]");if(i){let r=i.parentElement;r.scrollLeft=i.offsetLeft-r.offsetLeft-(r.clientWidth-i.clientWidth)/2}}function Oe(e,t,i=!1){Mn=null,document.body.classList.contains("chat-open")&&ba(!1),Te.open||(of=document.activeElement);let r=Te.scrollTop,a=Ne===e,n=a?document.activeElement:null,s=n?.dataset?.act,o=a&&e==="revealed"&&Te.querySelector(".role-window"),l=a&&(e==="revealed"||e==="curtain")&&!!Te.querySelector(".role-window.original");Ne==="config"&&e!=="config"&&St&&(St.expanded=!!Te.querySelector("details")?.open),e!=="confirmBook"&&(Fs=null),Ne=e,Te.className=i?"wide":"",Te.dataset.kind=e;let c=ne?.room.game?.duel&&e!=="leave",h=c?'<div class="duel-watch">'+ae("clock",15)+'开枪结算还剩 <strong data-side-clock role="timer"></strong></div>':"";Te.innerHTML=ee("close",ae("close",20),"tool dismiss",!1,'aria-label="关闭"')+h+t;let p=o&&Te.querySelector(".role-window");if(p&&o.querySelector("[data-piece]")?.dataset.piece===p.querySelector("[data-piece]")?.dataset.piece&&o.querySelector(".role-live")?.textContent===p.querySelector(".role-live")?.textContent)p.replaceWith(o),o.parentElement.classList.add("updated");else if(l){let f=Te.querySelector(".print-toggle");f&&n2(f,!0)}if(c&&c2(),Te.open||Te.showModal(),Te.scrollTop=a?r:0,ff(),ja(),a){if(s){let x=[...Te.querySelectorAll("button[data-act]:not(:disabled)")].find(v=>v.dataset.act===s&&v.dataset.i===n.dataset.i&&v.dataset.id===n.dataset.id&&v.dataset.dir===n.dataset.dir&&v.dataset.key===n.dataset.key&&v.dataset.value===n.dataset.value),g=x;if(e==="models"&&s==="pickModel"){let v=n.classList.contains("model-chip")?".model-chip[aria-pressed=true]":n.classList.contains("next")?".tool.next":".tool.prev";g=Te.querySelector(v)||x}g?.focus({preventScroll:!0})}}else{let f=e==="join"&&Te.querySelector("input:not([type=checkbox])")||Te.querySelector("#dialog-title")||Te.querySelector(".dismiss");f?.matches("h2,strong")&&(f.tabIndex=-1),f?.focus({preventScroll:!0})}["revealed","move","notes","find","equipment","assassinate","peek","restoreBook","confirmBook","eraseBook"].includes(e)?Os.arm():Os.disarm()}function n2(e,t){e.closest(".role-window").classList.toggle("original",t),e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"查看立体棋子":"查看原画"),e.innerHTML=ae(t?"cube":"photo",15)+"<span>"+(t?"立体":"原画")+"</span>"}function mf(){if(Ne==="resumePrompt"){Lt(),wn();return}if(["restoreBook","confirmBook","bookOptions","eraseBook"].includes(Ne))return o2();if(Ne==="models"&&Qc==="config"&&St&&!ne){Qc="",Oe("config",pa(St,Ct),!0),Te.querySelector("[data-act=browse]")?.focus({preventScroll:!0});return}if(Ne==="world"&&!ne)return Oe("config",pa(St,Ct),!0);if(Ne==="library"&&Kc==="guide")return cf("cipher",Vo);if(Ne==="library"&&Kc==="config"||Ne==="guide"&&Vo==="config")return Oe("config",pa(St,Ct),!0);Lt()}Te.addEventListener("cancel",e=>{e.preventDefault(),mf()});Te.addEventListener("click",e=>{if(e.target!==Te)return;let t=Te.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&mf()});function Sa(){Yr=!1,Zr=null,clearTimeout(Zc),pf(),Wa++,clearTimeout(lf),ne=null,hi=null,tt={},Jc=-1,Ho=0,Rr=null,clearInterval(qc),Xc="",Po("lobby"),dr.score(null),oi("seat",null,"sessionStorage"),oi("preset",null,"sessionStorage"),Lt(),document.title="圆桌密令 · 游戏大厅",document.body.classList.remove("chat-open"),lt("#connection").textContent="",wn()}var zs=K0(e=>{let t=Vi.querySelector(".hall-sky");if(!t||ne||$t){zs.stop();return}let i=Vi.querySelector(".welcome h1");i&&i.textContent!==e.title&&(i.textContent=e.title),!(t.dataset.sky===e.id&&!(t.complete&&!t.naturalWidth))&&(t.dataset.sky=e.id,t.classList.remove("lit"),t.src="./art/night/"+e.file)});Vi.addEventListener("load",({target:e})=>{e.classList?.contains("hall-sky")&&e.naturalWidth&&e.classList.add("lit")},!0);Vi.addEventListener("error",({target:e})=>{e.classList?.contains("hall-sky")&&!e.src.endsWith("/wintergarden.webp")&&(e.dataset.sky="fallback",e.src="./art/night/wintergarden.webp")},!0);function Go(){!document.hidden&&Vi.querySelector(".hall-sky")?zs.start():zs.stop()}window.addEventListener("pageshow",Go);window.addEventListener("pagehide",zs.stop);window.addEventListener("online",Go);document.addEventListener("visibilitychange",Go);function wn(){let e=st?{active:Rr,linked:er>0}:null;if(W1(Vi,Ct,bn,e))return Go();ff(),Vi.innerHTML=j1(Ct,Ar,bn,e,So()),Go(),ja()}function Hs(e){Ct={nickname:e.nickname,avatar:e.avatar},er=e.revision||0,oi("profile",Ct),st&&oi("revision",er)}async function eu(){if(!st?.exists())return;let e=++ks;try{let t=await Bs({op:"book"});if(e!==ks||ne||$t||hi)return;t.profile?Hs(t.profile):er&&(st.forget(),Hs(hc()),Vt("原存档已失效，请重新保存名片。")),Rr=t.active,(!Te.open||Rr)&&wn()}catch{e===ks&&Vt("云存档暂时无法连接，网络恢复后会重试。")}}async function gf(e){if(!st){Hs(e);return}if(er&&Ct.nickname===e.nickname&&Ct.avatar===e.avatar)return;++ks;let t=await Bs({op:"save",nickname:e.nickname,avatar:e.avatar,revision:er});Hs(t.profile)}function s2(){Ns={...Ct},Oe("profile",Z1(Ct,st?{linked:!!er}:null))}function o2(){!st||ne||$t||Oe("archive",r1(Ct,er>0))}function l2(){++ks,st.forget(),oi("profile",null),oi("revision",null),Ct=hc(),er=0,Rr=null,Ds=[null],zo=null,Sa()}async function Bo(e){if(Oo||Ma)return;let t=document.activeElement;Oo=!0,document.body.classList.add("busy"),t?.setAttribute("aria-busy","true");try{await e()}catch(i){i.code==="PROFILE_CHANGED"&&(await eu(),Ne==="profile"&&s2()),Vt(typeof i.code=="string"?i.message:"暂时连接不上云存档，请重试。")}finally{t?.removeAttribute("aria-busy"),document.body.classList.remove("busy"),Oo=!1}}async function af(e){if(!st)return Oe("history",Y1(tr("history",[]).filter(i=>Object.hasOwn(Tt,i.id))));let t={ok:!0,total:0,wins:0,before:null,entries:[]};return st.exists()?Bo(async()=>{let i=await Bs({op:"history",before:e.at(-1)});ne||$t||(Ds=e,zo=i.before,Oe("history",_d(Ct,i,e.length)),Te.scrollTop=0)}):Oe("history",_d(Ct,t))}function h5(){!st||!Rr?.token||ne||$t||(++Wa,Lt(),hi=Rr.token,oi("seat",hi,"sessionStorage"),Rr=null,history.replaceState(null,"",e2),Vi.innerHTML='<main class="lobby">'+_f()+"</main>",xf())}function Qg(e){St={id:e,count:5,options:{},expanded:!1},Oe("config",pa(St,Ct),!0)}function cf(e,t){Vo=t;let i=e==="cipher"?ee("library",ae("book",16)+"实体版装备索引","inline physical-help"):"";Oe("guide",Q0(e)+i+`<div class="guide-bottom">${ee("rulesBack",t==="game"?"回到桌面":t==="config"?"返回开桌设置":"开始游戏","primary",!1,'data-id="'+e+'"')}</div>`)}function d5(e){if(st)return;let{room:t}=e,i=t.game,r=tr("history",[]);r.some(a=>a.key===i.gameId)||(r.unshift({key:i.gameId,id:t.settings.gameType,at:new Date().toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),count:t.players.length,...kc(e)}),oi("history",r.slice(0,30)))}function ba(e){let t=lt(".conversation");if(!t)return;e=!!e&&t2.matches;let i=document.body.classList.contains("chat-open");document.body.classList.toggle("chat-open",e),ya?.refresh();for(let r of Vi.querySelectorAll(".table-bar, #game-area, #personal, .chat-preview"))r.inert=e;e?(i||(jc=document.activeElement),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),lt("#messages").scrollTop=lt("#messages").scrollHeight,lt(".chat-preview")?.classList.remove("unread"),t.focus({preventScroll:!0})):i&&(t.removeAttribute("role"),t.removeAttribute("aria-modal"),jc?.isConnected&&jc.focus({preventScroll:!0}),jc=null)}t2.addEventListener?.("change",()=>ba(!1));document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!document.body.classList.contains("chat-open"))return;let t=lt(".conversation"),i=Array.from(t.querySelectorAll('button:enabled,input:enabled,[tabindex="0"],#messages')).filter(n=>n.getClientRects().length),r=i[0],a=i.at(-1);(document.activeElement===t||document.activeElement===(e.shiftKey?r:a))&&(e.preventDefault(),(e.shiftKey?a:r)?.focus())});function f5(e){let t=lt(".chat-context"),i=e.room.game;if(!t)return;let r=i?.phase,a=e.room.status==="playing"&&(Es(e)?.can||r==="vote"&&e.privateView.alive!==!1&&!e.privateView.voted||r==="select"&&i.captainId===e.me||r==="mission"&&i.selectedIds.includes(e.me)&&!e.privateView.missionSubmitted||r==="turn"&&i.actorId===e.me||r==="aim"&&i.actorId===e.me||(r==="keep"||r==="disclose")&&i.keeperId===e.me||r==="duel");if(t.hidden=!a,!a)return;let n={vote:"轮到你投票",select:"你是队长，请选队",mission:"轮到你出牌",turn:"轮到你行动",aim:"请确认指向",keep:"请选择保留的装备",disclose:"请选择要公开的底牌",duel:"开枪后等待表态"},s=Es(e)?.can?Dd:n[r];t.dataset.phase!==r&&(t.dataset.phase=r,t.innerHTML=ae("flag",16)+"<span>"+s+"</span>回桌"+ae("right",15))}function p5(e){let t=lt("#messages"),i=e.messages,r=i.at(-1);if((r?.id||0)===Jc)return;let a=t.scrollHeight-t.scrollTop-t.clientHeight<65,n=t.scrollTop;Jc=r?.id||0,t.innerHTML=i.length?i.map(l=>xg(e,l)).join(""):'<div class="silence">'+ae("chat",30)+"<p>这里还很安静</p><small>可以当面说，也可以在这里讨论。</small></div>",t.scrollTop=a||r?.playerId===e.me?t.scrollHeight:n;let s=e.room.players.find(l=>l.id===r?.playerId),o=lt(".chat-preview");o.innerHTML=ae("chat",17)+"<span>"+(s?e.room.players.indexOf(s)+1+" 号 "+Se(s.nickname)+"　"+Se(r.text):"打开同桌讨论")+"</span>"+ae("right",16),o.classList.toggle("unread",!!r&&r.playerId!==e.me&&!document.body.classList.contains("chat-open"))}function wa(){tt={mode:"",player:"",slot:null,own:null,players:[],early:!1}}function c2(){let e=Te.querySelector("[data-side-clock]");if(!e)return;let t=Math.max(0,Math.ceil((Ps-performance.now())/1e3)),i=t?t+" 秒":"结算中";e.textContent!==i&&(e.textContent=i),e.parentElement.classList.toggle("urgent",t<6)}function vf(){clearInterval(qc);let e=lt("[data-until]");if(!e){Xc="";return}let t=Math.max(0,ne.privateView?.remainingMs??Number(e.dataset.until)-Date.now()),i=ne.room.game.gameId+":"+e.dataset.until,r=performance.now()+t;Ps=i===Xc?Math.min(Ps,r):r,Xc=i;let a=lt(".deadline-line"),n=e.closest(".center-mark");function s(){let o=Math.max(0,Math.ceil((Ps-performance.now())/1e3)),l=o?o+" 秒":"结算中";if(e.textContent!==l&&(e.textContent=l),Te.open&&c2(),a){let c=Math.min(1,Math.max(0,(Ps-performance.now())/24e3));a.style.setProperty("--left",c),n?.style.setProperty("--life",c),n?.classList.toggle("urgent",o<6),a.classList.toggle("last",o<6)}(!o||!e.isConnected)&&clearInterval(qc)}s(),Ps>performance.now()&&(qc=setInterval(s,200))}var Yr=!1;function m5(e,t){let i=new Map;for(let r of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let a=r.dataset.piece;i.has(a)||i.set(a,[]),i.get(a).push(r)}if(e.innerHTML=t,!!i.size)for(let r of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let a=i.get(r.dataset.piece)?.shift();a&&a.dataset.side===r.dataset.side&&a.dataset.pose===r.dataset.pose&&r.replaceWith(a)}}function Ni(e=!1,t={}){let i=lt("#game-area"),{room:r,me:a}=ne,n=r.game,s=Yr;dr.score(r),Yr=!1;let o=i.contains(document.activeElement)?document.activeElement.dataset:null,l=gg(ne,tt,Zr);if(i.source===l){Yc(s);return}let c=new Set([...i.querySelectorAll(".crew-seat i")].map(p=>p.textContent));i.source=l,m5(i,l),Yc(s);let h=i.querySelector(".actions .ack");if(!Ri.matches&&!document.hidden&&!Te.open&&(t.received&&h?.classList.add("received"),t.seal&&i.querySelector('.stamp[data-i="'+t.seal+'"]')?.classList.add("sealed-now"),t.runoff&&i.querySelector(".scene-keys")?.classList.add("runoff"),n?.phase==="select"&&n.captainId===a&&tt.players.length))for(let p of i.querySelectorAll(".crew-seat"))c.has(p.querySelector("i").textContent)||p.classList.add("joined");ja(),vf(),e&&!ya&&r.status!=="settled"&&i.firstElementChild.classList.add("arrive"),o?.act&&[...i.querySelectorAll("button")].find(f=>f.dataset.act===o.act&&f.dataset.id===o.id&&f.dataset.i===o.i)?.focus({preventScroll:!0})}function u2(e){try{return v5(e),!0}catch(t){return console.error("Table view could not be rendered:",t.name),Te.close(),Te.replaceChildren(),Ne="",ne=null,hi=e.token,oi("seat",hi,"sessionStorage"),Vi.innerHTML='<main class="lobby"><h2>桌面暂时无法显示</h2>'+ee("retry","重新载入本桌","primary")+ee("home","返回大厅","secondary")+"</main>",!1}}function g5(e,t){let i=e.room.game;return i?i.phase==="duel"||i.currentSpeakerId===e.me&&t?.currentSpeakerId!==e.me||i.phaseId!==t?.phaseId&&(["vote","mission","speech","assassination"].includes(i.phase)||i.actorId===e.me||i.keeperId===e.me||i.captainId===e.me):!1}function v5(e){if(ne&&(e.token!==ne.token||e.version<ne.version))return;if(ne&&e.version===ne.version){e.room.game?.duel&&(ne=e,vf());return}let t=ne,i=e.room.game,r=t?.room.game,a=e.room.settings.gameType;if(a==="cipher"&&i&&i.variant!=="harbour-1"){Sa(),Vt(st?"规则版本已更新，请刷新后再试。":"本机服务仍在使用旧规则，请从新版启动器进入。");return}let n=!ne||r?.gameId!==i?.gameId,s=n&&!Yr,o=n||i?.phaseId!==r?.phaseId,l=a==="cipher"&&i,c=e.room.status==="settled";(n||!c)&&(Zr=null,clearTimeout(Zc)),c&&!n&&!Yr&&!Ri.matches&&!document.hidden&&t.room.status==="playing"&&(Zr=K1(t,e),Zr&&(Zc=setTimeout(i2,2500))),ne=e,(!hi||hi!==e.token)&&(hi=e.token,oi("seat",hi,"sessionStorage")),n&&(oi("preset",Ld(e.room.settings),"sessionStorage"),Lt(),Kc="",ba(!1),document.title=Tt[a].name+" · 圆桌密令",Po(a),$a="012",$r=null,zs.stop(),pf(),Vi.innerHTML=vg(e,Ar),Jc=-1);let h=l&&i.phase==="duel"&&(!r?.duel||r.duel.to!==i.duel.to||n);if((h||c&&(n||t?.room.status!=="settled"))&&(ba(!1),Ne&&Ne!=="leave"&&Lt(),h&&lt("#alerts").replaceChildren()),l&&!e.privateView?.actions?.lock&&($a="012",$r=null),i?.phase==="vote"&&e.privateView?.voted&&!tt.early&&(tt.players=[],tt.approved=null,delete tt.ballot),r?.duel&&i&&!i.duel&&!c&&Te.open&&Te.querySelector("[data-side-clock]")){let d=!Ma&&["move","equipment"].includes(Ne);Lt(),d&&Vt("开枪已结算，未提交的操作已收起")}if(Ne==="peek"&&o&&uf(),(Ne==="world"||Ne==="seat")&&g5(e,r)&&Lt(),o){wa();let d=Mn&&l&&Mn.gameId===i.gameId&&!h&&!i.duel&&e.privateView.alive&&!c;if((["assassinate","replace","seat","equipment-cover"].includes(Ne)||Ne==="move"&&!d||c)&&Lt(),l&&!d&&["equipment","notes"].includes(Ne)&&(e.privateView.alive!==t?.privateView.alive||r?.duel||h?Lt():Ne==="equipment"?Xg(t.privateView,e.privateView)||Oe("equipment",Lo(e)):e.privateView.actions.keep?Oe("equipment",Lo(e,!0)):JSON.stringify(e.privateView.notes)!==JSON.stringify(t.privateView.notes)&&Oe("notes",Nc(e))),c)d5(e),Et("done"),!Zr&&!Ri.matches&&n5(innerWidth*.42,innerHeight*.36,24);else if(l&&!n){let _=!Yr&&Wg(r,i,e.me);_&&Et(_)}else if(!Yr&&(n||i?.phase!==r?.phase||i?.actorId!==r?.actorId)){let _=n?"open":"phase";!n&&i?.phase==="mission_result"?_=i.lastMission.success?"crest":"dim":!n&&i?.phase==="vote_result"?_=i.lastVote.approved?"crest":"dim":!n&&i?.phase==="round_result"&&(_=i.lastVote.tied?"phase":"dim"),Et(_)}}else i?.phase==="speaking"&&i.currentSpeakerId===e.me&&r?.currentSpeakerId!==e.me&&Et("phase");let p=ga(e),f=e.room.status==="playing",x=f?ee("private",ae("lock",16)+Ic(a),"private-action",!1,'title="点按打开，长按快速查看，松开收起"'):"",g=f&&l?ee("equipment",ae("case",16)+"装备"+(e.privateView.hand.length?" · "+e.privateView.hand.length:""),"gear-action"):"",v=`<div class="my-seat">${bi(p.avatar)}<span>${Se(p.nickname)}<small>${p.isHost?"房主":"玩家"} · ${e.room.players.indexOf(p)+1} 号位</small></span>${x}${g}</div>`,m=lt("#personal");m.source!==v&&(m.innerHTML=v,m.source=v);let u=e.room.players.filter(d=>d.bot).length;lt("#roster").textContent=e.room.players.length+" 人"+(u?" · "+u+" 位虚拟桌友":"");let y=f&&e.privateView?.alive===!1;lt("#talk input").disabled=lt("#talk button").disabled=y,lt("#talk input").placeholder=y?"出局后仅可旁观":"说点什么…",lt('.table-bar [data-act="notes"]')?.toggleAttribute("hidden",!f),Ni(n||r?.phase!==i?.phase,$g(t,e)),p5(e),f5(e),f&&s&&!h&&l&&e.privateView.actions.keep?Oe("equipment-cover",mg()):f&&s&&!h?(ba(!1),Oe("private",Ki(e,!1))):f&&l&&["revealed","peek"].includes(Ne)&&JSON.stringify(t?.privateView?.files)!==JSON.stringify(e.privateView.files)?(uf(),Oe("private",Ki(e,!1))):f&&Ne==="revealed"&&o?l?Oe("revealed",Ki(e,!0)):!l&&r?.phase!==i?.phase&&Oe("revealed",Ki(e,!0)):(Ne==="log"||Ne==="round")&&x5(),f&&l&&!n&&e.privateView.roleKey!==t.privateView.roleKey&&!h&&Ne!=="leave"&&(ba(!1),Oe("private",Ki(e,!1)),Vt("你的档案发生变化，请重新确认身份")),f&&l&&Ne==="find"&&yn&&!e.privateView.notes.some(d=>d.targetId===yn.targetId&&d.slot===yn.slot&&d.value===yn.value&&d.turn===yn.turn)&&(Lt(),Vt("底牌已变化，这条线索已移除"))}async function Bs(e){return st?st.call(e):uc("/api/table",e)}function h2(){Ho=0,lt("#connection").textContent=""}function qa(e=st?1050:700){clearTimeout(lf),hi&&(lf=setTimeout(xf,document.hidden?15e3:e))}function d2(){let e=q1(ne?.room.settings||tr("preset",null,"sessionStorage"));Sa(),St=e,Oe("expired",X1(e))}async function xf(){if(!hi)return;if(rf){qa();return}rf=!0;let e=hi,t=Wa,i=tt.ballot==="checking"?ne?.room.game?.phaseId:null;try{let r=st?ne?.version:void 0,a=await Bs({op:"sync",token:e,version:r});if(t!==Wa||e!==hi)return;(Ho||!ne)&&(Yr=!0),h2(),document.hidden||(a.unchanged?(Yr=!1,ne?.version===a.version&&ne?.room.game?.duel&&Number.isFinite(a.remainingMs)&&(ne.privateView.remainingMs=a.remainingMs,vf())):u2(a),i&&tt.ballot==="checking"&&a.version===ne?.version&&Tc(ne,i)&&(tt.ballot="retry",Ni()))}catch(r){if(t!==Wa||e!==hi)return;["NO_ROOM","NO_SESSION"].includes(r.code)?d2():(Ho++,lt("#connection").textContent="连接中断，正在重新连接…",!ne&&!lt("#reconnect")&&(Vi.innerHTML='<main class="lobby" id="reconnect">'+_f()+ee("home","返回大厅","secondary")+"</main>"))}finally{rf=!1;let r=st?ne?.room.game?.duel?600:ne?.room.status==="settled"?2600:ne?.room.status==="waiting"?1350:1100:650;qa(Math.min(7500,r*2**Ho))}}function _f(){return"<h2>正在回到房间…</h2>"}async function qr(e,t={}){if(Ma)return!1;let i=e==="create"||e==="join",r={op:e,...t};i||(r.token=hi);let a=i?JSON.stringify(r):null;r.requestId=i&&Fo?.signature===a&&Date.now()-Fo.time<115e3?Fo.id:l5();let n=Wa;Ma=r,document.body.classList.add("busy");let s=document.activeElement;s?.setAttribute("aria-busy","true");try{i&&st&&await gf({nickname:t.nickname,avatar:t.avatar});let o=await Bs(r);if(n!==Wa)return!1;if(Fo=null,e==="leave")return Sa(),!0;h2();let l=u2(o);return qa(),l}catch(o){if(n!==Wa)return!1;if(i&&o.code==="ACTIVE_ROOM"&&o.active)return Rr=o.active,Oe("resumePrompt",l1(Rr)),!1;o.code==="PROFILE_CHANGED"&&await eu();let l=typeof o.code=="string";return i&&!l&&(Fo={signature:a,id:r.requestId,time:Date.now()}),!i&&["NO_SESSION","NO_ROOM"].includes(o.code)?(e==="leave"?Sa():d2(),!1):e==="leave"&&!l?(Vt("连接中断，请稍后再试"),!1):(i||qa(0),(e!=="play"||t.action!=="vote"||l&&!["TEMPORARY","NETWORK"].includes(o.code))&&Vt(l?o.message:"网络连接失败，请重试"),!1)}finally{Ma=null,s?.removeAttribute("aria-busy"),document.body.classList.remove("busy")}}function hr(e,t={}){let i=ne.room.game,{phaseId:r,gameId:a}=i;if(e==="vote"){if(Ma||!Tc(ne,r)||["sending","checking"].includes(tt.ballot))return Promise.resolve(!1);wa(),tt.ballot="sending",Ni()}return qr("play",{action:e,payload:t,phaseId:r,gameId:a}).then(n=>{!n&&e==="vote"&&Tc(ne,r)&&(tt.ballot="checking",Ni(),qa(0)),n&&ne?.room.game?.phaseId===r&&Et("send");let s=n&&jg(e,i,ne?.room.game);return s&&!Ne&&Vt(s),n})}function x5(){let e=Ne==="round"?Rc(ne,r2):Cc(ne);if(!e||Te.source===e)return;let t=[...Te.querySelectorAll("details[open]")].map(a=>a.dataset.report),i=document.activeElement?.closest("details")?.dataset.report,r=Te.scrollTop;Oe(Ne,e),Te.source=e;for(let a of Te.querySelectorAll("[data-report]"))t.includes(a.dataset.report)&&(a.open=!0),a.dataset.report===i&&a.querySelector("summary")?.focus({preventScroll:!0});Te.scrollTop=r}function _5(){if(Ar=!Ar,$d(Ar),Po($t?"cipher":ne?.room.settings.gameType||"lobby"),oi("sound",Ar),Et(),Ne==="tools"){Oe("tools",Rd(bn,Ar));return}let e=lt('[data-act="sound"]'),t=document.activeElement===e;e.outerHTML=bc(Ar),t&&lt('[data-act="sound"]')?.focus({preventScroll:!0}),Vt(Ar?"音效已开启":"音效已关闭")}function y5(){let{players:e,settings:t}=ne.room,i=Object.entries(Tt).filter(([r])=>r!==t.gameType).map(([r,a])=>{let n=e.length<a.min||e.length>a.max;return ee("other",`<span class="mini-art">${fn(r)}</span><span>${a.name}<small>${a.min}–${a.max} 人${n?" · 当前人数不符":""}</small></span>${ae("right")}`,"game-row",n,'data-id="'+r+'"')}).join("");Oe("switch",`<div class="sheet"><h2 id="dialog-title">换个游戏</h2><p>保留本桌 ${e.length} 人，选好后直接开始下一局。</p>${i}</div>`)}function b5(e){let{room:t}=ne,i=Io(ne,tt);if(t.settings.gameType==="cipher")return tt.mode?df(tt.mode,e):Oe("seat",pg(ne,e));if(["team","vote","target"].includes(i.type)){if(tt.players.includes(e))tt.players=tt.players.filter(r=>r!==e);else if(i.type==="team"){if(tt.players.length===t.game.required){Vt("队员已选满");return}tt.players.push(e)}else tt.players=[e];Et("select"),Ni()}}async function M5(){if(!ne){Sa();return}if(ne.room.status==="settled"){await qr("leave");return}Oe("leave",`<div class="sheet"><h2 id="dialog-title">离开房间？</h2><p>${ne.room.status==="playing"?"离开后无法重返本局。有其他真人在场时，虚拟桌友会接替你。":"你的座位会被释放。"}${ga(ne).isHost?"房主将自动交给下一位真人，最后一位离开后房间关闭。":""}</p>${ee("close","留在桌边","primary")}${ee("leave","确认离开","secondary")}</div>`)}function S5(){let e=lt("#talk input"),t=e.value.trim();t&&qr("chat",{text:t}).then(i=>{i&&(e.value.trim()===t&&(e.value=""),Et("send"))})}var uf=Pg({canOpen(){return Ma||document.hidden||Te.open||ne?.room.status!=="playing"||ne.privateView?.actions?.lock||ne.room.game?.duel?null:ne.room.game.gameId},reveal(){Oe("peek",Ki(ne,!0))},conceal(){Ne==="peek"&&Lt()}});document.addEventListener("click",async e=>{let t=e.target.closest("button[data-act]");if(!t||t.disabled)return;let{act:i,id:r,i:a}=t.dataset;if(i.startsWith("pf-"))return p2(i.slice(3),t.dataset);if((Ma||Oo)&&!["close","sound","dismiss-chat"].includes(i))return;let n=ne?.room.settings.gameType;switch(i){case"retry":return location.reload();case"results":return i2();case"toolbox":return Oe("tools",Rd(bn,Ar));case"camera":Us=!Us,oi("fixedView",Us),Yc(!1),Vt(Us?"已固定视角":"已开启自动运镜");return;case"sound":return _5();case"models":return Qc="lobby",Et("open"),jr(1,0);case"browse":return Ne!=="config"?void 0:(Qc="config",Et("open"),jr(Number(a),0));case"compare":return Ne!=="models"||Xr>3?void 0:(a2=a==="1",Et("select"),jr(Xr,Sn));case"section":return Et("select"),jr(Number(a),0);case"pickModel":return Et("select"),jr(Xr,Number(a));case"adopt":{let s=Zl(Xr,Sn);if(Ne!=="models"||s<0||Number(a)!==s)return;let o=Ct.nickname===lr[Ct.avatar]?lr[s]:Ct.nickname;return Bo(async()=>{await gf({nickname:o,avatar:s}),wn(),Et("open"),Ne==="models"&&jr(Xr,Sn)})}case"homePiece":{let s=Te.querySelector("[data-act=spinPiece]");return dr.pieces.auto(!1),s&&(s.setAttribute("aria-pressed","false"),s.querySelector("span").textContent="自动旋转"),dr.pieces.turn()}case"spinPiece":{let s=dr.pieces.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"togglePrint":{n2(t,!t.closest(".role-window").classList.contains("original")),ja();return}case"artMode":{Te.open&&Lt(),bn=!bn,oi("scenic",bn),Et("open"),wn(),lt(".masthead .hall-more")?.focus({preventScroll:!0});return}case"curtain":{let s=Ng(ne?.room,ne?.messages||[],Number(a));if(!s)return;Et("select"),Oe("curtain",s),Te.scrollTop=0;return}case"world":return Ne==="config"&&(St.expanded=!!Te.querySelector("details")?.open),Object.hasOwn(Tt,r)?(Et("open"),Oe("world",ko(r,!!ne,Ri.matches,Is(ne?.room)?.caption,!0,ne?0:St.count))):void 0;case"showIsland":case"showTable":return Ne!=="world"?void 0:(hf(),Oe("world",ko(n||St.id,!!ne,Ri.matches,Is(ne?.room)?.caption,i==="showTable",ne?0:St.count)));case"rotate":{let s=Te.querySelector(".observatory")?.dataset.id;if(!s)return;let o=Number(t.dataset.dir);return o?dr.spin(s,o*Math.PI/4):(hf(),dr.reset(s)),Et("select")}case"autoOrbit":{let s=dr.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"close":return mf();case"manual":return f2();case"exitManual":return oi("paper-open",null,"sessionStorage"),$t=null,Wr=[],Sa(),Oe("config",pa(St,Ct),!0);case"library":return Kc=Ne,Oe("library",Ig());case"move":return df(t.dataset.command);case"equipment":return Oe("equipment",Lo(ne));case"notes":return Oe("notes",Nc(ne));case"checkSeat":return df("inspect",r);case"sameAim":return hr("aim",{targetId:ne.room.game.seats.find(s=>s.id===ne.me).markId});case"sortFile":{let s=Number(a);if($r==null)$r=s;else{let o=[...$a];[o[s],o[$r]]=[o[$r],o[s]],$a=o.join(""),$r=null}return Et(),Oe("revealed",Ki(ne,!0,$a,$r))}case"lock":return Lt(),hr("lock",{order:$a});case"keep":return Ne==="equipment"&&ne.privateView.actions.keep?.some(s=>s.item===r)?m2("keep",{item:r},t):void 0;case"pickFile":return w5(t);case"cancelMove":return Lt(),wa(),Ni();case"commit":return T5();case"choose":return Et("open"),Qg(r);case"instructions":return cf(r,"lobby");case"history":return af([null]);case"older":return zo?af([...Ds,zo]):void 0;case"newer":return Ds.length>1?af(Ds.slice(0,-1)):void 0;case"profile":case"editCard":return s2();case"archive":return o2();case"resume":return h5();case"restoreBook":return Oe("restoreBook",a1(!!er));case"useBook":{if(Ne!=="confirmBook"||!Fs||!st)return;++ks;let s=Fs;try{st.use(s.key)}catch(o){return Vt(o.message)}Hs(s.profile),Ds=[null],zo=null,Sa(),Rr=s.active,wn(),Vt("已恢复名片和对局记录");return}case"copyBook":{if(Ne!=="archive"||!er||!st?.key())return;try{await navigator.clipboard.writeText(st.key()),Vt("存档码已复制。请妥善保存，不要转发。")}catch{Vt("请点「显示存档码」后手动复制。")}return}case"revealBook":{if(Ne!=="archive"||!er||!st?.key())return;let s=lt("#backup-value"),o=s.parentElement.hidden;s.parentElement.hidden=!o,t.setAttribute("aria-pressed",String(o)),t.innerHTML=ae("eye",16)+(o?"隐藏存档码":"显示存档码"),s.value=o?st.key():"",o?(s.select(),Os.arm()):Os.disarm();return}case"bookOptions":return Oe("bookOptions",s1());case"erasePrompt":return Oe("eraseBook",o1());case"forgetBook":st&&Ne==="bookOptions"&&(l2(),Vt("已在本机退出，原云存档仍保留。"));return;case"avatarGroup":return Ne!=="profile"||t.getAttribute("aria-pressed")==="true"?void 0:(Te.querySelectorAll(".look-tab").forEach(s=>s.setAttribute("aria-pressed",s===t)),lt("#looks").innerHTML=Pd(Ns.avatar,a==="1"),Et("select"));case"avatar":{if(Ne!=="profile"||!go(Number(a)))return;let s=lt("#nickname");return s.value===lr[Ns.avatar]&&(s.value=lr[a]),Ns.avatar=Number(a),lt("#pawn-choice").innerHTML=Id(Ns.avatar),ja(),Te.querySelectorAll(".avatar-option").forEach(o=>o.setAttribute("aria-pressed",o===t)),Et()}case"restoreTable":return Ne==="expired"&&St?Oe("config",pa(St,Ct),!0):void 0;case"join":return Oe("join",Mc(Ct,"",!!st));case"rules":return cf(n||St.id,n?"game":"config");case"rulesBack":return Vo==="game"?Lt():Vo==="config"?Oe("config",pa(St,Ct),!0):Qg(r);case"speechMode":{if(Ne!=="config")return;St.options.free=r==="free";for(let s of Te.querySelectorAll(".speech-options button"))s.setAttribute("aria-pressed",String(s===t));return Et("select")}case"setCount":{if(Ne!=="config")return;let{min:s,max:o}=Tt[St.id],l=Number(a);return!Number.isInteger(l)||l<s||l>o||l===St.count?void 0:(St.count=l,St.expanded=!!Te.querySelector("details")?.open,Oe("config",pa(St,Ct),!0),Et("select"))}case"quick":case"create":{let{id:s,count:o,options:l}=St,c={speechMode:l.free?"free":"ordered",rolePreset:o>=7&&l.advanced?"advanced":"classic",hiddenVote:!!l.hiddenVote,earlyAssassin:!!l.earlyAssassin,undercoverCount:o>=7&&l.double?2:1};await qr("create",{gameType:s,count:o,settings:c,...Ct,quick:i==="quick"});return}case"invite":{let s=["127.0.0.1","localhost","[::1]"].includes(location.hostname),o=vd(location.href,ne.code,st?n:null);return Oe("invite",`<div class="sheet"><h2 id="dialog-title">邀请同桌</h2>
        <p>${st?"朋友可在微信输入房间号，也可以通过链接在网页入座。":s?"当前是本机试玩。可在新标签页打开链接，模拟另一位玩家。若要用多部手机，请用局域网入口开桌。":"把链接分享给同一网络的朋友。打开后只需确认昵称，就能入座。"}</p>
        <label for="invite-link">房间号　${ne.code}</label>
        <input class="field" id="invite-link" value="${Se(o)}" readonly>
        ${ee("copy-link",ae("copy")+"复制邀请链接","primary")}
        ${st&&navigator.share?ee("sendInvite","系统分享","secondary"):""}</div>`)}case"sendInvite":{if(!st||Ne!=="invite"||!navigator.share||!ne)return;try{await navigator.share({title:Tt[n].name+" · 圆桌密令",text:"一起玩"+Tt[n].name+" · 房间号 "+ne.code,url:vd(location.href,ne.code,n)})}catch(s){s.name!=="AbortError"&&Vt("可改用复制邀请链接")}return}case"copy-link":{let s=lt("#invite-link");s.focus(),s.select();try{await navigator.clipboard.writeText(s.value),Vt("已复制邀请链接")}catch{Vt("链接已选中，可长按或用快捷键复制")}return}case"copy":try{await navigator.clipboard.writeText(ne.code),Vt("已复制房间号 "+ne.code)}catch{Vt("在相同网页输入房间号 "+ne.code)}return;case"exit":case"home":return M5();case"addBot":case"start":case"leave":case"rematch":return qr(i);case"ready":return qr("ready",{ready:!ga(ne).ready});case"replacePrompt":{let s=ne.room.players.find(l=>l.id===r&&l.disconnected);if(!s)return;let o=ne.room.status==="waiting";return Oe("replace",`<div class="sheet"><h2 id="dialog-title">${o?"移出":"替换"}离线玩家？</h2>
        <p>${Se(s.nickname)} 已超过 90 秒未连接。${o?"移出后座位将空出。":"将由虚拟桌友接手，原玩家无法再回到本局。"}${s.isHost?"你将成为新房主。":""}此操作无法撤销。</p>
        ${ee("replace",o?"确认移出":"确认替换","danger",!1,'data-id="'+r+'"')}${ee("close","再等等","secondary")}</div>`)}case"replace":return Lt(),qr("replace",{targetId:r,gameId:ne.room.game?.gameId||""});case"removeBot":return qr("removeBot",{targetId:r});case"switch":return y5();case"other":return qr("rematch",{gameType:r});case"log":return Te.source=Cc(ne),Oe("log",Te.source);case"round":{let s=Rc(ne,Number(a));if(!s)return;r2=Number(a),Te.source=s,Et("select"),Oe("round",s),Te.scrollTop=0;return}case"discussion":return ba(!0);case"dismiss-chat":return ba(!1);case"private":return Oe("private",Ki(ne,!1));case"reveal":return $r=null,Et("open"),Oe("revealed",Ki(ne,!0,$a));case"early":return Lt(),tt.early=!0,tt.players=[],Ni();case"cancelEarly":return wa(),Ni();case"guestInfo":{let s=_g(ne,r);s&&Oe("seat",s);return}case"seat":return b5(r);case"vote":return hr("vote",{targetId:tt.players[0]});case"clearTeam":return Io(ne,tt).type!=="team"?void 0:(tt.players=[],Et("select"),Ni(),lt(".seat.selectable")?.focus({preventScroll:!0}));case"team":return hr("selectTeam",{selectedIds:tt.players});case"approve":case"reject":{let s=i==="approve";return tt.approved=tt.approved===s?null:s,Et("select"),Ni()}case"submitVote":return typeof tt.approved=="boolean"&&hr("vote",{approved:tt.approved});case"undoSpeech":case"discuss":case"endTalk":return hr(i,{});case"success":case"sabotage":return hr("mission",{success:i==="success"});case"target":{let s=ne.room.players.find(o=>o.id===tt.players[0]);return s?Oe("assassinate",`<div class="sheet"><h2 id="dialog-title">确认刺杀${Se(s.nickname)}？</h2><p>猜错则好人获胜。确认后本局立即结束，无法撤销。</p>
        ${ee("assassinate","确认刺杀","danger")}${ee("close","重新选择","secondary")}</div>`):void 0}case"assassinate":return Lt(),hr("assassinate",{targetId:tt.players[0],early:tt.early});case"speak":return Es(ne)?.can&&hr(n==="undercover"?"finishSpeech":"speechDone",{})}});document.addEventListener("input",e=>{if(e.target.id==="confirm-erase"&&(lt("#erase-book .danger").disabled=e.target.value!=="删除"),e.target.id==="find-item"){let t=new Set(Rg(e.target.value).map(r=>r[1])),i=Array.from(Te.querySelectorAll("details"));i.forEach(r=>{r.hidden=!t.has(r.dataset.item)}),lt("#match-count").textContent=t.size+" / "+i.length,Te.querySelector(".no-hits").hidden=t.size>0}e.target.id==="room-number"&&(e.target.value=e.target.value.replace(/\D/g,"").slice(0,6),lt("#join .primary").disabled=e.target.value.length!==6)});document.addEventListener("change",e=>{Ne==="config"&&e.target.dataset.opt&&(St.options[e.target.dataset.opt]=e.target.checked,Te.querySelector(".lineup").innerHTML=Cd(St),Et("select"))});document.addEventListener("submit",async e=>{if(e.preventDefault(),Ma||Oo)return;let t=e.target;if(t.id==="restore-book"&&st&&Ne==="restoreBook")return Bo(async()=>{let a=await st.preview(t.elements.pass.value);Ne!=="restoreBook"||!t.isConnected||document.hidden||(Fs=a,Oe("confirmBook",n1(a.profile)))});if(t.id==="erase-book"&&st&&Ne==="eraseBook"&&t.elements.confirm.value==="删除")return Bo(async()=>{await Bs({op:"erase",confirm:"erase-my-archive"}),l2(),Vt("你的云存档已删除")});if(t.id==="talk")return S5();if(t.id==="seat-name")return p2("name",{value:t.elements.nickname.value});let i=t.elements.nickname?.value.trim();if(!i||!i.replace(/[<>]/g,"").trim())return Vt("请输入昵称");let r={nickname:i.replace(/[<>]/g,"").trim(),avatar:t.id==="join"?Ct.avatar:Ns.avatar};if(t.id==="join"){if(!await qr("join",{...r,code:t.elements.code.value}))return;history.replaceState(null,"",e2)}if(t.id==="join"&&!st&&Hs(r),t.id==="profile")return Bo(async()=>{await gf(r),t.isConnected&&Lt(),wn(),Vt(st?"名片已保存到云端":"名片已更新")})});function hf(){dr.auto(!1);let e=Te.querySelector(".auto-orbit");e&&(e.setAttribute("aria-pressed","false"),e.querySelector("span").textContent="自动旋转")}Ri.addEventListener?.("change",()=>{if(Ri.matches&&hf(),ne&&Yc(!0),Ne==="models"&&jr(Xr,Sn),Ne==="world"){let e=ne?.room.settings.gameType||St.id,t=!!Te.querySelector(".complete-board");Oe("world",ko(e,!!ne,Ri.matches,Is(ne?.room)?.caption,t,ne?0:St.count))}});document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){if(Ne==="models"){e.preventDefault();let t=Cs[Xr].items.length;jr(Xr,(Sn+t+(e.key==="ArrowLeft"?-1:1))%t);return}if(Ne==="curtain"){e.preventDefault(),Te.querySelectorAll("[data-act=curtain]")[e.key==="ArrowLeft"?0:1]?.click();return}Ne==="world"&&(e.preventDefault(),dr.spin(Te.querySelector(".observatory").dataset.id,(e.key==="ArrowLeft"?-1:1)*Math.PI/5))}});document.addEventListener("visibilitychange",()=>{document.hidden?(Yr=!!hi,Ne==="seat"&&Lt(),qa()):hi&&qa(0)});window.addEventListener("online",()=>{hi?qa(0):$t||eu()});window.addEventListener("storage",e=>{st&&(e.key===st.storageName||e.key===null)&&(oi("seat",null,"sessionStorage"),oi("profile",null),oi("revision",null),location.reload())});document.addEventListener("keydown",e=>{e.key==="Escape"&&!Te.open&&ba(!1)});if(hi)Vi.innerHTML='<main class="lobby">'+_f()+"</main>",xf();else{Sa();let e=new URL(location.href).searchParams,t=e.get("room"),i=tr("paper-open",null,"sessionStorage");if(/^\d{6}$/.test(t||""))Oe("join",Mc(Ct,t,!!st));else if(e.get("view")==="join")Oe("join",Mc(Ct,"",!!st));else if(e.get("view")==="court")jr(1,0);else if(e.get("view")==="models")jr(gi(Ct.avatar).chapter,gi(Ct.avatar).index);else if(Object.hasOwn(Tt,e.get("table")||"")){let r=e.get("table"),a=Tt[r],n=Number(e.get("count")),s=Number.isInteger(n)&&n>=a.min&&n<=a.max?n:5;St={id:r,count:s,options:{},expanded:!1},Oe("world",ko(r,!1,Ri.matches,"",!0,s))}else Number.isInteger(i)&&i>=4&&i<=8&&(St={id:"cipher",count:i,options:{}},f2());$t||eu()}function f2(e=!1){Lt();let t=St.count,i=tr("assistant."+t,tr("assistant",null,"sessionStorage"),"sessionStorage");$t=!e&&i?.count===t&&i.players?.length===t?i:qd(t),oi("paper-open",t,"sessionStorage");let r=tr("undo."+t,[],"sessionStorage");Wr=Array.isArray(r)&&!e?r.filter(a=>a?.count===t&&a.players?.length===t).slice(-50):[],zs.stop(),Po("cipher"),document.title="实体桌助手 · 无间风云",Vi.innerHTML=Xd($t,Wr.length>0),ja()}function p2(e,{i:t,value:i}){if($t){if(e==="edit")return Wc=Number(t),Oe("manualSeat",Zd($t,Wc));if(e==="reset")return Oe("reset",`<div class="sheet"><h2 id="dialog-title">重新摆桌？</h2><p>将重置本桌公开标记，保留称呼。可撤销上一步。</p>
      ${ee("pf-new","确认重置","primary")}${ee("close","取消","secondary")}</div>`);if(e==="undo"){if(!Wr.length)return;$t=Wr.pop()}else{let r=e==="new"?qd($t.count):Lg($t,e,Wc,i);if(r===$t)return;e==="new"&&(r.players.forEach((a,n)=>{a.name=$t.players[n].name}),Lt()),Wr.push($t),Wr.length>50&&Wr.shift(),$t=r}oi("assistant."+$t.count,$t,"sessionStorage"),oi("undo."+$t.count,Wr,"sessionStorage"),Vi.innerHTML=Xd($t,!!Wr.length),ja(),(e==="give"||e==="name"||e==="coffee")&&Lt(),Ne==="manualSeat"&&Oe("manualSeat",Zd($t,Wc)),Et(e==="next"?"phase":"select")}}function df(e,t=""){let i=ne?.privateView?.actions?.[e];if(!i?.length)return Lt(),Vt("当前行动已更新，请重新选择");if(e==="pass")return hr("pass");if(e==="fire"&&(t=i[0].targetId),!(t&&!i.some(r=>r.targetId===t))){if(Lt(),wa(),tt.mode=e,tt.player=t,Et(),!t&&i.some(r=>r.targetId)){Ni();return}Oe("move",Uc(ne,tt).html)}}function w5(e){if(Ne!=="move"||e.disabled)return;let{key:t,i}=e.dataset,r=Number(i);if(!["own","slot","recipient"].includes(t)||tt[t]===r)return;Os.arm(),tt[t]=r;let{ready:a,message:n}=Uc(ne,tt);for(let o of Te.querySelectorAll('[data-act="pickFile"]')){let l=tt[o.dataset.key]===Number(o.dataset.i);o.setAttribute("aria-pressed",String(l)),o.classList.toggle("chosen",l)}let s=Te.querySelector("[data-cost]");s&&(s.textContent=n),Te.querySelector('[data-act="commit"]').disabled=!a,Et()}async function m2(e,t,i){let r=tf(e,t),a=ne.room.game,n=Mn={gameId:a.gameId},s=i?.closest(".kit-list>div"),o=i||Te.querySelector('[data-act="commit"]'),l=o.textContent;o.textContent=r==="kept"?"正在收好…":r==="equipment"?"正在领取…":"正在查验…",s?.classList.add("keeping"),Te.classList.add("submitting");let c=await hr(e,t);if(n!==Mn)return;Mn=null,o.textContent=l,Te.classList.remove("submitting"),s?.classList.remove("keeping");let h=ne?.room.game;if(document.hidden||h?.gameId!==a.gameId||h.duel||ne.room.status!=="playing"||!ne.privateView.alive){Lt();return}if(!c){a.phaseId!==h.phaseId&&Lt();return}if(wa(),Ni(),r==="notes")return Oe("notes",Nc(ne));if(r==="find"){let p=qg(ne,t);if(p)return yn=p,Oe("find",fg(ne,p))}else if(r==="equipment")return Oe("equipment",Lo(ne,!0));if(Lt(),r==="kept"&&ne.privateView.hand[0]?.id===t.item&&!Ri.matches){let p=lt(".my-seat .gear-action");p?.classList.add("stowed"),p?.addEventListener("animationend",()=>p.classList.remove("stowed"),{once:!0})}}async function T5(){if(Ne!=="move")return;let{ready:e}=Uc(ne,tt);if(!e)return;let t=tt.mode,i=ne.room.game.gameId;if(tf(t,e))return m2(t,e);Lt(),wa(),Ni(),!(!await hr(t,e)||ne?.room.game?.gameId!==i||ne.room.status!=="playing"||ne.room.game.duel||document.hidden)&&(e.item==="split"||e.item==="swap")&&Oe("private",Ki(ne,!1))}
