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
*/var p2=0,yf=1,m2=2,Ep=1,Eh=2,ia=3,ka=0,Di=1,Qt=2,Pa=0,Da=1,Zi=2,bf=3,Mf=4,g2=5,on=100,v2=101,x2=102,_2=103,y2=104,b2=200,M2=201,S2=202,w2=203,Uu=204,Nu=205,T2=206,E2=207,A2=208,R2=209,C2=210,L2=211,I2=212,P2=213,D2=214,ku=0,Fu=1,Ou=2,ts=3,zu=4,Hu=5,Bu=6,Vu=7,Ah=0,U2=1,N2=2,Ua=0,k2=1,F2=2,O2=3,z2=4,H2=5,B2=6,V2=7,Ap=300,is=301,rs=302,Gu=303,$u=304,Dl=306,Wu=1e3,cn=1001,ju=1002,ir=1003,G2=1004,qo=1005,dr=1006,Jc=1007,un=1008,Nr=1009,Rp=1010,Cp=1011,io=1012,Rh=1013,na=1014,ra=1015,oo=1016,Ch=1017,Lh=1018,ro=1020,Lp=35902,Ip=35899,Pp=1021,Dp=1022,Sr=1023,ao=1026,no=1027,Up=1028,Ih=1029,Np=1030,Ph=1031,Dh=1033,yl=33776,bl=33777,Ml=33778,Sl=33779,qu=35840,Xu=35841,Zu=35842,Yu=35843,Ku=36196,Ju=37492,Qu=37496,eh=37808,th=37809,ih=37810,rh=37811,ah=37812,nh=37813,sh=37814,oh=37815,lh=37816,ch=37817,uh=37818,hh=37819,dh=37820,fh=37821,ph=36492,mh=36494,gh=36495,vh=36283,xh=36284,_h=36285,yh=36286,Al=2300,bh=2301,Qc=2302,Sf=2400,wf=2401,Tf=2402,$2=3200,W2=3201,kp=0,j2=1,Ia="",xi="srgb",as="srgb-linear",Rl="linear",Vt="srgb",In=7680,Ef=519,q2=512,X2=513,Z2=514,Fp=515,Y2=516,K2=517,J2=518,Q2=519,Mh=35044,oa=35048,Af="300 es",Ur=2e3,Cl=2001,ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=Math.PI/180,Sh=180/Math.PI;function Na(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ii[e&255]+Ii[e>>8&255]+Ii[e>>16&255]+Ii[e>>24&255]+"-"+Ii[t&255]+Ii[t>>8&255]+"-"+Ii[t>>16&15|64]+Ii[t>>24&255]+"-"+Ii[i&63|128]+Ii[i>>8&255]+"-"+Ii[i>>16&255]+Ii[i>>24&255]+Ii[r&255]+Ii[r>>8&255]+Ii[r>>16&255]+Ii[r>>24&255]).toLowerCase()}function wt(e,t,i){return Math.max(t,Math.min(i,e))}function ev(e,t){return(e%t+t)%t}function tu(e,t,i){return(1-i)*e+i*t}function Dr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Gt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var lt=class Op{constructor(t=0,i=0){Op.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=wt(this.x,t.x,i.x),this.y=wt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=wt(this.x,t,i),this.y=wt(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(wt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],p=a[n+0],f=a[n+1],_=a[n+2],m=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(s===1){e[t+0]=p,e[t+1]=f,e[t+2]=_,e[t+3]=m;return}if(h!==m||o!==p||l!==f||c!==_){let x=1-s,v=o*p+l*f+c*_+h*m,u=v>=0?1:-1,b=1-v*v;if(b>Number.EPSILON){let y=Math.sqrt(b),S=Math.atan2(y,v*u);x=Math.sin(x*S)/y,s=Math.sin(s*S)/y}let d=s*u;if(o=o*x+p*d,l=l*x+f*d,c=c*x+_*d,h=h*x+m*d,x===1-s){let y=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=y,l*=y,c*=y,h*=y}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=a[n],p=a[n+1],f=a[n+2],_=a[n+3];return e[t]=s*_+c*h+o*f-l*p,e[t+1]=o*_+c*p+l*h-s*f,e[t+2]=l*_+c*f+s*p-o*h,e[t+3]=c*_-s*h-o*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(a/2),p=o(i/2),f=o(r/2),_=o(a/2);switch(n){case"XYZ":this._x=p*c*h+l*f*_,this._y=l*f*h-p*c*_,this._z=l*c*_+p*f*h,this._w=l*c*h-p*f*_;break;case"YXZ":this._x=p*c*h+l*f*_,this._y=l*f*h-p*c*_,this._z=l*c*_-p*f*h,this._w=l*c*h+p*f*_;break;case"ZXY":this._x=p*c*h-l*f*_,this._y=l*f*h+p*c*_,this._z=l*c*_+p*f*h,this._w=l*c*h-p*f*_;break;case"ZYX":this._x=p*c*h-l*f*_,this._y=l*f*h+p*c*_,this._z=l*c*_-p*f*h,this._w=l*c*h+p*f*_;break;case"YZX":this._x=p*c*h+l*f*_,this._y=l*f*h+p*c*_,this._z=l*c*_-p*f*h,this._w=l*c*h-p*f*_;break;case"XZY":this._x=p*c*h-l*f*_,this._y=l*f*h-p*c*_,this._z=l*c*_+p*f*h,this._w=l*c*h+p*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],p=i+s+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-o)*f,this._y=(a-l)*f,this._z=(n-r)*f}else if(i>s&&i>h){let f=2*Math.sqrt(1+i-s-h);this._w=(c-o)/f,this._x=.25*f,this._y=(r+n)/f,this._z=(a+l)/f}else if(s>h){let f=2*Math.sqrt(1+s-i-h);this._w=(a-l)/f,this._x=(r+n)/f,this._y=.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+h-i-s);this._w=(n-r)/f,this._x=(a+l)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let f=1-t;return this._w=f*n+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,p=Math.sin(t*c)/l;return this._w=n*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=a*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class zp{constructor(t=0,i=0,r=0){zp.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Rf.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Rf.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*a-o*r),h=2*(o*i-n*a),p=2*(n*r-s*i);return this.x=i+l*c+s*p-o*h,this.y=r+l*h+o*c-n*p,this.z=a+l*p+n*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=wt(this.x,t.x,i.x),this.y=wt(this.y,t.y,i.y),this.z=wt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=wt(this.x,t,i),this.y=wt(this.y,t,i),this.z=wt(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return iu.copy(this).projectOnVector(t),this.sub(iu)}reflect(t){return this.sub(iu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(wt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new Y,Rf=new wr,ft=class Hp{constructor(t,i,r,a,n,s,o,l,c){Hp.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c)}set(t,i,r,a,n,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=i,h[4]=n,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],p=r[7],f=r[2],_=r[5],m=r[8],x=a[0],v=a[3],u=a[6],b=a[1],d=a[4],y=a[7],S=a[2],M=a[5],w=a[8];return n[0]=s*x+o*b+l*S,n[3]=s*v+o*d+l*M,n[6]=s*u+o*y+l*w,n[1]=c*x+h*b+p*S,n[4]=c*v+h*d+p*M,n[7]=c*u+h*y+p*w,n[2]=f*x+_*b+m*S,n[5]=f*v+_*d+m*M,n[8]=f*u+_*y+m*w,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return i*s*h-i*o*c-r*n*h+r*o*l+a*n*c-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*s-o*c,f=o*l-h*n,_=c*n-s*l,m=i*p+r*f+a*_;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=p*x,t[1]=(a*c-h*r)*x,t[2]=(o*r-a*s)*x,t[3]=f*x,t[4]=(h*i-a*l)*x,t[5]=(a*n-o*i)*x,t[6]=_*x,t[7]=(r*l-c*i)*x,t[8]=(s*i-r*n)*x,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-a*c,a*l,-a*(-c*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(ru.makeScale(t,i)),this}rotate(t){return this.premultiply(ru.makeRotation(-t)),this}translate(t,i){return this.premultiply(ru.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new ft;function Bp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ll(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function tv(){let e=Ll("canvas");return e.style.display="block",e}var Cf={};function so(e){e in Cf||(Cf[e]=!0,console.warn(e))}function iv(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var Lf=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rv(){let e={enabled:!0,workingColorSpace:as,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Vt&&(a.r=aa(a.r),a.g=aa(a.g),a.b=aa(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Vt&&(a.r=es(a.r),a.g=es(a.g),a.b=es(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ia?Rl:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[as]:{primaries:t,whitePoint:r,transfer:Rl,toXYZ:Lf,fromXYZ:If,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:t,whitePoint:r,transfer:Vt,toXYZ:Lf,fromXYZ:If,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),e}var Lt=rv();function aa(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function es(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Pn,av=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pn===void 0&&(Pn=Ll("canvas")),Pn.width=e.width,Pn.height=e.height;let r=Pn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Pn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ll("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=aa(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(aa(t[i]/255)*255):t[i]=aa(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nv=0,Uh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(au(r[n].image)):a.push(au(r[n]))}else a=au(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function au(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?av.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sv=0,nu=new Y,Tr=class wl extends ss{constructor(t=wl.DEFAULT_IMAGE,i=wl.DEFAULT_MAPPING,r=cn,a=cn,n=dr,s=un,o=Sr,l=Nr,c=wl.DEFAULT_ANISOTROPY,h=Ia){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Na(),this.name="",this.source=new Uh(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ap)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wu:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case ju:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wu:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case ju:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tr.DEFAULT_IMAGE=null;Tr.DEFAULT_MAPPING=Ap;Tr.DEFAULT_ANISOTROPY=1;var kt=class Vp{constructor(t=0,i=0,r=0,a=1){Vp.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],p=s[5],f=s[9],_=s[2],m=s[6],x=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-_)<.01&&Math.abs(f-m)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+_)<.1&&Math.abs(f+m)<.1&&Math.abs(o+p+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let u=(o+1)/2,b=(p+1)/2,d=(x+1)/2,y=(l+h)/4,S=(c+_)/4,M=(f+m)/4;return u>b&&u>d?u<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(u),a=y/r,n=S/r):b>d?b<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(b),r=y/a,n=M/a):d<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(d),r=S/n,a=M/n),this.set(r,a,n,i),this}let v=Math.sqrt((m-f)*(m-f)+(c-_)*(c-_)+(h-l)*(h-l));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(c-_)/v,this.z=(h-l)/v,this.w=Math.acos((o+p+x-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=wt(this.x,t.x,i.x),this.y=wt(this.y,t.y,i.y),this.z=wt(this.z,t.z,i.z),this.w=wt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=wt(this.x,t,i),this.y=wt(this.y,t,i),this.z=wt(this.z,t,i),this.w=wt(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ov=class extends ss{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new Tr(r);this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:dr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Uh(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sa=class extends ov{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Gp=class extends Tr{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ir,this.minFilter=ir,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},lv=class extends Tr{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ir,this.minFilter=ir,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,yr):yr.fromBufferAttribute(a,n),yr.applyMatrix4(e.matrixWorld),this.expandByPoint(yr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yr),yr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),Zo.subVectors(this.max,js),Dn.subVectors(e.a,js),Un.subVectors(e.b,js),Nn.subVectors(e.c,js),Ta.subVectors(Un,Dn),Ea.subVectors(Nn,Un),Ja.subVectors(Dn,Nn);let t=[0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,0,-Ja.z,Ja.y,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,Ja.z,0,-Ja.x,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0,-Ja.y,Ja.x,0];return!su(t,Dn,Un,Nn,Zo)||(t=[1,0,0,0,1,0,0,0,1],!su(t,Dn,Un,Nn,Zo))?!1:(Yo.crossVectors(Ta,Ea),t=[Yo.x,Yo.y,Yo.z],su(t,Dn,Un,Nn,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kr=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],yr=new Y,Xo=new hn,Dn=new Y,Un=new Y,Nn=new Y,Ta=new Y,Ea=new Y,Ja=new Y,js=new Y,Zo=new Y,Yo=new Y,Qa=new Y;function su(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Qa.fromArray(e,n);let o=a.x*Math.abs(Qa.x)+a.y*Math.abs(Qa.y)+a.z*Math.abs(Qa.z),l=t.dot(Qa),c=i.dot(Qa),h=r.dot(Qa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cv=new hn,qs=new Y,ou=new Y,Ul=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cv.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(ou)),this.expandByPoint(qs.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jr=new Y,lu=new Y,Ko=new Y,Aa=new Y,cu=new Y,Jo=new Y,uu=new Y,$p=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jr.copy(this.origin).addScaledVector(this.direction,t),Jr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lu.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(lu);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Ko),s=Aa.dot(this.direction),o=-Aa.dot(Ko),l=Aa.lengthSq(),c=Math.abs(1-n*n),h,p,f,_;if(c>0)if(h=n*o-s,p=n*s-o,_=a*c,h>=0)if(p>=-_)if(p<=_){let m=1/c;h*=m,p*=m,f=h*(h+n*p+2*s)+p*(n*h+p+2*o)+l}else p=a,h=Math.max(0,-(n*p+s)),f=-h*h+p*(p+2*o)+l;else p=-a,h=Math.max(0,-(n*p+s)),f=-h*h+p*(p+2*o)+l;else p<=-_?(h=Math.max(0,-(-n*a+s)),p=h>0?-a:Math.min(Math.max(-a,-o),a),f=-h*h+p*(p+2*o)+l):p<=_?(h=0,p=Math.min(Math.max(-a,-o),a),f=p*(p+2*o)+l):(h=Math.max(0,-(n*a+s)),p=h>0?a:Math.min(Math.max(-a,-o),a),f=-h*h+p*(p+2*o)+l);else p=n>0?-a:a,h=Math.max(0,-(n*p+s)),f=-h*h+p*(p+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(lu).addScaledVector(Ko,p),f}intersectSphere(e,t){Jr.subVectors(e.center,this.origin);let i=Jr.dot(this.direction),r=Jr.dot(Jr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),c>=0?(a=(e.min.y-p.y)*c,n=(e.max.y-p.y)*c):(a=(e.max.y-p.y)*c,n=(e.min.y-p.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(e.min.z-p.z)*h,o=(e.max.z-p.z)*h):(s=(e.max.z-p.z)*h,o=(e.min.z-p.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Jr)!==null}intersectTriangle(e,t,i,r,a){cu.subVectors(t,e),Jo.subVectors(i,e),uu.crossVectors(cu,Jo);let n=this.direction.dot(uu),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Aa.subVectors(this.origin,e);let o=s*this.direction.dot(Jo.crossVectors(Aa,Jo));if(o<0)return null;let l=s*this.direction.dot(cu.cross(Aa));if(l<0||o+l>n)return null;let c=-s*Aa.dot(uu);return c<0?null:this.at(c/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class wh{constructor(t,i,r,a,n,s,o,l,c,h,p,f,_,m,x,v){wh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c,h,p,f,_,m,x,v)}set(t,i,r,a,n,s,o,l,c,h,p,f,_,m,x,v){let u=this.elements;return u[0]=t,u[4]=i,u[8]=r,u[12]=a,u[1]=n,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=p,u[14]=f,u[3]=_,u[7]=m,u[11]=x,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/kn.setFromMatrixColumn(t,0).length(),n=1/kn.setFromMatrixColumn(t,1).length(),s=1/kn.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),p=Math.sin(n);if(t.order==="XYZ"){let f=s*h,_=s*p,m=o*h,x=o*p;i[0]=l*h,i[4]=-l*p,i[8]=c,i[1]=_+m*c,i[5]=f-x*c,i[9]=-o*l,i[2]=x-f*c,i[6]=m+_*c,i[10]=s*l}else if(t.order==="YXZ"){let f=l*h,_=l*p,m=c*h,x=c*p;i[0]=f+x*o,i[4]=m*o-_,i[8]=s*c,i[1]=s*p,i[5]=s*h,i[9]=-o,i[2]=_*o-m,i[6]=x+f*o,i[10]=s*l}else if(t.order==="ZXY"){let f=l*h,_=l*p,m=c*h,x=c*p;i[0]=f-x*o,i[4]=-s*p,i[8]=m+_*o,i[1]=_+m*o,i[5]=s*h,i[9]=x-f*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let f=s*h,_=s*p,m=o*h,x=o*p;i[0]=l*h,i[4]=m*c-_,i[8]=f*c+x,i[1]=l*p,i[5]=x*c+f,i[9]=_*c-m,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let f=s*l,_=s*c,m=o*l,x=o*c;i[0]=l*h,i[4]=x-f*p,i[8]=m*p+_,i[1]=p,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=_*p+m,i[10]=f-x*p}else if(t.order==="XZY"){let f=s*l,_=s*c,m=o*l,x=o*c;i[0]=l*h,i[4]=-p,i[8]=c*h,i[1]=f*p+x,i[5]=s*h,i[9]=_*p-m,i[2]=m*p-_,i[6]=o*h,i[10]=x*p+f}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uv,t,hv)}lookAt(t,i,r){let a=this.elements;return er.subVectors(t,i),er.lengthSq()===0&&(er.z=1),er.normalize(),Ra.crossVectors(r,er),Ra.lengthSq()===0&&(Math.abs(r.z)===1?er.x+=1e-4:er.z+=1e-4,er.normalize(),Ra.crossVectors(r,er)),Ra.normalize(),Qo.crossVectors(er,Ra),a[0]=Ra.x,a[4]=Qo.x,a[8]=er.x,a[1]=Ra.y,a[5]=Qo.y,a[9]=er.y,a[2]=Ra.z,a[6]=Qo.z,a[10]=er.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],p=r[5],f=r[9],_=r[13],m=r[2],x=r[6],v=r[10],u=r[14],b=r[3],d=r[7],y=r[11],S=r[15],M=a[0],w=a[4],A=a[8],T=a[12],E=a[1],C=a[5],L=a[9],R=a[13],I=a[2],N=a[6],P=a[10],O=a[14],k=a[3],H=a[7],j=a[11],$=a[15];return n[0]=s*M+o*E+l*I+c*k,n[4]=s*w+o*C+l*N+c*H,n[8]=s*A+o*L+l*P+c*j,n[12]=s*T+o*R+l*O+c*$,n[1]=h*M+p*E+f*I+_*k,n[5]=h*w+p*C+f*N+_*H,n[9]=h*A+p*L+f*P+_*j,n[13]=h*T+p*R+f*O+_*$,n[2]=m*M+x*E+v*I+u*k,n[6]=m*w+x*C+v*N+u*H,n[10]=m*A+x*L+v*P+u*j,n[14]=m*T+x*R+v*O+u*$,n[3]=b*M+d*E+y*I+S*k,n[7]=b*w+d*C+y*N+S*H,n[11]=b*A+d*L+y*P+S*j,n[15]=b*T+d*R+y*O+S*$,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],_=t[14],m=t[3],x=t[7],v=t[11],u=t[15];return m*(+n*l*p-a*c*p-n*o*f+r*c*f+a*o*_-r*l*_)+x*(+i*l*_-i*c*f+n*s*f-a*s*_+a*c*h-n*l*h)+v*(+i*c*p-i*o*_-n*s*p+r*s*_+n*o*h-r*c*h)+u*(-a*o*h-i*l*p+i*o*f+a*s*p-r*s*f+r*l*h)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],_=t[11],m=t[12],x=t[13],v=t[14],u=t[15],b=p*v*c-x*f*c+x*l*_-o*v*_-p*l*u+o*f*u,d=m*f*c-h*v*c-m*l*_+s*v*_+h*l*u-s*f*u,y=h*x*c-m*p*c+m*o*_-s*x*_-h*o*u+s*p*u,S=m*p*l-h*x*l-m*o*f+s*x*f+h*o*v-s*p*v,M=i*b+r*d+a*y+n*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=b*w,t[1]=(x*f*n-p*v*n-x*a*_+r*v*_+p*a*u-r*f*u)*w,t[2]=(o*v*n-x*l*n+x*a*c-r*v*c-o*a*u+r*l*u)*w,t[3]=(p*l*n-o*f*n-p*a*c+r*f*c+o*a*_-r*l*_)*w,t[4]=d*w,t[5]=(h*v*n-m*f*n+m*a*_-i*v*_-h*a*u+i*f*u)*w,t[6]=(m*l*n-s*v*n-m*a*c+i*v*c+s*a*u-i*l*u)*w,t[7]=(s*f*n-h*l*n+h*a*c-i*f*c-s*a*_+i*l*_)*w,t[8]=y*w,t[9]=(m*p*n-h*x*n-m*r*_+i*x*_+h*r*u-i*p*u)*w,t[10]=(s*x*n-m*o*n+m*r*c-i*x*c-s*r*u+i*o*u)*w,t[11]=(h*o*n-s*p*n-h*r*c+i*p*c+s*r*_-i*o*_)*w,t[12]=S*w,t[13]=(h*x*a-m*p*a+m*r*f-i*x*f-h*r*v+i*p*v)*w,t[14]=(m*o*a-s*x*a-m*r*l+i*x*l+s*r*v-i*o*v)*w,t[15]=(s*p*a-h*o*a+h*r*l-i*p*l-s*r*f+i*o*f)*w,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,c=n*s,h=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+r,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,h=s+s,p=o+o,f=n*c,_=n*h,m=n*p,x=s*h,v=s*p,u=o*p,b=l*c,d=l*h,y=l*p,S=r.x,M=r.y,w=r.z;return a[0]=(1-(x+u))*S,a[1]=(_+y)*S,a[2]=(m-d)*S,a[3]=0,a[4]=(_-y)*M,a[5]=(1-(f+u))*M,a[6]=(v+b)*M,a[7]=0,a[8]=(m+d)*w,a[9]=(v-b)*w,a[10]=(1-(f+x))*w,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=kn.set(a[0],a[1],a[2]).length(),s=kn.set(a[4],a[5],a[6]).length(),o=kn.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],br.copy(this);let l=1/n,c=1/s,h=1/o;return br.elements[0]*=l,br.elements[1]*=l,br.elements[2]*=l,br.elements[4]*=c,br.elements[5]*=c,br.elements[6]*=c,br.elements[8]*=h,br.elements[9]*=h,br.elements[10]*=h,i.setFromRotationMatrix(br),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=Ur,l=!1){let c=this.elements,h=2*n/(i-t),p=2*n/(r-a),f=(i+t)/(i-t),_=(r+a)/(r-a),m,x;if(l)m=n/(s-n),x=s*n/(s-n);else if(o===Ur)m=-(s+n)/(s-n),x=-2*s*n/(s-n);else if(o===Cl)m=-s/(s-n),x=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Ur,l=!1){let c=this.elements,h=2/(i-t),p=2/(r-a),f=-(i+t)/(i-t),_=-(r+a)/(r-a),m,x;if(l)m=1/(s-n),x=s/(s-n);else if(o===Ur)m=-2/(s-n),x=-(s+n)/(s-n);else if(o===Cl)m=-1/(s-n),x=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},kn=new Y,br=new Ot,uv=new Y(0,0,0),hv=new Y(1,1,1),Ra=new Y,Qo=new Y,er=new Y,Pf=new Ot,Df=new wr,kr=class Wp{constructor(t=0,i=0,r=0,a=Wp.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],p=a[2],f=a[6],_=a[10];switch(i){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,_),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-wt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,_),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-wt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Df.setFromEuler(this),this.setFromQuaternion(Df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kr.DEFAULT_ORDER="XYZ";var jp=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dv=0,Uf=new Y,Fn=new wr,Qr=new Ot,el=new Y,Xs=new Y,fv=new Y,pv=new wr,Nf=new Y(1,0,0),kf=new Y(0,1,0),Ff=new Y(0,0,1),Of={type:"added"},mv={type:"removed"},On={type:"childadded",child:null},hu={type:"childremoved",child:null},Vi=class Tl extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tl.DEFAULT_UP.clone();let t=new Y,i=new kr,r=new wr,a=new Y(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ot},normalMatrix:{value:new ft}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Tl.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tl.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Fn.setFromAxisAngle(t,i),this.quaternion.multiply(Fn),this}rotateOnWorldAxis(t,i){return Fn.setFromAxisAngle(t,i),this.quaternion.premultiply(Fn),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(kf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,i){return Uf.copy(t).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(kf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?el.copy(t):el.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qr.lookAt(Xs,el,this.up):Qr.lookAt(el,Xs,this.up),this.quaternion.setFromRotationMatrix(Qr),a&&(Qr.extractRotation(a.matrixWorld),Fn.setFromRotationMatrix(Qr),this.quaternion.premultiply(Fn.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),On.child=t,this.dispatchEvent(On),On.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(mv),hu.child=t,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),On.child=t,this.dispatchEvent(On),On.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,fv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,pv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];n(t.shapes,p)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),p=s(t.shapes),f=s(t.skeletons),_=s(t.animations),m=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),p.length>0&&(r.shapes=p),f.length>0&&(r.skeletons=f),_.length>0&&(r.animations=_),m.length>0&&(r.nodes=m)}return r.object=a,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};Vi.DEFAULT_UP=new Y(0,1,0);Vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mr=new Y,ea=new Y,du=new Y,ta=new Y,zn=new Y,Hn=new Y,zf=new Y,fu=new Y,pu=new Y,mu=new Y,gu=new kt,vu=new kt,xu=new kt,Zn=class Yn{constructor(t=new Y,i=new Y,r=new Y){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Mr.subVectors(t,i),a.cross(Mr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Mr.subVectors(a,i),ea.subVectors(r,i),du.subVectors(t,i);let s=Mr.dot(Mr),o=Mr.dot(ea),l=Mr.dot(du),c=ea.dot(ea),h=ea.dot(du),p=s*c-o*o;if(p===0)return n.set(0,0,0),null;let f=1/p,_=(c*l-o*h)*f,m=(s*h-o*l)*f;return n.set(1-_-m,m,_)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,ta)===null?!1:ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,ta)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,ta.x),l.addScaledVector(s,ta.y),l.addScaledVector(o,ta.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return gu.setScalar(0),vu.setScalar(0),xu.setScalar(0),gu.fromBufferAttribute(t,i),vu.fromBufferAttribute(t,r),xu.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(gu,n.x),s.addScaledVector(vu,n.y),s.addScaledVector(xu,n.z),s}static isFrontFacing(t,i,r,a){return Mr.subVectors(r,i),ea.subVectors(t,i),Mr.cross(ea).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mr.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Mr.cross(ea).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Yn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Yn.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;zn.subVectors(a,r),Hn.subVectors(n,r),fu.subVectors(t,r);let l=zn.dot(fu),c=Hn.dot(fu);if(l<=0&&c<=0)return i.copy(r);pu.subVectors(t,a);let h=zn.dot(pu),p=Hn.dot(pu);if(h>=0&&p<=h)return i.copy(a);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0)return s=l/(l-h),i.copy(r).addScaledVector(zn,s);mu.subVectors(t,n);let _=zn.dot(mu),m=Hn.dot(mu);if(m>=0&&_<=m)return i.copy(n);let x=_*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),i.copy(r).addScaledVector(Hn,o);let v=h*m-_*p;if(v<=0&&p-h>=0&&_-m>=0)return zf.subVectors(n,a),o=(p-h)/(p-h+(_-m)),i.copy(a).addScaledVector(zf,o);let u=1/(v+x+f);return s=x*u,o=f*u,i.copy(r).addScaledVector(zn,s).addScaledVector(Hn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ca={h:0,s:0,l:0},tl={h:0,s:0,l:0};function _u(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Lt.workingColorSpace){if(e=ev(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=_u(n,a,e+1/3),this.g=_u(n,a,e),this.b=_u(n,a,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=xi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xi){let i=qp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Lt.workingToColorSpace(Pi.copy(this),e),Math.round(wt(Pi.r*255,0,255))*65536+Math.round(wt(Pi.g*255,0,255))*256+Math.round(wt(Pi.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Pi.copy(this),t);let i=Pi.r,r=Pi.g,a=Pi.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Pi.copy(this),t),e.r=Pi.r,e.g=Pi.g,e.b=Pi.b,e}getStyle(e=xi){Lt.workingToColorSpace(Pi.copy(this),e);let t=Pi.r,i=Pi.g,r=Pi.b;return e!==xi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ca),this.setHSL(Ca.h+e,Ca.s+t,Ca.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ca),e.getHSL(tl);let i=tu(Ca.h,tl.h,t),r=tu(Ca.s,tl.s,t),a=tu(Ca.l,tl.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pi=new Ye;Ye.NAMES=qp;var gv=0,dn=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=Da,this.side=ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uu,this.blendDst=Nu,this.blendEquation=on,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=In,this.stencilZFail=In,this.stencilZPass=In,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Da&&(i.blending=this.blending),this.side!==ka&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uu&&(i.blendSrc=this.blendSrc),this.blendDst!==Nu&&(i.blendDst=this.blendDst),this.blendEquation!==on&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ef&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==In&&(i.stencilFail=this.stencilFail),this.stencilZFail!==In&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==In&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},la=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new Y,il=new lt,vv=0,ri=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mh,this.updateRanges=[],this.gpuType=ra,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)il.fromBufferAttribute(this,t),il.applyMatrix3(e),this.setXY(t,il.x,il.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Dr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),r=Gt(r,this.array),a=Gt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mh&&(e.usage=this.usage),e}},Xp=class extends ri{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Zp=class extends ri{constructor(e,t,i){super(new Uint32Array(e),t,i)}},$t=class extends ri{constructor(e,t,i){super(new Float32Array(e),t,i)}},xv=0,ur=new Ot,yu=new Vi,Bn=new Y,tr=new hn,Zs=new hn,vi=new Y,ai=class Yp extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bp(t)?Zp:Xp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new ft().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ur.makeRotationFromQuaternion(t),this.applyMatrix4(ur),this}rotateX(t){return ur.makeRotationX(t),this.applyMatrix4(ur),this}rotateY(t){return ur.makeRotationY(t),this.applyMatrix4(ur),this}rotateZ(t){return ur.makeRotationZ(t),this.applyMatrix4(ur),this}translate(t,i,r){return ur.makeTranslation(t,i,r),this.applyMatrix4(ur),this}scale(t,i,r){return ur.makeScale(t,i,r),this.applyMatrix4(ur),this}lookAt(t){return yu.lookAt(t),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bn).negate(),this.translate(Bn.x,Bn.y,Bn.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new $t(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];tr.setFromBufferAttribute(n),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,tr.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,tr.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(tr.min),this.boundingBox.expandByPoint(tr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ul);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let r=this.boundingSphere.center;if(tr.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(vi.addVectors(tr.min,Zs.min),tr.expandByPoint(vi),vi.addVectors(tr.max,Zs.max),tr.expandByPoint(vi)):(tr.expandByPoint(Zs.min),tr.expandByPoint(Zs.max))}tr.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)vi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(vi));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(Bn.fromBufferAttribute(t,c),vi.add(Bn)),a=Math.max(a,r.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ri(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<r.count;A++)o[A]=new Y,l[A]=new Y;let c=new Y,h=new Y,p=new Y,f=new lt,_=new lt,m=new lt,x=new Y,v=new Y;function u(A,T,E){c.fromBufferAttribute(r,A),h.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),f.fromBufferAttribute(n,A),_.fromBufferAttribute(n,T),m.fromBufferAttribute(n,E),h.sub(c),p.sub(c),_.sub(f),m.sub(f);let C=1/(_.x*m.y-m.x*_.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(p,-_.y).multiplyScalar(C),v.copy(p).multiplyScalar(_.x).addScaledVector(h,-m.x).multiplyScalar(C),o[A].add(x),o[T].add(x),o[E].add(x),l[A].add(v),l[T].add(v),l[E].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,T=b.length;A<T;++A){let E=b[A],C=E.start,L=E.count;for(let R=C,I=C+L;R<I;R+=3)u(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let d=new Y,y=new Y,S=new Y,M=new Y;function w(A){S.fromBufferAttribute(a,A),M.copy(S);let T=o[A];d.copy(T),d.sub(S.multiplyScalar(S.dot(T))).normalize(),y.crossVectors(M,T);let E=y.dot(l[A])<0?-1:1;s.setXYZW(A,d.x,d.y,d.z,E)}for(let A=0,T=b.length;A<T;++A){let E=b[A],C=E.start,L=E.count;for(let R=C,I=C+L;R<I;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ri(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let f=0,_=r.count;f<_;f++)r.setXYZ(f,0,0,0);let a=new Y,n=new Y,s=new Y,o=new Y,l=new Y,c=new Y,h=new Y,p=new Y;if(t)for(let f=0,_=t.count;f<_;f+=3){let m=t.getX(f+0),x=t.getX(f+1),v=t.getX(f+2);a.fromBufferAttribute(i,m),n.fromBufferAttribute(i,x),s.fromBufferAttribute(i,v),h.subVectors(s,n),p.subVectors(a,n),h.cross(p),o.fromBufferAttribute(r,m),l.fromBufferAttribute(r,x),c.fromBufferAttribute(r,v),o.add(h),l.add(h),c.add(h),r.setXYZ(m,o.x,o.y,o.z),r.setXYZ(x,l.x,l.y,l.z),r.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,_=i.count;f<_;f+=3)a.fromBufferAttribute(i,f+0),n.fromBufferAttribute(i,f+1),s.fromBufferAttribute(i,f+2),h.subVectors(s,n),p.subVectors(a,n),h.cross(p),r.setXYZ(f+0,h.x,h.y,h.z),r.setXYZ(f+1,h.x,h.y,h.z),r.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)vi.fromBufferAttribute(t,i),vi.normalize(),t.setXYZ(i,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),_=0,m=0;for(let x=0,v=l.length;x<v;x++){o.isInterleavedBufferAttribute?_=l[x]*o.data.stride+o.offset:_=l[x]*h;for(let u=0;u<h;u++)f[m++]=c[_++]}return new ri(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Yp,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],_=t(f,r);l.push(_)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let _=c[p];h.push(_.toJSON(t.data))}h.length>0&&(a[l]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=t.morphAttributes;for(let c in n){let h=[],p=n[c];for(let f=0,_=p.length;f<_;f++)h.push(p[f].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hf=new Ot,en=new $p,rl=new Ul,Bf=new Y,al=new Y,nl=new Y,sl=new Y,bu=new Y,ol=new Y,Vf=new Y,ll=new Y,Ht=class extends Vi{constructor(e=new ai,t=new la){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){ol.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],h=a[o];c!==0&&(bu.fromBufferAttribute(h,e),n?ol.addScaledVector(bu,c):ol.addScaledVector(bu.sub(t),c))}t.add(ol)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(a),en.copy(e.ray).recast(e.near),!(rl.containsPoint(en.origin)===!1&&(en.intersectSphere(rl,Bf)===null||en.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(Hf.copy(a).invert(),en.copy(e.ray).applyMatrix4(Hf),!(i.boundingBox!==null&&en.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,en)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,p=a.groups,f=a.drawRange;if(s!==null)if(Array.isArray(n))for(let _=0,m=p.length;_<m;_++){let x=p[_],v=n[x.materialIndex],u=Math.max(x.start,f.start),b=Math.min(s.count,Math.min(x.start+x.count,f.start+f.count));for(let d=u,y=b;d<y;d+=3){let S=s.getX(d),M=s.getX(d+1),w=s.getX(d+2);r=cl(this,v,e,i,l,c,h,S,M,w),r&&(r.faceIndex=Math.floor(d/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let _=Math.max(0,f.start),m=Math.min(s.count,f.start+f.count);for(let x=_,v=m;x<v;x+=3){let u=s.getX(x),b=s.getX(x+1),d=s.getX(x+2);r=cl(this,n,e,i,l,c,h,u,b,d),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let _=0,m=p.length;_<m;_++){let x=p[_],v=n[x.materialIndex],u=Math.max(x.start,f.start),b=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let d=u,y=b;d<y;d+=3){let S=d,M=d+1,w=d+2;r=cl(this,v,e,i,l,c,h,S,M,w),r&&(r.faceIndex=Math.floor(d/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let _=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let x=_,v=m;x<v;x+=3){let u=x,b=x+1,d=x+2;r=cl(this,n,e,i,l,c,h,u,b,d),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function _v(e,t,i,r,a,n,s,o){let l;if(t.side===Di?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===ka,o),l===null)return null;ll.copy(o),ll.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(ll);return c<i.near||c>i.far?null:{distance:c,point:ll.clone(),object:e}}function cl(e,t,i,r,a,n,s,o,l,c){e.getVertexPosition(o,al),e.getVertexPosition(l,nl),e.getVertexPosition(c,sl);let h=_v(e,t,i,r,al,nl,sl,Vf);if(h){let p=new Y;Zn.getBarycoord(Vf,al,nl,sl,p),a&&(h.uv=Zn.getInterpolatedAttribute(a,o,l,c,p,new lt)),n&&(h.uv1=Zn.getInterpolatedAttribute(n,o,l,c,p,new lt)),s&&(h.normal=Zn.getInterpolatedAttribute(s,o,l,c,p,new Y),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Y,materialIndex:0};Zn.getNormal(al,nl,sl,f.normal),h.face=f,h.barycoord=p}return h}var lo=class Kp extends ai{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=0,_=0;m("z","y","x",-1,-1,r,i,t,s,n,0),m("z","y","x",1,-1,r,i,-t,s,n,1),m("x","z","y",1,1,t,r,i,a,s,2),m("x","z","y",1,-1,t,r,-i,a,s,3),m("x","y","z",1,-1,t,i,r,a,n,4),m("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2));function m(x,v,u,b,d,y,S,M,w,A,T){let E=y/w,C=S/A,L=y/2,R=S/2,I=M/2,N=w+1,P=A+1,O=0,k=0,H=new Y;for(let j=0;j<P;j++){let $=j*C-R;for(let ee=0;ee<N;ee++){let se=ee*E-L;H[x]=se*b,H[v]=$*d,H[u]=I,c.push(H.x,H.y,H.z),H[x]=0,H[v]=0,H[u]=M>0?1:-1,h.push(H.x,H.y,H.z),p.push(ee/w),p.push(1-j/A),O+=1}}for(let j=0;j<A;j++)for(let $=0;$<w;$++){let ee=f+$+N*j,se=f+$+N*(j+1),ce=f+($+1)+N*(j+1),X=f+($+1)+N*j;l.push(ee,se,X),l.push(se,ce,X),k+=6}o.addGroup(_,k,T),_+=k,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kp(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ns(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function Bi(e){let t={};for(let i=0;i<e.length;i++){let r=ns(e[i]);for(let a in r)t[a]=r[a]}return t}function yv(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Jp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var bv={clone:ns,merge:Bi},Mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mv,this.fragmentShader=Sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=yv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Qp=class extends Vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Ur,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},La=new Y,Gf=new lt,$f=new lt,hr=class extends Qp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sh*2*Math.atan(Math.tan(eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){La.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(La.x,La.y).multiplyScalar(-e/La.z),La.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(La.x,La.y).multiplyScalar(-e/La.z)}getViewSize(e,t){return this.getViewBounds(e,Gf,$f),t.subVectors($f,Gf)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vn=-90,Gn=1,wv=class extends Vi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hr(Vn,Gn,e,t);r.layers=this.layers,this.add(r);let a=new hr(Vn,Gn,e,t);a.layers=this.layers,this.add(a);let n=new hr(Vn,Gn,e,t);n.layers=this.layers,this.add(n);let s=new hr(Vn,Gn,e,t);s.layers=this.layers,this.add(s);let o=new hr(Vn,Gn,e,t);o.layers=this.layers,this.add(o);let l=new hr(Vn,Gn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Ur)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Cl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=m,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(h,p,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},em=class extends Tr{constructor(e=[],t=is,i,r,a,n,s,o,l,c){super(e,t,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tv=class extends sa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new em(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new lo(5,5,5),a=new _i({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Di,blending:Pa});a.uniforms.tEquirect.value=t;let n=new Ht(r,a),s=t.minFilter;return t.minFilter===un&&(t.minFilter=dr),new wv(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Jn=class extends Vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ev={type:"move"},Mu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let m of e.hand.values()){let x=t.getJointPose(m,i),v=this._getHandJoint(l,m);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=c.position.distanceTo(h.position),f=.02,_=.005;l.inputState.pinching&&p>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Ev)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tm=class im{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ye(t),this.near=i,this.far=r}clone(){return new im(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nl=class extends Vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kr,this.environmentIntensity=1,this.environmentRotation=new kr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Av=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=Na()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Na()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Na()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hi=new Y,Wf=class rm{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Hi.fromBufferAttribute(this,i),Hi.applyMatrix4(t),this.setXYZ(i,Hi.x,Hi.y,Hi.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Hi.fromBufferAttribute(this,i),Hi.applyNormalMatrix(t),this.setXYZ(i,Hi.x,Hi.y,Hi.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Hi.fromBufferAttribute(this,i),Hi.transformDirection(t),this.setXYZ(i,Hi.x,Hi.y,Hi.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Dr(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Gt(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=Gt(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Gt(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Gt(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Gt(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Dr(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Dr(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Dr(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Dr(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=Gt(i,this.array),r=Gt(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=Gt(i,this.array),r=Gt(r,this.array),a=Gt(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=Gt(i,this.array),r=Gt(r,this.array),a=Gt(a,this.array),n=Gt(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new ri(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new rm(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Nh=class extends dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$n,Ys=new Y,Wn=new Y,jn=new Y,qn=new lt,Ks=new lt,am=new Ot,ul=new Y,Js=new Y,hl=new Y,jf=new lt,Su=new lt,qf=new lt,nm=class extends Vi{constructor(e=new Nh){if(super(),this.isSprite=!0,this.type="Sprite",$n===void 0){$n=new ai;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Av(t,5);$n.setIndex([0,1,2,0,2,3]),$n.setAttribute("position",new Wf(i,3,0,!1)),$n.setAttribute("uv",new Wf(i,2,3,!1))}this.geometry=$n,this.material=e,this.center=new lt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wn.setFromMatrixScale(this.matrixWorld),am.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wn.multiplyScalar(-jn.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;dl(ul.set(-.5,-.5,0),jn,n,Wn,r,a),dl(Js.set(.5,-.5,0),jn,n,Wn,r,a),dl(hl.set(.5,.5,0),jn,n,Wn,r,a),jf.set(0,0),Su.set(1,0),qf.set(1,1);let s=e.ray.intersectTriangle(ul,Js,hl,!1,Ys);if(s===null&&(dl(Js.set(-.5,.5,0),jn,n,Wn,r,a),Su.set(0,1),s=e.ray.intersectTriangle(ul,hl,Js,!1,Ys),s===null))return;let o=e.ray.origin.distanceTo(Ys);o<e.near||o>e.far||t.push({distance:o,point:Ys.clone(),uv:Zn.getInterpolation(Ys,ul,Js,hl,jf,Su,qf,new lt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function dl(e,t,i,r,a,n){qn.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(Ks.x=n*qn.x-a*qn.y,Ks.y=a*qn.x+n*qn.y):Ks.copy(qn),e.copy(t),e.x+=Ks.x,e.y+=Ks.y,e.applyMatrix4(am)}var sm=class extends Tr{constructor(e=null,t=1,i=1,r,a,n,s,o,l=ir,c=ir,h,p){super(null,n,s,o,l,c,r,a,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wu=new Y,Rv=new Y,Cv=new ft,nn=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=wu.subVectors(i,t).cross(Rv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cv.getNormalMatrix(e),r=this.coplanarPoint(wu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tn=new Ul,Lv=new lt(.5,.5),fl=new Y,co=class{constructor(e=new nn,t=new nn,i=new nn,r=new nn,a=new nn,n=new nn){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ur,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],p=a[6],f=a[7],_=a[8],m=a[9],x=a[10],v=a[11],u=a[12],b=a[13],d=a[14],y=a[15];if(r[0].setComponents(l-n,f-c,v-_,y-u).normalize(),r[1].setComponents(l+n,f+c,v+_,y+u).normalize(),r[2].setComponents(l+s,f+h,v+m,y+b).normalize(),r[3].setComponents(l-s,f-h,v-m,y-b).normalize(),i)r[4].setComponents(o,p,x,d).normalize(),r[5].setComponents(l-o,f-p,v-x,y-d).normalize();else if(r[4].setComponents(l-o,f-p,v-x,y-d).normalize(),t===Ur)r[5].setComponents(l+o,f+p,v+x,y+d).normalize();else if(t===Cl)r[5].setComponents(o,p,x,d).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tn)}intersectsSprite(e){tn.center.set(0,0,0);let t=Lv.distanceTo(e.center);return tn.radius=.7071067811865476+t,tn.applyMatrix4(e.matrixWorld),this.intersectsSphere(tn)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(fl.x=r.normal.x>0?e.max.x:e.min.x,fl.y=r.normal.y>0?e.max.y:e.min.y,fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kl=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Il=new Y,Pl=new Y,Xf=new Ot,Qs=new $p,pl=new Ul,Tu=new Y,Zf=new Y,Iv=class extends Vi{constructor(e=new ai,t=new kl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Il.fromBufferAttribute(t,r-1),Pl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Il.distanceTo(Pl);e.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(r),pl.radius+=a,e.ray.intersectsSphere(pl)===!1)return;Xf.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(Xf);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let p=Math.max(0,n.start),f=Math.min(c.count,n.start+n.count);for(let _=p,m=f-1;_<m;_+=l){let x=c.getX(_),v=c.getX(_+1),u=ml(this,e,Qs,o,x,v,_);u&&t.push(u)}if(this.isLineLoop){let _=c.getX(f-1),m=c.getX(p),x=ml(this,e,Qs,o,_,m,f-1);x&&t.push(x)}}else{let p=Math.max(0,n.start),f=Math.min(h.count,n.start+n.count);for(let _=p,m=f-1;_<m;_+=l){let x=ml(this,e,Qs,o,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=ml(this,e,Qs,o,f-1,p,f-1);_&&t.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function ml(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(Il.fromBufferAttribute(o,a),Pl.fromBufferAttribute(o,n),i.distanceSqToSegment(Il,Pl,Tu,Zf)>r)return;Tu.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Tu);if(!(l<t.near||l>t.far))return{distance:l,point:Zf.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Yf=new Y,Kf=new Y,kh=class extends Iv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Yf.fromBufferAttribute(t,r),Kf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Yf.distanceTo(Kf);e.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fl=class extends Tr{constructor(e,t,i=na,r,a,n,s=ir,o=ir,l,c=ao,h=1){if(c!==ao&&c!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},om=class extends Tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fn=class lm extends ai{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let h=[],p=[],f=[],_=[],m=0,x=[],v=r/2,u=0;b(),s===!1&&(t>0&&d(!0),i>0&&d(!1)),this.setIndex(h),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(_,2));function b(){let y=new Y,S=new Y,M=0,w=(i-t)/r;for(let A=0;A<=n;A++){let T=[],E=A/n,C=E*(i-t)+t;for(let L=0;L<=a;L++){let R=L/a,I=R*l+o,N=Math.sin(I),P=Math.cos(I);S.x=C*N,S.y=-E*r+v,S.z=C*P,p.push(S.x,S.y,S.z),y.set(N,w,P).normalize(),f.push(y.x,y.y,y.z),_.push(R,1-E),T.push(m++)}x.push(T)}for(let A=0;A<a;A++)for(let T=0;T<n;T++){let E=x[T][A],C=x[T+1][A],L=x[T+1][A+1],R=x[T][A+1];(t>0||T!==0)&&(h.push(E,C,R),M+=3),(i>0||T!==n-1)&&(h.push(C,L,R),M+=3)}c.addGroup(u,M,0),u+=M}function d(y){let S=m,M=new lt,w=new Y,A=0,T=y===!0?t:i,E=y===!0?1:-1;for(let L=1;L<=a;L++)p.push(0,v*E,0),f.push(0,E,0),_.push(.5,.5),m++;let C=m;for(let L=0;L<=a;L++){let R=L/a*l+o,I=Math.cos(R),N=Math.sin(R);w.x=T*N,w.y=v*E,w.z=T*I,p.push(w.x,w.y,w.z),f.push(0,E,0),M.x=I*.5+.5,M.y=N*.5*E+.5,_.push(M.x,M.y),m++}for(let L=0;L<a;L++){let R=S+L,I=C+L;y===!0?h.push(I,I+1,R):h.push(I+1,I,R),A+=3}c.addGroup(u,A,y===!0?1:2),u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pv=class cm extends ai{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),c(r),h(),this.setAttribute("position",new $t(n,3)),this.setAttribute("normal",new $t(n.slice(),3)),this.setAttribute("uv",new $t(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let d=new Y,y=new Y,S=new Y;for(let M=0;M<i.length;M+=3)_(i[M+0],d),_(i[M+1],y),_(i[M+2],S),l(d,y,S,b)}function l(b,d,y,S){let M=S+1,w=[];for(let A=0;A<=M;A++){w[A]=[];let T=b.clone().lerp(y,A/M),E=d.clone().lerp(y,A/M),C=M-A;for(let L=0;L<=C;L++)L===0&&A===M?w[A][L]=T:w[A][L]=T.clone().lerp(E,L/C)}for(let A=0;A<M;A++)for(let T=0;T<2*(M-A)-1;T++){let E=Math.floor(T/2);T%2===0?(f(w[A][E+1]),f(w[A+1][E]),f(w[A][E])):(f(w[A][E+1]),f(w[A+1][E+1]),f(w[A+1][E]))}}function c(b){let d=new Y;for(let y=0;y<n.length;y+=3)d.x=n[y+0],d.y=n[y+1],d.z=n[y+2],d.normalize().multiplyScalar(b),n[y+0]=d.x,n[y+1]=d.y,n[y+2]=d.z}function h(){let b=new Y;for(let d=0;d<n.length;d+=3){b.x=n[d+0],b.y=n[d+1],b.z=n[d+2];let y=v(b)/2/Math.PI+.5,S=u(b)/Math.PI+.5;s.push(y,1-S)}m(),p()}function p(){for(let b=0;b<s.length;b+=6){let d=s[b+0],y=s[b+2],S=s[b+4],M=Math.max(d,y,S),w=Math.min(d,y,S);M>.9&&w<.1&&(d<.2&&(s[b+0]+=1),y<.2&&(s[b+2]+=1),S<.2&&(s[b+4]+=1))}}function f(b){n.push(b.x,b.y,b.z)}function _(b,d){let y=b*3;d.x=t[y+0],d.y=t[y+1],d.z=t[y+2]}function m(){let b=new Y,d=new Y,y=new Y,S=new Y,M=new lt,w=new lt,A=new lt;for(let T=0,E=0;T<n.length;T+=9,E+=6){b.set(n[T+0],n[T+1],n[T+2]),d.set(n[T+3],n[T+4],n[T+5]),y.set(n[T+6],n[T+7],n[T+8]),M.set(s[E+0],s[E+1]),w.set(s[E+2],s[E+3]),A.set(s[E+4],s[E+5]),S.copy(b).add(d).add(y).divideScalar(3);let C=v(S);x(M,E+0,b,C),x(w,E+2,d,C),x(A,E+4,y,C)}}function x(b,d,y,S){S<0&&b.x===1&&(s[d]=b.x-1),y.x===0&&y.z===0&&(s[d]=S/2/Math.PI+.5)}function v(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cm(t.vertices,t.indices,t.radius,t.details)}},um=class hm extends Pv{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new hm(t.radius,t.detail)}},Fa=class dm extends ai{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,h=l+1,p=t/o,f=i/l,_=[],m=[],x=[],v=[];for(let u=0;u<h;u++){let b=u*f-s;for(let d=0;d<c;d++){let y=d*p-n;m.push(y,-b,0),x.push(0,0,1),v.push(d/o),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let d=b+c*u,y=b+c*(u+1),S=b+1+c*(u+1),M=b+1+c*u;_.push(d,y,M),_.push(y,S,M)}this.setIndex(_),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dm(t.width,t.height,t.widthSegments,t.heightSegments)}},fm=class pm extends ai{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],p=new Y,f=new Y,_=[],m=[],x=[],v=[];for(let u=0;u<=r;u++){let b=[],d=u/r,y=0;u===0&&s===0?y=.5/i:u===r&&l===Math.PI&&(y=-.5/i);for(let S=0;S<=i;S++){let M=S/i;p.x=-t*Math.cos(a+M*n)*Math.sin(s+d*o),p.y=t*Math.cos(s+d*o),p.z=t*Math.sin(a+M*n)*Math.sin(s+d*o),m.push(p.x,p.y,p.z),f.copy(p).normalize(),x.push(f.x,f.y,f.z),v.push(M+y,1-d),b.push(c++)}h.push(b)}for(let u=0;u<r;u++)for(let b=0;b<i;b++){let d=h[u][b+1],y=h[u][b],S=h[u+1][b],M=h[u+1][b+1];(u!==0||s>0)&&_.push(d,y,M),(u!==r-1||l<Math.PI)&&_.push(y,S,M)}this.setIndex(_),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},uo=class extends dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kp,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dv=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uv=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Nv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Ol=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kv=class extends Ol{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sf,endingEnd:Sf}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case wf:a=e,s=2*t-i;break;case Tf:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case wf:n=e,o=2*i-t;break;case Tf:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,_=(i-t)/(r-t),m=_*_,x=m*_,v=-p*x+2*p*m-p*_,u=(1+p)*x+(-1.5-2*p)*m+(-.5+p)*_+1,b=(-1-f)*x+(1.5+f)*m+.5*_,d=f*x-f*m;for(let y=0;y!==s;++y)a[y]=v*n[c+y]+u*n[l+y]+b*n[o+y]+d*n[h+y];return a}},Fv=class extends Ol{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let p=0;p!==s;++p)a[p]=n[l+p]*h+n[o+p]*c;return a}},Ov=class extends Ol{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gl(t,this.TimeBufferType),this.values=gl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gl(e.times,Array),values:gl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ov(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Al:t=this.InterpolantFactoryMethodDiscrete;break;case bh:t=this.InterpolantFactoryMethodLinear;break;case Qc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Al;case this.InterpolantFactoryMethodLinear:return bh;case this.InterpolantFactoryMethodSmooth:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Nv(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Qc,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,p=h-i,f=h+i;for(let _=0;_!==i;++_){let m=t[h+_];if(m!==t[p+_]||m!==t[f+_]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*i,p=n*i;for(let f=0;f!==i;++f)t[p+f]=t[h+f]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Fr.prototype.ValueTypeName="";Fr.prototype.TimeBufferType=Float32Array;Fr.prototype.ValueBufferType=Float32Array;Fr.prototype.DefaultInterpolation=bh;var ho=class extends Fr{constructor(e,t,i){super(e,t,i)}};ho.prototype.ValueTypeName="bool";ho.prototype.ValueBufferType=Array;ho.prototype.DefaultInterpolation=Al;ho.prototype.InterpolantFactoryMethodLinear=void 0;ho.prototype.InterpolantFactoryMethodSmooth=void 0;var zv=class extends Fr{constructor(e,t,i,r){super(e,t,i,r)}};zv.prototype.ValueTypeName="color";var Hv=class extends Fr{constructor(e,t,i,r){super(e,t,i,r)}};Hv.prototype.ValueTypeName="number";var Bv=class extends Ol{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)wr.slerpFlat(a,0,n,l-s,n,l,o);return a}},mm=class extends Fr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Bv(this.times,this.values,this.getValueSize(),e)}};mm.prototype.ValueTypeName="quaternion";mm.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends Fr{constructor(e,t,i){super(e,t,i)}};fo.prototype.ValueTypeName="string";fo.prototype.ValueBufferType=Array;fo.prototype.DefaultInterpolation=Al;fo.prototype.InterpolantFactoryMethodLinear=void 0;fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vv=class extends Fr{constructor(e,t,i,r){super(e,t,i,r)}};Vv.prototype.ValueTypeName="vector";var Gv=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,p=l.length;h<p;h+=2){let f=l[h],_=l[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$v=new Gv,Wv=class{constructor(e){this.manager=e!==void 0?e:$v,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wv.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fh=class extends Vi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},gm=class extends Fh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eu=new Ot,Jf=new Y,Qf=new Y,vm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Nr,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jf),Qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qf),t.updateMatrixWorld(),Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ep=new Ot,eo=new Y,Au=new Y,jv=class extends vm{constructor(){super(new hr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),eo.setFromMatrixPosition(e.matrixWorld),i.position.copy(eo),Au.copy(i.position),Au.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Au),i.updateMatrixWorld(),r.makeTranslation(-eo.x,-eo.y,-eo.z),ep.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ep,i.coordinateSystem,i.reversedDepth)}},xm=class extends Fh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new jv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},os=class extends Qp{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qv=class extends vm{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oh=class extends Fh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vi.DEFAULT_UP),this.updateMatrix(),this.target=new Vi,this.shadow=new qv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xv=class extends hr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},zh="\\[\\]\\.:\\/",Zv=new RegExp("["+zh+"]","g"),Hh="[^"+zh+"]",Yv="[^"+zh.replace("\\.","")+"]",Kv=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Jv=/(WCOD+)?/.source.replace("WCOD",Yv),Qv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),tx=new RegExp("^"+Kv+Jv+Qv+ex+"$"),ix=["material","materials","bones","map"],rx=class{constructor(e,t,i){let r=i||ii.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ii=class Kn{constructor(t,i,r){this.path=i,this.parsedPath=r||Kn.parseTrackName(i),this.node=Kn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Kn.Composite(t,i,r):new Kn(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(t){let i=tx.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);ix.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Kn.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ii.Composite=rx;ii.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ii.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ii.prototype.GetterByBindingType=[ii.prototype._getValue_direct,ii.prototype._getValue_array,ii.prototype._getValue_arrayElement,ii.prototype._getValue_toArray];ii.prototype.SetterByBindingTypeAndVersioning=[[ii.prototype._setValue_direct,ii.prototype._setValue_direct_setNeedsUpdate,ii.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_array,ii.prototype._setValue_array_setNeedsUpdate,ii.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_arrayElement,ii.prototype._setValue_arrayElement_setNeedsUpdate,ii.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_fromArray,ii.prototype._setValue_fromArray_setNeedsUpdate,ii.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TS=new Float32Array(1);function tp(e,t,i,r){let a=ax(r);switch(i){case Pp:return e*t;case Up:return e*t/a.components*a.byteLength;case Ih:return e*t/a.components*a.byteLength;case Np:return e*t*2/a.components*a.byteLength;case Ph:return e*t*2/a.components*a.byteLength;case Dp:return e*t*3/a.components*a.byteLength;case Sr:return e*t*4/a.components*a.byteLength;case Dh:return e*t*4/a.components*a.byteLength;case yl:case bl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Sl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Xu:case Yu:return Math.max(e,16)*Math.max(t,8)/4;case qu:case Zu:return Math.max(e,8)*Math.max(t,8)/2;case Ku:case Ju:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Qu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ih:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case rh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ah:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case nh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case sh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case oh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case lh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ch:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case uh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case hh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case dh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case fh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ph:case mh:case gh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vh:case xh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _h:case yh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ax(e){switch(e){case Nr:case Rp:return{byteLength:1,components:1};case io:case Cp:case oo:return{byteLength:2,components:1};case Ch:case Lh:return{byteLength:2,components:4};case na:case Rh:case ra:return{byteLength:4,components:1};case Lp:case Ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function _m(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function nx(e){let t=new WeakMap;function i(o,l){let c=o.array,h=o.usage,p=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),o.onUploadCallback();let _;if(c instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=e.SHORT;else if(c instanceof Uint32Array)_=e.UNSIGNED_INT;else if(c instanceof Int32Array)_=e.INT;else if(c instanceof Int8Array)_=e.BYTE;else if(c instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function r(o,l,c){let h=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,h);else{p.sort((_,m)=>_.start-m.start);let f=0;for(let _=1;_<p.length;_++){let m=p[f],x=p[_];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,p[f]=x)}p.length=f+1;for(let _=0,m=p.length;_<m;_++){let x=p[_];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}var sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Lx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ix=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kx=`uniform bool receiveShadow;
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
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r_=`PhysicalMaterial material;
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
#endif`,a_=`struct PhysicalMaterial {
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
}`,n_=`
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m_=`#if defined( USE_POINTS_UV )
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
#endif`,g_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,__=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`#ifdef USE_MORPHTARGETS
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
#endif`,M_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,W_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,e3=`#ifdef USE_TRANSMISSION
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
#endif`,t3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s3=`uniform sampler2D t2D;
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
}`,o3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h3=`#include <common>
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
}`,d3=`#if DEPTH_PACKING == 3200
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
}`,f3=`#define DISTANCE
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
}`,p3=`#define DISTANCE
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
}`,m3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v3=`uniform float scale;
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
}`,x3=`uniform vec3 diffuse;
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
}`,_3=`#include <common>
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
}`,y3=`uniform vec3 diffuse;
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
}`,b3=`#define LAMBERT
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
}`,M3=`#define LAMBERT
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
}`,S3=`#define MATCAP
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
}`,w3=`#define MATCAP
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
}`,T3=`#define NORMAL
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
}`,E3=`#define NORMAL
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
}`,A3=`#define PHONG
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
}`,R3=`#define PHONG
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
}`,C3=`#define STANDARD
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
}`,L3=`#define STANDARD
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
}`,I3=`#define TOON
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
}`,P3=`#define TOON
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
}`,D3=`uniform float size;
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
}`,U3=`uniform vec3 diffuse;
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
}`,N3=`#include <common>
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
}`,k3=`uniform vec3 color;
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
}`,F3=`uniform float rotation;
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
}`,O3=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:sx,alphahash_pars_fragment:ox,alphamap_fragment:lx,alphamap_pars_fragment:cx,alphatest_fragment:ux,alphatest_pars_fragment:hx,aomap_fragment:dx,aomap_pars_fragment:fx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:vx,bsdfs:xx,iridescence_fragment:_x,bumpmap_pars_fragment:yx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:wx,color_fragment:Tx,color_pars_fragment:Ex,color_pars_vertex:Ax,color_vertex:Rx,common:Cx,cube_uv_reflection_fragment:Lx,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Px,displacementmap_vertex:Dx,emissivemap_fragment:Ux,emissivemap_pars_fragment:Nx,colorspace_fragment:kx,colorspace_pars_fragment:Fx,envmap_fragment:Ox,envmap_common_pars_fragment:zx,envmap_pars_fragment:Hx,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Jx,envmap_vertex:Vx,fog_vertex:Gx,fog_pars_vertex:$x,fog_fragment:Wx,fog_pars_fragment:jx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Xx,lights_lambert_fragment:Zx,lights_lambert_pars_fragment:Yx,lights_pars_begin:Kx,lights_toon_fragment:Qx,lights_toon_pars_fragment:e_,lights_phong_fragment:t_,lights_phong_pars_fragment:i_,lights_physical_fragment:r_,lights_physical_pars_fragment:a_,lights_fragment_begin:n_,lights_fragment_maps:s_,lights_fragment_end:o_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:c_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:h_,map_fragment:d_,map_pars_fragment:f_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:v_,morphinstance_vertex:x_,morphcolor_vertex:__,morphnormal_vertex:y_,morphtarget_pars_vertex:b_,morphtarget_vertex:M_,normal_fragment_begin:S_,normal_fragment_maps:w_,normal_pars_fragment:T_,normal_pars_vertex:E_,normal_vertex:A_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:L_,clearcoat_pars_fragment:I_,iridescence_pars_fragment:P_,opaque_fragment:D_,packing:U_,premultiplied_alpha_fragment:N_,project_vertex:k_,dithering_fragment:F_,dithering_pars_fragment:O_,roughnessmap_fragment:z_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:V_,shadowmap_vertex:G_,shadowmask_pars_fragment:$_,skinbase_vertex:W_,skinning_pars_vertex:j_,skinning_vertex:q_,skinnormal_vertex:X_,specularmap_fragment:Z_,specularmap_pars_fragment:Y_,tonemapping_fragment:K_,tonemapping_pars_fragment:J_,transmission_fragment:Q_,transmission_pars_fragment:e3,uv_pars_fragment:t3,uv_pars_vertex:i3,uv_vertex:r3,worldpos_vertex:a3,background_vert:n3,background_frag:s3,backgroundCube_vert:o3,backgroundCube_frag:l3,cube_vert:c3,cube_frag:u3,depth_vert:h3,depth_frag:d3,distanceRGBA_vert:f3,distanceRGBA_frag:p3,equirect_vert:m3,equirect_frag:g3,linedashed_vert:v3,linedashed_frag:x3,meshbasic_vert:_3,meshbasic_frag:y3,meshlambert_vert:b3,meshlambert_frag:M3,meshmatcap_vert:S3,meshmatcap_frag:w3,meshnormal_vert:T3,meshnormal_frag:E3,meshphong_vert:A3,meshphong_frag:R3,meshphysical_vert:C3,meshphysical_frag:L3,meshtoon_vert:I3,meshtoon_frag:P3,points_vert:D3,points_frag:U3,shadow_vert:N3,shadow_frag:k3,sprite_vert:F3,sprite_frag:O3},Ie={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Pr={basic:{uniforms:Bi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Bi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Bi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Bi([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Bi([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Bi([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Bi([Ie.points,Ie.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Bi([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Bi([Ie.common,Ie.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Bi([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Bi([Ie.sprite,Ie.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Bi([Ie.common,Ie.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Bi([Ie.lights,Ie.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Pr.physical={uniforms:Bi([Pr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var vl={r:0,b:0,g:0},rn=new kr,z3=new Ot;function H3(e,t,i,r,a,n,s){let o=new Ye(0),l=n===!0?0:1,c,h,p=null,f=0,_=null;function m(d){let y=d.isScene===!0?d.background:null;return y&&y.isTexture&&(y=(d.backgroundBlurriness>0?i:t).get(y)),y}function x(d){let y=!1,S=m(d);S===null?u(o,l):S&&S.isColor&&(u(S,1),y=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?r.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||y)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(d,y){let S=m(y);S&&(S.isCubeTexture||S.mapping===Dl)?(h===void 0&&(h=new Ht(new lo(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:ns(Pr.backgroundCube.uniforms),vertexShader:Pr.backgroundCube.vertexShader,fragmentShader:Pr.backgroundCube.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),rn.copy(y.backgroundRotation),rn.x*=-1,rn.y*=-1,rn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(rn.y*=-1,rn.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z3.makeRotationFromEuler(rn)),h.material.toneMapped=Lt.getTransfer(S.colorSpace)!==Vt,(p!==S||f!==S.version||_!==e.toneMapping)&&(h.material.needsUpdate=!0,p=S,f=S.version,_=e.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ht(new Fa(2,2),new _i({name:"BackgroundMaterial",uniforms:ns(Pr.background.uniforms),vertexShader:Pr.background.vertexShader,fragmentShader:Pr.background.fragmentShader,side:ka,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(S.colorSpace)!==Vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||f!==S.version||_!==e.toneMapping)&&(c.material.needsUpdate=!0,p=S,f=S.version,_=e.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function u(d,y){d.getRGB(vl,Jp(e)),r.buffers.color.setClear(vl.r,vl.g,vl.b,y,s)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(d,y=1){o.set(d),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,u(o,l)},render:x,addToRenderList:v,dispose:b}}function B3(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=f(null),n=a,s=!1;function o(E,C,L,R,I){let N=!1,P=p(R,L,C);n!==P&&(n=P,c(n.object)),N=_(E,R,L,I),N&&m(E,R,L,I),I!==null&&t.update(I,e.ELEMENT_ARRAY_BUFFER),(N||s)&&(s=!1,y(E,C,L,R),I!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return e.createVertexArray()}function c(E){return e.bindVertexArray(E)}function h(E){return e.deleteVertexArray(E)}function p(E,C,L){let R=L.wireframe===!0,I=r[E.id];I===void 0&&(I={},r[E.id]=I);let N=I[C.id];N===void 0&&(N={},I[C.id]=N);let P=N[R];return P===void 0&&(P=f(l()),N[R]=P),P}function f(E){let C=[],L=[],R=[];for(let I=0;I<i;I++)C[I]=0,L[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:R,object:E,attributes:{},index:null}}function _(E,C,L,R){let I=n.attributes,N=C.attributes,P=0,O=L.getAttributes();for(let k in O)if(O[k].location>=0){let H=I[k],j=N[k];if(j===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),H===void 0||H.attribute!==j||j&&H.data!==j.data)return!0;P++}return n.attributesNum!==P||n.index!==R}function m(E,C,L,R){let I={},N=C.attributes,P=0,O=L.getAttributes();for(let k in O)if(O[k].location>=0){let H=N[k];H===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(H=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(H=E.instanceColor));let j={};j.attribute=H,H&&H.data&&(j.data=H.data),I[k]=j,P++}n.attributes=I,n.attributesNum=P,n.index=R}function x(){let E=n.newAttributes;for(let C=0,L=E.length;C<L;C++)E[C]=0}function v(E){u(E,0)}function u(E,C){let L=n.newAttributes,R=n.enabledAttributes,I=n.attributeDivisors;L[E]=1,R[E]===0&&(e.enableVertexAttribArray(E),R[E]=1),I[E]!==C&&(e.vertexAttribDivisor(E,C),I[E]=C)}function b(){let E=n.newAttributes,C=n.enabledAttributes;for(let L=0,R=C.length;L<R;L++)C[L]!==E[L]&&(e.disableVertexAttribArray(L),C[L]=0)}function d(E,C,L,R,I,N,P){P===!0?e.vertexAttribIPointer(E,C,L,I,N):e.vertexAttribPointer(E,C,L,R,I,N)}function y(E,C,L,R){x();let I=R.attributes,N=L.getAttributes(),P=C.defaultAttributeValues;for(let O in N){let k=N[O];if(k.location>=0){let H=I[O];if(H===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(H=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(H=E.instanceColor)),H!==void 0){let j=H.normalized,$=H.itemSize,ee=t.get(H);if(ee===void 0)continue;let se=ee.buffer,ce=ee.type,X=ee.bytesPerElement,ne=ce===e.INT||ce===e.UNSIGNED_INT||H.gpuType===Rh;if(H.isInterleavedBufferAttribute){let te=H.data,ae=te.stride,q=H.offset;if(te.isInstancedInterleavedBuffer){for(let re=0;re<k.locationSize;re++)u(k.location+re,te.meshPerAttribute);E.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<k.locationSize;re++)v(k.location+re);e.bindBuffer(e.ARRAY_BUFFER,se);for(let re=0;re<k.locationSize;re++)d(k.location+re,$/k.locationSize,ce,j,ae*X,(q+$/k.locationSize*re)*X,ne)}else{if(H.isInstancedBufferAttribute){for(let te=0;te<k.locationSize;te++)u(k.location+te,H.meshPerAttribute);E.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let te=0;te<k.locationSize;te++)v(k.location+te);e.bindBuffer(e.ARRAY_BUFFER,se);for(let te=0;te<k.locationSize;te++)d(k.location+te,$/k.locationSize,ce,j,$*X,$/k.locationSize*te*X,ne)}}else if(P!==void 0){let j=P[O];if(j!==void 0)switch(j.length){case 2:e.vertexAttrib2fv(k.location,j);break;case 3:e.vertexAttrib3fv(k.location,j);break;case 4:e.vertexAttrib4fv(k.location,j);break;default:e.vertexAttrib1fv(k.location,j)}}}}b()}function S(){A();for(let E in r){let C=r[E];for(let L in C){let R=C[L];for(let I in R)h(R[I].object),delete R[I];delete C[L]}delete r[E]}}function M(E){if(r[E.id]===void 0)return;let C=r[E.id];for(let L in C){let R=C[L];for(let I in R)h(R[I].object),delete R[I];delete C[L]}delete r[E.id]}function w(E){for(let C in r){let L=r[C];if(L[E.id]===void 0)continue;let R=L[E.id];for(let I in R)h(R[I].object),delete R[I];delete L[E.id]}}function A(){T(),s=!0,n!==a&&(n=a,c(n.object))}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:v,disableUnusedAttributes:b}}function V3(e,t,i){let r;function a(c){r=c}function n(c,h){e.drawArrays(r,c,h),i.update(h,r,1)}function s(c,h,p){p!==0&&(e.drawArraysInstanced(r,c,h,p),i.update(h,r,p))}function o(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,h,0,p);let f=0;for(let _=0;_<p;_++)f+=h[_];i.update(f,r,1)}function l(c,h,p,f){if(p===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<c.length;m++)s(c[m],h[m],f[m]);else{_.multiDrawArraysInstancedWEBGL(r,c,0,h,0,f,0,p);let m=0;for(let x=0;x<p;x++)m+=h[x]*f[x];i.update(m,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function G3(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(w){return!(w!==Sr&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let A=w===oo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Nr&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ra&&!A)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=i.logarithmicDepthBuffer===!0,f=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),d=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,M=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:_,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:b,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:S,maxSamples:M}}function $3(e){let t=this,i=null,r=0,a=!1,n=!1,s=new nn,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let _=p.length!==0||f||r!==0||a;return a=f,r=p.length,_},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,f){i=h(p,f,0)},this.setState=function(p,f,_){let m=p.clippingPlanes,x=p.clipIntersection,v=p.clipShadows,u=e.get(p);if(!a||m===null||m.length===0||n&&!v)n?h(null):c();else{let b=n?0:r,d=b*4,y=u.clippingState||null;l.value=y,y=h(m,f,d,_);for(let S=0;S!==d;++S)y[S]=i[S];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(p,f,_,m){let x=p!==null?p.length:0,v=null;if(x!==0){if(v=l.value,m!==!0||v===null){let u=_+x*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(v===null||v.length<u)&&(v=new Float32Array(u));for(let d=0,y=_;d!==x;++d,y+=4)s.copy(p[d]).applyMatrix4(b,o),s.normal.toArray(v,y),v[y+3]=s.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,v}}function W3(e){let t=new WeakMap;function i(s,o){return o===Gu?s.mapping=is:o===$u&&(s.mapping=rs),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===Gu||o===$u)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Tv(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",a),i(c.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var Qn=4,ip=[.125,.215,.35,.446,.526,.582],ln=20,Ru=new os,rp=new Ye,Cu=null,Lu=0,Iu=0,Pu=!1,sn=(1+Math.sqrt(5))/2,Xn=1/sn,ap=[new Y(-sn,Xn,0),new Y(sn,Xn,0),new Y(-Xn,0,sn),new Y(Xn,0,sn),new Y(0,sn,-Xn),new Y(0,sn,Xn),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],j3=new Y,np=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:n=256,position:s=j3}=a;Cu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Iu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cu,Lu,Iu),this._renderer.xr.enabled=Pu,e.scissorTest=!1,xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Iu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:dr,minFilter:dr,generateMipmaps:!1,type:oo,format:Sr,colorSpace:as,depthBuffer:!1},r=sp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sp(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q3(a)),this._blurMaterial=X3(a,e,t)}return r}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Ru)}_sceneToCubeUV(e,t,i,r,a){let n=new hr(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(rp),l.toneMapping=Ua,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let p=new la({name:"PMREM.Background",side:Di,depthWrite:!1,depthTest:!1}),f=new Ht(new lo,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(rp),_=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(n.up.set(0,s[x],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[x],a.y,a.z)):v===1?(n.up.set(0,0,s[x]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[x],a.z)):(n.up.set(0,s[x],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[x]));let u=this._cubeSize;xl(r,v*u,x>2?u:0,u,u),l.setRenderTarget(r),_&&l.render(f,n),l.render(e,n)}f.geometry.dispose(),f.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===is||e.mapping===rs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=op());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new Ht(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;xl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Ru)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=ap[(r-a-1)%ap.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Ht(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[i]-1,_=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*ln-1),m=a/_,x=isFinite(a)?1+Math.floor(c*m):ln;x>ln&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ln}`);let v=[],u=0;for(let M=0;M<ln;++M){let w=M/m,A=Math.exp(-w*w/2);v.push(A),M===0?u+=A:M<x&&(u+=2*A)}for(let M=0;M<v.length;M++)v[M]=v[M]/u;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=v,p.latitudinal.value=n==="latitudinal",s&&(p.poleAxis.value=s);let{_lodMax:b}=this;p.dTheta.value=_,p.mipInt.value=b-i;let d=this._sizeLods[r],y=3*d*(r>b-Qn?r-b+Qn:0),S=4*(this._cubeSize-d);xl(t,y,S,3*d,2*d),o.setRenderTarget(t),o.render(h,Ru)}};function q3(e){let t=[],i=[],r=[],a=e,n=e-Qn+1+ip.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-Qn?l=ip[s-e+Qn-1]:s===0&&(l=0),r.push(l);let c=1/(o-2),h=-c,p=1+c,f=[h,h,p,h,p,p,h,h,p,p,h,p],_=6,m=6,x=3,v=2,u=1,b=new Float32Array(x*m*_),d=new Float32Array(v*m*_),y=new Float32Array(u*m*_);for(let M=0;M<_;M++){let w=M%3*2/3-1,A=M>2?0:-1,T=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];b.set(T,x*m*M),d.set(f,v*m*M);let E=[M,M,M,M,M,M];y.set(E,u*m*M)}let S=new ai;S.setAttribute("position",new ri(b,x)),S.setAttribute("uv",new ri(d,v)),S.setAttribute("faceIndex",new ri(y,u)),t.push(S),a>Qn&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function sp(e,t,i){let r=new sa(e,t,i);return r.texture.mapping=Dl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function xl(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function X3(e,t,i){let r=new Float32Array(ln),a=new Y(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:ln,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function op(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function lp(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function Z3(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,c=l===Gu||l===$u,h=l===is||l===rs;if(c||h){let p=t.get(o),f=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return i===null&&(i=new np(e)),p=c?i.fromEquirectangular(o,p):i.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),p.texture;if(p!==void 0)return p.texture;{let _=o.image;return c&&_&&_.height>0||h&&_&&a(_)?(i===null&&(i=new np(e)),p=c?i.fromEquirectangular(o):i.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),o.addEventListener("dispose",n),p.texture):null}}}return o}function a(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function n(o){let l=o.target;l.removeEventListener("dispose",n);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function Y3(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&so("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function K3(e,t,i,r){let a={},n=new WeakMap;function s(p){let f=p.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",s),delete a[f.id];let _=n.get(f);_&&(t.remove(_),n.delete(f)),r.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,i.memory.geometries--}function o(p,f){return a[f.id]===!0||(f.addEventListener("dispose",s),a[f.id]=!0,i.memory.geometries++),f}function l(p){let f=p.attributes;for(let _ in f)t.update(f[_],e.ARRAY_BUFFER)}function c(p){let f=[],_=p.index,m=p.attributes.position,x=0;if(_!==null){let b=_.array;x=_.version;for(let d=0,y=b.length;d<y;d+=3){let S=b[d+0],M=b[d+1],w=b[d+2];f.push(S,M,M,w,w,S)}}else if(m!==void 0){let b=m.array;x=m.version;for(let d=0,y=b.length/3-1;d<y;d+=3){let S=d+0,M=d+1,w=d+2;f.push(S,M,M,w,w,S)}}else return;let v=new(Bp(f)?Zp:Xp)(f,1);v.version=x;let u=n.get(p);u&&t.remove(u),n.set(p,v)}function h(p){let f=n.get(p);if(f){let _=p.index;_!==null&&f.version<_.version&&c(p)}else c(p);return n.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function J3(e,t,i){let r;function a(f){r=f}let n,s;function o(f){n=f.type,s=f.bytesPerElement}function l(f,_){e.drawElements(r,_,n,f*s),i.update(_,r,1)}function c(f,_,m){m!==0&&(e.drawElementsInstanced(r,_,n,f*s,m),i.update(_,r,m))}function h(f,_,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,n,f,0,m);let x=0;for(let v=0;v<m;v++)x+=_[v];i.update(x,r,1)}function p(f,_,m,x){if(m===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<f.length;u++)c(f[u]/s,_[u],x[u]);else{v.multiDrawElementsInstancedWEBGL(r,_,0,n,f,0,x,0,m);let u=0;for(let b=0;b<m;b++)u+=_[b]*x[b];i.update(u,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Q3(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function ey(e,t,i){let r=new WeakMap,a=new kt;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=r.get(o);if(f===void 0||f.count!==p){let _=function(){A.dispose(),r.delete(o),o.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],d=o.morphAttributes.color||[],y=0;m===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let S=o.attributes.position.count*y,M=1;S>t.maxTextureSize&&(M=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*M*4*p),A=new Gp(w,S,M,p);A.type=ra,A.needsUpdate=!0;let T=y*4;for(let E=0;E<p;E++){let C=u[E],L=b[E],R=d[E],I=S*M*4*E;for(let N=0;N<C.count;N++){let P=N*T;m===!0&&(a.fromBufferAttribute(C,N),w[I+P+0]=a.x,w[I+P+1]=a.y,w[I+P+2]=a.z,w[I+P+3]=0),x===!0&&(a.fromBufferAttribute(L,N),w[I+P+4]=a.x,w[I+P+5]=a.y,w[I+P+6]=a.z,w[I+P+7]=0),v===!0&&(a.fromBufferAttribute(R,N),w[I+P+8]=a.x,w[I+P+9]=a.y,w[I+P+10]=a.z,w[I+P+11]=R.itemSize===4?a.w:1)}}f={count:p,texture:A,size:new lt(S,M)},r.set(o,f),o.addEventListener("dispose",_)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];let m=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:n}}function ty(e,t,i,r){let a=new WeakMap;function n(l){let c=r.render.frame,h=l.geometry,p=t.get(l,h);if(a.get(p)!==c&&(t.update(p),a.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;a.get(f)!==c&&(f.update(),a.set(f,c))}return p}function s(){a=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:n,dispose:s}}var ym=new Tr,cp=new Fl(1,1),bm=new Gp,Mm=new lv,Sm=new em,up=[],hp=[],dp=new Float32Array(16),fp=new Float32Array(9),pp=new Float32Array(4);function ls(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=up[a];if(n===void 0&&(n=new Float32Array(a),up[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function fi(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function pi(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function zl(e,t){let i=hp[t];i===void 0&&(i=new Int32Array(t),hp[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function iy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function ry(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fi(i,t))return;e.uniform2fv(this.addr,t),pi(i,t)}}function ay(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(fi(i,t))return;e.uniform3fv(this.addr,t),pi(i,t)}}function ny(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fi(i,t))return;e.uniform4fv(this.addr,t),pi(i,t)}}function sy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(fi(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),pi(i,t)}else{if(fi(i,r))return;pp.set(r),e.uniformMatrix2fv(this.addr,!1,pp),pi(i,r)}}function oy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(fi(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),pi(i,t)}else{if(fi(i,r))return;fp.set(r),e.uniformMatrix3fv(this.addr,!1,fp),pi(i,r)}}function ly(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(fi(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),pi(i,t)}else{if(fi(i,r))return;dp.set(r),e.uniformMatrix4fv(this.addr,!1,dp),pi(i,r)}}function cy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function uy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fi(i,t))return;e.uniform2iv(this.addr,t),pi(i,t)}}function hy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(fi(i,t))return;e.uniform3iv(this.addr,t),pi(i,t)}}function dy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fi(i,t))return;e.uniform4iv(this.addr,t),pi(i,t)}}function fy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function py(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fi(i,t))return;e.uniform2uiv(this.addr,t),pi(i,t)}}function my(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(fi(i,t))return;e.uniform3uiv(this.addr,t),pi(i,t)}}function gy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fi(i,t))return;e.uniform4uiv(this.addr,t),pi(i,t)}}function vy(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(cp.compareFunction=Fp,n=cp):n=ym,i.setTexture2D(t||n,a)}function xy(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Mm,a)}function _y(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Sm,a)}function yy(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||bm,a)}function by(e){switch(e){case 5126:return iy;case 35664:return ry;case 35665:return ay;case 35666:return ny;case 35674:return sy;case 35675:return oy;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return uy;case 35668:case 35672:return hy;case 35669:case 35673:return dy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return yy}}function My(e,t){e.uniform1fv(this.addr,t)}function Sy(e,t){let i=ls(t,this.size,2);e.uniform2fv(this.addr,i)}function wy(e,t){let i=ls(t,this.size,3);e.uniform3fv(this.addr,i)}function Ty(e,t){let i=ls(t,this.size,4);e.uniform4fv(this.addr,i)}function Ey(e,t){let i=ls(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Ay(e,t){let i=ls(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Ry(e,t){let i=ls(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Cy(e,t){e.uniform1iv(this.addr,t)}function Ly(e,t){e.uniform2iv(this.addr,t)}function Iy(e,t){e.uniform3iv(this.addr,t)}function Py(e,t){e.uniform4iv(this.addr,t)}function Dy(e,t){e.uniform1uiv(this.addr,t)}function Uy(e,t){e.uniform2uiv(this.addr,t)}function Ny(e,t){e.uniform3uiv(this.addr,t)}function ky(e,t){e.uniform4uiv(this.addr,t)}function Fy(e,t,i){let r=this.cache,a=t.length,n=zl(i,a);fi(r,n)||(e.uniform1iv(this.addr,n),pi(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||ym,n[s])}function Oy(e,t,i){let r=this.cache,a=t.length,n=zl(i,a);fi(r,n)||(e.uniform1iv(this.addr,n),pi(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Mm,n[s])}function zy(e,t,i){let r=this.cache,a=t.length,n=zl(i,a);fi(r,n)||(e.uniform1iv(this.addr,n),pi(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Sm,n[s])}function Hy(e,t,i){let r=this.cache,a=t.length,n=zl(i,a);fi(r,n)||(e.uniform1iv(this.addr,n),pi(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||bm,n[s])}function By(e){switch(e){case 5126:return My;case 35664:return Sy;case 35665:return wy;case 35666:return Ty;case 35674:return Ey;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Ly;case 35668:case 35672:return Iy;case 35669:case 35673:return Py;case 5125:return Dy;case 36294:return Uy;case 36295:return Ny;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return Hy}}var Vy=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=by(t.type)}},Gy=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=By(t.type)}},$y=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Du=/(\w+)(\])?(\[|\.)?/g;function mp(e,t){e.seq.push(t),e.map[t.id]=t}function Wy(e,t,i){let r=e.name,a=r.length;for(Du.lastIndex=0;;){let n=Du.exec(r),s=Du.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){mp(i,c===void 0?new Vy(o,e,t):new Gy(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new $y(o),mp(i,h)),i=h}}}var El=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);Wy(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function gp(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var jy=37297,qy=0;function Xy(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var vp=new ft;function Zy(e){Lt._getMatrix(vp,Lt.workingColorSpace,e);let t=`mat3( ${vp.elements.map(i=>i.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Rl:return[t,"LinearTransferOETF"];case Vt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function xp(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Xy(e.getShaderSource(t),s)}else return a}function Yy(e,t){let i=Zy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Ky(e,t){let i;switch(t){case k2:i="Linear";break;case F2:i="Reinhard";break;case O2:i="Cineon";break;case z2:i="ACESFilmic";break;case B2:i="AgX";break;case V2:i="Neutral";break;case H2:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var _l=new Y;function Jy(){Lt.getLuminanceCoefficients(_l);let e=_l.x.toFixed(4),t=_l.y.toFixed(4),i=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function eb(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function tb(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function to(e){return e!==""}function _p(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(e){return e.replace(ib,ab)}var rb=new Map;function ab(e,t){let i=xt[t];if(i===void 0){let r=rb.get(t);if(r!==void 0)i=xt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Th(i)}var nb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(e){return e.replace(nb,sb)}function sb(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Mp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function ob(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Ep?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ia&&(t="SHADOWMAP_TYPE_VSM"),t}function lb(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case is:case rs:t="ENVMAP_TYPE_CUBE";break;case Dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cb(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===rs&&(t="ENVMAP_MODE_REFRACTION"),t}function ub(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Ah:t="ENVMAP_BLENDING_MULTIPLY";break;case U2:t="ENVMAP_BLENDING_MIX";break;case N2:t="ENVMAP_BLENDING_ADD";break}return t}function hb(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function db(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=ob(i),c=lb(i),h=cb(i),p=ub(i),f=hb(i),_=Qy(i),m=eb(n),x=a.createProgram(),v,u,b=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(to).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(to).join(`
`),u.length>0&&(u+=`
`)):(v=[Mp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),u=[Mp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ua?"#define TONE_MAPPING":"",i.toneMapping!==Ua?xt.tonemapping_pars_fragment:"",i.toneMapping!==Ua?Ky("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Yy("linearToOutputTexel",i.outputColorSpace),Jy(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(to).join(`
`)),s=Th(s),s=_p(s,i),s=yp(s,i),o=Th(o),o=_p(o,i),o=yp(o,i),s=bp(s),o=bp(o),i.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,v=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",i.glslVersion===Af?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let d=b+v+s,y=b+u+o,S=gp(a,a.VERTEX_SHADER,d),M=gp(a,a.FRAGMENT_SHADER,y);a.attachShader(x,S),a.attachShader(x,M),i.index0AttributeName!==void 0?a.bindAttribLocation(x,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function w(C){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(x)||"",R=a.getShaderInfoLog(S)||"",I=a.getShaderInfoLog(M)||"",N=L.trim(),P=R.trim(),O=I.trim(),k=!0,H=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,x,S,M);else{let j=xp(a,S,"vertex"),$=xp(a,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+j+`
`+$)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(P===""||O==="")&&(H=!1);H&&(C.diagnostics={runnable:k,programLog:N,vertexShader:{log:P,prefix:v},fragmentShader:{log:O,prefix:u}})}a.deleteShader(S),a.deleteShader(M),A=new El(a,x),T=tb(a,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let E=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(x,jy)),E},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=qy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var fb=0,pb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new mb(e),t.set(e,i)),i}},mb=class{constructor(e){this.id=fb++,this.code=e,this.usedTimes=0}};function gb(e,t,i,r,a,n,s){let o=new jp,l=new pb,c=new Set,h=[],p=a.logarithmicDepthBuffer,f=a.vertexTextures,_=a.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function v(T,E,C,L,R){let I=L.fog,N=R.geometry,P=T.isMeshStandardMaterial?L.environment:null,O=(T.isMeshStandardMaterial?i:t).get(T.envMap||P),k=O&&O.mapping===Dl?O.image.height:null,H=m[T.type];T.precision!==null&&(_=a.getMaxPrecision(T.precision),_!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",_,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$=j!==void 0?j.length:0,ee=0;N.morphAttributes.position!==void 0&&(ee=1),N.morphAttributes.normal!==void 0&&(ee=2),N.morphAttributes.color!==void 0&&(ee=3);let se,ce,X,ne;if(H){let Ut=Pr[H];se=Ut.vertexShader,ce=Ut.fragmentShader}else se=T.vertexShader,ce=T.fragmentShader,l.update(T),X=l.getVertexShaderID(T),ne=l.getFragmentShaderID(T);let te=e.getRenderTarget(),ae=e.state.buffers.depth.getReversed(),q=R.isInstancedMesh===!0,re=R.isBatchedMesh===!0,me=!!T.map,F=!!T.matcap,Fe=!!O,Be=!!T.aoMap,Ve=!!T.lightMap,we=!!T.bumpMap,ge=!!T.normalMap,Ee=!!T.displacementMap,ze=!!T.emissiveMap,ht=!!T.metalnessMap,Mt=!!T.roughnessMap,mt=T.anisotropy>0,B=T.clearcoat>0,D=T.dispersion>0,K=T.iridescence>0,ue=T.sheen>0,pe=T.transmission>0,de=mt&&!!T.anisotropyMap,De=B&&!!T.clearcoatMap,ye=B&&!!T.clearcoatNormalMap,je=B&&!!T.clearcoatRoughnessMap,qe=K&&!!T.iridescenceMap,xe=K&&!!T.iridescenceThicknessMap,Te=ue&&!!T.sheenColorMap,at=ue&&!!T.sheenRoughnessMap,Ke=!!T.specularMap,Le=!!T.specularColorMap,gt=!!T.specularIntensityMap,G=pe&&!!T.transmissionMap,Ue=pe&&!!T.thicknessMap,Me=!!T.gradientMap,We=!!T.alphaMap,ve=T.alphaTest>0,fe=!!T.alphaHash,Ge=!!T.extensions,it=Ua;T.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(it=e.toneMapping);let ti={shaderID:H,shaderType:T.type,shaderName:T.name,vertexShader:se,fragmentShader:ce,defines:T.defines,customVertexShaderID:X,customFragmentShaderID:ne,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:_,batching:re,batchingColor:re&&R._colorsTexture!==null,instancing:q,instancingColor:q&&R.instanceColor!==null,instancingMorph:q&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:as,alphaToCoverage:!!T.alphaToCoverage,map:me,matcap:F,envMap:Fe,envMapMode:Fe&&O.mapping,envMapCubeUVHeight:k,aoMap:Be,lightMap:Ve,bumpMap:we,normalMap:ge,displacementMap:f&&Ee,emissiveMap:ze,normalMapObjectSpace:ge&&T.normalMapType===j2,normalMapTangentSpace:ge&&T.normalMapType===kp,metalnessMap:ht,roughnessMap:Mt,anisotropy:mt,anisotropyMap:de,clearcoat:B,clearcoatMap:De,clearcoatNormalMap:ye,clearcoatRoughnessMap:je,dispersion:D,iridescence:K,iridescenceMap:qe,iridescenceThicknessMap:xe,sheen:ue,sheenColorMap:Te,sheenRoughnessMap:at,specularMap:Ke,specularColorMap:Le,specularIntensityMap:gt,transmission:pe,transmissionMap:G,thicknessMap:Ue,gradientMap:Me,opaque:T.transparent===!1&&T.blending===Da&&T.alphaToCoverage===!1,alphaMap:We,alphaTest:ve,alphaHash:fe,combine:T.combine,mapUv:me&&x(T.map.channel),aoMapUv:Be&&x(T.aoMap.channel),lightMapUv:Ve&&x(T.lightMap.channel),bumpMapUv:we&&x(T.bumpMap.channel),normalMapUv:ge&&x(T.normalMap.channel),displacementMapUv:Ee&&x(T.displacementMap.channel),emissiveMapUv:ze&&x(T.emissiveMap.channel),metalnessMapUv:ht&&x(T.metalnessMap.channel),roughnessMapUv:Mt&&x(T.roughnessMap.channel),anisotropyMapUv:de&&x(T.anisotropyMap.channel),clearcoatMapUv:De&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ye&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:je&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:at&&x(T.sheenRoughnessMap.channel),specularMapUv:Ke&&x(T.specularMap.channel),specularColorMapUv:Le&&x(T.specularColorMap.channel),specularIntensityMapUv:gt&&x(T.specularIntensityMap.channel),transmissionMapUv:G&&x(T.transmissionMap.channel),thicknessMapUv:Ue&&x(T.thicknessMap.channel),alphaMapUv:We&&x(T.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ge||mt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(me||We),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ae,skinning:R.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ee,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:me&&T.map.isVideoTexture===!0&&Lt.getTransfer(T.map.colorSpace)===Vt,decodeVideoTextureEmissive:ze&&T.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(T.emissiveMap.colorSpace)===Vt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Qt,flipSided:T.side===Di,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ge&&T.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&T.extensions.multiDraw===!0||re)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ti.vertexUv1s=c.has(1),ti.vertexUv2s=c.has(2),ti.vertexUv3s=c.has(3),c.clear(),ti}function u(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)E.push(C),E.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(b(E,T),d(E,T),E.push(e.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function b(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function d(T,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let E=m[T.type],C;if(E){let L=Pr[E];C=bv.clone(L.uniforms)}else C=T.uniforms;return C}function S(T,E){let C;for(let L=0,R=h.length;L<R;L++){let I=h[L];if(I.cacheKey===E){C=I,++C.usedTimes;break}}return C===void 0&&(C=new db(e,E,T,n),h.push(C)),C}function M(T){if(--T.usedTimes===0){let E=h.indexOf(T);h[E]=h[h.length-1],h.pop(),T.destroy()}}function w(T){l.remove(T)}function A(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:A}}function vb(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function xb(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Sp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function wp(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(p,f,_,m,x,v){let u=e[t];return u===void 0?(u={id:p.id,object:p,geometry:f,material:_,groupOrder:m,renderOrder:p.renderOrder,z:x,group:v},e[t]=u):(u.id=p.id,u.object=p,u.geometry=f,u.material=_,u.groupOrder=m,u.renderOrder=p.renderOrder,u.z=x,u.group=v),t++,u}function o(p,f,_,m,x,v){let u=s(p,f,_,m,x,v);_.transmission>0?r.push(u):_.transparent===!0?a.push(u):i.push(u)}function l(p,f,_,m,x,v){let u=s(p,f,_,m,x,v);_.transmission>0?r.unshift(u):_.transparent===!0?a.unshift(u):i.unshift(u)}function c(p,f){i.length>1&&i.sort(p||xb),r.length>1&&r.sort(f||Sp),a.length>1&&a.sort(f||Sp)}function h(){for(let p=t,f=e.length;p<f;p++){let _=e[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:h,sort:c}}function _b(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new wp,e.set(r,[s])):a>=n.length?(s=new wp,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function yb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new Y,color:new Ye};break;case"SpotLight":i={position:new Y,direction:new Y,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Y,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Y,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":i={color:new Ye,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return e[t.id]=i,i}}}function bb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Mb=0;function Sb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function wb(e){let t=new yb,i=bb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new Y);let a=new Y,n=new Ot,s=new Ot;function o(c){let h=0,p=0,f=0;for(let T=0;T<9;T++)r.probe[T].set(0,0,0);let _=0,m=0,x=0,v=0,u=0,b=0,d=0,y=0,S=0,M=0,w=0;c.sort(Sb);for(let T=0,E=c.length;T<E;T++){let C=c[T],L=C.color,R=C.intensity,I=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*R,p+=L.g*R,f+=L.b*R;else if(C.isLightProbe){for(let P=0;P<9;P++)r.probe[P].addScaledVector(C.sh.coefficients[P],R);w++}else if(C.isDirectionalLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,k=i.get(C);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,r.directionalShadow[_]=k,r.directionalShadowMap[_]=N,r.directionalShadowMatrix[_]=C.shadow.matrix,b++}r.directional[_]=P,_++}else if(C.isSpotLight){let P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(L).multiplyScalar(R),P.distance=I,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,r.spot[x]=P;let O=C.shadow;if(C.map&&(r.spotLightMap[S]=C.map,S++,O.updateMatrices(C),C.castShadow&&M++),r.spotLightMatrix[x]=O.matrix,C.castShadow){let k=i.get(C);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,r.spotShadow[x]=k,r.spotShadowMap[x]=N,y++}x++}else if(C.isRectAreaLight){let P=t.get(C);P.color.copy(L).multiplyScalar(R),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),r.rectArea[v]=P,v++}else if(C.isPointLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){let O=C.shadow,k=i.get(C);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,r.pointShadow[m]=k,r.pointShadowMap[m]=N,r.pointShadowMatrix[m]=C.shadow.matrix,d++}r.point[m]=P,m++}else if(C.isHemisphereLight){let P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(R),P.groundColor.copy(C.groundColor).multiplyScalar(R),r.hemi[u]=P,u++}}v>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=p,r.ambient[2]=f;let A=r.hash;(A.directionalLength!==_||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==v||A.hemiLength!==u||A.numDirectionalShadows!==b||A.numPointShadows!==d||A.numSpotShadows!==y||A.numSpotMaps!==S||A.numLightProbes!==w)&&(r.directional.length=_,r.spot.length=x,r.rectArea.length=v,r.point.length=m,r.hemi.length=u,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=d,r.pointShadowMap.length=d,r.spotShadow.length=y,r.spotShadowMap.length=y,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=d,r.spotLightMatrix.length=y+S-M,r.spotLightMap.length=S,r.numSpotLightShadowsWithMaps=M,r.numLightProbes=w,A.directionalLength=_,A.pointLength=m,A.spotLength=x,A.rectAreaLength=v,A.hemiLength=u,A.numDirectionalShadows=b,A.numPointShadows=d,A.numSpotShadows=y,A.numSpotMaps=S,A.numLightProbes=w,r.version=Mb++)}function l(c,h){let p=0,f=0,_=0,m=0,x=0,v=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let d=c[u];if(d.isDirectionalLight){let y=r.directional[p];y.direction.setFromMatrixPosition(d.matrixWorld),a.setFromMatrixPosition(d.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(v),p++}else if(d.isSpotLight){let y=r.spot[_];y.position.setFromMatrixPosition(d.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(d.matrixWorld),a.setFromMatrixPosition(d.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(v),_++}else if(d.isRectAreaLight){let y=r.rectArea[m];y.position.setFromMatrixPosition(d.matrixWorld),y.position.applyMatrix4(v),s.identity(),n.copy(d.matrixWorld),n.premultiply(v),s.extractRotation(n),y.halfWidth.set(d.width*.5,0,0),y.halfHeight.set(0,d.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),m++}else if(d.isPointLight){let y=r.point[f];y.position.setFromMatrixPosition(d.matrixWorld),y.position.applyMatrix4(v),f++}else if(d.isHemisphereLight){let y=r.hemi[x];y.direction.setFromMatrixPosition(d.matrixWorld),y.direction.transformDirection(v),x++}}}return{setup:o,setupView:l,state:r}}function Tp(e){let t=new wb(e),i=[],r=[];function a(h){c.camera=h,i.length=0,r.length=0}function n(h){i.push(h)}function s(h){r.push(h)}function o(){t.setup(i)}function l(h){t.setupView(i,h)}let c={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function Tb(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Tp(e),t.set(a,[o])):n>=s.length?(o=new Tp(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var Eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ab=`uniform sampler2D shadow_pass;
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
}`;function Rb(e,t,i){let r=new co,a=new lt,n=new lt,s=new kt,o=new Dv({depthPacking:W2}),l=new Uv,c={},h=i.maxTextureSize,p={[ka]:Di,[Di]:ka,[Qt]:Qt},f=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Eb,fragmentShader:Ab}),_=f.clone();_.defines.HORIZONTAL_PASS=1;let m=new ai;m.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ep;let u=this.type;this.render=function(M,w,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;let T=e.getRenderTarget(),E=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),L=e.state;L.setBlending(Pa),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=u!==ia&&this.type===ia,I=u===ia&&this.type!==ia;for(let N=0,P=M.length;N<P;N++){let O=M[N],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;a.copy(k.mapSize);let H=k.getFrameExtents();if(a.multiply(H),n.copy(k.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/H.x),a.x=n.x*H.x,k.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/H.y),a.y=n.y*H.y,k.mapSize.y=n.y)),k.map===null||R===!0||I===!0){let $=this.type!==ia?{minFilter:ir,magFilter:ir}:{};k.map!==null&&k.map.dispose(),k.map=new sa(a.x,a.y,$),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}e.setRenderTarget(k.map),e.clear();let j=k.getViewportCount();for(let $=0;$<j;$++){let ee=k.getViewport($);s.set(n.x*ee.x,n.y*ee.y,n.x*ee.z,n.y*ee.w),L.viewport(s),k.updateMatrices(O,$),r=k.getFrustum(),y(w,A,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===ia&&b(k,A),k.needsUpdate=!1}u=this.type,v.needsUpdate=!1,e.setRenderTarget(T,E,C)};function b(M,w){let A=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,_.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,_.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new sa(a.x,a.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(w,null,A,f,x,null),_.uniforms.shadow_pass.value=M.mapPass.texture,_.uniforms.resolution.value=M.mapSize,_.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(w,null,A,_,x,null)}function d(M,w,A,T){let E=null,C=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)E=C;else if(E=A.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let L=E.uuid,R=w.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let N=I[R];N===void 0&&(N=E.clone(),I[R]=N,w.addEventListener("dispose",S)),E=N}if(E.visible=w.visible,E.wireframe=w.wireframe,T===ia?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:p[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=e.properties.get(E);L.light=A}return E}function y(M,w,A,T,E){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===ia)&&(!M.frustumCulled||r.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let L=t.update(M),R=M.material;if(Array.isArray(R)){let I=L.groups;for(let N=0,P=I.length;N<P;N++){let O=I[N],k=R[O.materialIndex];if(k&&k.visible){let H=d(M,k,T,E);M.onBeforeShadow(e,M,w,A,L,H,O),e.renderBufferDirect(A,null,L,H,M,O),M.onAfterShadow(e,M,w,A,L,H,O)}}}else if(R.visible){let I=d(M,R,T,E);M.onBeforeShadow(e,M,w,A,L,I,null),e.renderBufferDirect(A,null,L,I,M,null),M.onAfterShadow(e,M,w,A,L,I,null)}}let C=M.children;for(let L=0,R=C.length;L<R;L++)y(C[L],w,A,T,E)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let A=c[w],T=M.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}var Cb={[ku]:Fu,[Ou]:Bu,[zu]:Vu,[ts]:Hu,[Fu]:ku,[Bu]:Ou,[Vu]:zu,[Hu]:ts};function Lb(e,t){function i(){let G=!1,Ue=new kt,Me=null,We=new kt(0,0,0,0);return{setMask:function(ve){Me!==ve&&!G&&(e.colorMask(ve,ve,ve,ve),Me=ve)},setLocked:function(ve){G=ve},setClear:function(ve,fe,Ge,it,ti){ti===!0&&(ve*=it,fe*=it,Ge*=it),Ue.set(ve,fe,Ge,it),We.equals(Ue)===!1&&(e.clearColor(ve,fe,Ge,it),We.copy(Ue))},reset:function(){G=!1,Me=null,We.set(-1,0,0,0)}}}function r(){let G=!1,Ue=!1,Me=null,We=null,ve=null;return{setReversed:function(fe){if(Ue!==fe){let Ge=t.get("EXT_clip_control");fe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Ue=fe;let it=ve;ve=null,this.setClear(it)}},getReversed:function(){return Ue},setTest:function(fe){fe?te(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(fe){Me!==fe&&!G&&(e.depthMask(fe),Me=fe)},setFunc:function(fe){if(Ue&&(fe=Cb[fe]),We!==fe){switch(fe){case ku:e.depthFunc(e.NEVER);break;case Fu:e.depthFunc(e.ALWAYS);break;case Ou:e.depthFunc(e.LESS);break;case ts:e.depthFunc(e.LEQUAL);break;case zu:e.depthFunc(e.EQUAL);break;case Hu:e.depthFunc(e.GEQUAL);break;case Bu:e.depthFunc(e.GREATER);break;case Vu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}We=fe}},setLocked:function(fe){G=fe},setClear:function(fe){ve!==fe&&(Ue&&(fe=1-fe),e.clearDepth(fe),ve=fe)},reset:function(){G=!1,Me=null,We=null,ve=null,Ue=!1}}}function a(){let G=!1,Ue=null,Me=null,We=null,ve=null,fe=null,Ge=null,it=null,ti=null;return{setTest:function(Ut){G||(Ut?te(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(Ut){Ue!==Ut&&!G&&(e.stencilMask(Ut),Ue=Ut)},setFunc:function(Ut,cr,Ki){(Me!==Ut||We!==cr||ve!==Ki)&&(e.stencilFunc(Ut,cr,Ki),Me=Ut,We=cr,ve=Ki)},setOp:function(Ut,cr,Ki){(fe!==Ut||Ge!==cr||it!==Ki)&&(e.stencilOp(Ut,cr,Ki),fe=Ut,Ge=cr,it=Ki)},setLocked:function(Ut){G=Ut},setClear:function(Ut){ti!==Ut&&(e.clearStencil(Ut),ti=Ut)},reset:function(){G=!1,Ue=null,Me=null,We=null,ve=null,fe=null,Ge=null,it=null,ti=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,c=new WeakMap,h={},p={},f=new WeakMap,_=[],m=null,x=!1,v=null,u=null,b=null,d=null,y=null,S=null,M=null,w=new Ye(0,0,0),A=0,T=!1,E=null,C=null,L=null,R=null,I=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),P=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),P=O>=2);let H=null,j={},$=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),se=new kt().fromArray($),ce=new kt().fromArray(ee);function X(G,Ue,Me,We){let ve=new Uint8Array(4),fe=e.createTexture();e.bindTexture(G,fe),e.texParameteri(G,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(G,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ge=0;Ge<Me;Ge++)G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY?e.texImage3D(Ue,0,e.RGBA,1,1,We,0,e.RGBA,e.UNSIGNED_BYTE,ve):e.texImage2D(Ue+Ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return fe}let ne={};ne[e.TEXTURE_2D]=X(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=X(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=X(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=X(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),te(e.DEPTH_TEST),s.setFunc(ts),we(!1),ge(yf),te(e.CULL_FACE),Be(Pa);function te(G){h[G]!==!0&&(e.enable(G),h[G]=!0)}function ae(G){h[G]!==!1&&(e.disable(G),h[G]=!1)}function q(G,Ue){return p[G]!==Ue?(e.bindFramebuffer(G,Ue),p[G]=Ue,G===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=Ue),G===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=Ue),!0):!1}function re(G,Ue){let Me=_,We=!1;if(G){Me=f.get(Ue),Me===void 0&&(Me=[],f.set(Ue,Me));let ve=G.textures;if(Me.length!==ve.length||Me[0]!==e.COLOR_ATTACHMENT0){for(let fe=0,Ge=ve.length;fe<Ge;fe++)Me[fe]=e.COLOR_ATTACHMENT0+fe;Me.length=ve.length,We=!0}}else Me[0]!==e.BACK&&(Me[0]=e.BACK,We=!0);We&&e.drawBuffers(Me)}function me(G){return m!==G?(e.useProgram(G),m=G,!0):!1}let F={[on]:e.FUNC_ADD,[v2]:e.FUNC_SUBTRACT,[x2]:e.FUNC_REVERSE_SUBTRACT};F[_2]=e.MIN,F[y2]=e.MAX;let Fe={[b2]:e.ZERO,[M2]:e.ONE,[S2]:e.SRC_COLOR,[Uu]:e.SRC_ALPHA,[C2]:e.SRC_ALPHA_SATURATE,[A2]:e.DST_COLOR,[T2]:e.DST_ALPHA,[w2]:e.ONE_MINUS_SRC_COLOR,[Nu]:e.ONE_MINUS_SRC_ALPHA,[R2]:e.ONE_MINUS_DST_COLOR,[E2]:e.ONE_MINUS_DST_ALPHA,[L2]:e.CONSTANT_COLOR,[I2]:e.ONE_MINUS_CONSTANT_COLOR,[P2]:e.CONSTANT_ALPHA,[D2]:e.ONE_MINUS_CONSTANT_ALPHA};function Be(G,Ue,Me,We,ve,fe,Ge,it,ti,Ut){if(G===Pa){x===!0&&(ae(e.BLEND),x=!1);return}if(x===!1&&(te(e.BLEND),x=!0),G!==g2){if(G!==v||Ut!==T){if((u!==on||y!==on)&&(e.blendEquation(e.FUNC_ADD),u=on,y=on),Ut)switch(G){case Da:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Zi:e.blendFunc(e.ONE,e.ONE);break;case bf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Mf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Da:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Zi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case bf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,d=null,S=null,M=null,w.set(0,0,0),A=0,v=G,T=Ut}return}ve=ve||Ue,fe=fe||Me,Ge=Ge||We,(Ue!==u||ve!==y)&&(e.blendEquationSeparate(F[Ue],F[ve]),u=Ue,y=ve),(Me!==b||We!==d||fe!==S||Ge!==M)&&(e.blendFuncSeparate(Fe[Me],Fe[We],Fe[fe],Fe[Ge]),b=Me,d=We,S=fe,M=Ge),(it.equals(w)===!1||ti!==A)&&(e.blendColor(it.r,it.g,it.b,ti),w.copy(it),A=ti),v=G,T=!1}function Ve(G,Ue){G.side===Qt?ae(e.CULL_FACE):te(e.CULL_FACE);let Me=G.side===Di;Ue&&(Me=!Me),we(Me),G.blending===Da&&G.transparent===!1?Be(Pa):Be(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),n.setMask(G.colorWrite);let We=G.stencilWrite;o.setTest(We),We&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ze(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(G){E!==G&&(G?e.frontFace(e.CW):e.frontFace(e.CCW),E=G)}function ge(G){G!==p2?(te(e.CULL_FACE),G!==C&&(G===yf?e.cullFace(e.BACK):G===m2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ae(e.CULL_FACE),C=G}function Ee(G){G!==L&&(P&&e.lineWidth(G),L=G)}function ze(G,Ue,Me){G?(te(e.POLYGON_OFFSET_FILL),(R!==Ue||I!==Me)&&(e.polygonOffset(Ue,Me),R=Ue,I=Me)):ae(e.POLYGON_OFFSET_FILL)}function ht(G){G?te(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function Mt(G){G===void 0&&(G=e.TEXTURE0+N-1),H!==G&&(e.activeTexture(G),H=G)}function mt(G,Ue,Me){Me===void 0&&(H===null?Me=e.TEXTURE0+N-1:Me=H);let We=j[Me];We===void 0&&(We={type:void 0,texture:void 0},j[Me]=We),(We.type!==G||We.texture!==Ue)&&(H!==Me&&(e.activeTexture(Me),H=Me),e.bindTexture(G,Ue||ne[G]),We.type=G,We.texture=Ue)}function B(){let G=j[H];G!==void 0&&G.type!==void 0&&(e.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function D(){try{e.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{e.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{e.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{e.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{e.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{e.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function je(){try{e.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{e.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{e.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(G){se.equals(G)===!1&&(e.scissor(G.x,G.y,G.z,G.w),se.copy(G))}function at(G){ce.equals(G)===!1&&(e.viewport(G.x,G.y,G.z,G.w),ce.copy(G))}function Ke(G,Ue){let Me=c.get(Ue);Me===void 0&&(Me=new WeakMap,c.set(Ue,Me));let We=Me.get(G);We===void 0&&(We=e.getUniformBlockIndex(Ue,G.name),Me.set(G,We))}function Le(G,Ue){let Me=c.get(Ue).get(G);l.get(Ue)!==Me&&(e.uniformBlockBinding(Ue,Me,G.__bindingPointIndex),l.set(Ue,Me))}function gt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},H=null,j={},p={},f=new WeakMap,_=[],m=null,x=!1,v=null,u=null,b=null,d=null,y=null,S=null,M=null,w=new Ye(0,0,0),A=0,T=!1,E=null,C=null,L=null,R=null,I=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:te,disable:ae,bindFramebuffer:q,drawBuffers:re,useProgram:me,setBlending:Be,setMaterial:Ve,setFlipSided:we,setCullFace:ge,setLineWidth:Ee,setPolygonOffset:ze,setScissorTest:ht,activeTexture:Mt,bindTexture:mt,unbindTexture:B,compressedTexImage2D:D,compressedTexImage3D:K,texImage2D:qe,texImage3D:xe,updateUBOMapping:Ke,uniformBlockBinding:Le,texStorage2D:ye,texStorage3D:je,texSubImage2D:ue,texSubImage3D:pe,compressedTexSubImage2D:de,compressedTexSubImage3D:De,scissor:Te,viewport:at,reset:gt}}function Ib(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,p,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,D){return _?new OffscreenCanvas(B,D):Ll("canvas")}function x(B,D,K){let ue=1,pe=mt(B);if((pe.width>K||pe.height>K)&&(ue=K/Math.max(pe.width,pe.height)),ue<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let de=Math.floor(ue*pe.width),De=Math.floor(ue*pe.height);p===void 0&&(p=m(de,De));let ye=D?m(de,De):p;return ye.width=de,ye.height=De,ye.getContext("2d").drawImage(B,0,0,de,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+de+"x"+De+")."),ye}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),B;return B}function v(B){return B.generateMipmaps}function u(B){e.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?e.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function d(B,D,K,ue,pe=!1){if(B!==null){if(e[B]!==void 0)return e[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let de=D;if(D===e.RED&&(K===e.FLOAT&&(de=e.R32F),K===e.HALF_FLOAT&&(de=e.R16F),K===e.UNSIGNED_BYTE&&(de=e.R8)),D===e.RED_INTEGER&&(K===e.UNSIGNED_BYTE&&(de=e.R8UI),K===e.UNSIGNED_SHORT&&(de=e.R16UI),K===e.UNSIGNED_INT&&(de=e.R32UI),K===e.BYTE&&(de=e.R8I),K===e.SHORT&&(de=e.R16I),K===e.INT&&(de=e.R32I)),D===e.RG&&(K===e.FLOAT&&(de=e.RG32F),K===e.HALF_FLOAT&&(de=e.RG16F),K===e.UNSIGNED_BYTE&&(de=e.RG8)),D===e.RG_INTEGER&&(K===e.UNSIGNED_BYTE&&(de=e.RG8UI),K===e.UNSIGNED_SHORT&&(de=e.RG16UI),K===e.UNSIGNED_INT&&(de=e.RG32UI),K===e.BYTE&&(de=e.RG8I),K===e.SHORT&&(de=e.RG16I),K===e.INT&&(de=e.RG32I)),D===e.RGB_INTEGER&&(K===e.UNSIGNED_BYTE&&(de=e.RGB8UI),K===e.UNSIGNED_SHORT&&(de=e.RGB16UI),K===e.UNSIGNED_INT&&(de=e.RGB32UI),K===e.BYTE&&(de=e.RGB8I),K===e.SHORT&&(de=e.RGB16I),K===e.INT&&(de=e.RGB32I)),D===e.RGBA_INTEGER&&(K===e.UNSIGNED_BYTE&&(de=e.RGBA8UI),K===e.UNSIGNED_SHORT&&(de=e.RGBA16UI),K===e.UNSIGNED_INT&&(de=e.RGBA32UI),K===e.BYTE&&(de=e.RGBA8I),K===e.SHORT&&(de=e.RGBA16I),K===e.INT&&(de=e.RGBA32I)),D===e.RGB&&(K===e.UNSIGNED_INT_5_9_9_9_REV&&(de=e.RGB9_E5),K===e.UNSIGNED_INT_10F_11F_11F_REV&&(de=e.R11F_G11F_B10F)),D===e.RGBA){let De=pe?Rl:Lt.getTransfer(ue);K===e.FLOAT&&(de=e.RGBA32F),K===e.HALF_FLOAT&&(de=e.RGBA16F),K===e.UNSIGNED_BYTE&&(de=De===Vt?e.SRGB8_ALPHA8:e.RGBA8),K===e.UNSIGNED_SHORT_4_4_4_4&&(de=e.RGBA4),K===e.UNSIGNED_SHORT_5_5_5_1&&(de=e.RGB5_A1)}return(de===e.R16F||de===e.R32F||de===e.RG16F||de===e.RG32F||de===e.RGBA16F||de===e.RGBA32F)&&t.get("EXT_color_buffer_float"),de}function y(B,D){let K;return B?D===null||D===na||D===ro?K=e.DEPTH24_STENCIL8:D===ra?K=e.DEPTH32F_STENCIL8:D===io&&(K=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===na||D===ro?K=e.DEPTH_COMPONENT24:D===ra?K=e.DEPTH_COMPONENT32F:D===io&&(K=e.DEPTH_COMPONENT16),K}function S(B,D){return v(B)===!0||B.isFramebufferTexture&&B.minFilter!==ir&&B.minFilter!==dr?Math.log2(Math.max(D.width,D.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?D.mipmaps.length:1}function M(B){let D=B.target;D.removeEventListener("dispose",M),A(D),D.isVideoTexture&&h.delete(D)}function w(B){let D=B.target;D.removeEventListener("dispose",w),E(D)}function A(B){let D=r.get(B);if(D.__webglInit===void 0)return;let K=B.source,ue=f.get(K);if(ue){let pe=ue[D.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&T(B),Object.keys(ue).length===0&&f.delete(K)}r.remove(B)}function T(B){let D=r.get(B);e.deleteTexture(D.__webglTexture);let K=B.source,ue=f.get(K);delete ue[D.__cacheKey],s.memory.textures--}function E(B){let D=r.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),r.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(D.__webglFramebuffer[ue]))for(let pe=0;pe<D.__webglFramebuffer[ue].length;pe++)e.deleteFramebuffer(D.__webglFramebuffer[ue][pe]);else e.deleteFramebuffer(D.__webglFramebuffer[ue]);D.__webglDepthbuffer&&e.deleteRenderbuffer(D.__webglDepthbuffer[ue])}else{if(Array.isArray(D.__webglFramebuffer))for(let ue=0;ue<D.__webglFramebuffer.length;ue++)e.deleteFramebuffer(D.__webglFramebuffer[ue]);else e.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&e.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&e.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ue=0;ue<D.__webglColorRenderbuffer.length;ue++)D.__webglColorRenderbuffer[ue]&&e.deleteRenderbuffer(D.__webglColorRenderbuffer[ue]);D.__webglDepthRenderbuffer&&e.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let K=B.textures;for(let ue=0,pe=K.length;ue<pe;ue++){let de=r.get(K[ue]);de.__webglTexture&&(e.deleteTexture(de.__webglTexture),s.memory.textures--),r.remove(K[ue])}r.remove(B)}let C=0;function L(){C=0}function R(){let B=C;return B>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+a.maxTextures),C+=1,B}function I(B){let D=[];return D.push(B.wrapS),D.push(B.wrapT),D.push(B.wrapR||0),D.push(B.magFilter),D.push(B.minFilter),D.push(B.anisotropy),D.push(B.internalFormat),D.push(B.format),D.push(B.type),D.push(B.generateMipmaps),D.push(B.premultiplyAlpha),D.push(B.flipY),D.push(B.unpackAlignment),D.push(B.colorSpace),D.join()}function N(B,D){let K=r.get(B);if(B.isVideoTexture&&ht(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&K.__version!==B.version){let ue=B.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(K,B,D);return}}else B.isExternalTexture&&(K.__webglTexture=B.sourceTexture?B.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,K.__webglTexture,e.TEXTURE0+D)}function P(B,D){let K=r.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){ne(K,B,D);return}i.bindTexture(e.TEXTURE_2D_ARRAY,K.__webglTexture,e.TEXTURE0+D)}function O(B,D){let K=r.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){ne(K,B,D);return}i.bindTexture(e.TEXTURE_3D,K.__webglTexture,e.TEXTURE0+D)}function k(B,D){let K=r.get(B);if(B.version>0&&K.__version!==B.version){te(K,B,D);return}i.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture,e.TEXTURE0+D)}let H={[Wu]:e.REPEAT,[cn]:e.CLAMP_TO_EDGE,[ju]:e.MIRRORED_REPEAT},j={[ir]:e.NEAREST,[G2]:e.NEAREST_MIPMAP_NEAREST,[qo]:e.NEAREST_MIPMAP_LINEAR,[dr]:e.LINEAR,[Jc]:e.LINEAR_MIPMAP_NEAREST,[un]:e.LINEAR_MIPMAP_LINEAR},$={[q2]:e.NEVER,[Q2]:e.ALWAYS,[X2]:e.LESS,[Fp]:e.LEQUAL,[Z2]:e.EQUAL,[J2]:e.GEQUAL,[Y2]:e.GREATER,[K2]:e.NOTEQUAL};function ee(B,D){if(D.type===ra&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===dr||D.magFilter===Jc||D.magFilter===qo||D.magFilter===un||D.minFilter===dr||D.minFilter===Jc||D.minFilter===qo||D.minFilter===un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(B,e.TEXTURE_WRAP_S,H[D.wrapS]),e.texParameteri(B,e.TEXTURE_WRAP_T,H[D.wrapT]),(B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY)&&e.texParameteri(B,e.TEXTURE_WRAP_R,H[D.wrapR]),e.texParameteri(B,e.TEXTURE_MAG_FILTER,j[D.magFilter]),e.texParameteri(B,e.TEXTURE_MIN_FILTER,j[D.minFilter]),D.compareFunction&&(e.texParameteri(B,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(B,e.TEXTURE_COMPARE_FUNC,$[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===ir||D.minFilter!==qo&&D.minFilter!==un||D.type===ra&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||r.get(D).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");e.texParameterf(B,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,a.getMaxAnisotropy())),r.get(D).__currentAnisotropy=D.anisotropy}}}function se(B,D){let K=!1;B.__webglInit===void 0&&(B.__webglInit=!0,D.addEventListener("dispose",M));let ue=D.source,pe=f.get(ue);pe===void 0&&(pe={},f.set(ue,pe));let de=I(D);if(de!==B.__cacheKey){pe[de]===void 0&&(pe[de]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,K=!0),pe[de].usedTimes++;let De=pe[B.__cacheKey];De!==void 0&&(pe[B.__cacheKey].usedTimes--,De.usedTimes===0&&T(D)),B.__cacheKey=de,B.__webglTexture=pe[de].texture}return K}function ce(B,D,K){return Math.floor(Math.floor(B/K)/D)}function X(B,D,K,ue){let pe=B.updateRanges;if(pe.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,D.width,D.height,K,ue,D.data);else{pe.sort((qe,xe)=>qe.start-xe.start);let de=0;for(let qe=1;qe<pe.length;qe++){let xe=pe[de],Te=pe[qe],at=xe.start+xe.count,Ke=ce(Te.start,D.width,4),Le=ce(xe.start,D.width,4);Te.start<=at+1&&Ke===Le&&ce(Te.start+Te.count-1,D.width,4)===Ke?xe.count=Math.max(xe.count,Te.start+Te.count-xe.start):(++de,pe[de]=Te)}pe.length=de+1;let De=e.getParameter(e.UNPACK_ROW_LENGTH),ye=e.getParameter(e.UNPACK_SKIP_PIXELS),je=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,D.width);for(let qe=0,xe=pe.length;qe<xe;qe++){let Te=pe[qe],at=Math.floor(Te.start/4),Ke=Math.ceil(Te.count/4),Le=at%D.width,gt=Math.floor(at/D.width),G=Ke;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(e.UNPACK_SKIP_ROWS,gt),i.texSubImage2D(e.TEXTURE_2D,0,Le,gt,G,1,K,ue,D.data)}B.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,De),e.pixelStorei(e.UNPACK_SKIP_PIXELS,ye),e.pixelStorei(e.UNPACK_SKIP_ROWS,je)}}function ne(B,D,K){let ue=e.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ue=e.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ue=e.TEXTURE_3D);let pe=se(B,D),de=D.source;i.bindTexture(ue,B.__webglTexture,e.TEXTURE0+K);let De=r.get(de);if(de.version!==De.__version||pe===!0){i.activeTexture(e.TEXTURE0+K);let ye=Lt.getPrimaries(Lt.workingColorSpace),je=D.colorSpace===Ia?null:Lt.getPrimaries(D.colorSpace),qe=D.colorSpace===Ia||ye===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let xe=x(D.image,!1,a.maxTextureSize);xe=Mt(D,xe);let Te=n.convert(D.format,D.colorSpace),at=n.convert(D.type),Ke=d(D.internalFormat,Te,at,D.colorSpace,D.isVideoTexture);ee(ue,D);let Le,gt=D.mipmaps,G=D.isVideoTexture!==!0,Ue=De.__version===void 0||pe===!0,Me=de.dataReady,We=S(D,xe);if(D.isDepthTexture)Ke=y(D.format===no,D.type),Ue&&(G?i.texStorage2D(e.TEXTURE_2D,1,Ke,xe.width,xe.height):i.texImage2D(e.TEXTURE_2D,0,Ke,xe.width,xe.height,0,Te,at,null));else if(D.isDataTexture)if(gt.length>0){G&&Ue&&i.texStorage2D(e.TEXTURE_2D,We,Ke,gt[0].width,gt[0].height);for(let ve=0,fe=gt.length;ve<fe;ve++)Le=gt[ve],G?Me&&i.texSubImage2D(e.TEXTURE_2D,ve,0,0,Le.width,Le.height,Te,at,Le.data):i.texImage2D(e.TEXTURE_2D,ve,Ke,Le.width,Le.height,0,Te,at,Le.data);D.generateMipmaps=!1}else G?(Ue&&i.texStorage2D(e.TEXTURE_2D,We,Ke,xe.width,xe.height),Me&&X(D,xe,Te,at)):i.texImage2D(e.TEXTURE_2D,0,Ke,xe.width,xe.height,0,Te,at,xe.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){G&&Ue&&i.texStorage3D(e.TEXTURE_2D_ARRAY,We,Ke,gt[0].width,gt[0].height,xe.depth);for(let ve=0,fe=gt.length;ve<fe;ve++)if(Le=gt[ve],D.format!==Sr)if(Te!==null)if(G){if(Me)if(D.layerUpdates.size>0){let Ge=tp(Le.width,Le.height,D.format,D.type);for(let it of D.layerUpdates){let ti=Le.data.subarray(it*Ge/Le.data.BYTES_PER_ELEMENT,(it+1)*Ge/Le.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ve,0,0,it,Le.width,Le.height,1,Te,ti)}D.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ve,0,0,0,Le.width,Le.height,xe.depth,Te,Le.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ve,Ke,Le.width,Le.height,xe.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Me&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ve,0,0,0,Le.width,Le.height,xe.depth,Te,at,Le.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ve,Ke,Le.width,Le.height,xe.depth,0,Te,at,Le.data)}else{G&&Ue&&i.texStorage2D(e.TEXTURE_2D,We,Ke,gt[0].width,gt[0].height);for(let ve=0,fe=gt.length;ve<fe;ve++)Le=gt[ve],D.format!==Sr?Te!==null?G?Me&&i.compressedTexSubImage2D(e.TEXTURE_2D,ve,0,0,Le.width,Le.height,Te,Le.data):i.compressedTexImage2D(e.TEXTURE_2D,ve,Ke,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Me&&i.texSubImage2D(e.TEXTURE_2D,ve,0,0,Le.width,Le.height,Te,at,Le.data):i.texImage2D(e.TEXTURE_2D,ve,Ke,Le.width,Le.height,0,Te,at,Le.data)}else if(D.isDataArrayTexture)if(G){if(Ue&&i.texStorage3D(e.TEXTURE_2D_ARRAY,We,Ke,xe.width,xe.height,xe.depth),Me)if(D.layerUpdates.size>0){let ve=tp(xe.width,xe.height,D.format,D.type);for(let fe of D.layerUpdates){let Ge=xe.data.subarray(fe*ve/xe.data.BYTES_PER_ELEMENT,(fe+1)*ve/xe.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,fe,xe.width,xe.height,1,Te,at,Ge)}D.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Te,at,xe.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ke,xe.width,xe.height,xe.depth,0,Te,at,xe.data);else if(D.isData3DTexture)G?(Ue&&i.texStorage3D(e.TEXTURE_3D,We,Ke,xe.width,xe.height,xe.depth),Me&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Te,at,xe.data)):i.texImage3D(e.TEXTURE_3D,0,Ke,xe.width,xe.height,xe.depth,0,Te,at,xe.data);else if(D.isFramebufferTexture){if(Ue)if(G)i.texStorage2D(e.TEXTURE_2D,We,Ke,xe.width,xe.height);else{let ve=xe.width,fe=xe.height;for(let Ge=0;Ge<We;Ge++)i.texImage2D(e.TEXTURE_2D,Ge,Ke,ve,fe,0,Te,at,null),ve>>=1,fe>>=1}}else if(gt.length>0){if(G&&Ue){let ve=mt(gt[0]);i.texStorage2D(e.TEXTURE_2D,We,Ke,ve.width,ve.height)}for(let ve=0,fe=gt.length;ve<fe;ve++)Le=gt[ve],G?Me&&i.texSubImage2D(e.TEXTURE_2D,ve,0,0,Te,at,Le):i.texImage2D(e.TEXTURE_2D,ve,Ke,Te,at,Le);D.generateMipmaps=!1}else if(G){if(Ue){let ve=mt(xe);i.texStorage2D(e.TEXTURE_2D,We,Ke,ve.width,ve.height)}Me&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Te,at,xe)}else i.texImage2D(e.TEXTURE_2D,0,Ke,Te,at,xe);v(D)&&u(ue),De.__version=de.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function te(B,D,K){if(D.image.length!==6)return;let ue=se(B,D),pe=D.source;i.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+K);let de=r.get(pe);if(pe.version!==de.__version||ue===!0){i.activeTexture(e.TEXTURE0+K);let De=Lt.getPrimaries(Lt.workingColorSpace),ye=D.colorSpace===Ia?null:Lt.getPrimaries(D.colorSpace),je=D.colorSpace===Ia||De===ye?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let qe=D.isCompressedTexture||D.image[0].isCompressedTexture,xe=D.image[0]&&D.image[0].isDataTexture,Te=[];for(let fe=0;fe<6;fe++)!qe&&!xe?Te[fe]=x(D.image[fe],!0,a.maxCubemapSize):Te[fe]=xe?D.image[fe].image:D.image[fe],Te[fe]=Mt(D,Te[fe]);let at=Te[0],Ke=n.convert(D.format,D.colorSpace),Le=n.convert(D.type),gt=d(D.internalFormat,Ke,Le,D.colorSpace),G=D.isVideoTexture!==!0,Ue=de.__version===void 0||ue===!0,Me=pe.dataReady,We=S(D,at);ee(e.TEXTURE_CUBE_MAP,D);let ve;if(qe){G&&Ue&&i.texStorage2D(e.TEXTURE_CUBE_MAP,We,gt,at.width,at.height);for(let fe=0;fe<6;fe++){ve=Te[fe].mipmaps;for(let Ge=0;Ge<ve.length;Ge++){let it=ve[Ge];D.format!==Sr?Ke!==null?G?Me&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,0,0,it.width,it.height,Ke,it.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,gt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Me&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,0,0,it.width,it.height,Ke,Le,it.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,gt,it.width,it.height,0,Ke,Le,it.data)}}}else{if(ve=D.mipmaps,G&&Ue){ve.length>0&&We++;let fe=mt(Te[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,We,gt,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(xe){G?Me&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Te[fe].width,Te[fe].height,Ke,Le,Te[fe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,gt,Te[fe].width,Te[fe].height,0,Ke,Le,Te[fe].data);for(let Ge=0;Ge<ve.length;Ge++){let it=ve[Ge].image[fe].image;G?Me&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,0,0,it.width,it.height,Ke,Le,it.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,gt,it.width,it.height,0,Ke,Le,it.data)}}else{G?Me&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ke,Le,Te[fe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,gt,Ke,Le,Te[fe]);for(let Ge=0;Ge<ve.length;Ge++){let it=ve[Ge];G?Me&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,0,0,Ke,Le,it.image[fe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,gt,Ke,Le,it.image[fe])}}}v(D)&&u(e.TEXTURE_CUBE_MAP),de.__version=pe.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function ae(B,D,K,ue,pe,de){let De=n.convert(K.format,K.colorSpace),ye=n.convert(K.type),je=d(K.internalFormat,De,ye,K.colorSpace),qe=r.get(D),xe=r.get(K);if(xe.__renderTarget=D,!qe.__hasExternalTextures){let Te=Math.max(1,D.width>>de),at=Math.max(1,D.height>>de);pe===e.TEXTURE_3D||pe===e.TEXTURE_2D_ARRAY?i.texImage3D(pe,de,je,Te,at,D.depth,0,De,ye,null):i.texImage2D(pe,de,je,Te,at,0,De,ye,null)}i.bindFramebuffer(e.FRAMEBUFFER,B),ze(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,pe,xe.__webglTexture,0,Ee(D)):(pe===e.TEXTURE_2D||pe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ue,pe,xe.__webglTexture,de),i.bindFramebuffer(e.FRAMEBUFFER,null)}function q(B,D,K){if(e.bindRenderbuffer(e.RENDERBUFFER,B),D.depthBuffer){let ue=D.depthTexture,pe=ue&&ue.isDepthTexture?ue.type:null,de=y(D.stencilBuffer,pe),De=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=Ee(D);ze(D)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye,de,D.width,D.height):K?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye,de,D.width,D.height):e.renderbufferStorage(e.RENDERBUFFER,de,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,De,e.RENDERBUFFER,B)}else{let ue=D.textures;for(let pe=0;pe<ue.length;pe++){let de=ue[pe],De=n.convert(de.format,de.colorSpace),ye=n.convert(de.type),je=d(de.internalFormat,De,ye,de.colorSpace),qe=Ee(D);K&&ze(D)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,qe,je,D.width,D.height):ze(D)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qe,je,D.width,D.height):e.renderbufferStorage(e.RENDERBUFFER,je,D.width,D.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function re(B,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,B),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=r.get(D.depthTexture);K.__renderTarget=D,(!K.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),N(D.depthTexture,0);let ue=K.__webglTexture,pe=Ee(D);if(D.depthTexture.format===ao)ze(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ue,0,pe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ue,0);else if(D.depthTexture.format===no)ze(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ue,0,pe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function me(B){let D=r.get(B),K=B.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==B.depthTexture){let ue=B.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ue){let pe=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ue.removeEventListener("dispose",pe)};ue.addEventListener("dispose",pe),D.__depthDisposeCallback=pe}D.__boundDepthTexture=ue}if(B.depthTexture&&!D.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let ue=B.texture.mipmaps;ue&&ue.length>0?re(D.__webglFramebuffer[0],B):re(D.__webglFramebuffer,B)}else if(K){D.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(i.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer[ue]),D.__webglDepthbuffer[ue]===void 0)D.__webglDepthbuffer[ue]=e.createRenderbuffer(),q(D.__webglDepthbuffer[ue],B,!1);else{let pe=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=D.__webglDepthbuffer[ue];e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,de)}}else{let ue=B.texture.mipmaps;if(ue&&ue.length>0?i.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=e.createRenderbuffer(),q(D.__webglDepthbuffer,B,!1);else{let pe=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=D.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,de)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function F(B,D,K){let ue=r.get(B);D!==void 0&&ae(ue.__webglFramebuffer,B,B.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),K!==void 0&&me(B)}function Fe(B){let D=B.texture,K=r.get(B),ue=r.get(D);B.addEventListener("dispose",w);let pe=B.textures,de=B.isWebGLCubeRenderTarget===!0,De=pe.length>1;if(De||(ue.__webglTexture===void 0&&(ue.__webglTexture=e.createTexture()),ue.__version=D.version,s.memory.textures++),de){K.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(D.mipmaps&&D.mipmaps.length>0){K.__webglFramebuffer[ye]=[];for(let je=0;je<D.mipmaps.length;je++)K.__webglFramebuffer[ye][je]=e.createFramebuffer()}else K.__webglFramebuffer[ye]=e.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){K.__webglFramebuffer=[];for(let ye=0;ye<D.mipmaps.length;ye++)K.__webglFramebuffer[ye]=e.createFramebuffer()}else K.__webglFramebuffer=e.createFramebuffer();if(De)for(let ye=0,je=pe.length;ye<je;ye++){let qe=r.get(pe[ye]);qe.__webglTexture===void 0&&(qe.__webglTexture=e.createTexture(),s.memory.textures++)}if(B.samples>0&&ze(B)===!1){K.__webglMultisampledFramebuffer=e.createFramebuffer(),K.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ye=0;ye<pe.length;ye++){let je=pe[ye];K.__webglColorRenderbuffer[ye]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,K.__webglColorRenderbuffer[ye]);let qe=n.convert(je.format,je.colorSpace),xe=n.convert(je.type),Te=d(je.internalFormat,qe,xe,je.colorSpace,B.isXRRenderTarget===!0),at=Ee(B);e.renderbufferStorageMultisample(e.RENDERBUFFER,at,Te,B.width,B.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,K.__webglColorRenderbuffer[ye])}e.bindRenderbuffer(e.RENDERBUFFER,null),B.depthBuffer&&(K.__webglDepthRenderbuffer=e.createRenderbuffer(),q(K.__webglDepthRenderbuffer,B,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(de){i.bindTexture(e.TEXTURE_CUBE_MAP,ue.__webglTexture),ee(e.TEXTURE_CUBE_MAP,D);for(let ye=0;ye<6;ye++)if(D.mipmaps&&D.mipmaps.length>0)for(let je=0;je<D.mipmaps.length;je++)ae(K.__webglFramebuffer[ye][je],B,D,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je);else ae(K.__webglFramebuffer[ye],B,D,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);v(D)&&u(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(De){for(let ye=0,je=pe.length;ye<je;ye++){let qe=pe[ye],xe=r.get(qe),Te=e.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Te=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Te,xe.__webglTexture),ee(Te,qe),ae(K.__webglFramebuffer,B,qe,e.COLOR_ATTACHMENT0+ye,Te,0),v(qe)&&u(Te)}i.unbindTexture()}else{let ye=e.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ye=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(ye,ue.__webglTexture),ee(ye,D),D.mipmaps&&D.mipmaps.length>0)for(let je=0;je<D.mipmaps.length;je++)ae(K.__webglFramebuffer[je],B,D,e.COLOR_ATTACHMENT0,ye,je);else ae(K.__webglFramebuffer,B,D,e.COLOR_ATTACHMENT0,ye,0);v(D)&&u(ye),i.unbindTexture()}B.depthBuffer&&me(B)}function Be(B){let D=B.textures;for(let K=0,ue=D.length;K<ue;K++){let pe=D[K];if(v(pe)){let de=b(B),De=r.get(pe).__webglTexture;i.bindTexture(de,De),u(de),i.unbindTexture()}}}let Ve=[],we=[];function ge(B){if(B.samples>0){if(ze(B)===!1){let D=B.textures,K=B.width,ue=B.height,pe=e.COLOR_BUFFER_BIT,de=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,De=r.get(B),ye=D.length>1;if(ye)for(let qe=0;qe<D.length;qe++)i.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let je=B.texture.mipmaps;je&&je.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let qe=0;qe<D.length;qe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(pe|=e.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(pe|=e.STENCIL_BUFFER_BIT)),ye){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,De.__webglColorRenderbuffer[qe]);let xe=r.get(D[qe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xe,0)}e.blitFramebuffer(0,0,K,ue,0,0,K,ue,pe,e.NEAREST),l===!0&&(Ve.length=0,we.length=0,Ve.push(e.COLOR_ATTACHMENT0+qe),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Ve.push(de),we.push(de),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,we)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ve))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ye)for(let qe=0;qe<D.length;qe++){i.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.RENDERBUFFER,De.__webglColorRenderbuffer[qe]);let xe=r.get(D[qe]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.TEXTURE_2D,xe,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let D=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[D])}}}function Ee(B){return Math.min(a.maxSamples,B.samples)}function ze(B){let D=r.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ht(B){let D=s.render.frame;h.get(B)!==D&&(h.set(B,D),B.update())}function Mt(B,D){let K=B.colorSpace,ue=B.format,pe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||K!==as&&K!==Ia&&(Lt.getTransfer(K)===Vt?(ue!==Sr||pe!==Nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),D}function mt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=F,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ze}function Pb(e,t){function i(r,a=Ia){let n,s=Lt.getTransfer(a);if(r===Nr)return e.UNSIGNED_BYTE;if(r===Ch)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Lh)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Lp)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Ip)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Rp)return e.BYTE;if(r===Cp)return e.SHORT;if(r===io)return e.UNSIGNED_SHORT;if(r===Rh)return e.INT;if(r===na)return e.UNSIGNED_INT;if(r===ra)return e.FLOAT;if(r===oo)return e.HALF_FLOAT;if(r===Pp)return e.ALPHA;if(r===Dp)return e.RGB;if(r===Sr)return e.RGBA;if(r===ao)return e.DEPTH_COMPONENT;if(r===no)return e.DEPTH_STENCIL;if(r===Up)return e.RED;if(r===Ih)return e.RED_INTEGER;if(r===Np)return e.RG;if(r===Ph)return e.RG_INTEGER;if(r===Dh)return e.RGBA_INTEGER;if(r===yl||r===bl||r===Ml||r===Sl)if(s===Vt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===yl)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bl)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ml)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Sl)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===yl)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bl)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ml)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Sl)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===qu||r===Xu||r===Zu||r===Yu)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===qu)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xu)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Zu)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Yu)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ku||r===Ju||r===Qu)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Ku||r===Ju)return s===Vt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Qu)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===eh||r===th||r===ih||r===rh||r===ah||r===nh||r===sh||r===oh||r===lh||r===ch||r===uh||r===hh||r===dh||r===fh)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===eh)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===th)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ih)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===rh)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ah)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===nh)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===sh)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===oh)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===lh)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ch)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===uh)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===hh)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===dh)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===fh)return s===Vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ph||r===mh||r===gh)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===ph)return s===Vt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===mh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===gh)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vh||r===xh||r===_h||r===yh)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===vh)return n.COMPRESSED_RED_RGTC1_EXT;if(r===xh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_h)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===yh)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ro?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ub=`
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

}`,Nb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new om(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _i({vertexShader:Db,fragmentShader:Ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Fa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kb=class extends ss{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,p=null,f=null,_=null,m=typeof XRWebGLBinding<"u",x=new Nb,v={},u=t.getContextAttributes(),b=null,d=null,y=[],S=[],M=new lt,w=null,A=new hr;A.viewport=new kt;let T=new hr;T.viewport=new kt;let E=[A,T],C=new Xv,L=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=y[X];return ne===void 0&&(ne=new Mu,y[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=y[X];return ne===void 0&&(ne=new Mu,y[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=y[X];return ne===void 0&&(ne=new Mu,y[X]=ne),ne.getHandSpace()};function I(X){let ne=S.indexOf(X.inputSource);if(ne===-1)return;let te=y[ne];te!==void 0&&(te.update(X.inputSource,X.frame,l||n),te.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",P);for(let X=0;X<y.length;X++){let ne=S[X];ne!==null&&(S[X]=null,y[X].disconnect(ne))}L=null,R=null,x.reset();for(let X in v)delete v[X];e.setRenderTarget(b),f=null,p=null,h=null,r=null,d=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",N),r.addEventListener("inputsourceschange",P),u.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,te=null,ae=null;u.depth&&(ae=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=u.stencil?no:ao,te=u.stencil?ro:na);let q={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:a};h=this.getBinding(),p=h.createProjectionLayer(q),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),d=new sa(p.textureWidth,p.textureHeight,{format:Sr,type:Nr,depthTexture:new Fl(p.textureWidth,p.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ne={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),d=new sa(f.framebufferWidth,f.framebufferHeight,{format:Sr,type:Nr,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}d.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(X){for(let ne=0;ne<X.removed.length;ne++){let te=X.removed[ne],ae=S.indexOf(te);ae>=0&&(S[ae]=null,y[ae].disconnect(te))}for(let ne=0;ne<X.added.length;ne++){let te=X.added[ne],ae=S.indexOf(te);if(ae===-1){for(let re=0;re<y.length;re++)if(re>=S.length){S.push(te),ae=re;break}else if(S[re]===null){S[re]=te,ae=re;break}if(ae===-1)break}let q=y[ae];q&&q.connect(te)}}let O=new Y,k=new Y;function H(X,ne,te){O.setFromMatrixPosition(ne.matrixWorld),k.setFromMatrixPosition(te.matrixWorld);let ae=O.distanceTo(k),q=ne.projectionMatrix.elements,re=te.projectionMatrix.elements,me=q[14]/(q[10]-1),F=q[14]/(q[10]+1),Fe=(q[9]+1)/q[5],Be=(q[9]-1)/q[5],Ve=(q[8]-1)/q[0],we=(re[8]+1)/re[0],ge=me*Ve,Ee=me*we,ze=ae/(-Ve+we),ht=ze*-Ve;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ht),X.translateZ(ze),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),q[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Mt=me+ze,mt=F+ze,B=ge-ht,D=Ee+(ae-ht),K=Fe*F/mt*Mt,ue=Be*F/mt*Mt;X.projectionMatrix.makePerspective(B,D,K,ue,Mt,mt),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function j(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ne=X.near,te=X.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(te=x.depthFar)),C.near=T.near=A.near=ne,C.far=T.far=A.far=te,(L!==C.near||R!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,R=C.far),C.layers.mask=X.layers.mask|6,A.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let ae=X.parent,q=C.cameras;j(C,ae);for(let re=0;re<q.length;re++)j(q[re],ae);q.length===2?H(C,A,T):C.projectionMatrix.copy(A.projectionMatrix),$(X,C,ae)};function $(X,ne,te){te===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(te.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Sh*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&f===null))return o},this.setFoveation=function(X){o=X,p!==null&&(p.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(X){return v[X]};let ee=null;function se(X,ne){if(c=ne.getViewerPose(l||n),_=ne,c!==null){let te=c.views;f!==null&&(e.setRenderTargetFramebuffer(d,f.framebuffer),e.setRenderTarget(d));let ae=!1;te.length!==C.cameras.length&&(C.cameras.length=0,ae=!0);for(let re=0;re<te.length;re++){let me=te[re],F=null;if(f!==null)F=f.getViewport(me);else{let Be=h.getViewSubImage(p,me);F=Be.viewport,re===0&&(e.setRenderTargetTextures(d,Be.colorTexture,Be.depthStencilTexture),e.setRenderTarget(d))}let Fe=E[re];Fe===void 0&&(Fe=new hr,Fe.layers.enable(re),Fe.viewport=new kt,E[re]=Fe),Fe.matrix.fromArray(me.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(me.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(F.x,F.y,F.width,F.height),re===0&&(C.matrix.copy(Fe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ae===!0&&C.cameras.push(Fe)}let q=r.enabledFeatures;if(q&&q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){h=i.getBinding();let re=h.getDepthInformation(te[0]);re&&re.isValid&&re.texture&&x.init(re,r.renderState)}if(q&&q.includes("camera-access")&&m){e.state.unbindTexture(),h=i.getBinding();for(let re=0;re<te.length;re++){let me=te[re].camera;if(me){let F=v[me];F||(F=new om,v[me]=F);let Fe=h.getCameraImage(me);F.sourceTexture=Fe}}}}for(let te=0;te<y.length;te++){let ae=S[te],q=y[te];ae!==null&&q!==void 0&&q.update(ae,ne,l||n)}ee&&ee(X,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),_=null}let ce=new _m;ce.setAnimationLoop(se),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}},an=new kr,Fb=new Ot;function Ob(e,t){function i(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function r(v,u){u.color.getRGB(v.fogColor.value,Jp(e)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function a(v,u,b,d,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?n(v,u):u.isMeshToonMaterial?(n(v,u),p(v,u)):u.isMeshPhongMaterial?(n(v,u),h(v,u)):u.isMeshStandardMaterial?(n(v,u),f(v,u),u.isMeshPhysicalMaterial&&_(v,u,y)):u.isMeshMatcapMaterial?(n(v,u),m(v,u)):u.isMeshDepthMaterial?n(v,u):u.isMeshDistanceMaterial?(n(v,u),x(v,u)):u.isMeshNormalMaterial?n(v,u):u.isLineBasicMaterial?(s(v,u),u.isLineDashedMaterial&&o(v,u)):u.isPointsMaterial?l(v,u,b,d):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function n(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,i(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,i(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,i(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===Di&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,i(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===Di&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,i(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,i(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,i(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);let b=t.get(u),d=b.envMap,y=b.envMapRotation;d&&(v.envMap.value=d,an.copy(y),an.x*=-1,an.y*=-1,an.z*=-1,d.isCubeTexture&&d.isRenderTargetTexture===!1&&(an.y*=-1,an.z*=-1),v.envMapRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(an)),v.flipEnvMap.value=d.isCubeTexture&&d.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,i(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,i(u.aoMap,v.aoMapTransform))}function s(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,i(u.map,v.mapTransform))}function o(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,b,d){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*b,v.scale.value=d*.5,u.map&&(v.map.value=u.map,i(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,i(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,i(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,i(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function h(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function p(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function f(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,i(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,i(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function _(v,u,b){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,i(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,i(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,i(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,i(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,i(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Di&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,i(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,i(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=b.texture,v.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,i(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,i(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,i(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,i(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,i(u.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,u){u.matcap&&(v.matcap.value=u.matcap)}function x(v,u){let b=t.get(u).light;v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),v.nearDistance.value=b.shadow.camera.near,v.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function zb(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,d){let y=d.program;r.uniformBlockBinding(b,y)}function c(b,d){let y=a[b.id];y===void 0&&(m(b),y=h(b),a[b.id]=y,b.addEventListener("dispose",v));let S=d.program;r.updateUBOMapping(b,S);let M=t.render.frame;n[b.id]!==M&&(f(b),n[b.id]=M)}function h(b){let d=p();b.__bindingPointIndex=d;let y=e.createBuffer(),S=b.__size,M=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,S,M),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,d,y),y}function p(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let d=a[b.id],y=b.uniforms,S=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,d);for(let M=0,w=y.length;M<w;M++){let A=Array.isArray(y[M])?y[M]:[y[M]];for(let T=0,E=A.length;T<E;T++){let C=A[T];if(_(C,M,T,S)===!0){let L=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],I=0;for(let N=0;N<R.length;N++){let P=R[N],O=x(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,e.bufferSubData(e.UNIFORM_BUFFER,L+I,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,I),I+=O.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,L,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(b,d,y,S){let M=b.value,w=d+"_"+y;if(S[w]===void 0)return typeof M=="number"||typeof M=="boolean"?S[w]=M:S[w]=M.clone(),!0;{let A=S[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return S[w]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function m(b){let d=b.uniforms,y=0,S=16;for(let w=0,A=d.length;w<A;w++){let T=Array.isArray(d[w])?d[w]:[d[w]];for(let E=0,C=T.length;E<C;E++){let L=T[E],R=Array.isArray(L.value)?L.value:[L.value];for(let I=0,N=R.length;I<N;I++){let P=R[I],O=x(P),k=y%S,H=k%O.boundary,j=k+H;y+=H,j!==0&&S-j<O.storage&&(y+=S-j),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=O.storage}}}let M=y%S;return M>0&&(y+=S-M),b.__size=y,b.__cache={},this}function x(b){let d={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(d.boundary=4,d.storage=4):b.isVector2?(d.boundary=8,d.storage=8):b.isVector3||b.isColor?(d.boundary=16,d.storage=12):b.isVector4?(d.boundary=16,d.storage=16):b.isMatrix3?(d.boundary=48,d.storage=48):b.isMatrix4?(d.boundary=64,d.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),d}function v(b){let d=b.target;d.removeEventListener("dispose",v);let y=s.indexOf(d.__bindingPointIndex);s.splice(y,1),e.deleteBuffer(a[d.id]),delete a[d.id],delete n[d.id]}function u(){for(let b in a)e.deleteBuffer(a[b]);s=[],a={},n={}}return{bind:l,update:c,dispose:u}}var wm=class{constructor(e={}){let{canvas:t=tv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=n;let _=new Uint32Array(4),m=new Int32Array(4),x=null,v=null,u=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ua,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let d=this,y=!1;this._outputColorSpace=xi;let S=0,M=0,w=null,A=-1,T=null,E=new kt,C=new kt,L=null,R=new Ye(0),I=0,N=t.width,P=t.height,O=1,k=null,H=null,j=new kt(0,0,N,P),$=new kt(0,0,N,P),ee=!1,se=new co,ce=!1,X=!1,ne=new Ot,te=new Y,ae=new kt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function me(){return w===null?O:1}let F=i;function Fe(U,W){return t.getContext(U,W)}try{let U={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",We,!1),F===null){let W="webgl2";if(F=Fe(W,U),F===null)throw Fe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Be,Ve,we,ge,Ee,ze,ht,Mt,mt,B,D,K,ue,pe,de,De,ye,je,qe,xe,Te,at,Ke,Le;function gt(){Be=new Y3(F),Be.init(),at=new Pb(F,Be),Ve=new G3(F,Be,e,at),we=new Lb(F,Be),Ve.reversedDepthBuffer&&p&&we.buffers.depth.setReversed(!0),ge=new Q3(F),Ee=new vb,ze=new Ib(F,Be,we,Ee,Ve,at,ge),ht=new W3(d),Mt=new Z3(d),mt=new nx(F),Ke=new B3(F,mt),B=new K3(F,mt,ge,Ke),D=new ty(F,B,mt,ge),qe=new ey(F,Ve,ze),De=new $3(Ee),K=new gb(d,ht,Mt,Be,Ve,Ke,De),ue=new Ob(d,Ee),pe=new _b,de=new Tb(Be),je=new H3(d,ht,Mt,we,D,f,o),ye=new Rb(d,D,Ve),Le=new zb(F,ge,Ve,we),xe=new V3(F,Be,ge),Te=new J3(F,Be,ge),ge.programs=K.programs,d.capabilities=Ve,d.extensions=Be,d.properties=Ee,d.renderLists=pe,d.shadowMap=ye,d.state=we,d.info=ge}gt();let G=new kb(d,F);this.xr=G,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let U=Be.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Be.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(U){U!==void 0&&(O=U,this.setSize(N,P,!1))},this.getSize=function(U){return U.set(N,P)},this.setSize=function(U,W,J=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=U,P=W,t.width=Math.floor(U*O),t.height=Math.floor(W*O),J===!0&&(t.style.width=U+"px",t.style.height=W+"px"),this.setViewport(0,0,U,W)},this.getDrawingBufferSize=function(U){return U.set(N*O,P*O).floor()},this.setDrawingBufferSize=function(U,W,J){N=U,P=W,O=J,t.width=Math.floor(U*J),t.height=Math.floor(W*J),this.setViewport(0,0,U,W)},this.getCurrentViewport=function(U){return U.copy(E)},this.getViewport=function(U){return U.copy(j)},this.setViewport=function(U,W,J,Q){U.isVector4?j.set(U.x,U.y,U.z,U.w):j.set(U,W,J,Q),we.viewport(E.copy(j).multiplyScalar(O).round())},this.getScissor=function(U){return U.copy($)},this.setScissor=function(U,W,J,Q){U.isVector4?$.set(U.x,U.y,U.z,U.w):$.set(U,W,J,Q),we.scissor(C.copy($).multiplyScalar(O).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(U){we.setScissorTest(ee=U)},this.setOpaqueSort=function(U){k=U},this.setTransparentSort=function(U){H=U},this.getClearColor=function(U){return U.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(U=!0,W=!0,J=!0){let Q=0;if(U){let Z=!1;if(w!==null){let he=w.texture.format;Z=he===Dh||he===Ph||he===Ih}if(Z){let he=w.texture.type,Ae=he===Nr||he===na||he===io||he===ro||he===Ch||he===Lh,ke=je.getClearColor(),Re=je.getClearAlpha(),Qe=ke.r,Pe=ke.g,Ze=ke.b;Ae?(_[0]=Qe,_[1]=Pe,_[2]=Ze,_[3]=Re,F.clearBufferuiv(F.COLOR,0,_)):(m[0]=Qe,m[1]=Pe,m[2]=Ze,m[3]=Re,F.clearBufferiv(F.COLOR,0,m))}else Q|=F.COLOR_BUFFER_BIT}W&&(Q|=F.DEPTH_BUFFER_BIT),J&&(Q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",We,!1),je.dispose(),pe.dispose(),de.dispose(),Ee.dispose(),ht.dispose(),Mt.dispose(),D.dispose(),Ke.dispose(),Le.dispose(),K.dispose(),G.dispose(),G.removeEventListener("sessionstart",cr),G.removeEventListener("sessionend",Ki),Yr.stop()};function Ue(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let U=ge.autoReset,W=ye.enabled,J=ye.autoUpdate,Q=ye.needsUpdate,Z=ye.type;gt(),ge.autoReset=U,ye.enabled=W,ye.autoUpdate=J,ye.needsUpdate=Q,ye.type=Z}function We(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ve(U){let W=U.target;W.removeEventListener("dispose",ve),fe(W)}function fe(U){Ge(U),Ee.remove(U)}function Ge(U){let W=Ee.get(U).programs;W!==void 0&&(W.forEach(function(J){K.releaseProgram(J)}),U.isShaderMaterial&&K.releaseShaderCache(U))}this.renderBufferDirect=function(U,W,J,Q,Z,he){W===null&&(W=q);let Ae=Z.isMesh&&Z.matrixWorld.determinant()<0,ke=be(U,W,J,Q,Z);we.setMaterial(Q,Ae);let Re=J.index,Qe=1;if(Q.wireframe===!0){if(Re=B.getWireframeAttribute(J),Re===void 0)return;Qe=2}let Pe=J.drawRange,Ze=J.attributes.position,ut=Pe.start*Qe,Ft=(Pe.start+Pe.count)*Qe;he!==null&&(ut=Math.max(ut,he.start*Qe),Ft=Math.min(Ft,(he.start+he.count)*Qe)),Re!==null?(ut=Math.max(ut,0),Ft=Math.min(Ft,Re.count)):Ze!=null&&(ut=Math.max(ut,0),Ft=Math.min(Ft,Ze.count));let Rt=Ft-ut;if(Rt<0||Rt===1/0)return;Ke.setup(Z,Q,ke,J,Re);let Ct,zt=xe;if(Re!==null&&(Ct=mt.get(Re),zt=Te,zt.setIndex(Ct)),Z.isMesh)Q.wireframe===!0?(we.setLineWidth(Q.wireframeLinewidth*me()),zt.setMode(F.LINES)):zt.setMode(F.TRIANGLES);else if(Z.isLine){let Xe=Q.linewidth;Xe===void 0&&(Xe=1),we.setLineWidth(Xe*me()),Z.isLineSegments?zt.setMode(F.LINES):Z.isLineLoop?zt.setMode(F.LINE_LOOP):zt.setMode(F.LINE_STRIP)}else Z.isPoints?zt.setMode(F.POINTS):Z.isSprite&&zt.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))zt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Xe=Z._multiDrawStarts,di=Z._multiDrawCounts,Oi=Z._multiDrawCount,zi=Re?mt.get(Re).bytesPerElement:1,Ji=Ee.get(Q).currentProgram.getUniforms();for(let Ti=0;Ti<Oi;Ti++)Ji.setValue(F,"_gl_DrawID",Ti),zt.render(Xe[Ti]/zi,di[Ti])}else if(Z.isInstancedMesh)zt.renderInstances(ut,Rt,Z.count);else if(J.isInstancedBufferGeometry){let Xe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,di=Math.min(J.instanceCount,Xe);zt.renderInstances(ut,Rt,di)}else zt.render(ut,Rt)};function it(U,W,J){U.transparent===!0&&U.side===Qt&&U.forceSinglePass===!1?(U.side=Di,U.needsUpdate=!0,Ln(U,W,J),U.side=ka,U.needsUpdate=!0,Ln(U,W,J),U.side=Qt):Ln(U,W,J)}this.compile=function(U,W,J=null){J===null&&(J=U),v=de.get(J),v.init(W),b.push(v),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(v.pushLight(Z),Z.castShadow&&v.pushShadow(Z))}),U!==J&&U.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(v.pushLight(Z),Z.castShadow&&v.pushShadow(Z))}),v.setupLights();let Q=new Set;return U.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let he=Z.material;if(he)if(Array.isArray(he))for(let Ae=0;Ae<he.length;Ae++){let ke=he[Ae];it(ke,J,Z),Q.add(ke)}else it(he,J,Z),Q.add(he)}),v=b.pop(),Q},this.compileAsync=function(U,W,J=null){let Q=this.compile(U,W,J);return new Promise(Z=>{function he(){if(Q.forEach(function(Ae){Ee.get(Ae).currentProgram.isReady()&&Q.delete(Ae)}),Q.size===0){Z(U);return}setTimeout(he,10)}Be.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ti=null;function Ut(U){ti&&ti(U)}function cr(){Yr.stop()}function Ki(){Yr.start()}let Yr=new _m;Yr.setAnimationLoop(Ut),typeof self<"u"&&Yr.setContext(self),this.setAnimationLoop=function(U){ti=U,G.setAnimationLoop(U),U===null?Yr.stop():Yr.start()},G.addEventListener("sessionstart",cr),G.addEventListener("sessionend",Ki),this.render=function(U,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(W),W=G.getCamera()),U.isScene===!0&&U.onBeforeRender(d,U,W,w),v=de.get(U,b.length),v.init(W),b.push(v),ne.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),se.setFromProjectionMatrix(ne,Ur,W.reversedDepth),X=this.localClippingEnabled,ce=De.init(this.clippingPlanes,X),x=pe.get(U,u.length),x.init(),u.push(x),G.enabled===!0&&G.isPresenting===!0){let he=d.xr.getDepthSensingMesh();he!==null&&Ws(he,W,-1/0,d.sortObjects)}Ws(U,W,0,d.sortObjects),x.finish(),d.sortObjects===!0&&x.sort(k,H),re=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,re&&je.addToRenderList(x,U),this.info.render.frame++,ce===!0&&De.beginShadows();let J=v.state.shadowsArray;ye.render(J,U,W),ce===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=x.opaque,Z=x.transmissive;if(v.setupLights(),W.isArrayCamera){let he=W.cameras;if(Z.length>0)for(let Ae=0,ke=he.length;Ae<ke;Ae++){let Re=he[Ae];$o(Q,Z,U,Re)}re&&je.render(U);for(let Ae=0,ke=he.length;Ae<ke;Ae++){let Re=he[Ae];Go(x,U,Re,Re.viewport)}}else Z.length>0&&$o(Q,Z,U,W),re&&je.render(U),Go(x,U,W);w!==null&&M===0&&(ze.updateMultisampleRenderTarget(w),ze.updateRenderTargetMipmap(w)),U.isScene===!0&&U.onAfterRender(d,U,W),Ke.resetDefaultState(),A=-1,T=null,b.pop(),b.length>0?(v=b[b.length-1],ce===!0&&De.setGlobalState(d.clippingPlanes,v.state.camera)):v=null,u.pop(),u.length>0?x=u[u.length-1]:x=null};function Ws(U,W,J,Q){if(U.visible===!1)return;if(U.layers.test(W.layers)){if(U.isGroup)J=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(W);else if(U.isLight)v.pushLight(U),U.castShadow&&v.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||se.intersectsSprite(U)){Q&&ae.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ne);let he=D.update(U),Ae=U.material;Ae.visible&&x.push(U,he,Ae,J,ae.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||se.intersectsObject(U))){let he=D.update(U),Ae=U.material;if(Q&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ae.copy(U.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ae.copy(he.boundingSphere.center)),ae.applyMatrix4(U.matrixWorld).applyMatrix4(ne)),Array.isArray(Ae)){let ke=he.groups;for(let Re=0,Qe=ke.length;Re<Qe;Re++){let Pe=ke[Re],Ze=Ae[Pe.materialIndex];Ze&&Ze.visible&&x.push(U,he,Ze,J,ae.z,Pe)}}else Ae.visible&&x.push(U,he,Ae,J,ae.z,null)}}let Z=U.children;for(let he=0,Ae=Z.length;he<Ae;he++)Ws(Z[he],W,J,Q)}function Go(U,W,J,Q){let Z=U.opaque,he=U.transmissive,Ae=U.transparent;v.setupLightsView(J),ce===!0&&De.setGlobalState(d.clippingPlanes,J),Q&&we.viewport(E.copy(Q)),Z.length>0&&Za(Z,W,J),he.length>0&&Za(he,W,J),Ae.length>0&&Za(Ae,W,J),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function $o(U,W,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Q.id]===void 0&&(v.state.transmissionRenderTarget[Q.id]=new sa(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?oo:Nr,minFilter:un,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));let Z=v.state.transmissionRenderTarget[Q.id],he=Q.viewport||E;Z.setSize(he.z*d.transmissionResolutionScale,he.w*d.transmissionResolutionScale);let Ae=d.getRenderTarget(),ke=d.getActiveCubeFace(),Re=d.getActiveMipmapLevel();d.setRenderTarget(Z),d.getClearColor(R),I=d.getClearAlpha(),I<1&&d.setClearColor(16777215,.5),d.clear(),re&&je.render(J);let Qe=d.toneMapping;d.toneMapping=Ua;let Pe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),ce===!0&&De.setGlobalState(d.clippingPlanes,Q),Za(U,J,Q),ze.updateMultisampleRenderTarget(Z),ze.updateRenderTargetMipmap(Z),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ut=0,Ft=W.length;ut<Ft;ut++){let Rt=W[ut],Ct=Rt.object,zt=Rt.geometry,Xe=Rt.material,di=Rt.group;if(Xe.side===Qt&&Ct.layers.test(Q.layers)){let Oi=Xe.side;Xe.side=Di,Xe.needsUpdate=!0,Wo(Ct,J,Q,zt,Xe,di),Xe.side=Oi,Xe.needsUpdate=!0,Ze=!0}}Ze===!0&&(ze.updateMultisampleRenderTarget(Z),ze.updateRenderTargetMipmap(Z))}d.setRenderTarget(Ae,ke,Re),d.setClearColor(R,I),Pe!==void 0&&(Q.viewport=Pe),d.toneMapping=Qe}function Za(U,W,J){let Q=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,he=U.length;Z<he;Z++){let Ae=U[Z],ke=Ae.object,Re=Ae.geometry,Qe=Ae.group,Pe=Ae.material;Pe.allowOverride===!0&&Q!==null&&(Pe=Q),ke.layers.test(J.layers)&&Wo(ke,W,J,Re,Pe,Qe)}}function Wo(U,W,J,Q,Z,he){U.onBeforeRender(d,W,J,Q,Z,he),U.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Z.onBeforeRender(d,W,J,Q,U,he),Z.transparent===!0&&Z.side===Qt&&Z.forceSinglePass===!1?(Z.side=Di,Z.needsUpdate=!0,d.renderBufferDirect(J,W,Q,Z,U,he),Z.side=ka,Z.needsUpdate=!0,d.renderBufferDirect(J,W,Q,Z,U,he),Z.side=Qt):d.renderBufferDirect(J,W,Q,Z,U,he),U.onAfterRender(d,W,J,Q,Z,he)}function Ln(U,W,J){W.isScene!==!0&&(W=q);let Q=Ee.get(U),Z=v.state.lights,he=v.state.shadowsArray,Ae=Z.state.version,ke=K.getParameters(U,Z.state,he,W,J),Re=K.getProgramCacheKey(ke),Qe=Q.programs;Q.environment=U.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(U.isMeshStandardMaterial?Mt:ht).get(U.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&U.envMap===null?W.environmentRotation:U.envMapRotation,Qe===void 0&&(U.addEventListener("dispose",ve),Qe=new Map,Q.programs=Qe);let Pe=Qe.get(Re);if(Pe!==void 0){if(Q.currentProgram===Pe&&Q.lightsStateVersion===Ae)return V(U,ke),Pe}else ke.uniforms=K.getUniforms(U),U.onBeforeCompile(ke,d),Pe=K.acquireProgram(ke,Re),Qe.set(Re,Pe),Q.uniforms=ke.uniforms;let Ze=Q.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ze.clippingPlanes=De.uniform),V(U,ke),Q.needsLights=Oe(U),Q.lightsStateVersion=Ae,Q.needsLights&&(Ze.ambientLightColor.value=Z.state.ambient,Ze.lightProbe.value=Z.state.probe,Ze.directionalLights.value=Z.state.directional,Ze.directionalLightShadows.value=Z.state.directionalShadow,Ze.spotLights.value=Z.state.spot,Ze.spotLightShadows.value=Z.state.spotShadow,Ze.rectAreaLights.value=Z.state.rectArea,Ze.ltc_1.value=Z.state.rectAreaLTC1,Ze.ltc_2.value=Z.state.rectAreaLTC2,Ze.pointLights.value=Z.state.point,Ze.pointLightShadows.value=Z.state.pointShadow,Ze.hemisphereLights.value=Z.state.hemi,Ze.directionalShadowMap.value=Z.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ze.spotShadowMap.value=Z.state.spotShadowMap,Ze.spotLightMatrix.value=Z.state.spotLightMatrix,Ze.spotLightMap.value=Z.state.spotLightMap,Ze.pointShadowMap.value=Z.state.pointShadowMap,Ze.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.currentProgram=Pe,Q.uniformsList=null,Pe}function jo(U){if(U.uniformsList===null){let W=U.currentProgram.getUniforms();U.uniformsList=El.seqWithValue(W.seq,U.uniforms)}return U.uniformsList}function V(U,W){let J=Ee.get(U);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function be(U,W,J,Q,Z){W.isScene!==!0&&(W=q),ze.resetTextureUnits();let he=W.fog,Ae=Q.isMeshStandardMaterial?W.environment:null,ke=w===null?d.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:as,Re=(Q.isMeshStandardMaterial?Mt:ht).get(Q.envMap||Ae),Qe=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Pe=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ze=!!J.morphAttributes.position,ut=!!J.morphAttributes.normal,Ft=!!J.morphAttributes.color,Rt=Ua;Q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Rt=d.toneMapping);let Ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,zt=Ct!==void 0?Ct.length:0,Xe=Ee.get(Q),di=v.state.lights;if(ce===!0&&(X===!0||U!==T)){let Nt=U===T&&Q.id===A;De.setState(Q,U,Nt)}let Oi=!1;Q.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==di.state.version||Xe.outputColorSpace!==ke||Z.isBatchedMesh&&Xe.batching===!1||!Z.isBatchedMesh&&Xe.batching===!0||Z.isBatchedMesh&&Xe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Xe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Xe.instancing===!1||!Z.isInstancedMesh&&Xe.instancing===!0||Z.isSkinnedMesh&&Xe.skinning===!1||!Z.isSkinnedMesh&&Xe.skinning===!0||Z.isInstancedMesh&&Xe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Xe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Xe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Xe.instancingMorph===!1&&Z.morphTexture!==null||Xe.envMap!==Re||Q.fog===!0&&Xe.fog!==he||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==De.numPlanes||Xe.numIntersection!==De.numIntersection)||Xe.vertexAlphas!==Qe||Xe.vertexTangents!==Pe||Xe.morphTargets!==Ze||Xe.morphNormals!==ut||Xe.morphColors!==Ft||Xe.toneMapping!==Rt||Xe.morphTargetsCount!==zt)&&(Oi=!0):(Oi=!0,Xe.__version=Q.version);let zi=Xe.currentProgram;Oi===!0&&(zi=Ln(Q,W,Z));let Ji=!1,Ti=!1,Ya=!1,qt=zi.getUniforms(),ji=Xe.uniforms;if(we.useProgram(zi.program)&&(Ji=!0,Ti=!0,Ya=!0),Q.id!==A&&(A=Q.id,Ti=!0),Ji||T!==U){we.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),qt.setValue(F,"projectionMatrix",U.projectionMatrix),qt.setValue(F,"viewMatrix",U.matrixWorldInverse);let Nt=qt.map.cameraPosition;Nt!==void 0&&Nt.setValue(F,te.setFromMatrixPosition(U.matrixWorld)),Ve.logarithmicDepthBuffer&&qt.setValue(F,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&qt.setValue(F,"isOrthographic",U.isOrthographicCamera===!0),T!==U&&(T=U,Ti=!0,Ya=!0)}if(Z.isSkinnedMesh){qt.setOptional(F,Z,"bindMatrix"),qt.setOptional(F,Z,"bindMatrixInverse");let Nt=Z.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),qt.setValue(F,"boneTexture",Nt.boneTexture,ze))}Z.isBatchedMesh&&(qt.setOptional(F,Z,"batchingTexture"),qt.setValue(F,"batchingTexture",Z._matricesTexture,ze),qt.setOptional(F,Z,"batchingIdTexture"),qt.setValue(F,"batchingIdTexture",Z._indirectTexture,ze),qt.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&qt.setValue(F,"batchingColorTexture",Z._colorsTexture,ze));let qi=J.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&qe.update(Z,J,zi),(Ti||Xe.receiveShadow!==Z.receiveShadow)&&(Xe.receiveShadow=Z.receiveShadow,qt.setValue(F,"receiveShadow",Z.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(ji.envMap.value=Re,ji.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(ji.envMapIntensity.value=W.environmentIntensity),Ti&&(qt.setValue(F,"toneMappingExposure",d.toneMappingExposure),Xe.needsLights&&Ne(ji,Ya),he&&Q.fog===!0&&ue.refreshFogUniforms(ji,he),ue.refreshMaterialUniforms(ji,Q,O,P,v.state.transmissionRenderTarget[U.id]),El.upload(F,jo(Xe),ji,ze)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(El.upload(F,jo(Xe),ji,ze),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&qt.setValue(F,"center",Z.center),qt.setValue(F,"modelViewMatrix",Z.modelViewMatrix),qt.setValue(F,"normalMatrix",Z.normalMatrix),qt.setValue(F,"modelMatrix",Z.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Nt=Q.uniformsGroups;for(let Qi=0,Ka=Nt.length;Qi<Ka;Qi++){let Xi=Nt[Qi];Le.update(Xi,zi),Le.bind(Xi,zi)}}return zi}function Ne(U,W){U.ambientLightColor.needsUpdate=W,U.lightProbe.needsUpdate=W,U.directionalLights.needsUpdate=W,U.directionalLightShadows.needsUpdate=W,U.pointLights.needsUpdate=W,U.pointLightShadows.needsUpdate=W,U.spotLights.needsUpdate=W,U.spotLightShadows.needsUpdate=W,U.rectAreaLights.needsUpdate=W,U.hemisphereLights.needsUpdate=W}function Oe(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(U,W,J){let Q=Ee.get(U);Q.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ee.get(U.texture).__webglTexture=W,Ee.get(U.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,W){let J=Ee.get(U);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};let _e=F.createFramebuffer();this.setRenderTarget=function(U,W=0,J=0){w=U,S=W,M=J;let Q=!0,Z=null,he=!1,Ae=!1;if(U){let ke=Ee.get(U);if(ke.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(F.FRAMEBUFFER,null),Q=!1;else if(ke.__webglFramebuffer===void 0)ze.setupRenderTarget(U);else if(ke.__hasExternalTextures)ze.rebindTextures(U,Ee.get(U.texture).__webglTexture,Ee.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Pe=U.depthTexture;if(ke.__boundDepthTexture!==Pe){if(Pe!==null&&Ee.has(Pe)&&(U.width!==Pe.image.width||U.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(U)}}let Re=U.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Ae=!0);let Qe=Ee.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Qe[W])?Z=Qe[W][J]:Z=Qe[W],he=!0):U.samples>0&&ze.useMultisampledRTT(U)===!1?Z=Ee.get(U).__webglMultisampledFramebuffer:Array.isArray(Qe)?Z=Qe[J]:Z=Qe,E.copy(U.viewport),C.copy(U.scissor),L=U.scissorTest}else E.copy(j).multiplyScalar(O).floor(),C.copy($).multiplyScalar(O).floor(),L=ee;if(J!==0&&(Z=_e),we.bindFramebuffer(F.FRAMEBUFFER,Z)&&Q&&we.drawBuffers(U,Z),we.viewport(E),we.scissor(C),we.setScissorTest(L),he){let ke=Ee.get(U.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,ke.__webglTexture,J)}else if(Ae){let ke=W;for(let Re=0;Re<U.textures.length;Re++){let Qe=Ee.get(U.textures[Re]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Re,Qe.__webglTexture,J,ke)}}else if(U!==null&&J!==0){let ke=Ee.get(U.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ke.__webglTexture,J)}A=-1},this.readRenderTargetPixels=function(U,W,J,Q,Z,he,Ae,ke=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re){we.bindFramebuffer(F.FRAMEBUFFER,Re);try{let Qe=U.textures[ke],Pe=Qe.format,Ze=Qe.type;if(!Ve.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=U.width-Q&&J>=0&&J<=U.height-Z&&(U.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ke),F.readPixels(W,J,Q,Z,at.convert(Pe),at.convert(Ze),he))}finally{let Qe=w!==null?Ee.get(w).__webglFramebuffer:null;we.bindFramebuffer(F.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(U,W,J,Q,Z,he,Ae,ke=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re)if(W>=0&&W<=U.width-Q&&J>=0&&J<=U.height-Z){we.bindFramebuffer(F.FRAMEBUFFER,Re);let Qe=U.textures[ke],Pe=Qe.format,Ze=Qe.type;if(!Ve.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),U.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ke),F.readPixels(W,J,Q,Z,at.convert(Pe),at.convert(Ze),0);let Ft=w!==null?Ee.get(w).__webglFramebuffer:null;we.bindFramebuffer(F.FRAMEBUFFER,Ft);let Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await iv(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.deleteBuffer(ut),F.deleteSync(Rt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,W=null,J=0){let Q=Math.pow(2,-J),Z=Math.floor(U.image.width*Q),he=Math.floor(U.image.height*Q),Ae=W!==null?W.x:0,ke=W!==null?W.y:0;ze.setTexture2D(U,0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Ae,ke,Z,he),we.unbindTexture()};let vt=F.createFramebuffer(),dt=F.createFramebuffer();this.copyTextureToTexture=function(U,W,J=null,Q=null,Z=0,he=null){he===null&&(Z!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=Z,Z=0):he=0);let Ae,ke,Re,Qe,Pe,Ze,ut,Ft,Rt,Ct=U.isCompressedTexture?U.mipmaps[he]:U.image;if(J!==null)Ae=J.max.x-J.min.x,ke=J.max.y-J.min.y,Re=J.isBox3?J.max.z-J.min.z:1,Qe=J.min.x,Pe=J.min.y,Ze=J.isBox3?J.min.z:0;else{let qi=Math.pow(2,-Z);Ae=Math.floor(Ct.width*qi),ke=Math.floor(Ct.height*qi),U.isDataArrayTexture?Re=Ct.depth:U.isData3DTexture?Re=Math.floor(Ct.depth*qi):Re=1,Qe=0,Pe=0,Ze=0}Q!==null?(ut=Q.x,Ft=Q.y,Rt=Q.z):(ut=0,Ft=0,Rt=0);let zt=at.convert(W.format),Xe=at.convert(W.type),di;W.isData3DTexture?(ze.setTexture3D(W,0),di=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ze.setTexture2DArray(W,0),di=F.TEXTURE_2D_ARRAY):(ze.setTexture2D(W,0),di=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);let Oi=F.getParameter(F.UNPACK_ROW_LENGTH),zi=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ji=F.getParameter(F.UNPACK_SKIP_PIXELS),Ti=F.getParameter(F.UNPACK_SKIP_ROWS),Ya=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Qe),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ze);let qt=U.isDataArrayTexture||U.isData3DTexture,ji=W.isDataArrayTexture||W.isData3DTexture;if(U.isDepthTexture){let qi=Ee.get(U),Nt=Ee.get(W),Qi=Ee.get(qi.__renderTarget),Ka=Ee.get(Nt.__renderTarget);we.bindFramebuffer(F.READ_FRAMEBUFFER,Qi.__webglFramebuffer),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let Xi=0;Xi<Re;Xi++)qt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,Z,Ze+Xi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,he,Rt+Xi)),F.blitFramebuffer(Qe,Pe,Ae,ke,ut,Ft,Ae,ke,F.DEPTH_BUFFER_BIT,F.NEAREST);we.bindFramebuffer(F.READ_FRAMEBUFFER,null),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||U.isRenderTargetTexture||Ee.has(U)){let qi=Ee.get(U),Nt=Ee.get(W);we.bindFramebuffer(F.READ_FRAMEBUFFER,vt),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,dt);for(let Qi=0;Qi<Re;Qi++)qt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qi.__webglTexture,Z,Ze+Qi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qi.__webglTexture,Z),ji?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.__webglTexture,he,Rt+Qi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nt.__webglTexture,he),Z!==0?F.blitFramebuffer(Qe,Pe,Ae,ke,ut,Ft,Ae,ke,F.COLOR_BUFFER_BIT,F.NEAREST):ji?F.copyTexSubImage3D(di,he,ut,Ft,Rt+Qi,Qe,Pe,Ae,ke):F.copyTexSubImage2D(di,he,ut,Ft,Qe,Pe,Ae,ke);we.bindFramebuffer(F.READ_FRAMEBUFFER,null),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ji?U.isDataTexture||U.isData3DTexture?F.texSubImage3D(di,he,ut,Ft,Rt,Ae,ke,Re,zt,Xe,Ct.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(di,he,ut,Ft,Rt,Ae,ke,Re,zt,Ct.data):F.texSubImage3D(di,he,ut,Ft,Rt,Ae,ke,Re,zt,Xe,Ct):U.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,ut,Ft,Ae,ke,zt,Xe,Ct.data):U.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,ut,Ft,Ct.width,Ct.height,zt,Ct.data):F.texSubImage2D(F.TEXTURE_2D,he,ut,Ft,Ae,ke,zt,Xe,Ct);F.pixelStorei(F.UNPACK_ROW_LENGTH,Oi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,zi),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ji),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ti),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ya),he===0&&W.generateMipmaps&&F.generateMipmap(di),we.unbindTexture()},this.initRenderTarget=function(U){Ee.get(U).__webglFramebuffer===void 0&&ze.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ze.setTextureCube(U,0):U.isData3DTexture?ze.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ze.setTexture2DArray(U,0):ze.setTexture2D(U,0),we.unbindTexture()},this.resetState=function(){S=0,M=0,w=null,we.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ur}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};function Tm(e,t,i,r,a,n=0){if(!e||n>=.52)return null;let s=i<670,o=t/i<.815,l=i/e.height,h=i*e.offset-l*(8.09*Math.sin(e.pitch)+2.38*Math.cos(e.pitch))-r,p=Math.max(.29,Math.min(o?.548:.654,(h-5)/(l*1.72))),f=r+Math.max((s?7:8)+p*l*.8,h*(o?.415:.407)),_=(o?s?3.71:2.54:4.05)+Math.sin(e.angle)*(o?1.75:3.38),m=((f/i-e.offset)*e.height+(a-e.ty)*Math.cos(e.pitch))/Math.sin(e.pitch),x=Math.cos(e.angle),v=Math.sin(e.angle),u=e.tx+_*x+m*v,b=e.tz-_*v+m*x;return{x:u,z:Math.min(-8.91,b),r:p,energy:(1-Math.min(1,n/.52))**2}}var Em=`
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
  }`;var st=2*Math.PI,et=1,z=2,po=3,ei=4,Vl=5,Hl=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Hb=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Vh=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Gh=e=>{let t=Math.hypot(...e);return t<1e-7?null:e.map(i=>i/t)},Am=e=>[0,1,2].map(t=>e.reduce((i,r)=>i+r[t],0)/e.length),Rm=(e,t,i,r,a,n)=>Array.from({length:a},(s,o)=>{let l=o*st/a+n;return[e+Math.cos(l)*r,t,i+Math.sin(l)*r]}),Bl=(e,t,i,r,a)=>[[e-r/2,t,i-a/2],[e+r/2,t,i-a/2],[e+r/2,t,i+a/2],[e-r/2,t,i+a/2]],Bb=e=>[e>>16&255,e>>8&255,e&255];function Oa(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function za(e,t){let i=[],r=[],a=[],n=[],s=[0,0,0,0],o=null,l=([M,w,A])=>{let[T,E,C,L]=s,R=Math.cos(L),I=Math.sin(L);return[T+M*R-A*I,E+w,C+M*I+A*R]},c=(M,w,A,T,E)=>{let C=s;s=[...l([M,w,A]),T+C[3]],E(),s=C};function h(M,w,A,T,E){let C=o;o=[...l([w,A,T]),M],E(),o=C}function p(M,w,A=0,T=null){let E=M.map(l),C=Am(E),L=Gh(Vh(Hl(E[1],E[0]),Hl(E[2],E[0])));L&&(T&&Hb(L,Hl(C,l(T)))<0&&(E.reverse(),L=L.map(R=>-R)),i.push({vertices:E,normal:L,center:C,rgb:Bb(w),material:A,double:!T,bone:o}))}function f(M,w,A,T=0,E=A){let C=Am(M.concat(w)),L=M.length;L>2&&p(M,A,T,C),w.length>2&&p(w,E,T,C);for(let R=0;R<L;R++){let I=(R+1)%L,N=w.length===1?[M[R],M[I],w[0]]:[M[R],M[I],w[I],w[R]];p(N,A,T,C)}}function _(M,w,A,T,E,C,L,R=0,I=L){f(Bl(M,w,A,T,C),Bl(M,w+E,A,T,C),L,R,I)}function m(M,w,A,T,E,C,L,R,I,N=0){f(Bl(M,w,A,T,C),L&&R?Bl(M,w+E,A,L,R):[[M,w+E,A]],I,N)}function x(M,w,A,T,E,C,L=12,R=T,I=0,N=C,P=0){f(Rm(M,w,A,T,L,P),R>0?Rm(M,w+E,A,R,L,P):[[M,w+E,A]],C,I,N)}function v(M,w,A,T,E=5,C=0){let L=Gh(Hl(w,M));if(!L)return;let R=Gh(Vh(L,Math.abs(L[1])>.95?[1,0,0]:[0,1,0])),I=Vh(L,R),N=[M,w].map(P=>Array.from({length:E},(O,k)=>{let H=k*st/E;return P.map((j,$)=>j+A*(Math.cos(H)*R[$]+Math.sin(H)*I[$]))}));f(N[0],N[1],T,C)}function u(M,w,A,T,E,C,L=et){p([[M-T/2,w,A],[M+T/2,w,A],[M+T/2,w+E,A],[M-T/2,w+E,A]],C,L)}function b(M,w,A,T,E,C=.7){r.push({at:l([M,w,A]),r:T,color:E,strength:C})}function d(M,w,A,T,E){a.push({at:l([M,w,A]),length:T,color:E})}function y(M,w,A,T,E={}){n.push({type:M,at:l([w,A,T]),...E})}function S(M,w,A,T,E,C,L=pn){let R=Math.cos(E+s[3]),I=Math.sin(E+s[3]),N=l([w,A,T]),P=([k,H,j])=>[k*R-j*I,H,k*I+j*R],O=k=>P(k).map((H,j)=>N[j]+C*H);for(let k of M.faces){let H=k.vertices.map($=>O(cs($,k.bone,L))),j=P(cs(k.normal,k.bone,L,!0));i.push({...k,vertices:H,normal:j,center:O(cs(k.center,k.bone,L)),bone:null})}for(let k of M.glows)r.push({...k,at:O(k.at),r:k.r*C});for(let k of M.flags)a.push({...k,at:O(k.at),length:k.length*C})}return t({at:c,joint:h,place:S,face:p,loft:f,drum:x,box:_,roof:m,beam:v,pane:u,glow:b,flag:d,accent:y}),{id:e,faces:i,glows:r,flags:a,accents:n}}var pn=Object.freeze([0,0,0,0]);function cs(e,t,i,r=!1){if(t&&t[3]===5)return r||!i[3]?e:[e[0],e[1]+i[3],e[2]];if(!t||!i[t[3]-1])return e;let a=i[t[3]-1],n=Math.cos(a),s=Math.sin(a),o=r?0:t[0],l=r?0:t[1],c=r?0:t[2],h=e[0]-o,p=e[1]-l,f=e[2]-c;return t[3]===1?[o+h*n-f*s,e[1],c+h*s+f*n]:[o+h*n-p*s,l+h*s+p*n,e[2]]}function Cm(e){let t=0;for(let l of e.faces)t+=(l.vertices.length-2)*3;let i=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*4),n=new Float32Array(t*4),s=0,o=0;for(let l of e.faces){let c=l.vertices,h=l.rgb[0]/255,p=l.rgb[1]/255,f=l.rgb[2]/255;for(let _=1;_<c.length-1;_++)for(let m=0;m<3;m++){let x=c[m?_+m-1:0];i[s]=x[0],i[s+1]=x[1],i[s+2]=x[2],r[s]=l.normal[0],r[s+1]=l.normal[1],r[s+2]=l.normal[2],a[o]=h,a[o+1]=p,a[o+2]=f,a[o+3]=l.material,l.bone&&(n[o]=l.bone[0],n[o+1]=l.bone[1],n[o+2]=l.bone[2],n[o+3]=l.bone[3]),s+=3,o+=4}}return{position:{size:3,data:i},normal:{size:3,data:r},joint:{size:4,data:n},surface:{size:4,data:a}}}var Vb=[["merlin","梅林","good","兜帽下的一点星光，金绶斜披过肩。","辨认潜伏的邪恶同伴，暗中引导远征。"],["percival","派西维尔","good","银盔如隼，双手拢在身前。","辨别梅林和莫甘娜，掩护梅林。"],["servant","忠臣","good","兜帽下是整面鸢盾，盾心有金色徽记。","观察组队和投票，协助远征成功。"],["assassin","刺客","evil","暗红兜帽与交叠的短披肩，斗篷斜落。","隐藏立场，寻找真正的梅林。"],["morgana","莫甘娜","evil","覆面长纱，月牙杖中悬着一颗星。","让派西维尔误认你是梅林。"],["mordred","莫德雷德","evil","尖冠与面甲连为一体，双肩如峰。","梅林看不见你。隐藏立场，阻碍远征。"],["oberon","奥伯伦","evil","双环在身后若隐若现，肩章上有独冠。","不与其他邪恶角色相认，独自寻找同伴。"],["minion","爪牙","evil","玄铁兜帽，一侧立着独眼长幡。","与邪恶同伴配合，设法阻碍远征。"]],pr=Object.fromEntries(Vb.map(([e,t,i,r,a])=>{let n=e==="servant"?"loyal-servant":e;return[e,{key:e,name:t,side:i,signature:r,goal:a,painting:"./art/avalon/figures/"+n+"-v5.jpg",seal:"./art/avalon/seals/"+n+(e==="percival"?"-v10":"-v5")+".jpg"}]})),$l=Object.fromEntries(Object.values(pr).map(e=>[e.name,e])),ca=1512995,$h=592146,Gl=16771241,Gb={merlin:[2368310,4210769,5325878,11632976,16700547,16772783],percival:[2499377,3684423,6510944,11704956,16772034,16768398],servant:[2564914,4340033,6574918,12029022,15912342,16769442],assassin:[2169127,4403261,5845306,10041394,14841936,16750709],morgana:[2627879,4990005,8989754,12872019,16755327,16763801],mordred:[2365735,4337984,4470077,8929851,13793106,16733748],oberon:[2367538,4207942,5587014,9921355,15243630,16759418],minion:[2104105,3551804,6308410,9982020,15045479,16738367]};function Lm(e,t,i,r,a,n=.2){let s=r/2,o=a/2,l=Math.min(s,o)*n;return[[e-s+l,t,i-o],[e+s-l,t,i-o],[e+s,t,i-o+l],[e+s,t,i+o-l],[e+s-l,t,i+o],[e-s+l,t,i+o],[e-s,t,i+o-l],[e-s,t,i-o+l]]}function Im(e,t){let[i,r,a,n,s,o]=Gb[t],{box:l,loft:c,beam:h,drum:p,face:f,at:_,joint:m,glow:x}=e,v=(R,I,N,P,O,k)=>x(R,I,N,P,O,k),u=(R,I,N,P,O,k,H=i,j=0)=>l(R,I-O/2,N,P,O,k,H,j),b=(R,I,N,P,O,k,H,j=0,$=.22)=>c(Lm(R,I,N,P,k,$),Lm(R,I+O,N,P,k,$),H,j),d=(R,I,N,P,O=z)=>h(R,I,N,P,5,O),y=(R,I,N,P,O,k,H=z)=>{let j=[[R-P,I,N],[R,I+O,N],[R+P,I,N],[R,I-O,N]];for(let $=0;$<4;$++)f([j[$],j[($+1)%4],[R,I,N+P*.6]],$===0?o:k,$===0?et:H)},S=(R,I,N,P,O=o)=>{u(R,I,N,P*1.7,P*.24,4,O,et),u(R,I,N,P*.24,P*2.5,4,O,et),y(R,I,N+2,P*.43,P*.58,Gl,et)},M=(R,I,N,P,O,k,H,j,$=1,ee=26)=>{for(let se=0;se<ee;se++){let ce=k+(H-k)*se/ee,X=k+(H-k)*(se+1)/ee,ne=(ae,q)=>[R+Math.cos(ae)*q,I+Math.sin(ae)*q*$,N],te=se<ee*.44?j:s;f([ne(ce,P-O),ne(ce,P),ne(X,P),ne(X,P-O)],te,z),f([ne(ce,P),[...ne(ce,P).slice(0,2),N-4],[...ne(X,P).slice(0,2),N-4],ne(X,P)],n,z)}};function w(R,I,N,P,O){if(R==="merlin"||R==="minion"||R==="percival"){for(let k of[-1,1])d([I-k*O,N,P],[I,N+O*.49,P],1.7,s),d([I-k*O,N,P],[I,N-O*.49,P],1.7,n);y(I,N,P+1,O*.23,O*.41,o),R==="merlin"&&M(I,N,P-1,O*.74,1.5,0,st,n)}else if(R==="servant"){d([I-O,N+O*.65,P],[I+O,N+O*.65,P],2.2,s);for(let k of[-1,1])d([I+k*O,N+O*.65,P],[I+k*O*.76,N-O*.24,P],2,n),d([I+k*O*.76,N-O*.24,P],[I,N-O,P],2,s);d([I,N+O*.95,P+1],[I,N-O*1.28,P+1],1.9,s)}else if(R==="morgana")M(I,N+O*.98,P,O*.87,3,Math.PI*.95,st+.16,n),M(I,N-O*.98,P,O*.87,3,-.16,Math.PI+.16,n),S(I,N,P+2,O*.28);else if(R==="mordred"){M(I,N,P,O*.62,O*.17,0,st,s);for(let k=0;k<8;k++){let H=$=>[I+Math.cos($)*O*.57,N+Math.sin($)*O*.57,P],j=k*st/8;f([H(j-.21),H(j+.21),[I+Math.cos(j)*O,N+Math.sin(j)*O,P]],s,z)}y(I,N,P+1,O*.16,O*.26,o)}else if(R==="oberon"){for(let k=-1;k<=1;k++)u(I+k*O*.61,N,P,4,k===0?1.5*O:O,4,s,z);u(I,N-O*.34,P,O*1.44,4,4,n,z),S(I+O*.88,N+O*.83,P+2,3)}else R==="assassin"&&(M(I,N,P,O,O*.24,.7,5.7,n),S(I+O,N,P,5))}let A=["merlin","morgana","mordred","oberon"].includes(t),T=t==="merlin"||t==="morgana"||t==="oberon";p(0,-110,0,98,7,ca,16,106),p(0,-103,0,106,5,n,16,106,z),p(0,-98,0,106,11,i,16,99,z),p(0,-87,0,99,3,s,16,95,z),p(0,-84,0,95,2,ca,16,95);for(let R=0;R<16;R++)_(0,0,0,R*st/16,()=>u(0,-93,102,R%4?4:10,4,4,R%4?n:o,z));let E=t==="assassin"?-32:t==="morgana"?-24:t==="percival"?-13:0;for(let R=-5;R<=5;R++){let I=R*.344,N=t==="assassin"?9-Math.max(0,R)*.8:9;for(let P=0;P<N;P++){let O=P/8,k=68+O*O*34+(R%2===0?8:0),H=Math.sin(I)*k+E*O*O,j=-Math.cos(I)*k*.85-12,$=87-P*19.1,ee=R%2?i:r;_(H,$,j,-I,()=>{u(0,0,0,36+O*10,24,19,ee),u(0,1,-9,12,23,4,R%2?ca:i),Math.abs(R)===5&&u(R<0?-11:11,0,-1,5,23,22,n,z),P===8&&(u(0,-10,0,42,4,20,n,z),u(0,-14,0,41,7,21,i))})}}_(E*.09,0,-90,Math.PI,()=>{for(let R=0;R<6;R++)u(0,74-R*12,0,54-R*4,15,5,ca);w(t,0,54,5,17),t==="merlin"&&d([0,81,6],[0,29,6],2,n);for(let R of[-1,1])for(let I=0;I<9;I++){let N=I/8,P=R*(46+N*N*23)-E*N*N+E*.09;u(P,86-I*19,22*N*N-12,4,20,4,I===7?s:a,z),I===7&&y(P,86-I*19,23*N*N-8,5,8,n)}});for(let R of[-1,1])u(R*26,-22,0,35,99,42,i),u(R*26,-49,5,40,52,47,a,z),u(R*26,-64,11,41,29,62,ca),u(R*26,-76,15,44,11,67,r),u(R*26,-70,32,38,6,26,n,z);if(A)for(let R=0;R<8;R++){let I=16-R*12;b(0,I,-5,90+7*R,14,61+R*6,i),u(-23-R*3,I+6,29+R*3,10,14,5,r),u(4+R*.6,I+6,28+R*3,7,14,4,a),u(6+R*.6,I+6,31+R*3,2.5,14,2.5,n,z),u(39+R*2,I+6,27+R*3,9,14,8,r),R===7&&b(0,I,-4,140,4,101,n,z)}if(b(0,3,-3,101,90,70,r),b(0,1,0,104,16,74,ca),u(0,9,39,21,13,6,n,z),!T){for(let R=0;R<5;R++){let I=42+R*4;u(0,25+R*14,24,I*2,16,29,R%2?r:a,z),u(0,19+R*14,39,I*2,4,5,n,z)}u(0,47,42,7,69,6,s,z)}for(let R of[-1,1]){let I=R*63;m(R<0?2:3,I,84,-6,()=>{u(I,45,-1,32,102,46,i),u(I,2,8,33,30,40,r,z),u(I,-16,16,28,17,28,ca);for(let N=0;N<3;N++){let P=t==="mordred"?N*4:0;b(I+R*(6+P),68+N*10,-4,51-N*3,12,70-N*3,N===2?a:r,z),u(I+R*(6+P),70+N*10,31-N*1.4,48-N*3,3,3,N===2?s:n,z)}if(t==="mordred"){for(let N=0;N<3;N++)u(R*(88+N*8),95+N*6,1,22-N*4,11,46-N*13,a,z);u(R*107,111,2,10,4,20,s,z)}t==="oberon"&&R===1&&w("oberon",70,80,34,13)})}let C=t==="percival"||t==="mordred",L=t==="morgana";if(m(1,0,105,0,()=>{if(C){let R=t==="mordred",I=R?2828084:6512481;b(0,101,1,135,104,113,I,z,.33),b(0,204,-2,115,21,99,a,z,.36),b(0,221,-2,82,12,74,r,z);for(let N of[-1,1]){b(N*62,128,-5,22,70,78,a,z),u(N*58,145,40,20,81,41,I,z),u(N*56,144,61,5,76,7,n,z),u(N*26,158,58,52,14,6,$h);for(let P=0;P<5;P++){let O=N*(11+P*10),k=165+P*4;u(O,k,64,13,8,8,P<3?s:n,z),u(O,k-9,64,14,9,5,$h),u(O,k-8,67,10,3,5,R?14894393:16768931,et)}for(let P=0;P<3;P++)u(N*(18+P*12),125,61,6,27+P*5,5,R?ca:r);if(!R){for(let P=0;P<4;P++)u(N*(9+P*13),181+P*6,57-P*3,14,18,13,a,z);u(N*69,171,11,11,24,22,s,z)}}u(0,151,67,14,106,18,R?ca:s,z),u(0,171,77,6,75,8,R?n:Gl,z);for(let N=0;N<5;N++){b(0,110+N*16,-51,118-N*3,7,18,N%2?a:r,z);for(let P of[-1,1])u(P*69,134+13*N,-8-N*4,9,6,40,N%2?r:n,z)}if(R){b(0,200,0,155,12,137,a,z),b(0,209,0,149,4,126,n,z),b(0,213,0,145,6,119,r,z);for(let N=0;N<10;N++)_(0,0,0,N*st/10,()=>{let P=N===0?59:N%2===0?50:26;u(0,221+P*.27,54,21,P*.64,20,a,z),u(0,221+P*.7,55,12,P*.36,13,n,z),u(0,220+P*.94,54,5,P*.26,6,s,z),u(0,211+P*.46,65,4,P*.72,3,n,z)});y(0,209,74,10,14,14895672)}else{for(let N=0;N<6;N++)u(0,191+N*10,57-N*7,17,14,19,n,z),u(0,197+N*10,65-N*7,7,11,10,Gl,z);y(0,149,78,12,32,s);for(let N of[-1,1])for(let P=0;P<4;P++)u(N*(14+P*11),139-P*4,66-P*2,13,29-P*3,7,a,z),u(N*(14+P*11),147-P*5,69-P*2,14,4,4,n,z)}}else{let R=L?2693414:t==="assassin"?3153971:i,I=t==="merlin"?7:t==="assassin"?6:5,N=t==="assassin"?-11:L?3:0;b(0,102,-14,146,103,111,R,0,.34);for(let P=0;P<I;P++){let O=P/(I-1),k=144-110*O;b(N*O,200+P*9,-9+15*O,k,11,124-79*O,P===I-1?a:r,0,.28),O>.65&&u(N*O,204+P*9,49-22*O,k*.52,7,6,a,z)}u(0,150,46,117,99,27,$h);for(let P of[-1,1])for(let O=0;O<4;O++)u(P*(35+6*O),190-19*O,-68,12,24,7,O%2?i:r),u(P*72,187-17*O,-21+O*7,8,20,15,O%2?i:r);u(0,152,-70,6,105,6,r),y(0,184,-74,5,8,a);for(let P of[-1,1]){u(P*58,147,44,25,101,39,R);for(let O=0;O<6;O++){let k=P*(57-O*10)+N*O/7,H=171+O*7;u(k,H+9,52,22,26,30,r),u(k,H,67,16,6,6,O>3?s:n,z),u(k,H-5,66,15,5,4,a,z)}for(let O=0;O<6;O++){let k=P*(58+(O<3?1:4));u(k,105+11*O,64,7,13,7,O>=4?n:a,z),u(P*72,130+O*11,9,6,16,60,r)}}if(u(N*.6,212,67,13,11,9,s,z),t==="merlin"){S(0,154,64,18);for(let P of[-1,1])u(21*P,154,65,3,3,3,s,et);for(let P=0;P<4;P++)u(0,219+P*9,50-P*7,8,11,10,n,z)}if(t==="assassin"){for(let P of[-1,1])u(P*21,147,60,11,3,3,13522240,et);for(let P=0;P<3;P++)u(-14+P*8,111+9*P,61,104-P*5,10,9,r)}if(L){for(let P=-3;P<=3;P++){let O=P===0?43:Math.abs(P)===2?31:17;u(P*18,206+O*.45,44,12,O,23,n,z),y(P*18,206+O,47,6,9,s)}for(let P of[-1,1])u(P*68,115,24,23,127,65,i),u(P*70,127,59,6,100,7,a),u(P*50,149,64,6,55,5,n,z),u(P*28,158,61,19,4,4,s,z),u(P*21,130,61,8,42,5,r);y(0,191,70,10,19,15231315),u(0,131,64,5,52,5,n,z)}t==="oberon"&&(M(0,160,-50,110,4,0,st,n,1,40),M(0,160,-48,95,2,0,st,s,1,36),S(88,222,-46,10)),t==="minion"&&(u(0,125,61,85,10,5,r),u(-24,121,65,21,8,3,a))}}),t==="merlin"){v(0,154,66,28,16760142,.5);for(let R=0;R<10;R++)u(-49+R*10,89-R*11,42,23,16,14,n,z),u(-55+R*10,90-R*11,50,9,12,5,s,z),u(55+R*2,62-R*14,39,14,23,15,r),u(45+R*2,62-R*14,46,5,19,6,n,z);w("merlin",-41,84,57,19);for(let R=0;R<7;R++)u(-53-R*4,35-R*17,38+R*2,14,21,16,r)}else if(t==="servant"){for(let R=0;R<11;R++){let I=R<4?102:102-(R-4)*14,N=53-R*12;u(24,N,66,I,14,17,n,z),u(24,N,76,Math.max(3,I-12),12,6,5325623,z)}u(24,54,72,111,6,21,s,z),u(24,2,83,5,90,5,s,z),u(24,29,84,29,4,5,s,z);for(let R of[-1,1])d([24+28*R,13,82],[24+21*R,-14,82],2.2,s),d([24+21*R,-14,82],[24,-29,82],2.2,s);for(let R=0;R<3;R++)u(10+R*11,59,72,9,16,17,r,z)}else if(t==="percival"){for(let R of[-1,1])for(let I=0;I<4;I++)u(R*(58-I*13),27+I*5,30+I*11,28,22,24,a,z),u(R*(56-I*13),34+I*5,39+I*11,26,5,7,n,z);u(0,43,76,43,21,20,a,z);for(let R=0;R<4;R++)u(-15+10*R,42,86,6,16,5,n,z);u(0,-14,71,9,119,9,r,z),u(0,-18,79,4,103,5,Gl,z),u(0,21,76,63,7,12,n,z),w("percival",0,20,86,14)}else if(t==="morgana"){for(let R=0;R<11;R++){let I=-31+Math.sin(R*.58)*21;u(I,69-R*14,47,23,16,14,a),u(I+11,69-R*14,54,5,14,6,s,z)}d([110,-77,42],[110,185,42],3.8,n),M(110,217,42,38,8,-Math.PI*1.26,Math.PI*.26,s),S(110,218,43,11),v(110,218,43,23,16741960,.58),y(110,170,46,8,13,s),u(91,34,39,57,25,19,a,z);for(let R=0;R<3;R++)u(109,26+R*8,52,19,6,10,r,z);for(let R=0;R<8;R++)u(-58-R*6,65-16*R,17+R*3,18+R*2,19,23,r),u(-64-R*6,59-16*R,27+R*3,6,17,6,n,z)}else if(t==="mordred"){w("mordred",0,62,62,24),v(0,158,69,24,14037032,.33),u(0,-24,56,5,97,6,10699320,z);for(let R of[-1,1])for(let I=0;I<7;I++)u(R*(53+3*I),47-17*I,34,13,21,13,i),u(R*(58+3*I),47-17*I,39,4,18,5,n,z)}else if(t==="oberon")for(let R=0;R<5;R++)for(let I of[-1,1]){let N=77-R*24,P=57+R*2;d([I*P,N+12,39],[0,N-16,61],9,r,0),d([I*P,N+16,47],[0,N-11,67],2.6,R===0?s:a)}else if(t==="minion"){u(-97,49,47,8,255,8,a,z),y(-97,194,48,15,34,n),w("minion",-97,180,59,18),u(-82,9,42,44,24,22,r);for(let R=0;R<4;R++)u(-96,-2+R*7,57,18,6,12,a,z);for(let R=0;R<4;R++)u(6,32-R*17,49,83-R*7,6,6,r,z)}else{for(let R=0;R<10;R++)u(-56+R*13,96-R*5,49,20,28,22,r),u(-56+R*13,90-R*5,61,17,5,7,a,z);w("assassin",31,61,66,15);for(let R=0;R<4;R++)u(-67+9*R,87-17*R,52,19,20,14,r);d([68,2,44],[40,-53,65],4,s),u(69,4,43,16,10,11,n,z);for(let R=0;R<7;R++)u(-66-R*6,41-R*15,13,19,22,53,r)}}var yt=14654531,Or=16771244,mi=16773584,zr=10444845,Tt=1052700,Wh=2104880,us=4014675,ua=11978975,Wl=8579041,_t=[-1,1];function hs(e){let{box:t,loft:i,beam:r,face:a,drum:n,joint:s}=e,o=(x,v,u,b,d,y,S,M=0,w=S)=>t(x,v-d/2,u,b,d,y,S,M,w);function l(x,v,u,b,d,y){let S=b/2,M=d/2,w=Math.min(S,M,y);return[[x-S+w,v,u-M],[x+S-w,v,u-M],[x+S,v,u-M+w],[x+S,v,u+M-w],[x+S-w,v,u+M],[x-S+w,v,u+M],[x-S,v,u+M-w],[x-S,v,u-M+w]]}function c(x,v,u,b,d,y,S,M=0,w=8,A=S){i(l(x,v-d/2,u,b,y,w),l(x,v+d/2,u,b,y,w),S,M,A)}function h(x,v,u,b,d=0){i(x.map(([y,S])=>[y,S,v-u/2]),x.map(([y,S])=>[y,S,v+u/2]),b,d)}function p(x,v,u,b,d,y=mi){let S=[[x-b,v,u],[x,v+b*1.25,u],[x+b,v,u],[x,v-b*1.25,u]];for(let M=0;M<4;M++)a([S[M],S[(M+1)%4],[x,v,u+b*.65]],M===0?y:d,M===0?et:z)}function f(x,v,u,b,d,y,S=14){let M=w=>[x+Math.cos(w*st/S)*b,v+Math.sin(w*st/S)*b,u];for(let w=0;w<S;w++)r(M(w),M(w+1),d,y,4,z)}function _(x,v){n(0,-111,0,93,7,Tt,20,101),n(0,-104,0,101,5,v,20,101,z),n(0,-99,0,101,11,x,20,95),n(0,-88,0,95,3,v,20,92,z),n(0,-85,0,91,1,2630962,20);for(let u of _t)o(u*22,-94,97,11,4,4,v,z);p(0,-94,99,6,v)}function m({cloth:x,trim:v,lining:u,hand:b,accent:d=yt,shoes:y=3481642}){_(u,d);for(let S of _t){let M=24*S;o(M,-36,0,35,68,40,u),c(M,-67,6,40,30,58,y),c(M,-81,6,42,6,60,Tt),o(M,-56,1,39,9,48,v),o(M,-55,26,9,7,3,d,z);let w=65*S;s(S<0?2:3,w,66,0,()=>{c(w,33,0,34,77,46,x),c(w,68,0,40,24,51,x),o(w,5,2,36,13,48,u),o(w,10,2,37,5,49,d,z),o(w,-11,5,31,24,36,b),o(w-11*S,-8,24,12,14,11,b)})}c(0,29,0,96,111,61,x),c(0,-15,0,102,22,65,u),c(0,-24,0,103,5,66,v),o(0,20,32,27,81,6,u),o(0,83,1,83,20,59,v);for(let S of _t){o(S*32,27,33,27,98,9,x),o(S*42,8,34,10,33,7,u);for(let M=0;M<3;M++)o(S*24,3+M*17,40,5,5,4,d,z);o(S*27,31,-31,5,98,5,u)}o(0,4,-35,70,11,8,u),o(0,4,-40,19,15,5,d,z),o(0,4,-43,10,7,5,Tt)}return{b:o,step:c,panel:h,gem:p,hoop:f,pedestal:_,suit:m}}var jh=[[16743990,9911334,16770749,1398615,2525561,16768432,9367211],[2697022,1381665,7365504,4272470,8665429,10363961,16701011],[16775143,12363662,16776172,2377601,4285856,16774872,7684375],[8029331,3751505,14866629,7877942,11422020,3221818,16763216],[16771288,12484989,16774875,9908550,13060955,16764300,9450569],[2304063,1250853,4671588,3228792,4745112,9404510,11790079],[11361072,7026984,15314030,3686965,5857349,10360886,16757836],[9994611,3550005,16769465,5386298,8671317,2365220,8768447],[15330288,2434611,16775148,1597012,2257260,16772543,8572401],[16758599,9911577,16770732,2253412,2850944,15704894,13336897]],Pm=["赤耳白颊，孔雀绿外套搭象牙色领巾。","琥珀眼、金单片镜与暗红领结。","心形白面，蓝金披肩上扣着苍蓝宝石。","灰白鬓毛与深色高领。","粉耳长长，石榴红绒装配金别针。","黑羽长喙，外套一抹靛蓝。","圆耳棕毛，酒红领结。","眼周有深色斑纹，尾巴上有横纹。","黑色额纹、冰蓝眼，墨绿燕尾服。","鬃毛一层叠一层，围着金色领巾。"];function Dm(e,t){let[i,r,a,n,s,o,l]=jh[t],{b:c,step:h,gem:p,suit:f,panel:_,hoop:m}=hs(e),x=t===0,v=t===1,u=t===2,b=t===3,d=t===4,y=t===5,S=t===6,M=t===7,w=t===8,A=t===9,T=b||y?ua:yt;f({cloth:n,trim:s,lining:2367799,hand:i,accent:T});for(let E of _t)if(_([[E*17,19],[E*54,76],[E*28,92],[E*11,64]],41,12,s),e.beam([E*16,20,48],[E*50,75,48],2.5,T,4,z),h(E*42,58,-27,33,40,35,s),u||y)for(let C=0;C<4;C++)h(E*(29+5*C),44-C*23,-42-C*4,44,39,17,C%2?n:s);if(S||v){c(0,37,41,24,72,7,mi);for(let E of _t)_([[E*4,59],[E*29,76],[E*31,44]],54,12,o);c(0,60,57,19,19,14,11680316)}else if(b){for(let E=0;E<3;E++)h(0,65+9*E,0,106+E*4,10,93,E%2?4734280:o);for(let E=0;E<5;E++)c(-17,57-E*14,44,24,13,12,E%2?o:6902362)}else{for(let E=0;E<4;E++)h(E%2?4:0,71-E*13,45,57-E*10,15,13,o);p(0,65,54,11,u?1465026:T)}if(!u&&!y&&!S){let E=d?2:x||M||v?6:4;for(let C=0;C<E;C++){let L=x||d?33:v?17:23,R=M&&C%2?r:i;x&&C>=4&&(R=a),w&&C%2&&(R=Tt),c(19+C*10,-28+C*8,-36-C*9,L,L+6,L,R)}}e.joint(1,0,98,0,()=>{let E=d?-7:0;h(0,157+E,0,150,130,126,i,0,14);for(let C of _t)c(C*35,141+E,-61,41,43,13,i);if(h(0,217+E,-3,126,18,108,i),d)for(let C of _t)c(C*37,239,-9,34,71,37,i),c(C*38,273,-9,23,13,28,i),c(C*37,241,12,17,51,7,14979979),c(C*37,263,14,10,11,5,16762535);else if(x||v||b)for(let C of _t){for(let L=0;L<4;L++)c(C*(50+5*L),219+L*16,0,52-L*12,19,46-L*6,L===3?x?Tt:r:i);c(C*55,233,24,22,22,8,v?12546938:14054480),c(C*62,246,20,11,15,7,16034945),c(C*69,147,38,24,29,48,a),c(C*74,134,27,20,17,43,a)}else if(!u&&!y)for(let C of _t)h(C*56,220,0,45,41,41,w?Tt:r),c(C*56,225,19,29,25,9,i),c(C*56,225,26,16,16,6,S?4334641:14385787);if(A){for(let C of _t){for(let L=0;L<6;L++){let R=L===0||L===5?66:L===3?91:81;h(C*R,99+L*26,-4,34-L*.4,44,125+L,L%2?11290909:13395494),c(C*(R-5),105+L*26,61+L*.6,29-L*.4,33,26,L%2?16623154:14843171)}h(C*34,238,-3,71,32,117,14711590),c(C*33,248,44,63,20,47,16229423)}c(0,245,15,51,47,95,15239214),c(0,231,60,38,27,27,16759105)}if(u){for(let C of _t){for(let L=0;L<4;L++)c(C*(38-6*L),176-L*22,64,73-L*11,29,16,L%2?mi:a),c(C*(68-11*L),170-L*22,70,11,27,17,15257514);h(C*38,195,63,59,22,29,a);for(let L=0;L<4;L++)c(C*(14+L*11),201-L*4,82,12,8,5,14335114);c(C*37,161,76,46,44,13,r),c(C*37,159,83,38,36,10,Tt),c(C*33,165,90,10,12,4,mi,et);for(let L=0;L<3;L++)c(C*(76-L),184-L*26,-7-L*4,18,37,57-L*3,L%2?a:15586219)}c(0,126,84,19,38,31,yt),c(0,108,95,11,19,22,zr);return}if(y){for(let C of _t)for(let L=0;L<4;L++)c(C*(57+L*5),198-L*24,-20,35,34,80,L%2?3555681:i),c(C*(44-L*7),221+L*7,-46-L*13,24,19,35,L%2?us:i);c(0,128,82,70,31,63,Tt),c(0,139,99,49,24,66,3356743),c(0,128,128,29,20,35,2564913),c(0,120,140,18,19,20,Tt),c(0,152,111,16,5,44,5726852);for(let C of _t)for(let L=0;L<3;L++)c(C*(24+L*16),182+4*L,64,22,7,9,4806265)}for(let C of _t){if(!y){if((x||b||v||M||w)&&(c(C*41,133,62,54,19,15,a),c(C*55,145,62,29,19,12,a),c(C*29,118,65,48,28,20,a)),(x||b)&&(c(C*47,199,63,44,9,9,a),c(C*34,187,65,32,8,9,r),c(C*64,177,33,25,12,76,r)),M&&(c(C*41,167,71,64,39,16,r),c(C*48,154,76,48,18,12,r),c(C*51,193,64,42,9,13,a),c(C*64,144,47,35,26,49,r),c(C*49,122,61,18,13,9,a)),w){c(C*19,213,55,15,23,27,Tt),c(C*34,196,62,23,7,11,r);for(let I=0;I<3;I++)c(C*(61+I*3),185-I*21,36,30,9,71,r);c(C*19,122,93,14,6,7,Tt)}if(d&&c(C*47,138,65,27,9,6,16034966),(v||S||A)&&c(C*36,190,64,26,6,7,v?6706032:r),A)for(let I=0;I<3;I++)c(C*(48+I*5),125+I*26,66,11,11,12,16233289);if(x||b||M||v||S)for(let I=0;I<3;I++)c(C*(74+I),168-I*20,-16+I*5,8,12,34-I*6,I===0?r:a)}let L=M?82:66,R=165+(d?-4:0);c(C*34,R,L,23,27,8,Tt),c(C*34,R-3,L+5,15,16,5,l,z),c(C*34,R,L+8,7,15,4,Tt),c(C*30,R+7,L+11,7,7,4,mi,et)}if(!y){let C=x||b?56:d?22:33;h(0,117,69,57,29,34,a);for(let L of _t)c(L*14,132,69+C*.36,30,27,C,a);if(c(0,145,69+C*.83,27,15,14,d?13260903:Tt),c(0,138,69+C*.88,14,9,10,d?12740463:Tt),w||v||d)for(let L of _t)for(let R=0;R<2;R++)e.beam([L*27,129+R*7,89],[L*76,124+R*16,83],1.4,v?Or:8481385,4);d&&c(0,113,86,15,12,11,mi),w&&c(0,214,62,8,38,13,Tt),v&&(m(35,163,83,26,3,yt,12),e.beam([61,161,84],[73,186,51],3,yt,4,z),e.beam([57,143,85],[72,85,59],1.7,yt,4,z),p(72,94,60,6,Or))}})}var ds=[["新月","象牙白面具，额前一弯月，黑羽簇成冠。",1271139,534843,16770734,2497838,16765828],["金狮","金鬃团成卷，狮面下是一层层丝质领巾。",2109517,1055278,15904334,6305563,15579748],["长喙","三角帽镶着金边，银白长喙向下弯。",2179408,1516088,16772562,12102307,15841639],["翠蝶","鎏金线勾出四片翡翠蝶翼。",1402469,730683,1620136,3153968,16764793],["曜日","兜帽围着一整圈金色日芒。",1269873,1058103,16434015,3219769,16301908],["丑角","黑白菱格交错，尖帽两端各坠一枚铃。",3748936,1775659,16772033,3416879,14789470],["银鸮","银羽层叠，眼角上扬，肩上披着孔雀羽。",484199,599611,14738403,11511968,14476522],["蔷薇","黑金卷纹面具，发鬓别着一朵红玫瑰。",6697274,2235698,3416882,2496040,15248723]],jl=1153415,mo=12154166,Um=10298676;function Nm(e,t){let[,,i,r,a,n,s]=ds[t],{b:o,step:l,panel:c,gem:h,suit:p}=hs(e),f=t===1||t===4||t===6?z:0,_=t===7?13705798:t===6?Wl:t===5?Or:jl,m=(v,u,b,d)=>e.beam(v,u,b,d,5,z),x=t===4||t===0||t===3||t===7;p({cloth:i,lining:r,trim:s,accent:s,hand:t===5?mi:r});for(let v=0;v<5;v++){l(0,56-v*24,-39-v*6,117+v*8,32,18,r),o(0,48-v*24,-49-v*6,93+v*8,4,4,i);for(let u of _t)o(u*(50+4*v),56-v*24,-49-v*6,8,26,5,s,z)}o(0,-50,-73,141,6,8,s,z);for(let v of _t){c([[18*v,9],[v*76,97],[v*45,104],[v*17,64]],41,11,i),m([v*16,8,49],[v*71,91,49],2.6,s);for(let u=0;u<5;u++)o(v*(42-u*5),62-u*7,51,5,5,4,s,z);if(x)for(let u=0;u<3;u++)l(v*(46+8*u),81+u*9,-11-u*10,43,39-u*5,89,i),o(v*(44+10*u),96+u*8,27-u*8,38,5,19,s,z)}if(t===1||t===2)for(let v=0;v<4;v++){l(0,71-v*15,56,40+v*7,17,12,v%2?16047542:mi);for(let u of _t)o(u*(13+v*2),70-v*15,64,6,15,5,13612945)}else if(t===5){for(let v=0;v<13;v++){let u=st*v/13;l(72*Math.cos(u),76+6*Math.sin(u),58*Math.sin(u),33,23,29,mi),o(72*Math.cos(u),66+6*Math.sin(u),58*Math.sin(u),24,5,25,s,z)}for(let v of _t)for(let u=0;u<3;u++)h(v*30,44-u*26,41,12,u%2?mi:s)}else if(t===6)for(let v of _t)for(let u=0;u<5;u++){let b=v*(47+u*11),d=57+u*4;c([[b-v*16,d+13],[b,d+33],[b+v*18,d+28],[b+v*9,d-13]],36-u*2,14,u%2?jl:i),h(b,d+18,49-u*2,7,Wl)}else{o(0,44,42,27,60,11,r);for(let v=0;v<3;v++)h(0,48-v*22,51,6,s)}h(0,66,70,13,_,Or),e.joint(1,0,103,0,()=>{l(0,156,-8,149,129,119,n,0,15),l(0,219,-9,115,16,101,n),o(0,133,19,108,77,68,t===3?16108697:r);for(let b of _t){if(o(b*70,165,2,23,16,109,s,z),t!==1&&t!==4)for(let d=0;d<3;d++)l(b*81,148+d*29,d%2?-16:-28,20,26,28,n),o(b*91,149+d*29,d%2?-16:-28,8,10,15,d===1?s:t===6?ua:i,z);l(b*69,146,-13,30,98,89,n);for(let d=0;d<3;d++){let y=t===2||t===6?14800062:t===1?mo:4863297;l(b*(71+3*(d%2)),177-29*d,22,25-d,31,44,d%2?n:y),o(b*72,186-29*d,45,17,5,6,y),l(b*(47-d*5),173-28*d,-64,40,28,23,n)}(x||t===6)&&(o(b*73,109,40,5,24,6,s,z),h(b*73,100,48,9,_))}if(x||t===6){for(let b=0;b<4;b++)l(0,192-b*28,-64,70-b*12,30,46-b*4,n);o(0,139,-85,58,14,11,s,z),h(0,141,-93,12,_)}let u=t!==3?a:16770495;l(0,163,52,129,96,36,u,f,15),l(0,112,54,101,28,39,u,f),l(0,100,58,66,12,32,u,f);for(let b of _t)if(o(b*32,159,71,41,21,8,Tt),o(b*51,166,72,13,17,8,Tt),o(b*39,165,76,16,3,3,5394788),o(b*48,178,71,33,6,5,s,z),o(b*29,174,71,23,6,6,s,z),t!==6&&t!==2&&t!==3)for(let d=0;d<4;d++)o(b*(44-6*d),143-d*5,75,9,6,5,s,z),o(b*(56-3*d),125+d*6,74,5,8,4,s,z);if(t!==2&&t!==6&&t!==1&&(l(0,145,75,18,31,20,u,f),o(0,131,86,20,7,10,s,z),o(0,115,75,26,6,7,t===5?Tt:zr),o(0,110,76,17,5,6,s,z)),t===0){for(let b of _t){for(let d=0;d<6;d++){let y=(41+11*d)*b,S=211+Math.sin(d*.44)*(b<0?53:44);l(y,S,17-d*4,21,23,25,Tt),o(y+8*b,S+6,28-d*4,15,14,9,i),o(y-6*b,S-9,27-d*4,14,12,7,1523021),l((29+d*9)*b,219+Math.sin(d*.41)*37,37,16,19,23,3156035),o((32+d*9)*b,227+Math.sin(d*.41)*37,52,9,9,7,d%2?i:zr)}l(b*48,211,35,36,20,26,zr,z),h(b*49,213,50,12,s);for(let d=0;d<3;d++)o(b*(23+12*d),207,65,8,6,9,yt,z)}for(let b of _t)for(let d=0;d<4;d++)o(b*(22-3*d),200-d*5,73,8+d*2,7,6,zr,z);o(0,182,74,20,8,6,mo,z),h(0,214,68,8,_)}else if(t===1){for(let b=0;b<16;b++){let d=b*st/16,y=83*Math.cos(d),S=171+79*Math.sin(d),M=b%2?yt:mo;l(y,S,11,38,38,117+b*.17,M,z),l(y,S,69,31,29,19,s,z),o(y+4,S-2,81,14,15,7,zr),o(y+6,S+2,87,8,6,7,Or,z)}for(let b of _t)l(b*17,125,80,33,28,29,16039012,z),o(b*29,178,82,40,12,12,mo,z),o(b*19,113,95,14,6,4,zr);l(0,156,80,25,53,21,s,z),l(0,139,98,36,16,17,5976614),l(0,105,80,49,13,26,mo,z)}else if(t===2){l(0,215,-3,194,19,159,r),l(0,222,-5,154,35,112,r),c([[-94,209],[0,193],[96,209],[0,253]],69,23,1516856);for(let b of _t){m([b*95,209,84],[0,251,84],5,yt),c([[b*72,211],[b*106,228],[b*98,266],[b*57,225]],28,37,r);for(let d=0;d<5;d++){let y=-53-d*12,S=218+d*11;b<0&&o(y,S,-7,24,22,19,d%2?jl:i)}o(b*54,142,73,10,19,5,yt,z)}h(0,223,87,13,s);for(let b=0;b<6;b++)l(0,150-b*8,76+b*14,51-7*b,34-b*3,30,a),o(0,167-b*9,86+b*14,7,5,16,s,z);o(0,99,154,10,14,14,zr,z);for(let b of _t)m([b*21,147,94],[b*6,111,155],2.3,yt)}else if(t===3){for(let b of _t){let d=(y,S,M)=>c(y.map(([w,A])=>[b*w,A]),S,10,M,z);d([[4,151],[12,195],[99,233],[87,185],[49,157]],80,s),d([[11,155],[16,190],[91,224],[81,190],[44,164]],87,jl),d([[10,150],[55,162],[84,143],[58,109],[23,115]],79,yt),d([[17,145],[54,157],[76,142],[55,115],[26,121]],85,1281932),d([[17,154],[30,170],[69,181],[55,158],[33,152]],94,Tt);for(let y=0;y<3;y++){let S=56+y*11,M=201-y*9;h(b*S,M,96,5,Wl),h(b*(62-y*14),133,92,5,Or)}m([b*6,175,90],[b*33,212,85],2,yt),h(b*33,212,87,6,yt)}h(0,158,98,12,yt)}else if(t===4){l(0,164,-27,176,148,115,i,0,24),l(0,235,-25,126,35,106,i);for(let d=0;d<5;d++){l(0,225-d*20,-61-d*8,113-d*19,27,50,r);for(let y of _t)l(y*(84-d),210-d*24,-7,16,13,79,d%2?r:2257268)}for(let d of _t)m([d*84,207,31],[d*76,111,31],3,yt);let b=(d,y)=>[y*Math.cos(d),159+y*Math.sin(d)];for(let d=0;d<20;d++){let y=st*d/20,S=(A,T,E)=>c([b(y-.14,63),b(y+.14,63),b(y+.09,83),b(y+.035,A)],T,10,E,z);S(d%2?106:118,66,11889707),S(d%2?99:111,74,s);let[M,w]=b(y,71);h(M,w,80,6,Or)}for(let d=0;d<3;d++)h(0,188+12*d,77,8,yt)}else if(t===5){for(let b of _t){for(let d=0;d<5;d++)l(b*(34+d*16),222+Math.sin(d*.78)*35,5,56-d*7,37-d*3,108-d*17,(b>0?d%2:!(d%2))?mi:Wh);m([b*99,226,15],[b*102,195,16],3,yt),e.drum(b*102,182,16,12,19,yt,10,9,z),o(b*102,184,18,27,5,25,Or,z);for(let[d,y]of[[29,195],[52,136],[26,116]])c([[d*b-13,y],[d*b,y+18],[d*b+13,y],[d*b,y-18]],78,6,Wh)}l(0,216,15,54,61,104,2499648),h(0,195,79,14,yt),o(0,218,66,92,8,15,s,z)}else if(t===6){for(let b of _t){for(let d=0;d<5;d++){let y=b*(29+12*d),S=185+10*d;c([[y-13,S-28],[y+13,S-28],[y+b*17,S+23]],70-d,13,d%2?ua:a,z),m([y,S-16,78-d],[y+b*9,S+10,78-d],2,9280689)}for(let d=0;d<4;d++)for(let y=0;y<2;y++){let S=b*(22+14*d),M=142-y*20+d*2;c([[S-11,M],[S+11,M],[S,M-24]],82-d-y*2,12,y%2?ua:a,z)}o(37*b,158,78,44,19,9,Tt),o(59*b,166,76,16,17,9,Tt),l(79*b,183,-9,23,104,88,n)}c([[-19,166],[19,166],[0,100]],91,26,10267322,z),c([[-7,158],[7,158],[0,112]],107,8,mi,z)}else{for(let b of _t){for(let d=0;d<4;d++){let y=b*(19+d*13);o(y,188+Math.sin(d*1.1)*11,75,14,8,5,s,z),o(b*(19+d*9),107+d*3,74,10,6,4,yt,z)}m([b*12,140,80],[b*13,174,80],3,s),m([b*50,188,76],[b*59,153,75],3,s),h(b*11,179,77,8,yt)}for(let[b,d,y]of[[-61,213,34],[-78,173,19],[-34,234,19]]){for(let S=0;S<6;S++){let M=st*S/6;l(b+Math.cos(M)*y*.56,d+Math.sin(M)*y*.54,62+S,y,y*.84,y,S%2?Um:13382468)}l(b,d,89,y,y,21,7805234),h(b,d+2,104,y*.28,16738400)}h(0,192,83,12,Um)}})}var Hr={chief:[0,"深蓝制服、金肩章，银色的额发向一侧梳起。",2635610,1120300,5400718,2696503,16168322],officer:[1,"卷起衬衫袖口，黑背带之间垂着一枚金徽。",15590089,2828858,11836293,2169896,14525296],boss:[2,"金边墨镜、短须与敞开的酒红衬衫。",3679535,1775400,7222336,2958386,13865317],insider:[3,"齐耳黑发、金耳坠和一片绯红的高领。",2170673,1381670,4605013,1578280,16758670],double:[4,"一半金边墨镜，一半银色额发。",2564921,1250085,6501443,2892597,14389604]},km=10362935,$b=13948638,Wb=16771479,qh=2703457;function Fm(e,t){let[,,i,r,a,n,s]=Hr[t],{b:o,step:l,panel:c,gem:h,suit:p,hoop:f}=hs(e),_=t==="officer",m=t==="insider",x=t==="double",v=d=>t==="chief"||x&&d<0,u=d=>t==="boss"||x&&d>0,b=(d,y,S,M)=>e.beam(d,y,S,M,5,z);p({cloth:i,trim:a,lining:r,hand:s,accent:_?9859154:m?10188945:yt,shoes:Tt});for(let d of _t){let y=d*65,S=v(d)?Hr.chief[4]:a,M=v(d)?qh:i,w=_?i:v(d)?mi:u(d)?km:7607595;if(o(d*13,50,41,26,65,16,w),c([[d*5,70],[d*18,48],[d*42,80],[d*9,94]],53,8,v(d)||_?mi:w),!_){o(d*30,23,42,36,91,11,M),c([[d*13,11],[d*47,57],[d*30,82],[d*9,49]],52,8,S),e.beam([d*13,11,57],[d*45,55,57],2,v(d)?ua:m?7168628:10309972,4);for(let A=0;A<2;A++)o(d*21,5-A*16,50,6,6,5,v(d)?yt:7890544,z)}if(v(d)){l(y,73,0,41,12,52,qh);for(let A=0;A<3;A++)o(d*(49+10*A),79,4,5,5,47,yt,z);o(d*33,34,52,23,6,5,7637406),(d>0||x)&&(c([[d*21,53],[d*41,53],[d*39,39],[d*30,32],[d*22,39]],59,6,yt,z),h(d*31,45,64,6,Wb)),o(d*29,-6,49,54,14,11,Tt),o(d*4,-6,56,11,12,7,yt,z),o(d*6,36,51,12,67,4,Tt);for(let A=0;A<2;A++)o(d*36,26,-35,4,82,6,qh)}u(d)&&(o(d*16,57,56,9,41,6,12399696),c([[0,47],[d*12,75],[d*10,85],[0,88]],59,6,s),d===1&&c([[21,32],[30,42],[44,34]],58,5,km),o(d*28,31,-35,28,78,8,4793137)),_&&(o(d*35,32,48,13,108,9,2565169),o(d*34,13,54,16,10,4,8480333,z),o(d*35,12,56,10,4,4,Tt),o(d*33,30,-37,16,102,7,3746105),e.beam([d*42,74,-41],[0,6,-47],6,3221553,4),b([d*30,81,56],[0,21,66],2.2,Tt),e.joint(d<0?2:3,y,66,0,()=>{l(y,22,0,41,16,55,15919313),l(y,1,1,37,30,51,s),l(y,-14,1,34,15,41,s)})),m&&(l(d*60,65,-4,51,24,66,us),e.beam([d*39,70,58],[d*52,75,33],3.4,9785426),o(d*33,30,-35,6,92,9,us),e.beam([d*46,56,-40],[0,11,-43],3,5518664))}_&&(o(0,46,50,15,61,9,2565684),o(0,71,56,22,17,12,2696755),l(0,13,66,28,36,8,Tt),h(0,15,73,13,yt,mi),l(0,-7,0,105,15,102,Tt),o(0,-7,59,23,17,7,11176025,z)),m&&(l(0,80,0,99,23,82,8919090),e.beam([-36,58,62],[14,-15,60],2,8816796,4,z)),e.joint(1,0,97,0,()=>{l(0,153,3,139,117,113,s,0,12),l(0,102,15,103,19,85,s),l(0,190,-5,150,56,128,n),l(0,222,-14,119,28,96,n),l(0,143,-47,142,88,44,n);for(let d of _t){let y=d*69,S=v(d)&&x?Hr.chief[6]:s;if(x&&o(d*31,147,57,62,89,10,S),o(y,143,5,18,26,31,S),o(y,142,22,13,12,8,12746860),o(d*63,174,28,24,46,66,n),o(d*55,169,56,14,27,19,n),o(d*29,145,65,21,23,6,Tt),o(d*30,141,68,13,10,5,_?3363419:6304066),o(d*25,149,71,7,7,4,mi,et),o(d*28,164,65,29,5,6,n),o(d*41,128,65,12,5,5,14846056),o(d*6,114,65,12,5,6,v(d)||m?10559802:8536884),(v(d)||m)&&(o(d*40,149,69,10,6,5,n),o(d*42,152,70,7,5,4,n),o(y,127,24,12,10,8,yt,z),h(y,116,29,7,yt)),v(d)&&(l(y,169,-8,25,85,87,3157056),o(d*64,167,44,13,52,18,8749972),o(d*55,174,55,12,32,22,$b),d<0))for(let M=0;M<6;M++){let w=-60+M*12;o(w,182+Math.sin(.4*M)*31,66,14,26,19,10920364),o(w,174+Math.sin(.4*M)*32,74,14,11,11,16314076),o(w,196+Math.sin(.4*M)*28,49,15,16,37,13618385)}if(u(d)){l(d*63,178,0,27,41,111,7762051),o(d*55,174,56,14,26,14,12235690),o(d*29,151,80,55,34,16,857123),o(d*29,147,88,47,24,5,3153199,ei),o(d*29,167,87,57,4,5,yt,z),o(d*27,133,87,44,3,4,yt,z),o(d*57,151,87,4,31,4,12287825,z),o(d*68,152,46,7,7,81,yt,z);for(let M=0;M<3;M++)o(d*(40-M*6),155-M*3,92,7,4,4,11043965);for(let M=0;M<4;M++)o(d*(30-M*7),106-M*3,61,12,12,15,n);o(d*14,119,67,27,8,7,n),o(d*22,115,67,12,7,7,n),o(d*12,191,57,46,27,21,n),o(d*9,144,68,19,7,8,Tt)}m&&(l(d*70,148,0,26,111,129,n),o(d*65,106,13,36,24,112,n),o(d*60,151,63,21,81,18,n),o(d*52,125,68,8,41,11,4665412),o(d*77,162,54,7,94,26,d<0?12071241:3420227),f(d*60,121,78,9,2,yt,9))}if((t==="chief"||x)&&(l(-19,168,-72,80,73,53,n),l(-19,168,-99,62,51,16,4405063),o(-19,165,-106,70,6,9,yt,z),l(-13,227,-1,81,27,106,n),h(-16,165,-114,10,ua)),t==="boss"||x){let d=x?0:-2;for(let y=d;y<3;y++)l(y*23,216-y*4,21,31,28,82,n),o(y*23,206-y*4,64,26,8,9,5914181);if(o(0,154,86,18,5,8,yt,z),x)for(let y=0;y<5;y++)o(0,116+y*24,94,4,11,5,yt,z)}if(_){for(let d=0;d<7;d++){let y=-62+d*20,S=204+14*Math.sin(d*.96);l(y,S,39,27,63,62,n),o(y+4,S-23,70+d*.2,21,28,10,2828601),o(y-6,S+21,65,20,7,13,us),o(y,S-39,68,9,15,7,n)}l(-13,233,14,91,26,97,n),l(-29,244,28,61,21,69,2893104),o(39,195,63,28,6,7,6505290);for(let d of _t)for(let y=0;y<3;y++)l(d*(69+y*3),202-y*21,-8-y*10,21,25,75,n)}if(m){l(0,151,-48,164,114,63,n),l(0,99,-51,168,27,60,n),o(0,192,60,115,42,18,n);for(let d=0;d<6;d++)o(-49+d*19,176+Math.sin(d*1.6)*6,67,17,26,12,n);o(-39,199,69,10,30,9,9318472),o(-16,206,67,31,6,8,6175049),o(0,115,67,24,7,5,12262460),o(-78,162,-27,14,86,86,5709880)}})}function Zh(e,t,i=0){if(e==="cipher")return Object.hasOwn(Hr,t.roleKey)?t.roleKey:void 0;if(e==="avalon")return $l[t.role]?.key}var ql=[...jh.map((e,t)=>"guest"+t),...Object.keys(pr),...Object.keys(Hr),...ds.map((e,t)=>"mask"+t)],jb=new Set(ql),Xh=new Map;function fs(e){if(!jb.has(e))return null;if(!Xh.has(e)){let t=za(e,i=>{pr[e]?Im(i,e):e.startsWith("guest")?Dm(i,Number(e.slice(5))):e.startsWith("mask")?Nm(i,Number(e.slice(4))):Fm(i,e)});Xh.set(e,t)}return Xh.get(e)}function Om(e){return pr[e]?[.29,.102]:e==="mask2"?[-.65,.12]:e==="mask3"||e==="mask4"?[-.16,.09]:e==="guest5"?[-.54,.12]:e==="double"?[.08,.14]:e==="chief"||e==="insider"?[.21,.12]:[.29,.145]}var Er=["赤狐","墨猫","雪鸮","灰狼","白兔","夜鸦","棕熊","浣熊","白虎","雄狮"],zm=["新月","金狮","长喙","翠蝶","曜日","丑角","银鸮","蔷薇"],mr=[...Er,...zm],go=e=>Number.isInteger(e)&&e>=0&&e<mr.length;function gi(e){let t=go(e)?e:0,i=t>=Er.length,r=i?t-Er.length:t;return{i:t,masked:i,index:r,name:mr[t],model:(i?"mask":"guest")+r,chapter:i?2:0,x:r%(i?4:5)*100,y:Math.floor(r/(i?4:5))*(i?133.333333:100),photo:i?"cast-venice.jpg":"guests.jpg"}}function Xl(e,t){return!Number.isInteger(t)||t<0?-1:e===0&&t<Er.length?t:e===2&&t<zm.length?Er.length+t:-1}var Zt=Math.PI,Bt=2*Zt,bt=(e=0,t=0,i=0)=>new Y(e,t,i),Ui=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),Wt=(e,t,i)=>e+(t-e)*i;function Je(e){return e=Ui(e),e*e*(3-2*e)}function Ei(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function ni(e,t){return new Ye(e).multiplyScalar(t)}var Hm=new lo,qb=new um(1,0),Yh=new Map,Bm=bt(0,1,0);function Vm(e,t){return Yh.has(e)||Yh.set(e,t()),Yh.get(e)}var Gm=new Ot,vo=bt(),Xb=bt(),Zl=new wr,Ha=new Ye,Zb=new kr,xo=new uo({vertexColors:!0,flatShading:!0,side:Qt});xo.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPatina;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPatina=position;`),e.fragmentShader=`varying vec3 vPatina;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `)};var $m=new la({vertexColors:!0,side:Qt});function St(e){let t=[[],[]],i=[[],[]];function r(f,_,m,x,v,u,b){t[f].push(_,m,x),i[f].push(v,u,b)}function a(f,_,m,x,v,u,b,d,y=0,S=!1){let M=+!!S,w=f.attributes.position,A=f.index,T=A?A.count:w.count;typeof y=="number"?Zl.setFromAxisAngle(Bm,y):y?.isQuaternion?Zl.copy(y):Zl.setFromEuler(Zb.set(...y)),Gm.compose(vo.set(_,m,x),Zl,Xb.set(v,u,b)),Ha.set(d);for(let E=0;E<T;E++)vo.fromBufferAttribute(w,A?A.getX(E):E).applyMatrix4(Gm),r(M,vo.x,vo.y,vo.z,Ha.r,Ha.g,Ha.b)}function n(f,_,m=!1){Ha.set(_);for(let x=2;x<f.length;x++)for(let v of[f[0],f[x-1],f[x]])r(+m,...v,Ha.r,Ha.g,Ha.b)}function s(f,_,m,x,v,u,b,d=0,y=!1){a(Hm,f,_+v*.5,m,x,v,u,b,d,y)}function o(f,_,m,x,v,u,b=12,d=x,y=!1,S=0){let M=d/x,w=Vm("d"+b+"_"+M,()=>new fn(M,1,1,b));a(w,f,_+v/2,m,x,v,x,u,S,y)}function l(f,_,m,x,v,u,b,d=0){a(qb,f,_,m,x,v,u,b,[.13+Math.sin(d*2)*.32,d,.14])}function c(f,_,m,x,v=!1,u=!1){let b=bt(...f),d=bt(..._),y=d.clone().sub(b),S=y.length();if(S<1e-4)return;let M=b.lerp(d,.5),w=new wr().setFromUnitVectors(Bm,y.normalize()),A=u?Hm:Vm("beam",()=>new fn(1,1,1,6));a(A,M.x,M.y,M.z,m,S,m,x,w,v)}function h(f,_,m,x,v,u,b,d,y,S=0){let M=Math.sin(S),w=Math.cos(S);function A(C,L,R){return[[-C,-L],[C,-L],[C,L],[-C,L]].map(([I,N])=>[f+.5*(I*w+N*M),R,m+.5*(N*w-I*M)])}let T=A(x,u,_),E=A(b,d,_+v);for(let C=0;C<4;C++){let L=(C+1)%4;n([T[L],T[C],E[C],E[L]],y)}n(E.slice().reverse(),y)}function p(f=!0){for(let _=0;_<2;_++){if(!t[_].length)continue;let m=new ai;m.setAttribute("position",new $t(t[_],3)),m.setAttribute("color",new $t(i[_],3)),m.computeVertexNormals();let x=new Ht(m,_?$m:xo);x.castShadow=f&&_===0,x.receiveShadow=_===0,e.add(x),t[_].length=i[_].length=0}}return{block:s,drum:o,beam:c,roof:h,stone:l,tri:n,geom:a,flush:p}}function nt(e,t=0,i=0,r=0){let a=new Jn;return e.add(a),a.position.set(t,i,r),a}var Kh=new Map;function Wm(e,t,i=1,r=!1){let a=gi(t).model,n=nt(e),s=nt(n),o=.00558;if(!Kh.has(a)){let f=Array.from({length:6},()=>({p:[],colors:[],origin:null}));for(let _ of fs(a).faces){if(_.center[1]<-78)continue;let m=_.bone?.[3]||(_.center[1]<-36?_.center[0]<0?4:5:0),x=f[m];x.origin||(x.origin=_.bone?.slice(0,3)||(m>=4?[m===4?-23:23,-27,0]:[0,0,0]));let v=new Ye().setRGB(..._.rgb.map(u=>u/255),xi).multiplyScalar(1.2);for(let u=2;u<_.vertices.length;u++)for(let b of[_.vertices[0],_.vertices[u-1],_.vertices[u]])x.p.push(...b.map((d,y)=>(d-x.origin[y])*o)),x.colors.push(v.r,v.g,v.b)}Kh.set(a,f.map(_=>{let m=new ai;return m.setAttribute("position",new $t(_.p,3)),m.setAttribute("color",new $t(_.colors,3)),m.computeVertexNormals(),m.userData.player=!0,{g:m,origin:(_.origin||[0,0,0]).map(x=>x*o)}}))}let l=xo.clone(),c={value:1},h={value:r?1:0};l.onBeforeCompile=f=>{xo.onBeforeCompile(f),f.uniforms.matte=c,f.uniforms.harbourRim=h,f.fragmentShader=`uniform float harbourRim;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.-clamp(abs(normal.z),0.,1.),2.);
      float shade=1.-smoothstep(.06,.48,dot(outgoingLight,vec3(.26,.64,.10)));
      outgoingLight+=harbourRim*shade*vec3(.019,.047,.094)*(.15+edge*1.18);
      #include <opaque_fragment>`),f.fragmentShader=`uniform float matte;
`+f.fragmentShader.replace("#include <dithering_fragment>",`
      if(matte<.999&&fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>matte)discard;
      #include <dithering_fragment>`)};let p=Kh.get(a).map(({g:f,origin:_})=>{let m=new Ht(f,l);return m.position.set(..._),m.position.y+=.432,m.castShadow=m.receiveShadow=!0,s.add(m),m});return n.scale.setScalar(i),l.userData.matte=c,{root:n,body:s,fade:f=>{c.value=f},head:p[1],left:p[2],right:p[3],footA:p[4],footB:p[5]}}function Qh(e=!1){let t=new Uint8Array(65536),i=e?[[0,1],[.48,.84],[.86,.26],[1,0]]:[[0,1],[.13,.76],[.38,.21],[.74,.043],[1,0]];for(let a=0;a<128;a++)for(let n=0;n<128;n++){let s=Math.min(1,Math.hypot(n-63.5,a-63.5)/64),o=(n+128*a)*4,l=Math.max(1,i.findIndex(p=>p[0]>=s)),c=i[l-1],h=i[l];t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(255*Wt(c[1],h[1],(s-c[0])/(h[0]-c[0])))}let r=new sm(t,128,128);return r.magFilter=r.minFilter=dr,r.needsUpdate=!0,r}var ps,Jh,jm=new Fa;function Yt(e,t,i,r,a,n,s=.6){ps||(ps=Qh());let o=new nm(new Nh({map:ps,color:n,transparent:!0,blending:Zi,depthWrite:!1,opacity:s,fog:!1}));return o.position.set(t,i,r),o.scale.set(a,a,1),e.add(o),o}function yi(e,t,i,r,a,n,s,o=.54,l=!1){ps||(ps=Qh()),Jh||(Jh=Qh(!0));let c=new la({map:l?Jh:ps,color:s,transparent:!0,blending:l?Da:Zi,depthWrite:!1,opacity:o}),h=new Ht(jm,c);return h.rotation.x=-Zt/2,h.scale.set(a,n,1),h.position.set(t,i,r),e.add(h),h}function Ba(e,t,i,r,a,n=.6,s=16761968,o=!0){let l=n;o&&(t.drum(i,r,a,.18*l,.18*l,3747640,6,.13*l),t.drum(i,r+.16*l,a,.064*l,1.16*l,4665913,6),r+=l*1.27),t.block(i,r,a,l*.3,.09*l,l*.3,4992032),t.block(i,r+.09*l,a,l*.22,.36*l,l*.22,s,0,!0);for(let h of[-1,1])t.block(i+.12*l*h,r+.04*l,a+.09*l,.025*l,.41*l,.03*l,6829354);return t.roof(i,r+.45*l,a,.39*l,.18*l,.39*l,.09*l,.09*l,11037490),t.drum(i,r+.59*l,a,.031*l,.09*l,16760158,6),Yt(e,i,r+.24*l,a+.14*l,2.3*l,s,.84)}function ms(e,t,i,r,a=-.63,n=-11,s=!1,o=!1){let l=o,c=l?125:70,h=new Fa(110,c,8,14);h.rotateX(-Zt*.5);let p={time:{value:0},storm:{value:s?1:0},deep:{value:l?1:0},poolMoon:{value:new kt},flash:{value:0},dark:{value:new Ye(t)},foam:{value:new Ye(i)},spec:{value:new Ye(r)}},f=new _i({transparent:!0,depthWrite:!0,uniforms:p,vertexShader:`
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,fragmentShader:`
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${Em}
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
  `}),_=new Ht(h,f);return _.position.set(0,a,l?-4.2:n+35),_.renderOrder=-1,e.add(_),(m,x=0,v=null)=>{p.time.value=m,p.flash.value=x;let u=l&&v?Tm(v.eye,v.w,v.h,v.header,a,v.shot):null;p.poolMoon.value.set(u?.x||0,u?.z||0,u?.r||1,u?.energy||0)}}function ed(e,t,i,r,a,n=.9,s=.42,o=1){let l=new Fa(n,s,9,3);l.translate(n*.5,-s*.5,0);let c=new Ht(l,new uo({color:a,side:Qt}));e.add(c),c.position.set(t,i,r),c.scale.x=o;let h=l.attributes.position,p=h.array.slice();return f=>{for(let _=0;_<h.count;_++){let m=p[_*3],x=m/n;h.setY(_,p[_*3+1]+x*.063*Math.sin(4*x+f*1.85)),h.setZ(_,.128*x*Math.cos(6*x+f*2.32+m+r))}h.needsUpdate=!0}}function gs(e,t,i,r,a,n,s,o,l=15){for(let c=0;c<l;c++){let h=c*Zt/l,p=(c+1)*Zt/l,f=(v,u,b)=>[t+Math.cos(v)*u,i+Math.sin(v)*u,r+b*s/2],_=f(p,a+n,1),m=f(h,a+n,1),x=ni(o,.84+c*17%5*.047);e.tri([f(h,a,1),m,_,f(p,a,1)],x),e.tri([f(h,a,-1),f(h,a,1),f(p,a,1),f(p,a,-1)],x),e.tri([m,f(h,a+n,-1),f(p,a+n,-1),_],x)}}function td(e){e.traverse(t=>{!t.isMesh&&!t.isSprite&&!t.isLineSegments||(!t.isSprite&&t.geometry!==jm&&!t.geometry.userData.player&&t.geometry.dispose(),t.material!==xo&&t.material!==$m&&t.material.dispose())}),e.removeFromParent()}function id(){let e=null;return function(i,r,a,n,s){if(r&&a){(!e||e.target!==a||e.exit!=null)&&(e={target:a,start:i,power:0});let o=i-e.start,l=s?1.92:3.03,c=s?.11:.34,h=n?1:Je((o-c)/.47),p=n?1:Je((o-c*.45)/.38)*(1-Je((o-l)/.73));e.power=p,e.front=h}else e&&(e.exit==null&&(e.exit=i,e.strength=e.power),e.power=e.strength*(1-Je((i-e.exit)/.31)),e.power<.001&&(e=null));return!e||e.power<=0?null:{point:e.target,power:e.power,front:e.front,fixed:s}}}var qm=`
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
`;function Xm(e,t,i,r,a){if(!i?.power)return;let n=i.point.clone().project(t),s=i.point.clone().add(bt(0,2.15,0)).project(t),o=(n.x+1)*r/2,l=(1-n.y)*a/2,c=Math.max(6,(s.y-n.y)*a*.269),h=i.power;e.save(),e.scale(1,1.22);let p=e.createRadialGradient(o,(l-.76*c)/1.22,c*.31,o,(l-.76*c)/1.22,c*1.43);p.addColorStop(0,"rgba(20,22,37,0)"),p.addColorStop(.5,"rgba(20,22,37,.09)"),p.addColorStop(1,"rgba(3,8,24,.69)"),e.globalAlpha=h,e.fillStyle=p,e.fillRect(0,0,r,a),e.restore(),e.save();let f=i.fixed?Math.max(0,l-c*3.8):0,_=f+(l-f)*i.front,m=e.createLinearGradient(0,f,0,Math.max(f+1,_));m.addColorStop(0,i.fixed?"rgba(255,242,201,0)":"rgba(255,242,201,.43)"),i.fixed&&m.addColorStop(.42,"rgba(255,242,201,.17)"),m.addColorStop(1,"rgba(255,224,159,.024)"),e.globalAlpha=h,e.fillStyle=m,e.beginPath(),e.moveTo(o-.17*c,f),e.lineTo(o+.17*c,f),e.lineTo(o+.9*c,_),e.lineTo(o-.9*c,_),e.closePath(),e.fill(),e.globalAlpha=h*(i.fixed?1:i.front),e.beginPath(),e.ellipse(o,l,c,.31*c,0,0,2*Math.PI),e.fillStyle="rgba(255,221,142,.31)",e.fill(),e.restore()}function Zm(e){let t=new Fl(2,2,na),i=new sa(2,2,{depthTexture:t,depthBuffer:!0});i.texture.colorSpace=xi;let r=new Nl,a=new os(-1,1,1,-1,0,1),n={shaft:{value:new kt},worldFromClip:{value:new Ot},fixedSpot:{value:0},depthTerms:{value:new kt},tex:{value:i.texture},depth:{value:t},metre:{value:new lt(.05,.05)},flash:{value:0},shade:{value:0},phase:{value:0},focusAmount:{value:0},sun:{value:new lt(.78,.9)}},s=new _i({depthWrite:!1,depthTest:!1,uniforms:n,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,depth;uniform vec4 depthTerms;varying vec2 v;uniform vec2 metre,sun;uniform float shade,phase,focusAmount,flash;
    ${qm}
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
    }`}),o=new Ht(new Fa(2,2),s);o.frustumCulled=!1,r.add(o);function l(c,h,p,f,_,m,x=0){n.flash.value=x,n.focusAmount.value=m||0,_?(n.fixedSpot.value=_.fixed?1:0,n.worldFromClip.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),n.shaft.value.set(_.point.x,_.point.z,_.power,_.front)):n.shaft.value.set(0,0,0,0);let v=e.domElement;(v.width!==i.width||v.height!==i.height)&&i.setSize(v.width,v.height);let u=h.projectionMatrix.elements;n.depthTerms.value.set(u[10],u[14],u[11],u[15]),n.metre.value.set(h.zoom/(h.right-h.left),h.zoom/(h.top-h.bottom)),n.shade.value=p,n.phase.value=f,n.sun.value.set(p===0?.26:.65,.86),e.setRenderTarget(i),e.render(c,h),e.setRenderTarget(null),e.render(r,a)}return l.dispose=()=>{i.dispose(),s.dispose(),o.geometry.dispose()},l}var _o=e=>Math.max(0,Math.min(1,e)),rd=Uint8Array.from({length:1025},(e,t)=>Math.round(255*Math.pow(t/1024,1/2.23)));function Ym(e,t,i){return 255<<24|rd[Math.floor(1024*_o(i))]<<16|rd[Math.floor(1024*_o(t))]<<8|rd[Math.floor(1024*_o(e))]}var Yb=[["#232542","#ce8a74","#234655"],["#071d36","#24696e","#052e42"],["#050b1c","#15304f","#193955"]];function Km(e){let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0}),i,r,a,n,s,o,l,c=new Ot,h=new Ot,p=new co,f=new ft,_=new Y,m=new Y,x=new Y,v=1,u,b,d={domElement:e,shadowMap:{},setClearColor(){},setPixelRatio(L){v=L},setSize(L,R){let I=Math.min(v,847/Math.max(L,R),Math.sqrt(34e4/(L*R)));e.width=i=Math.max(1,Math.round(L*I)),e.height=r=Math.max(1,Math.round(R*I)),a=new Float32Array(i*r),o=new Uint8Array(i*r),u=null}},y=new Float32Array(9);function S(L,R,I){let N=L[0],P=L[1],O=L[3],k=L[4],H=L[6],j=L[7],$=Math.max(0,Math.ceil(Math.min(N,O,H))),ee=Math.min(i-1,Math.floor(Math.max(N,O,H))),se=Math.max(0,Math.ceil(Math.min(P,k,j))),ce=Math.min(r-1,Math.floor(Math.max(P,k,j)));if($>ee||se>ce)return;let X=O-N,ne=k-P,te=H-N,ae=j-P,q=X*ae-ne*te;if(Math.abs(q)<.005)return;let re=ae/q,me=-te/q,F=-ne/q,Fe=X/q,Be=L[2],Ve=L[5]-Be,we=L[8]-Be;for(let ge=se;ge<=ce;ge++){let Ee=($-N)*re+(ge-P)*me,ze=($-N)*F+(ge-P)*Fe,ht=ge*i+$;for(let Mt=$;Mt<=ee;Mt++,Ee+=re,ze+=F,ht++){if(Ee<-2e-4||ze<-2e-4||Ee+ze>1.0002)continue;let mt=Be+Ee*Ve+ze*we;mt>a[ht]||mt<-1||(a[ht]=mt,n[ht]=R,o[ht]=I)}}}function M(L,R){let I=L.material,N=L.geometry,P=I.uniforms;if(!I.visible||I.opacity===0||L.isSprite||P?.slope||P?.power||I.map||L.frustumCulled&&!p.intersectsObject(L))return;let O=P?.foam;O&&(l=P?.poolMoon?.value);let k=N.attributes.position.array,H=N.attributes.normal?.array,j=N.attributes.color?.array;if(!j&&!O)return;let $=f.getNormalMatrix(L.matrixWorld).elements,ee=h.multiplyMatrices(c,L.matrixWorld).elements,se=N.index?.array,ce=Math.min(N.drawRange.count,se?se.length:k.length/3),X=I.isMeshBasicMaterial;for(let ne=0;ne<ce;ne+=3){let te=se?se[ne]*3:ne*3,ae=!0;for(let we=0;we<3;we++){let ge=se?se[ne+we]*3:te+we*3,Ee=k[ge],ze=k[ge+1],ht=k[ge+2],Mt=Ee*ee[3]+ze*ee[7]+ht*ee[11]+ee[15];if(Mt<.015){ae=!1;break}y[we*3]=(1+(ee[0]*Ee+ee[4]*ze+ee[8]*ht+ee[12])/Mt)*i*.5,y[we*3+1]=(1-(ee[1]*Ee+ee[5]*ze+ee[9]*ht+ee[13])/Mt)*r*.5,y[we*3+2]=(ee[2]*Ee+ee[6]*ze+ee[10]*ht+ee[14])/Mt}if(!ae)continue;if(O){S(y,R===0?4285026585:R===1?4283646227:4282855964,1);continue}if(y[0]<0&&y[3]<0&&y[6]<0||y[0]>i&&y[3]>i&&y[6]>i)continue;let q=H[te],re=H[te+1],me=H[te+2],F=q*$[0]+re*$[3]+me*$[6],Fe=q*$[1]+re*$[4]+me*$[7],Be=q*$[2]+re*$[5]+me*$[8],Ve=X?1:.485+.49*Math.max(0,(-.55*F+.77*Fe+.31*Be)/Math.max(1e-4,Math.hypot(F,Fe,Be)));S(y,Ym(j[te]*Ve+.01,j[te+1]*Ve+.012,j[te+2]*Ve+.026),0)}}function w(L,R){if(!L.isSprite&&!L.material?.map||(L.getWorldPosition(x),m.copy(x).project(R),Math.abs(m.x)>1.05||Math.abs(m.y)>1.05||m.z>1||m.z<-1))return;let I=(m.x+1)*i/2,N=(1-m.y)*r/2,P=L.material.opacity;if(P<.016||L.isSprite&&m.z>a[Math.floor(N)*i+Math.floor(I)]+.009)return;let O=x.clone().add(_).project(R),H=Math.hypot(O.x-m.x,(O.y-m.y)*r/i)*i*.5*L.scale.x*.5;if(H<.3||H>i)return;let j=L.material.blending===Zi,$="#"+L.material.color.getHexString();t.save(),t.translate(I,N),t.scale(1,L.isSprite?1:.54),t.globalCompositeOperation=j?"lighter":"multiply",t.globalAlpha=_o(P*(j?.38:.72));let ee=t.createRadialGradient(0,0,0,0,0,H);ee.addColorStop(0,$),ee.addColorStop(.34,$+"55"),ee.addColorStop(1,$+"00"),t.fillStyle=ee,t.fillRect(-H,-H,H*2,H*2),t.restore()}function A(L){let R=(se,ce)=>{let X=m.set(se,-.54,ce).applyMatrix4(c);return{x:(X.x+1)*i/2,y:(1-X.y)*r/2}};if(!l||l.w<.03)return;let I=R(l.x,l.y),N=R(l.x+l.z,l.y),P=R(l.x,l.y+l.z/.81),O=N.x-I.x,k=N.y-I.y,H=P.x-I.x,j=P.y-I.y,$=O*j-k*H;if(Math.abs($)<1)return;let ee=Math.ceil(Math.max(Math.hypot(O,k),Math.hypot(H,j))*1.5);for(let se=Math.max(0,Math.floor(I.y-ee));se<Math.min(r,I.y+ee);se++){let ce=.093*Math.sin(se*.65+1.65*L);for(let X=Math.max(0,Math.floor(I.x-ee));X<Math.min(i,I.x+ee);X++){let ne=se*i+X;if(!o[ne])continue;let te=X-I.x,ae=se-I.y,q=(te*j-ae*H)/$+ce,re=(ae*O-te*k)/$;if(q*q+re*re<1){let me=(.59+.32*Math.sin(se*1.75+L))*l.w;n[ne]=Ym(me*(.37+ce-re*.092),me*(.62+.81*ce),me*(.57+.53*ce))}}}}function T(L){if(!L.isLineSegments||!L.material.opacity)return;let R=L.geometry.attributes.position,I=h.multiplyMatrices(c,L.matrixWorld).elements,N=R.count<200;t.save(),t.globalAlpha=L.material.opacity*(N?.86:.41),t.strokeStyle=N?"#deebff":"#85aadb",t.lineWidth=N?1.42:.84,t.beginPath();for(let P=0;P<R.count;P+=N?2:4){let O=k=>{let H=R.getX(k),j=R.getY(k),$=R.getZ(k),ee=H*I[3]+j*I[7]+$*I[11]+I[15];if(ee<=0)return!1;let se=(1+(I[0]*H+I[4]*j+I[8]*$+I[12])/ee)*i*.5,ce=(1-(I[1]*H+I[5]*j+I[9]*$+I[13])/ee)*r*.5;if(k===P){if(se<0||ce<0||se>=i||ce>=r||(H*I[2]+j*I[6]+$*I[10]+I[14])/ee>a[Math.floor(ce)*i+Math.floor(se)])return!1;t.moveTo(se,ce)}else t.lineTo(se,ce);return!0};O(P)&&O(P+1)}t.stroke(),t.restore()}function E(L){let R=L.material?.uniforms,I=L.geometry?.parameters;if(!L.isMesh||!R?.power||!I?.radiusBottom||R.power.value<.015)return;let N=(X,ne)=>{let te=m.set(0,X,0).applyMatrix4(L.matrixWorld),ae=te.clone().applyMatrix4(c),q=te.addScaledVector(_,ne).applyMatrix4(c);return{x:(1+ae.x)*i*.5,y:(1-ae.y)*r*.5,r:Math.max(1,Math.abs(q.x-ae.x)*i*.5)}},P=N(.5,I.radiusTop),O=N(-.5,I.radiusBottom),k=O.x-P.x,H=O.y-P.y,j=Math.hypot(k,H);if(j<2)return;let $=-H/j,ee=k/j,se=I.radiusBottom<1?"156,211,255":"255,211,136",ce=t.createLinearGradient(P.x,P.y,O.x,O.y);ce.addColorStop(0,"rgba("+se+",.82)"),ce.addColorStop(.84,"rgba("+se+",.24)"),ce.addColorStop(1,"rgba("+se+",.08)"),t.save(),t.globalAlpha=_o(R.power.value),t.globalCompositeOperation="lighter",t.fillStyle=ce,t.beginPath(),t.moveTo(P.x+$*P.r,P.y+ee*P.r),t.lineTo(O.x+$*O.r,O.y+ee*O.r),t.lineTo(O.x-$*O.r,O.y-ee*O.r),t.lineTo(P.x-$*P.r,P.y-ee*P.r),t.closePath(),t.fill(),t.restore()}function C(L,R,I,N,P,O,k=0){if(!u||b!==I){let H=t.createLinearGradient(0,0,0,r);Yb[I].forEach((j,$)=>H.addColorStop($*.445,j)),t.fillStyle=H,t.fillRect(0,0,i,r),s=t.getImageData(0,0,i,r),n=new Uint32Array(s.data.buffer),u=n.slice(),b=I}n.set(u),a.fill(2),o.fill(0),L.updateMatrixWorld(!0),c.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),p.setFromProjectionMatrix(c),_.setFromMatrixColumn(R.matrixWorld,0).normalize(),L.traverseVisible(H=>{H.isMesh&&M(H,I)});for(let H=1;H<r;H+=2){let j=1.7*N+H*.411;for(let $=Math.abs(Math.floor(Math.sin(j)*34));$<i;$+=61){let ee=H*i+$;o[ee]&&(n[ee]=4287788368),o[ee+1]&&(n[ee+1]=4287788368)}}I===1&&A(N),t.putImageData(s,0,0),L.traverseVisible(H=>{(H.isMesh||H.isSprite)&&w(H,R)}),I===2&&(L.traverseVisible(E),L.traverseVisible(T),k>0&&(t.fillStyle="rgba(115,167,245,"+k*.29+")",t.fillRect(0,0,i,r))),Xm(t,R,P,i,r)}return[d,C]}function mn(e,t=""){if(!e?.seats||e.phase==="settlement")return[];let i=e.seats,r=e.duel,a=[];for(let n=0;n<i.length;n++){let s=i[n];if(s.out||!s.id)continue;let o=r?.from===s.id,l=o?r.to:s.markId;if(!l||l===s.id)continue;let c=i.findIndex(_=>_.id===l&&!_.out);if(c<0)continue;let h=t===s.id,p=t===l,f=n+1+" 号指向 "+(c+1)+" 号";a.push({from:n+1,to:c+1,live:o,mine:h,incoming:p,label:f,priority:o?0:h?1:p?2:s.id===e.actorId?3:4})}return a.sort((n,s)=>n.priority-s.priority||n.from-s.from)}function Jm(e,t,i,r){if(!["take","aim","fire"].includes(i)||!e?.seats)return null;let a=e.seats.findIndex(c=>c.id===t&&!c.out)+1,n=e.seats.findIndex(c=>c.id===r&&!c.out)+1;if(!a||!n||a===n)return null;let s=mn(e,t).find(c=>c.mine)?.to||0,o=s===n,l=i==="fire"?"发起对峙":i==="take"?"拿牌并指向":o?"保持指向":"改指";return{from:a,to:n,before:s,verb:l,caption:i==="fire"?"本次对峙":i==="take"?"即将指向":o?"保持原指向":"即将改指",confirm:l+" "+n+" 号",text:a+" 号 → "+n+" 号"}}function Yl(e){return!Array.isArray(e)||e.length!==3||!e.every(t=>["loyal","crooked","chief","boss"].includes(t))?"":e.includes("boss")?e.includes("chief")?"":"blocked":e.includes("chief")||e.filter(t=>t==="loyal").length>=2?"clear":"blocked"}var Qm=["avalon","undercover","cipher"];function Kb(e,t){let i=t?3.78:5.25,r=t?3.38:5.84,a=t?2.34:3.46,n=[{x:-i,z:-2.39},{x:i,z:-2.42}],s=(h,p)=>[{x:-h,z:p+.05},{x:h,z:p+.17}],o=(h,p,f=.4)=>[{x:-h,z:p+.08},{x:0,z:p+f},{x:h,z:p+.05}],l=t?8.13:7.39;return{5:[...o(r*.83,1.86,1.26),...s(a,l-.45)],6:[...n,...s(r*.81,2.39),...s(a,l-.48)],7:[...n,...o(r,2.52,-1.21),...s(a,l-.34)],8:[...n,...o(r,1.44,.49),...o(r*.82,l-.42,.58)],9:[...n,...s(a,1.02),...o(r,4.15,.13),...s(a,l)],10:[...n,...o(r,1.25,.39),...s(t?1.78:2.93,4.39),...o(r,l,.33)]}[e]}function Jb(e,t,i){let r=Math.ceil(e/2),a=e-r;return Array.from({length:e},(n,s)=>{let o=s<r?-1:1,l=s<r?s:e-1-s,c=o<0?r:a,h=c===1?3:c===2?[-.04,5.22][l]:c===3?[-.87,2.94,6.63][l]:[-1.66,1.29,4.35,7.28][l];return{x:o*((t?i===1?2.36:2.85:i===1?3.64:4.63)+(i===1?l%2?.28:-.25:-.24*Math.sin(l*2.12))),z:h*(t?1.128:1.037),side:o}})}function e0(e,t,i){return e===0?Kb(t,i):Jb(t,i,e)}function t0(e,t){let i=e>=4?t?1.24:1.57:t?1.5:1.65;return Array.from({length:e},(r,a)=>{let n=a-(e-1)*.5;return{x:n*i,z:-2.55+Math.abs(n)*(e>=4?.21:.12)}})}var ad=(e,t)=>(e.z<0?2:1)*e.x-(t.z<0?2:1)*t.x,nd=e=>e<0?.165+Math.min(3.4,-e)*.074:.154,i0=(e,t,i)=>i?t>8?.89:.965:e===0?1.12:1.019;function r0(e,t){let i=t<670,r=e/t<.815;return e/t>=.815&&e/t<1.22?Math.min(e/18,t/19.85):Math.min(e/(r?10.15:19.8),t/(r?i?25.3:23.35:i?21.3:20.1))}function Kl(e,t=""){let i=e.game,r=e.settings.gameType,a=Qm.indexOf(r),n=i?e.players.length:e.capacity,s=M=>M?e.players.findIndex(w=>w.id===M):-1,o=i?.phase||"waiting",l=M=>i?.seats?.[M],c=o==="speech"||o==="speaking"||o==="discussion",h=c?(i.spokenNumbers||i.speechNumbers||[]).map(M=>M-1):[],p=a===0&&["speech","vote","vote_result","mission","mission_result"].includes(o)?(i.selectedIds||[]).map(s).filter(M=>M>=0):[],f=o==="round_result"||o==="settlement",m=(a===1&&i?i.eliminated||[]:[]).filter(M=>M.alignment==="undercover").map(M=>s(M.playerId)),x=i?c?s(i.currentSpeakerId):a===2&&o!=="brief"?s(i.keeperId||i.actorId):a===0&&o==="select"?s(i.captainId):-1:-1,v=!i&&e.players.some(M=>M.id===t&&M.isHost),u=h.slice(),b=Array.from({length:n},(M,w)=>{let A=e.players[w],T=l(w);if(!A)return{name:"空位",avatar:-1,tag:"",out:!1};let E=!!T?.out||!!i?.aliveIds&&!i.aliveIds.includes(A.id);(i?o==="brief"&&T?.locked:A.ready)&&u.push(w);let L=A.disconnected?"离线":i?E?"出局":A.id===i.captainId&&o!=="assassination"?"队长":T?.wounded?"受伤":i.nextId===A.id?"下位":o==="vote"&&i.ballot>1&&i.eligibleVoteIds?.includes(A.id)?"候选":"":A.isHost?"房主":A.bot?"桌友":A.ready?"就绪":"",R=T&&o!=="settlement"?T.face.map(I=>({chief:"探",boss:"主",loyal:"忠",crooked:"变"})[I]||""):[];return{name:A.nickname,avatar:go(A.avatar)?A.avatar:0,tag:L,out:E,me:A.id===t,remove:!!(v&&A.bot),face:R.some(Boolean)?R:[],confirmed:R.length?Yl(T.face):""}}),d=mn(i).map(M=>({from:M.from-1,to:M.to-1})).sort((M,w)=>M.from-w.from),y=a===2&&i?.events?.[i.events.length-1],S=a===1&&f&&!i.lastVote?.tied?s(i.lastVote?.eliminatedId):-1;return{id:a,n,phase:o,round:i?.round||0,seq:i?.phaseSeq||0,ordered:e.settings.speechMode==="ordered"||!e.settings.speechMode&&a===1,seats:b,team:p,done:u,caught:m,focus:x,route:d,result:S,verdict:S>=0?m.includes(S)?"caught":"miss":o==="mission_result"?i.lastMission?.success?"win":"lose":"",departure:a===0&&(o==="mission"||o==="mission_result"||o==="vote_result"&&i.lastVote?.approved===!0),action:y?{no:y.number,kind:y.code,by:s(y.by)}:null,duel:o==="duel"?[s(i.duel.from),s(i.duel.to)]:null,total:i?.missionSubmittedCount&&o==="mission"?i.missionSubmittedCount:o==="vote"&&i.voteSubmittedCount||0}}function a0(e,t,i=0){let r=Array.from({length:t},(a,n)=>({id:String(n+1),nickname:n?"桌友":"本人",avatar:n?(i+n)%10:i}));return Kl({capacity:t,settings:{gameType:e},players:r})}function n0(e,t,i){return["team","vote","target"].includes(i)?(t?.players||[]).map(r=>e.players.findIndex(a=>a.id===r)).filter(r=>r>=0):[]}function Jl(e){return e.verdict?e.verdict:e.departure?"ready":["speech","speaking","discussion"].includes(e.phase)?"speak":e.phase==="vote"?"ballot":e.duel?"armed":e.phase}var Qb=["#ffd579","#91f0d9","#ffb180"],vs=(e,t,i)=>Math.max(t,Math.min(i,e));function o0(e,t,i){let r=null,a=1/0;for(let n of e){if(!n||!n.visible)continue;if(t>=n.left-2&&t<=n.right+2&&i>=n.top-3&&i<=n.bottom+3)return{index:n.i,label:!0};if(t<n.x||i<n.y||t>n.x+n.w||i>n.y+n.h)continue;let s=Math.abs((t-n.cx)/(n.w/2))+Math.abs((i-n.cy)/(n.h/2));s<a&&(a=s,r={index:n.i,label:!1})}return r}function s0(e,t,i,r,a,n){e.beginPath(),e.moveTo(t+n,i),e.lineTo(t+r-n,i),e.quadraticCurveTo(t+r,i,t+r,i+n),e.lineTo(t+r,i+a-n),e.quadraticCurveTo(t+r,i+a,t+r-n,i+a),e.lineTo(t+n,i+a),e.quadraticCurveTo(t,i+a,t,i+a-n),e.lineTo(t,i+n),e.quadraticCurveTo(t,i,t+n,i),e.closePath()}function l0(){let e=new Map;function t(a,n,s){let o=s+"-"+n;return e.has(o)||(e.size>280&&e.clear(),e.set(o,Math.ceil(a.measureText(n).width))),e.get(o)}function i(a,n,s,o,l,c){let{w:h,h:p,bottom:f,head:_,scale:m,zoom:x,narrow:v,id:u}=c,{foot:b,tip:d,down:y,alpha:S,close:M,hidden:w,compact:A,walk:T}=l,E=s.seats[n],C=E.avatar<0,L=vs(b.y-d.y,20,p*.6),R=f-_<315||v&&(p<700&&s.n>=7||h<368),I=M?14:R?10.5:v?11.6:h<700?11.5:13,N=Math.round(I*1.81),P=u?Math.sign(b.x-h/2):0,O=C?"":E.out?"出局":E.tag,k=!!E.face?.length,H=O==="桌友"?"":O,j=A&&!M?Math.max(25,m*1.15):R?Math.min(h*.27,84):v?Math.min(h*.27,104):Math.min(h*.16,120),$=A&&m<44&&!M,ee=$?"":Array.from(E.name||"").slice(0,v?3:5).join(""),se=String(n+1),ce=o.done||o.picked,X=$?"":E.remove?"×":[E.me?"我":"",H].filter(Boolean).join("·"),ne=$||E.remove?"":ce?"✓":o.eligible?"○":"",te=ne?Math.ceil(I+3):0;a.font="bold "+I+"px sans-serif";let ae=Math.max(42,Math.min(L*.83,106)),q=t(a,se,I)+t(a,X,I)+14+(X?4:0)+te;for(;ee&&t(a,ee,I)+q>j;)ee=Array.from(ee).slice(0,-1).join("");E.me&&H&&ee.length===1&&E.name.length>1&&(ee="");let re=Math.max(25,q+t(a,ee,I)-(ee?0:4)),me=vs(L*.48,15,h*.3)+4,F=b.x+P*(me+re*.5),Fe=F>re/2+3&&F+re/2<h-3,Be=P&&!M&&x<.28&&Fe&&(R||!v||y||s.route.length||k||s.n>=7),Ve=k?10:0,we=re/2,ge=C?b.y-L*.43:b.y+3;Be?ge=b.y-L*.41-N/2:y&&d.y>_+N+Ve+8&&(ge=d.y-N-Ve-5);let Ee=(Be?F:b.x)-we,ze=Math.round(vs(ge,_+1,f-N-Ve-2)),ht=Math.round(vs(Ee,2,h-re-2)),Mt=S>.04&&!w&&!T&&d.y>_-9&&b.y<f+1&&b.x>8&&b.x<h-8&&(!M||Math.abs(Ee-ht)<4);return{i:n,visible:Mt,left:ht,right:ht+re,top:ze,bottom:ze+N+Ve,width:re,height:N,x:b.x-ae*.5,y:d.y-4,w:ae,h:L+8,cx:b.x,cy:b.y-L*.5,size:I,number:se,nick:ee,suffix:X,symbol:ne,actionWidth:te,minWidth:Math.max(25,q-4),seat:E,mark:o,alpha:S,empty:C,files:k,accent:Qb[u]}}function r(a,n,s){if(!n.visible)return;let{left:o,top:l,width:c,height:h,mark:p,seat:f,size:_,accent:m}=n;a.save(),a.globalAlpha=n.alpha*(p.dim?.78:1)*(p.focus?1:1-.64*s),a.font="bold "+_+"px sans-serif",a.textBaseline="middle",a.textAlign="left";let x=(p.picked||p.focus||p.team)&&!f.out,v=p.eligible||!p.dim&&(f.me||p.done||p.candidate||p.team);s0(a,o+.5,l+.5,c-1,h-1,Math.min(7,h*.32)),a.fillStyle=x?m:f.out?"rgba(13,21,36,.82)":"rgba(8,16,32,.93)",a.fill(),a.lineWidth=p.eligible?1.55:v?1.3:.83,a.strokeStyle=x?"#ffeac5":v?m:"rgba(229,211,184,.56)",n.empty&&a.setLineDash([3,2]),a.stroke(),a.setLineDash([]);let u=l+h*.53,b=Math.round(u),d=x?"#171927":f.out?"#bac7d2":"#fffbef",y=x?"#292132":p.done?"#96f1d5":m;if(a.fillStyle=y,a.fillText(n.number,o+5,b),n.nick&&(a.fillStyle=d,a.fillText(n.nick,o+9+t(a,n.number,_),b)),n.suffix&&(a.textAlign="right",a.fillStyle=f.remove||!x&&f.confirmed==="blocked"?"#ffb29b":y,a.fillText(n.suffix,o+c-5-n.actionWidth,b)),n.symbol){let S=o+c-5-_*.5;n.symbol==="✓"?(a.textAlign="center",a.fillStyle=y,a.fillText("✓",S,b)):(a.strokeStyle=m,a.lineWidth=1.3,a.beginPath(),a.arc(S,b,_*.32,0,Math.PI*2),a.stroke())}if(n.files){a.textAlign="center",a.font="bold 9px sans-serif";let S=o+c/2,M=l+h+4;for(let w=0;w<3;w++){let A=f.face[w];a.fillStyle=A==="主"||A==="变"?"#fba88e":A?"#94edd9":"#243345",s0(a,S+(w-1)*14-6,M-5,12,11,2),a.fill(),a.fillStyle=A?"#0b1826":"#a0b6c7",a.fillText(A||"·",S+(w-1)*14,M+.5)}}a.restore()}return{block:i,draw:r}}function c0(e,t,i,r){let a=e.filter(l=>l&&!l.empty),n=[],s=(l,c)=>Math.max(0,Math.min(l.right,c.right)-Math.max(l.left,c.left))*Math.max(0,Math.min(l.bottom,c.bottom)-Math.max(l.top,c.top)),o=a.map(l=>{let c=(l.h-8)*.29+1;return{left:l.cx-c,right:l.cx+c,top:l.y+2,bottom:l.y+l.h-2}});for(let l of e){if(!l||!l.visible)continue;let c=l.bottom-l.top,h=l.cx>t/2?1:-1,p=l.y+l.h-4,f=l.y+4,_=(l.h-8)*.32+3,m,x=1/0,v=Math.max(26,Math.ceil(l.size*(l.symbol?3.2:2.25)));for(let u of[l.width,l.minWidth,Math.min(l.width,v)]){let b=_+u/2,d=[[l.left+l.width/2,l.top],[l.cx,p+3],[l.cx+h*b,l.cy-c/2],[l.cx-h*b,l.cy-c/2],[l.cx,f-c-3],[l.cx+h*b,p-c],[l.cx-h*b,p-c],[l.cx+h*b,f],[l.cx-h*b,f],[l.cx+u*.28,p+3],[l.cx-u*.28,p+3]];for(let[y,S]of d){let M=vs(Math.round(y-u*.5),2,t-u-2),w=vs(Math.round(S),Math.ceil(i+1),Math.floor(r-c-2)),A={left:M,top:w,right:M+u,bottom:w+c,width:u},T=0;for(let E of o)T+=s(A,E)*3;for(let E of n)T+=s(A,E)*2;if(T<x&&(m=A,x=T),!x)break}if(!x)break}m.width<l.width&&(l.nick="",m.width<l.minWidth&&(l.suffix="")),Object.assign(l,m),n.push({left:l.left-2,right:l.right+2,top:l.top-2,bottom:l.bottom+2})}}function eM(e){if(e<0||e>=1.39)return null;let t=Je(e/.296)*(1-Je((e-.924)/.466)),i=Je((e-.101)/.307)*(1-Je((e-.804)/.391)),r=Je((e-.301)/.59)*Math.PI*2.8;return{look:t,arm:i,bend:i*(2.261+.238*Math.sin(r-.66)),nod:t*(.049*Math.sin((e-.095)*6.4)),turn:i*(.29+.113*Math.cos(r))}}function u0(e,t,i,r){let a=eM(i-e.hello);if(!a)return;let n=e.root.position,s=t.tx-n.x+t.depth*Math.cos(t.pitch)*Math.sin(t.angle),o=t.ty-n.y-1.13+t.depth*Math.sin(t.pitch),l=t.tz-n.z+t.depth*Math.cos(t.pitch)*Math.cos(t.angle),c=Wt(t.angle,Math.atan2(s,l),t.blend),h=Wt(t.pitch,Math.atan2(o,Math.hypot(s,l)),t.blend),p=c-e.facing,_=Ui(Math.atan2(Math.sin(p),Math.cos(p)),-1.07,1.07)*a.look;if(e.body.rotation.y=_*.31,e.head.rotation.y=e.head.rotation.y*(1-a.look)+_*.69,e.head.rotation.x=Wt(e.head.rotation.x,-Ui(h*.72,.04,.51),a.look)+a.nod,e.head.rotation.z=.052*a.look,r)return;let m=e.gun||n.x>0?-1:1,x=m===1?e.right:e.left;x.rotation.z=x.rotation.z*(1-a.arm)+m*a.bend,x.rotation.y=-m*a.turn,x.rotation.x=Wt(x.rotation.x,.073,a.arm)}function h0(e,t,i,r=!1){let a=t.x-e.x,n=t.y-e.y,s=Math.hypot(a,n);if(s<.25)return null;let o=a/s,l=n/s,c=r?Math.min(3.25,s*.08):Math.min(.95,s*.06),h=r?c:Math.min(i,s*.56),p=f=>({x:e.x+f*o,y:e.y+f*l});return{start:p(c),end:p(s-h),ux:o,uy:l,length:s-c-h,angle:Math.atan2(n,a),mutual:r}}function tM(e,t){let{start:i,ux:r,uy:a,length:n}=e,s=[];for(let{left:c,right:h,top:p,bottom:f}of t){let _=0,m=n;if(Math.abs(r)<1e-6){if(i.x<c||i.x>h)continue}else{let x=(c-i.x)/r,v=(h-i.x)/r;_=Math.max(_,Math.min(x,v)),m=Math.min(m,Math.max(x,v))}if(Math.abs(a)<1e-6){if(i.y<p||i.y>f)continue}else{let x=(p-i.y)/a,v=(f-i.y)/a;_=Math.max(_,Math.min(x,v)),m=Math.min(m,Math.max(x,v))}m>_&&s.push([_,m])}let o=[],l=0;for(let[c,h]of s.sort((p,f)=>p[0]-f[0]))c>l+.25&&o.push([l,c]),l=Math.max(l,h);return l<n-.25&&o.push([l,n]),o}function d0(e,t,i,r,a){if(!t||r<.015)return;let{start:n,length:s,angle:o,mutual:l}=t,c=tM(t,i);if(!c.length)return;e.save(),e.globalAlpha=r,e.translate(n.x,n.y),e.rotate(o),e.lineCap="round",e.lineJoin="round";let h=Math.min(a?4.6:5.85,s*(l?.231:.47)),p=s<38?[2.5,3.3]:a?[4,5]:[6,7];function f(_,m){e.strokeStyle=m,e.lineWidth=_,e.setLineDash(p);for(let[b,d]of c)e.lineDashOffset=b,e.beginPath(),e.moveTo(b,0),e.lineTo(d,0),e.stroke();e.setLineDash([]),e.lineDashOffset=0;let x=(b,d,y)=>{let S=Math.min(h,y*.69);S<.65||(e.beginPath(),e.moveTo(b-d*S*1.2,S*.83),e.lineTo(b,0),e.lineTo(b-d*S*1.2,-S*.83),e.stroke())},[v,u]=c[c.length-1];u===s&&x(s,1,u-v),l&&c[0][0]===0&&x(0,-1,c[0][1])}f(a?3.6:4.2,"rgba(9,17,30,.85)"),f(a?1.8:2.04,"#cdd1d6"),e.restore()}var rr=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Br=(e,t,i)=>bt(e.x+(t.x-e.x)*i,0,e.z+(t.z-e.z)*i);function p0(e,t,i){let r=Math.abs(e);return t<-2.97||t>(i?9.68:8.72)?!1:t<-1.83?r<(i?4.42:6.12):t<.55?r<=2.1:r<(i?4.17:7.29)}function f0(e,t,i,r){let a=rr(e,t),n=t.x-e.x,s=t.z-e.z;if(a<1e-4)return!1;for(let l of r){let c=Br(e,t,Ui(((l.x-e.x)*n+(l.z-e.z)*s)/(a*a)));if(rr(l,c)<1.075)return!1}let o=Math.ceil(a/.068);for(let l=1;l<o;l++){let c=Br(e,t,l/o);if(!p0(c.x,c.z,i)||c.z<.64&&c.z>-1.95&&Math.abs(c.x)>1.94)return!1}return!0}function iM(e,t,i,r){if(f0(e,t,i,r))return[e,t];let a=[],n=h=>{p0(h.x,h.z,i)&&r.every(p=>rr(p,h)>1.08)&&a.push(h)};for(let h of[-1.84,-1.22,0,1.22,1.84])for(let p of[-2.03,-1.23,.71,1.7])n(bt(h,0,p));for(let h of r)if(!(h.z<0))for(let p=0;p<12;p++){let f=2*Math.PI*p/12;n(bt(h.x+1.25*Math.cos(f),0,h.z+1.25*Math.sin(f)))}let s=[e,t,...a],o=new Map([[0,0]]),l=new Map,c=new Set;for(;o.size;){let h=-1,p=1/0;for(let[_,m]of o){let x=m+rr(s[_],t);x<p&&(p=x,h=_)}if(h===1){let _=[t];for(;h!==0;)h=l.get(h),_.unshift(s[h]);return _}let f=o.get(h);o.delete(h),c.add(h);for(let _=1;_<s.length;_++){if(c.has(_))continue;let m=f+rr(s[h],s[_])+.018;m>=(o.get(_)??1/0)||!f0(s[h],s[_],i,r)||(l.set(_,h),o.set(_,m))}}throw Error("No safe crossing")}function rM(e){let t=[e[0]];for(let n=1;n<e.length-1;n++){let s=e[n],o=Br(s,e[n-1],.088),l=Br(s,e[n+1],.088),c=.166;rr(o,s)>c&&o.copy(Br(s,o,c/rr(s,o))),rr(l,s)>c&&l.copy(Br(s,l,c/rr(s,l)));for(let h=0;h<=4;h++){let p=h/4;t.push(Br(Br(o,s,p),Br(s,l,p),p))}}t.push(e[e.length-1]);let i=0,r=[0];for(let n=1;n<t.length;n++)i+=rr(t[n-1],t[n]),r.push(i);function a(n){let s=i*Ui(n),o=1;for(;o<r.length-1&&r[o]<s;)o++;return Br(t[o-1],t[o],(s-r[o-1])/(r[o]-r[o-1]||1))}return{sample:a,length:i}}function sd(e,t){return Je((t-e.delay)/e.duration)}function yo(e,t){return e.sample(sd(e,t))}function od(e,t,i,r){if(i.some(o=>o.z>-.33)&&t.every(o=>e[o].z<-.33)){let o=e.map((h,p)=>t.includes(p)?i[t.indexOf(p)]:h),l=od(o,t,t.map(h=>e[h]),r),c=Math.max(...[...l.values()].map(h=>h.duration+h.delay));return new Map([...l].map(([h,p])=>[h,{...p,delay:c-p.duration-p.delay,sample:f=>p.sample(1-f)}]))}let a=t.map((o,l)=>({i:o,start:e[o],end:i[l]}));a.sort((o,l)=>(t.length>3?Math.abs(l.end.x)-Math.abs(o.end.x):0)||rr(o.start,o.end)-rr(l.start,l.end));let n=new Map,s=(o,l)=>{for(let c=0;c<Math.max(o.delay+o.duration,l.delay+l.duration);c+=1/27)if(rr(yo(o,c),yo(l,c))<1.02)return!0;return!1};for(let{i:o,start:l,end:c}of a){let h=e.map((f,_)=>n.has(_)?n.get(_).end:f).filter((f,_)=>_!==o),p=rM(iM(l,c,r,h));p.end=c,p.delay=.105*n.size,p.duration=.53+p.length*.149;for(let f of n.values()){let _=0;for(;s(p,f)&&_++<54;)p.delay+=.095}n.set(o,p)}return n}var aM=e=>Math.max(0,Math.min(1,e)),bi=(e,t,i)=>e+(t-e)*i,Ql=e=>{let t=aM(e);return t*t*(3-2*t)*.35+.325*(1-Math.cos(Math.PI*t))};function m0(e,t,i,r,a,n,s,o){let l=e/t,c=t/i,h=r?.716:l>1.6?.69:.705,p=r?a?.505:.525:t<=490?.481:n===0?.536:.549,f=Math.min(.28,(r?132:85)/t),_=1-Math.min(.305,(r?a?150:168:t<=490?84:a?114:139)/t),m=Math.max(1.73,...s.map(w=>w.height)),x=Math.max(2,...s.map(w=>2*(Math.abs(w.x)+w.radius))),v=Math.max(x/(r?.804:.737),s.length===2?4.71:5.69),u=Math.max(v/l,(m+.14)/Math.min(.41,(_-f)*.69)),b=.365+m*.5,d=(f+_)*.5+(r?.084:.039),y=u*l,S=s.length===2?.085:.06,M=Math.max(6.38,y*.89,u*.62);return{w:e,h:t,ratio:l,scale:i,overhead:c,pitch:h,horizon:p,yaw:o,focusY:b,targetH:u,distance:M,screenFocus:d,shotAngle:S,top:f,bottom:_}}function cd(e,t,i=0,r=0,a=0){let n=e,s=n.overhead*Math.pow(n.targetH/n.overhead,t)/(1+a),o=1-(1-t)**1.44,l=n.distance+(45-n.distance)*(1-t)**1.7,c=bi(n.yaw,n.shotAngle,t),h=bi(n.pitch,.086,t)+.036*Math.sin(Math.PI*t),p=-2.49*o+r;return{pitch:h,angle:c,depth:l,ratio:n.ratio,height:s,blend:t*.92,tx:i,ty:n.focusY*o,tz:p,offset:bi(n.horizon,n.screenFocus,t)}}function g0(e,t,i){return{yaw:(i?.134:.172)*Math.tanh(3.15*e),tilt:.079*Math.tanh(3.45*t)}}function v0(e,t,i=!1,r=0,a=!0){let n=e.angle,s=(a?3.02:2.36)*Math.sin(t);e.tx-=s*Math.cos(n),e.tz+=s*Math.sin(n),e.height*=1+(a?i?2.25:1.22:.32)*t*t+.88*r*r;let o=e.pitch;return e.pitch+=r,e.offset-=3.45*(Math.sin(e.pitch)-Math.sin(o))/e.height,e}function ld(e,t,i,r){let a=t-e.tx,n=i-e.ty,s=r-e.tz,o=Math.cos(e.angle),l=Math.sin(e.angle),c=Math.cos(e.pitch),h=Math.sin(e.pitch),p=a*l+s*o,f=n*h+p*c,_=1-e.blend*f/e.depth,m=_*e.height;return{x:.5+(a*o-s*l)/(m*e.ratio),y:e.offset-(n*c-p*h)/m,scale:_}}function x0(e,t){let{tx:i,ty:r,tz:a,angle:n,pitch:s,offset:o,depth:l,ratio:c,height:h,blend:p}=t;e.position.set(i+Math.sin(n)*l*Math.cos(s),r+Math.sin(s)*l,a+Math.cos(n)*l*Math.cos(s)),e.lookAt(i,r,a),e.updateMatrixWorld(),e.left=-c*h*.5,e.right=-e.left,e.top=h*.5,e.bottom=-e.top;let f=.135,_=l+79,m=-p/l,x=1-p,v=1-2*o,u=x-m*f,b=x-m*_,d=-(u+b)/(_-f),y=d*f-u;e.projectionMatrix.set(2/(c*h),0,0,0,0,2/h,v*m,v*x,0,0,d,y,0,0,m,x),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function _0(e,t,i,r,a){let n=Math.max(1.5,Math.min(2.25,1.18+i*.37)),s=.17,o=()=>{for(let l=1;l<=48;l++){let c=l/48,h=s+n*c,p=cd(e,Ql(c));for(let f of t){let _=r(f,h),m=a(_.z,_.x),x=ld(p,_.x,m,_.z),v=ld(p,_.x,m+f.height+.065,_.z),u=f.radius/(p.height*p.ratio*v.scale);if(x.y>e.bottom-.009||v.y<e.top+.02||Math.min(v.x,x.x)<.045+u||Math.max(v.x,x.x)>.955-u)return!1}}return!0};for(;s<i&&!o();)s+=.0825;return{delay:s,span:n}}function y0(e,t,i){let r=i[0],a=i[i.length-1],n=i.length===1,s=t===1,o=e.ratio<.815,l=Math.sign(r.x),c=(r.x+a.x)*.5,h=(r.z+a.z)*.5,p=-l*[.235,.619,.37][t],f=a.x-r.x,_=a.z-r.z,m=!n&&Math.abs(_)>5.39;if(!n)if(Math.abs(f)<1.35)p=-l*(o?m?.484:1.14:1.115);else{let T=Math.atan2(_*Math.sign(f),Math.abs(f));if(o&&m){let E=Math.acos(Math.min(.89,4.22/Math.hypot(f,_)));p=Math.sign(T)*E-T}else p=-Math.max(-.94,Math.min(.94,T))*(o?.51:.84)}let x=n?[.279,.206,.289][t]:o?m?.708:.4:m?.369:.283,v=s?c+l*.09:c,u=s?h-.09:h,b=Math.max(...i.map(T=>T.height)),d=s?1.126:t===0?1.21:1.177,y=(e.top+e.bottom)/2+(o?m?.013:.046:.04),S=Math.hypot(a.x-r.x,a.z-r.z),M=n?5.33:Math.max(6.35,(o&&m?2.34:1.47)*S),w={pitch:x,angle:p,depth:M,ratio:e.ratio,height:1,blend:o&&m?.44:.76,tx:v,ty:d,tz:u,offset:y},A=n?Math.max(3.62/e.ratio,4.72):Math.max(b/.419,4.65);for(let T of i)for(let E of[.09,T.height+.27])for(let C of[-1,1]){let L=Math.max(T.radius,.51),R=ld(w,T.x+L*C*Math.cos(p),E,T.z-L*C*Math.sin(p));A=Math.max(A,Math.abs(R.x-.5)/(o?.405:.383),(R.y-y)/Math.max(.128,e.bottom-y-.022),(y-R.y)/Math.max(.128,y-e.top-.018))}return w.height=A,w.ids=i.map(T=>T.i),w}function b0(e,t){let i=Math.hypot(t.tx-e.tx,t.tz-e.tz);return Math.min(.89,.39+.028*i+.145*Math.abs(e.angle-t.angle)+.16*Math.abs(Math.log(t.height/e.height)))}function ud(e,t,i){let r=Math.max(0,Math.min(1,i)),a=Math.hypot(t.tx-e.tx,t.tz-e.tz),n=4*r*(1-r)*Math.min(1,a/7.7);return{pitch:bi(e.pitch,t.pitch,r)+.115*n,angle:bi(e.angle,t.angle,r),depth:bi(e.depth,t.depth,r)+1.45*n,ratio:t.ratio,height:e.height*Math.pow(t.height/e.height,r)*(1+.169*n),blend:bi(e.blend,t.blend,r)-.13*n,tx:bi(e.tx,t.tx,r),ty:bi(e.ty,t.ty,r),tz:bi(e.tz,t.tz,r),offset:bi(e.offset,t.offset,r)}}function M0(e,t,i){let r=1-(1-i)**2.03;return{pitch:bi(e.pitch,t.pitch,i),angle:bi(e.angle,t.angle,i),depth:t.depth+(e.depth-t.depth)*(1-i)**1.53,ratio:e.ratio,height:e.height*Math.pow(t.height/e.height,i),blend:bi(e.blend,t.blend,i),tx:bi(e.tx,t.tx,r),ty:bi(e.ty,t.ty,r),tz:bi(e.tz,t.tz,r),offset:bi(e.offset,t.offset,i)}}var nM=[[1185838,7891332,16427688],[332072,479339,4700339],[133148,729414,3691380]];function sM(e,t){let i=nM[t],r={top:{value:new Ye(i[0])},middle:{value:new Ye(i[1])},rim:{value:new Ye(i[2])},time:{value:0},storm:{value:0},slope:{value:.68},power:{value:t===0?1:t===1?0:2}},a=new _i({side:Di,depthWrite:!1,uniforms:r,vertexShader:`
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
      }`}),n=new Ht(new fm(61,40,22),a);return n.renderOrder=-100,e.add(n),(s,o,l=0)=>{a.uniforms.time.value=s,a.uniforms.slope.value=o,a.uniforms.storm.value=l}}function oM(e,t){let i=nt(e),r=St(i),a=Ei(183),{block:n,roof:s,drum:o}=r,l=t===2;for(let c=0;c<3;c++){let h=(l?[-10.43,-17.95,-28.52]:[-20.53,-25.92,-35.71])[c],p=l?[1.47,4.05,7.76]:[.75,2.72,4.65],f=c===2?1449275:c?1580599:l?1451580:1388868;n(0,-4.6,h,65,4.02,3.04,1513521);for(let _=-27;_<27;){let m=.82+a()*(.745+c*.39),x=h-a()*1.24,v=(.7+a()*.82)*p[c],u=ni(f,.73+a()*.61),b=l&&c>0&&a()>.53,d=1/(1+c*.2);if(n(_,-.69,x,m,v+.63,m*.78,u),l){n(_,v-.17,x,m*1.03,.127,m*.83,3752025);let S=b?v*.29:.24+a()*.42;if(n(_,v-.05,x,m*.71,S,m*.62,u),b){n(_,v+S-.08,x,m*.45,.47,m*.36,u),o(_,v+S+.35,x,.068,.86,5067623,5,.019),o(_,v+S+1.2,x,.052,.067,16738871,6,.03,!0);for(let M of[-1,1])n(_+M*m*.296,v-.01,x+m*.316,.04,S*.91,.036,16749906,0,!0)}}else s(_,v-.09,x,m+.11,.47,m*.85,m*.53,.091,2183786),c&&a()>.51&&o(_,v+.23,x,.19,.8,2314857,6,0);let y=Math.max(1,Math.floor(v/.39));for(let S of[0,1,-1]){if(!c&&S)continue;let M=(w,A,T,E,C,L,R=!1)=>{let I=S?_+S*(m*.501+T):_+w,N=S?x+w*.78:x+m*.391+T;n(I,A,N,S?.035:E,C,S?E*.74:.038,L,0,R)};for(let w=-1;w<=1;w++){let A=w*m*.255;M(A,.03,.015,m*.18,v-.18,989486);for(let T=0;T<y;T++)a()<(l?.62:.4)||M(A,.076+T*(v-.15)/y,.045,l?.099:.133,l?.088:.172,l&&a()>.23?7978205:a()>.33?16492650:16767620,!0);b&&w&&M(A+.126*m,.06,.032,.033,v-.2,7360595)}}_+=m+.12+a()*.42}}r.flush(!1),i.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.fog=!1,c.material.isMeshBasicMaterial&&c.material.color.set(l?7508924:13411211))})}function S0(e,t,i){let r=nt(e),a=sM(r,t);return t>0&&oM(r,t),a}function w0(e){let t=nt(e.body,0,.736,.52),i=St(t);i.block(0,-.203,0,.856,.418,.035,16764803);for(let l of[-.348,-.18,.064,.2]){let c=l<0?.073:-.15;i.tri([[l,c,.02],[l+.07,c+.103,.023],[l+.156,c,.026]],l>0?5011022:10384462)}i.block(.327,.089,.056,.052,.035,.023,11351600);for(let l of[-1,1])i.drum(l*.429,-.247,0,.041,.506,16767889,9),i.drum(l*.429,-.192,0,.046,.034,9517097,9),i.drum(l*.429,.168,0,.046,.034,9517097,9),i.block(0,.172*l,.024,.8,.012,.013,11430972);for(let l=0;l<11;l++){let c=-.35+l*.067,h=.074*Math.sin(l*.91);i.block(c,h,.034,.042,.024,.014,8861995)}i.block(.31,.012,.03,.075,.081,.025,6505536);for(let l of[-1,1])i.block(.31+.039*l,.07,.03,.034,.074,.034,6898232);i.flush(!1);let r=nt(e.body),a=St(r);a.drum(0,-.165,0,.034,.63,6897706,8),a.drum(0,.22,0,.05,.041,14921045,8),a.drum(0,.34,0,.096,.116,11036990,8,.133),a.drum(0,.431,0,.124,.03,16764519,8,.166),a.flush(!1);let n=nt(r,0,.46,0),s=St(n);s.drum(0,0,0,.113,.122,16751650,6,.142,!0),s.drum(0,.122,0,.14,.233,16760115,6,.024,!0),s.drum(.014,.04,.074,.078,.217,16774576,6,.009,!0),s.flush(!1);let o=Yt(n,0,.17,0,1.64,16753717,.66);return t.visible=r.visible=!1,(l,c,h,p,f,_)=>{let m=h===Math.floor((p-1)*.5);if(t.visible=c>.01&&m,r.visible=c>.01&&!m&&(h===0||h===p-1),!r.visible&&!t.visible)return;let x=h<p/2?-1:1,v=m?[e.left,e.right]:[x<0?e.left:e.right];for(let u of v)u.rotation.z=Wt(u.rotation.z,m?0:x*(.65+_*.1),c),u.rotation.x=Wt(u.rotation.x,-1.32-_*.18+f*.69,c);e.head.rotation.x+=c*(.14+f*.17-_*.17),m?(t.scale.setScalar(c),t.rotation.x=-.22+.018*Math.cos(l*1.4)-f*.23,t.position.y=.64+.077*_-.194*f):(r.position.set(x*(.61+.038*_),.749+_*.06-.206*f,.34-.101*f),r.rotation.z=-x*(.195+.263*f),r.scale.setScalar(c),n.scale.y=(.91+.107*Math.cos(l*11.25+h))*(1-f),n.visible=f<.985,n.rotation.z=.109*Math.sin(l*5.53+h),o.material.opacity=(.73+.067*Math.cos(l*8.8))*(1-f))}}function lM(e,{period:t,offset:i,on:r,dusk:a,idle:n}){let s=(e+i)%t;return n+(1-n)*Je(s/a)*(1-Je((s-r)/a))}function hd(e,t){let i=nt(e),r=St(i),a=[],n=Ei(t);function s(l,c,h,p,f,_,m,x=0,v=!1){let u=10.7+n()*12.5,b={period:u,offset:n()*u,on:u*(.57+n()*.25),dusk:.78+n()*.85,idle:v?1:.009+n()*.016,last:-1};a.push(b),r.block(l,c,h,p,f,_,m,x,!0)}function o(){r.flush(!1);let l=i.children[0].geometry.getAttribute("color"),c=l.array.slice(),h=c.length/a.length;return p=>{let f=!1;for(let _=0;_<a.length;_++){let m=a[_],x=lM(p,m);if(Math.abs(m.last-x)<.0016)continue;let v=h*_;for(let u=v;u<v+h;u+=3)l.array[u]=.0028+c[u]*x,l.array[u+1]=.0051+c[u+1]*x,l.array[u+2]=.016+c[u+2]*x;f=!0,m.last=x}f&&(l.needsUpdate=!0)}}return{add:s,finish:o}}var R0=11098935,Ai=15181137,cM=1658214,uM=2329479,hM=16755782,Ar=14333829,xs=1581369,T0=[12876883,13471837,10506832,12230789,9987429,13204575,13282705];function E0(e,t,i,r,a,n,s,o,l=0){let{block:c,roof:h,drum:p}=e;c(i,r,a,n,s,n*.69,o);let f=a+n*.345;c(i,r+s-.28,a,n+.13,.11,n*.69+.1,Ar),c(i,r+s-.15,a,n+.21,.18,n*.69+.23,xs),h(i,r+s,a,n+.32,.64,n*.69+.29,n*.61,.13,l%3===0?uM:8404786),c(i,r+s+.59,a,n*.65,.11,.16,Ai);let _=Math.max(2,Math.floor(n/.62)),m=n/_,x=Math.max(1,Math.floor((s-.16)/1.03));for(let v=0;v<x;v++){let u=r+.31+(s-.15)*v/x;for(let b=0;b<_;b++){let d=i-n*.5+(b+.5)*m;c(d,u,f+.018,m*.57,.62,.056,xs),(v+2*b+l)%5!==0&&(t.add(d,u+.045,f+.052,m*.4,.51,.034,(b+v)%2===0?16758619:16765828,0,v===0&&b===1),c(d,u,f+.082,.032,.61,.025,5451561)),c(d,u-.093,f+.084,m*.72,.12,.14,Ar),b%2&&v===x-1&&gs(e,d,u+.46,f+.06,m*.235,.06,.1,Ar,7)}}l%2&&c(i+n*.32,r+s+.12,a,.33,.73,.42,10376249)}function dM(e,t,i,r){let{block:a,drum:n,beam:s}=t,o=1.2,l=-7.78,c=(m,x,v,u)=>{n(m,x,v,u*.92,.93*u,14396787,16),n(m,x+u*.91,v,u*1.03,.13,Ai,16);let b=[[0,1],[.23,.98],[.54,.81],[.73,.55],[.89,.18]];for(let d=0;d<b.length-1;d++){let[y,S]=b[d],[M,w]=b[d+1];n(m,x+u+.06+y*u,v,S*u,(M-y)*u,2128773,16,w*u);for(let A=0;A<16;A+=2){let T=(E,C)=>[m+Math.cos(Bt*A/16)*u*C,x+u+.065+E*u,v+Math.sin(Bt*A/16)*u*C];s(T(y,S),T(M,w),.023,14987367)}}n(m,x+1.88*u,v,.175*u,.21,Ai,8,.1*u),n(m,x+1.96*u,v,.061,.39,Ai,6,.02);for(let d=0;d<12;d++){let y=d*Bt/12,S=u*.92*Math.sin(y),M=u*.92*Math.cos(y);a(m+S,x+.16,v+M,u*.16,u*.46,.042,16761449,y,!0)}};a(o,.24,l,5.2,2.63,3.25,14855538),a(o,2.79,l,5.38,.21,3.47,Ai);for(let m=-3;m<=3;m++){let x=o+m*.712;a(x,.36,l+1.65,.53,1.94,.11,2701132),i.add(x,.56,l+1.72,.287,1.38,.08,m%2?16758886:16765580,0,m===0),a(x,1.41,l+1.772,.295,.04,.02,7817290),a(x+.32,.32,l+1.87,.112,2.24,.25,16179106),gs(t,x,2.08,l+1.79,.268,.074,.28,Ar,9)}c(o,2.96,l,1.6),c(o-1.99,2.91,l-.06,.777),c(o+1.92,2.91,l-.09,.769);let h=-2.66,p=-7.65;a(h,.21,p,1.51,5.42,1.59,11298129);for(let m of[-1,1])a(h+m*.69,.32,p+.79,.17,4.43,.16,Ar);for(let m=0;m<4;m++)a(h,.98+m*.78,p+.8,.24,.49,.063,xs),i.add(h,.99+m*.78,p+.84,.108,.43,.024,hM,0,m===3);a(h,4.33,p,1.7,.21,1.73,Ar),a(h,4.54,p,1.51,1.17,1.69,cM);for(let m of[-1,1])for(let x=-1;x<2;x++)a(h+x*.61,4.58,p+m*.79,.116,1.17,.162,Ar);a(h,5.61,p,1.66,.16,1.85,Ar),t.roof(h,5.77,p,2.04,1.52,2.15,.087,.087,1143413),n(h,7.26,p,.035,.44,Ai,6);let f=nt(e,h,5.5,p+.7),_=St(f);_.drum(0,-.58,0,.298,.115,Ai,12,.28),_.drum(0,-.48,0,.267,.39,16760152,12,.135),_.drum(0,-.65,0,.075,.12,16764261,6),_.flush(),r.push((m,x)=>f.rotation.z=Math.sin(m*9)*x*.46)}function A0(e,t,i=!1){let{block:r,beam:a}=e,n=i?11569775:14199160,s=i?.42:.13;for(let o=-10;o<=10;o++){let l=o*.215,c=s+Math.cos(o*Zt/21)*.522;r(l,c-.34,t,.226,.34,1.32,ni(n,o%2?.96:.89));for(let h of[-1,1])r(l,c-.09,t+h*.6,.223,.146,.225,Ar),o%2||r(l,c+.053,t+h*.6,.112,.33,.097,12290907),r(l,c+.367,t+h*.6,.217,.093,.155,Ai)}}function fM(e,t){let i=nt(e,-.15,-.47,4.71),r=St(i);for(let a=-8;a<=8;a++){let n=Math.abs(a)/8,s=Math.sin(a*.31)*.09;r.block(s,.11*n,0+a*.201,.87-.61*n*n,.19+.18*n**4,.21,xs);for(let o of[-1,1])r.block(s+o*(.397-.298*n*n),.19+.11*n+.18*n**4,a*.201,.07,.097,.205,Ai)}r.block(0,.26,0,.62,.099,.6,10237760),r.beam([-.24,.28,-.5],[.33,1,-.5],.039,Ai),r.beam([.34,1,-.5],[.36,-.19,1],.034,R0),r.beam([.05,.24,1.58],[.18,.83,1.71],.046,Ai),r.beam([.05,.24,-1.58],[-.18,.92,-1.71],.052,Ai),Ba(i,r,0,.32,-.89,.53,16762218,!0),r.flush(),t.push(a=>{i.rotation.y=.143+Math.cos(a*.29)*.074,i.rotation.z=.044*Math.sin(a*.89),i.position.y=-.53+.046*Math.sin(a*1.43),i.position.z=4.81+.37*Math.cos(a*.41)})}function pM(e,t,i,r,a,n){let s=[14189366,2918301,10046557,3507828,9716298,2396297,13994056,5596067][n],o=nt(e,i,.124,r-.47);o.rotation.y=-a*.87;let l=St(o);l.block(0,.03,-.27,1.76,2.01,.56,9326903),l.block(0,.14,.04,1.54,1.71,.06,5713206),l.block(0,.49,.074,1.45,1.17,.039,16758602,0,!0);for(let f=-2;f<=2;f++)l.block(.263*f,.39,.124,.055,1.39,.079,xs);for(let f=0;f<4;f++)l.block(0,.41+.29*f,.113,1.44,.043,.07,R0);for(let f of[-1,1])l.block(f*.83,.04,.12,.117,1.97,.18,5647409);l.block(0,.18,.29,1.84,.54,.59,7026480),l.block(0,.67,.36,1.96,.11,.72,Ar);for(let f=-3;f<=3;f++){let _=f%2?s:16764816;l.block(f*.296,1.91,.28,.296,.086,1.33,_,[.34,0,0]),l.block(f*.296,1.54,.89,.298,.25,.093,_),l.stone(f*.22,.87,.42,.125,.128,.13,15897385,f)}for(let f of[-1,0,1]){let _=f*.426;n%4===1?(l.block(_,.75,.51,.379,.118,.34,9521220),l.block(_,.875,.52,.334,.129,.31,15978644),l.block(_,.998,.5,.355,.09,.355,3552333)):n%4===2?(l.drum(_,.789,.417,.14,.209,10044458,6,.172),l.stone(_,.971,.4,.153,.21,.141,4626798,f),l.stone(_+.055,1.087,.415,.075,.111,.091,15716699,f)):n%4===3&&(l.block(_,.792,.411,.272,.31,.25,11826492),l.block(_,.8,.54,.055,.31,.019,16765044))}l.flush();let c=nt(o,0,1.81,.178),h=St(c);for(let f=0;f<9;f++)h.block(0,-.121*(f+1),0,1.51,.108,.053,f%2?9064505:5779770);for(let f of[-1,1])h.block(f*.54,-1.04,.067,.09,.97,.08,Ai);h.block(0,-.68,.08,1.54,.113,.08,15381094),h.block(0,-.69,.159,.221,.266,.06,15313987),h.block(0,-.685,.194,.071,.115,.023,4993076),h.flush(!1);let p=Yt(o,0,1.22,.39,2.6,16757592,.46);return f=>{c.scale.y=Math.max(.011,f),p.material.opacity=.44*(1-f)}}function C0(e,t,i){let r=St(e),a=Ei(293),n=[],s=ms(e,405575,1277569,16759371,-.54,-14,!1,!0),o=t?4.77:6.74,{block:l,beam:c}=r,h=nt(e,0,.135,-1.03);h.scale.set(1,.61,.766);let p=St(h),f=hd(h,248),_=hd(e,895);dM(h,p,f,n);for(let x of[-1,1]){for(let b=0;b<7;b++){let d=x*(4.56+b*2.31),y=-7.44-a()*1.27;E0(p,f,d,.21,y,2.26,1.94+a()*2.82,T0[(b+(x>0?1:3))%7],b+3)}p.block(x*9,-1,-7.38,18,1.22,3.8,5388106);for(let b=0;b<23;b++)p.block(x*(.4+b*.81),-.49,-5.45,.79,.75,.31,b%2?7889240:9990753),b%3===0&&Ba(h,p,x*(.4+b*.81),.24,-5.45,.72,16757581);for(let b=0;b<10;b++){let d=x*(o+1.55+.23*Math.sin(b)),y=-4.58+b*2.19,S=2+a()*.54;E0(r,_,d,.09,y,S,1.88+a()*2.06,T0[(b+(x>0?5:2))%7],b+2)}let v=1.135,u=o+1.55;l(x*(v+u)*.5,-1.3,4.33,u-v,1.38,17.6,7689050);for(let b=0;b<36;b++){let d=-4.17+b*.495,y=x*1.23;l(y,-.36,d,.23,.54,.495,b%2?Ar:12423788);for(let S=0;S<9;S++){let M=1.67+.6*S;if(M>u-.25)continue;let w=M<o-.32;l(M*x,.074,d,.598,.052,.49,ni(w?4351095:6569289,.75+.39*a())),S===0&&l(M*x,.129,d,.058,.01,.49,12682825),S===4&&b%2===0&&l(M*x,.13,d,.12,.01,.12,13474402,.78)}b%6===1&&(r.drum(y,-.81,d,.086,1.21,xs,8),r.drum(y,.31,d,.1,.083,Ai,8))}}n.push(f.finish(),_.finish()),p.flush(),A0(r,-3.82,!0),A0(r,1.42),fM(e,n);for(let x of[-1,1]){for(let v=0;v<4;v++){let u=x*(4.78+v*2.26);Yt(e,u,1.08,-5.52,2.9,16756810,.45)}for(let v=0;v<13;v++){let u=x*(o+.2),b=-3.2+v*1.13;r.drum(u,.12,b,.24,.34,11362120,7,.29);for(let d=0;d<5;d++)r.stone(u+(a()-.5)*.54,.54+a()*.29,b+(a()-.5)*.52,.22,.24,.18,d%2?5150310:3636572,d)}}let m=i.map(({x,z:v,side:u},b)=>{let d=u*(t?4.42:5.98),y=pM(e,r,d,v,u,b);yi(e,d-u*.95,.161,v,3.1,2.71,16750142,.55);let S=x-u*(t?.79:1.18),M=v-.51,w=nt(e,S,.11,M),A=St(w);A.drum(0,0,0,.055,1.51,4271153,6),A.beam([0,1.51,0],[-u*.41,1.51,0],.041,Ai),A.flush(!1);let T=nt(w,-u*.31,1.5,0),E=St(T);E.drum(0,-.623,0,.165,.082,8474928,8),E.drum(0,-.546,0,.194,.331,b%2?16760153:16750918,8,.2,!0),E.drum(0,-.212,0,.16,.055,Ai,8),E.drum(0,-.16,0,.026,.16,Ai);for(let N=0;N<3;N++)E.drum(0,-.51+N*.124,0,.202,.018,13327134,8);E.drum(0,-.695,0,.032,.098,9317422,6),E.flush();let C=Yt(T,0,-.36,.15,1.99,16756808,.42),L=yi(e,x,.155,v,3.28,3.82,16695139,.11),R=Yt(e,x,.59,v-.48,2.72,7798753,0),I=0;return(N,P)=>{let O=P.focus===b&&P.state==="speak",k=P.gone.has(b),H=k&&P.history.includes(b),j=P.active===b&&["caught","miss"].includes(P.state),$=O?.68+.26*(1-Je(P.age/1.3)):0;I=P.still||P.dt===0?$:Wt(I,$,1-Math.exp(-(O?32:12)*P.dt));let ee=I,se=P.subjects.length&&!P.subjects.includes(b)?Je((P.shot-.17)/.55):0;w.position.y=.11-se*1.89,T.rotation.z=.112*Math.sin(N*1.8+1.1*b),C.material.opacity=k?.05:Math.min(1,(P.spoken.has(b)?.42:.24)+ee+.07*Math.sin(N*2+b)),C.scale.setScalar(1.5+ee*1.9),L.material.opacity=k?.09:.12+ee,R.material.opacity=O?ee*.44:0,y(H?j?Je((P.age-(P.fixed?.23:1.51))/.42):1:0)}});for(let x=0;x<19;x++){let v=x/18,u=(x+1)/18,b=A=>[(A-.5)*14,2.26+5.34*(A-.5)**2,-4.72-.2*Math.cos(A*Bt)];if(r.beam(b(v),b(u),.017,3680056),x%2!==1)continue;let[d,y,S]=b(v),M=nt(e,d,y,S),w=St(M);Ba(M,w,0,-.49,0,.76,16757590,!1),w.flush(!1),n.push(A=>M.rotation.z=.133*Math.sin(A*1.59+x))}return r.flush(),{floor:()=>.149,step(x,v){s(x,0,v),n.forEach(u=>u(x,v.state==="speak"?1-Je(v.age):0)),m.forEach(u=>u(x,v))}}}var dd=[6.08,26.76,52.55,75.22,96.15];function mM(e,t=!1){if(t)return{power:0,rumble:-1};let i=Math.floor(e/119),r=e-i*119,a=dd.findLastIndex(l=>l<=r);if(a<0)return{power:0,rumble:-1};let n=r-dd[a],s=i*dd.length+a;return{power:n>=1.37?0:Je(n/.17)*(1-Je((n-.17)/1.2))**2,age:n,event:s,rumble:n>.83&&n<1.58?s:-1}}function gM(e){let t=Ei(1204),i=[0,1,2].map(r=>{let a=[],n=(h,p,f,_,m)=>{let x=[[h,p,f]];for(let v=0;v<_;v++){let u=x[x.length-1];x.push([u[0]+(t()-.5)*m+.097,u[1]-.27-.36*t(),u[2]+t()*.072]),a.push(...u,...x[x.length-1])}return x},s=n(0,8,0,16,1.22);for(let h of[4,8,11])n(...s[h],4,1.54);let o=new ai;o.setAttribute("position",new $t(a,3));let l=new kl({color:12970751,transparent:!0,opacity:0,depthWrite:!1,blending:Zi,fog:!1}),c=new kh(o,l);return c.position.set([1.73,-3.76,.06][r],.05,-9.07),e.add(c),c});return r=>{i.forEach((a,n)=>{a.visible=r.power>.01&&r.event%3===n,a.visible&&(a.material.opacity=r.power*.84*(1-Je((r.age-.23)/.35)))})}}function vM(e,t,i,r,a,n){let l=[],c=[],h=[],p=nt(e,t,r,i),f=new Ye(15058069),_=new Ye(a),m=new ai;for(let u=0;u<=5;u++)for(let b=0;b<=11;b++){let d=b/11,y=u/5;l.push(0,0,0);let S=b<1||b===3||b===4&&u===2?f:_;if(c.push(S.r,S.g,S.b),b&&u){let M=u*12+b,w=M-1,A=w-11-1,T=A+1;h.push(M,w,A,M,A,T)}}m.setIndex(h);let x=new $t(l,3);x.setUsage(oa),m.setAttribute("position",x),m.setAttribute("color",new $t(c,3));let v=new Ht(m,new uo({side:Qt,vertexColors:!0,flatShading:!0}));return v.frustumCulled=!1,p.add(v),u=>{let b=.54+.22*Math.sin(.93*u+n)+.19*Math.sin(1.85*u-.4*n);for(let d=0;d<=5;d++)for(let y=0;y<=11;y++){let S=y/11,M=d/5,w=1.47-.32*Math.sin(Math.PI*M),A=6.9*S-4.9*u+.33*M+n+.86*Math.sin(1.1*u);x.setXYZ(d*12+y,-S*(w-.079*Math.sin(A)-.04*M),-.633*M-.23*S*(.98-b)+S*.066*Math.cos(A),S*(.07+Math.sin(A)*.23+b*Math.cos(A*1.42)*.049))}x.needsUpdate=!0,m.computeVertexNormals()}}function L0(e,t,i){let r=[];for(let a of[-1,1]){let n=a*(i+1.04),s=-4.16+(a>0?.26:.05),o=a>0?2.72:2.51;t.drum(n,.14,s,.101,.29,1057075,8),t.drum(n,.41,s,.032,o-.29,11637090,7,.023),t.drum(n,o+.08,s,.063,.096,16767866,7,.039,!0),r.push(vM(e,n,s,o,a>0?14242109:13519422,a*3.66))}return a=>r.forEach(n=>n(a))}function xM(e,t){let i=Ei(1326),r=t?910:1420,a=t?19:33,n=Array.from({length:r},()=>[(i()-.5)*a,i()*26-12.26,i()*13.4,8.1+3.7*i(),.082+i()*.257,i()]),s=new ai,o=new ri(new Float32Array(r*6),3).setUsage(oa);s.setAttribute("position",o);let l=[];for(let p of n){let f=.11+.69*p[5];l.push(f*.31,f*.49,f*.7,f*.07,f*.11,f*.19)}s.setAttribute("color",new $t(l,3));let c=new kl({vertexColors:!0,transparent:!0,opacity:.54,blending:Zi,fog:!1,depthWrite:!1}),h=new kh(s,c);return h.frustumCulled=!1,h.renderOrder=5,e.add(h),(p,f,_)=>{if(h.visible=!f.still,!h.visible)return;let m=.24+.063*Math.sin(p*.91)+.031*Math.cos(p*.43);for(let x=0;x<r;x++){let[v,u,b,d,y]=n[x],S=(b+p*d)%13.4,M=12.64-S,w=v-m*(S-7),A=u+S*.047;o.setXYZ(x*2,w,M,A),o.setXYZ(x*2+1,w+m*y,M+y,A-.047*y)}o.needsUpdate=!0,c.opacity=(.53+_.power*.14)*(1-.34*f.shot)}}function I0(e,t){let i=xM(e,t),r=gM(e),a=null,n=-1;return(s,o)=>{a===null&&(a=s);let l=mM(s-a,o.still);return i(s,o,l),r(l),l.rumble>=0&&l.rumble!==n&&(n=l.rumble,o.onThunder?.()),l.power}}function _M(e,t,i){let r=e[t],a=e[i];if(!r)return{x:0,z:3.14,yaw:-.17,post:null};let n=a?.32:0;return{x:r.side*(.32-n*.6),z:3.14+Ui(((1-n)*r.z+n*(a?.z||0)-3.14)*.362,-1.558,1.613),yaw:r.side*.236,post:a||r}}function yM(e){let t=new fn(.069,.497,1,24,1,!0),i=new _i({transparent:!0,depthWrite:!1,side:Qt,blending:Zi,uniforms:{power:{value:0}},vertexShader:`varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;
      uniform float power;
      void main(){
        float fall=.13+.43*q.y*q.y;
        gl_FragColor=vec4(.46,.84,1.,fall*power*smoothstep(0.,.16,q.y));
      }`}),r=new Ht(t,i);r.renderOrder=2,e.add(r);let a=bt(0,1,0),n=bt();return(s,o,l)=>{r.visible=l>.009,r.visible&&(n.copy(s).sub(o),r.scale.y=n.length(),r.quaternion.setFromUnitVectors(a,n.normalize()),r.position.copy(s).lerp(o,.5),i.uniforms.power.value=l)}}function P0(e,t,i){let r=nt(e,0,-.58,3.14),a=St(r),{block:n,drum:s,beam:o,tri:l}=a,c=727600,h=1520719,p=4747402,f=13420973,_=1651527,m=4092804,x=7637664,v=15311191,u=[[-1.95,.548,.38],[-1.33,.694,.41],[.65,.676,.45],[1.36,.46,.506],[1.93,.138,.599],[2.1,.018,.613]];for(let se=1;se<u.length;se++){let[ce,X,ne]=u[se-1],[te,ae,q]=u[se],re=(me,F,Fe,Be,Ve,we,ge)=>{l([[me*(X+F)*Ve,ne+Fe,ce],[me*(ae+F)*Ve,q+Fe,te],[me*(ae+F)*we,q+Be,te],[me*(X+F)*we,ne+Be,ce]],ge)};for(let me of[-1,1]){re(me,0,-.58,-.21,.67,.98,h),re(me,.008,-.21,-.125,.98,1,f),re(me,.025,-.125,0,1,1,c),re(me,.008,0,.066,1,1,x);let F=(Fe,Be,Ve,we)=>[me*Fe*we,Be+.069,Ve];l([F(X,ne,ce,.906),F(ae,q,te,.906),F(ae,q,te,1.046),F(X,ne,ce,1.046)],p),se>=3&&(o(F(X,ne+.17,ce,.89),F(ae,q+.17,te,.89),.022,x),o(F(X,ne,ce,.89),F(X,ne+.17,ce,.89),.021,x))}l([[-X,ne+.008,ce],[X,ne+.008,ce],[ae,q+.008,te],[-ae,q+.008,te]],se<3?h:p)}n(0,.06,-1.928,1.09,.38,.092,c);for(let se of[-1,1]){n(se*.278,.021,-2.021,.371,.562,.448,c),n(se*.278,.561,-2.031,.359,.043,.43,p),n(se*.278,.595,-2.057,.254,.018,.054,f);for(let ce=0;ce<3;ce++)n(se*.54,.506,-1.49+ce*.229,.1,.095,.044,v);n(se*.553,.481,-.094,.118,.291,1.401,h),n(se*.468,.807,-.092,.046,.255,.861,m),n(se*.496,.814,-.123,.022,.214,.235,_),n(se*.486,.879,.161,.032,.032,.32,16756819,0,!0),n(se*.51,.81,-.027,.02,.289,.042,x);for(let ce of[-1.01,-.54,.21,.702])n(se*.683,.248,ce,.119,.24,.126,c)}n(0,.411,-.048,1.017,.41,1.385,4612218),n(0,.495,.608,1.016,.132,.154,f),n(0,.814,-.09,.919,.229,.92,_);for(let se of[-1,1])n(se*.224,.772,.395,.4,.235,.101,15899215,[-.38,0,0],!0),n(se*.224,.944,.39,.412,.076,.136,_,[-.38,0,0]);n(0,.802,.457,.03,.288,.074,h),n(0,1.049,-.139,1.05,.095,1.014,f),n(0,1.142,-.139,.964,.042,.906,p),n(0,1.182,-.418,.749,.079,.16,h);for(let se of[-1,1])n(se*.246,1.254,-.418,.212,.055,.134,se>0?4886976:14779462,0,!0);let b=se=>[.257*Math.cos(se),.473,-1.31+.272*Math.sin(se)];for(let se=0;se<12;se++)o(b(se*Bt/12),b((se+1)*Bt/12),.061,se%3?14113323:f);for(let se=0;se<4;se++)n(0,.484,.858+.118*se,.405,.044,.066,h);s(0,.593,1.627,.104,.14,h,8),s(0,.731,1.627,.057,.058,16761723,8,.057,!0),a.flush(!1);let d=nt(r,0,1.21,.123),y=St(d);y.drum(0,-.022,0,.18,.088,c,10),y.block(0,.067,.014,.232,.176,.309,h),y.block(0,.09,.177,.172,.123,.04,16770468,0,!0),y.flush(!1),d.rotation.order="YXZ";let S=nt(d,0,.15,.22),M=Yt(S,0,0,0,1.414,10148863,.63),w=yi(e,0,-.529,3.13,2.77,5.76,267559,.56,!0),A=yi(e,0,-.527,3.13,2.26,1.29,7922943,.34),T=Yt(e,0,.4,0,1.62,7522047,0),E=yi(e,0,.194,0,2.19,1.64,9230335,0),C=yM(e),L=bt(),R=bt(),I=bt(),N=bt(),P=nt(e),O=[];for(let se of[-1,1])for(let ce=0;ce<8;ce++){let X=nt(P),ne=St(X);ne.block(0,0,0,.036,.012,.115+ce%3*.086,6331061,0,!0),ne.flush(!1),O.push({groupAt:X,i:ce,side:se})}let k=0,H=0,j=null,$=!0,ee=0;return r.scale.setScalar(t?.98:1.092),(se,{focus:ce,publicAim:X,state:ne,still:te,age:ae,dt:q,shot:re})=>{let me=ne==="armed"&&X!=null,F=ne==="noted",{x:Fe,z:Be,post:Ve,yaw:we}=_M(i,ce,me?X:null),ge=r.position;if(te)ge.x=Fe,ge.z=Be,ee=we,k=H=0;else{let D=Math.exp(-4.4*q),K=k+4.4*(ge.x-Fe),ue=H+4.4*(ge.z-Be);ge.x=Fe+(ge.x-Fe+K*q)*D,ge.z=Be+(ge.z-Be+ue*q)*D,k=(k-4.4*K*q)*D,H=(H-4.4*ue*q)*D,ee+=(we-ee)*(1-D)}let Ee=Ui(Math.hypot(k,H)*.51);r.rotation.y=ee+.021*Math.sin(.54*se),r.rotation.z=.032*Math.cos(1.48*se+.38)-Ui(k*.06,-.067,.067),r.rotation.x=.013*Math.sin(1.183*se)+Ui(-H*.021,-.043,.043),ge.y=-.587+.031*Math.sin(1.43*se+.35),w.position.set(ge.x,-.528,ge.z),w.rotation.z=r.rotation.y,P.position.set(ge.x,-.523,ge.z),P.rotation.y=r.rotation.y,P.visible=Ee>.045&&!te;for(let{groupAt:B,i:D,side:K}of O){let ue=(se*1.24+D*.143+K*.32+3)%1;B.position.set(K*(.714+.25*ue),0,(H>0?-1:1)*(.25+ue*2.316)),B.scale.setScalar(Ee*Math.sin(Zt*ue))}if(Ve){N.set(Ve.x-Ve.side*.89,.533,Ve.z+.22);let B=te||$?1:1-Math.exp(-13*q);L.lerp(N,B),d.getWorldPosition(R);let D=Math.atan2(L.x-R.x,L.z-R.z)-r.rotation.y;d.rotation.y=D,d.rotation.x=Math.atan2(R.y+.15-L.y,Math.hypot(L.x-R.x,L.z-R.z)),S.getWorldPosition(I)}let ze=me?Je(ae/.174):F?Je(ae/.18)*(1-Je((ae-.54)/.65)):0,ht=Ve?te?me?.57:0:ze*(.53+.52*(1-Je((ae-.16)/1.38))):0,Mt=ht*(1-.85*Je((re-.15)/.69));Ve&&(j=L),j&&(C(I,L,Mt),T.position.copy(L),E.position.set(L.x,.198,L.z)),M.material.opacity=(.34+.54*ht)*(1-.58*re),T.material.opacity=.85*Mt,E.material.opacity=.88*Mt;let mt=r.rotation.y+d.rotation.y;A.position.set(ge.x+Math.sin(mt)*1.02,-.528,ge.z+Math.cos(mt)*1.02),A.rotation.z=Zt*.5+mt,A.material.opacity=(.129+.23*Mt)*(1-.83*re),$=!1}}var Ni=1515573,gn=3359573,tc=9978426,ha=13469516;var _s=16762216,D0=12749918;function U0(e,t,i,r=1){let{beam:a,block:n}=e;for(let o of[-1,1]){let l=t+1.06*o;a([l,.27,i],[t+.31*o,3.05,i],.14,12278070,!1,!0),a([l,.27,i-.7],[t+.31*o,3.05,i-.7],.14,12278070,!1,!0),a([t-.9,.8,i],[t+.42,2.64,i],.055,gn)}n(t,3,i-.36,1.95,.18,1.46,Ni),n(t-.64*r,3.18,i-.41,.61,.74,1.1,10240303),n(t-.64*r,3.37,i+.17,.37,.35,.05,16758602,0,!0);let s=(o,l=0)=>[t+r*(o*5.41-.62),3.38+o*2.4+l,i];for(let o of[0,.36])a(s(0,o),s(1,o),.071,ha,!1,!0);for(let o=0;o<11;o++)a(s(o/11,o%2?.36:0),s((o+1)/11,o%2?0:.36),.046,tc);a(s(.08,.33),[t,5.6,i],.091,tc),a([t,5.6,i],s(.9,.38),.018,Ni),a(s(.98,.25),[t+r*4.68,4.1,i],.018,Ni),n(t+r*4.68,3.86,i,.19,.27,.16,ha)}function bM(e,t){let{drum:a,block:n,beam:s}=t;a(-1.18,0,-6.23,1.7,.36,gn,14),a(-1.18,.36,-6.23,1.32,.52,7693157,12,1.22);for(let m=0;m<4;m++){let x=1.13-m*.102;a(-1.18,.88+m*.86,-6.23,x,.86,m%2?11877171:13686483,14,x-.1);let v=.91+m*.86;for(let u of[.05,1.28,-1.27]){let b=-1.18+x*Math.sin(u),d=-6.23+x*Math.cos(u);n(b,v+.18,d,.18,.45,.064,Ni,u),n(b+.04*Math.sin(u),v+.23,d+.04*Math.cos(u),.095,.31,.03,_s,u,!0)}}a(-1.18,4.32,-6.23,.77,.26,Ni,14,1.27),a(-1.18,4.58,-6.23,1.27,.09,14787412,14),a(-1.18,4.67,-6.23,.768,.89,15308343,16,.768,!0);for(let m=0;m<14;m++){let x=Bt*m/14,v=Bt*(m+1)/14,u=(b,d,y)=>[-1.18+y*Math.sin(b),d,-6.23+y*Math.cos(b)];s(u(x,4.88,1.13),u(v,4.88,1.13),.018,Ni),s(u(x,4.64,1.13),u(x,4.88,1.13),.023,Ni),m%2||s(u(x,4.68,.79),u(x,5.63,.79),.063,Ni)}a(-1.18,5.55,-6.23,1.06,.16,Ni,14),a(-1.18,5.71,-6.23,1.07,.82,tc,14,.16),a(-1.18,6.48,-6.23,.091,.4,ha,7,.03);let o=nt(e,-1.18,5.135,-6.23),l=nt(o,0,0,.969),c=St(l);c.block(0,-.247,-.085,.644,.49,.335,gn),c.block(0,-.216,.094,.526,.43,.047,ha),c.block(0,-.164,.13,.432,.328,.029,16775116,0,!0),c.flush(!1);let h=nt(l,0,0,.15),p=Yt(h,0,0,.017,3.83,16767124,.96),f=bt(),_=bt();return{source:f,halo:p,aim(m){e.worldToLocal(_.copy(m)),o.rotation.y=Math.atan2(_.x- -1.18,_.z- -6.23);let x=Math.hypot(_.x- -1.18,_.z- -6.23)-l.position.z;return l.rotation.x=Math.atan2(o.position.y-_.y,x),h.getWorldPosition(f),f}}}function fd(e,t,i,r,a,n){let{block:s,roof:o,beam:l}=e;s(t,0,i,r,a,2.75,n);for(let c=-2;c<=2;c++){let h=t+c*.17*r;s(h,.09,i+1.38,.058,a*.91,.096,7943983),s(h+.03,a+.03,i+.84,.039,.47,1.35,5465210,[.53,0,0])}s(t,.24,i+1.53,r+.12,.16,.17,7816515),s(t,.15,i+1.38,r+.07,.27,.14,gn),s(t,a-.2,i,r+.05,.21,2.83,Ni);for(let c=0;c<5;c++){let h=t+(c-2)*r*.19;s(h,.59,i+1.422,r*.138,a-.97,.094,Ni),c%3!==0&&(s(h,.73,i+1.478,r*.094,a-1.24,.039,_s,0,!0),s(h,a*.52,i+1.517,r*.097,.082,.037,gn))}o(t,a,i,r+.31,.85,3.19,r+.29,.21,3621979),s(t,a+.81,i,r+.43,.12,.26,ha);for(let c=0;c<8;c++){let h=t+r*(c-3.5)/8;l([h,a,i+1.59],[h,a+.83,i+.11],.026,gn)}s(t+.23*r,a+.39,i-.2,.36,.94,.41,6895928)}function MM(e,t,i){let r=nt(e,t,-.61,i),a=St(r);for(let n=-7;n<=7;n++){let s=Math.abs(n)/7,o=1.59-s**3*.89;a.block(0,0,.296*n,o,.43+.28*s,.302,Ni),a.block(0,.4+.28*s,.296*n,o,.12,.304,11817520),a.block(0,.52+.28*s,.296*n,o,.07,.304,13276506)}return a.block(0,.54,0,1.23,.76,1.46,8933444),a.block(0,.87,0,1.25,.31,1.48,_s,0,!0),a.block(0,1.19,0,1.43,.17,1.71,gn),a.block(.12,1.35,-.18,.43,.45,.47,11875636),a.beam([0,.64,1.06],[0,2.3,1.06],.039,13737570),a.beam([0,2.21,1.08],[0,.79,-1.83],.014,Ni),Ba(r,a,0,1.95,1.08,.44,_s,!1),a.flush(),n=>{r.rotation.y=-.46+Math.cos(n*.32)*.046,r.rotation.z=Math.sin(n*1.42)*.043,r.position.y=-.62+.049*Math.sin(n*1.84)}}function ec(e,t,i,r,a){e.block(t,i,r,a,a,a,10048306);for(let n of[-1,1])e.block(t+n*a*.41,i,r+a*.52,.081,a,.07,13079383),e.block(t,i+a*(.5+.39*n),r+a*.52,a,.089,.07,13603412);e.beam([t-a*.34,i+.07,r+a*.54],[t+a*.34,i+a-.07,r+a*.54],.071,15510883,!1,!0);for(let n=-1;n<2;n++)e.block(t+n*a*.33,i+a,r,a*.302,.023,a*.98,11892040)}function SM(e,t){let i=new fn(.12,1.45,1,26,1,!0),r=new _i({transparent:!0,depthWrite:!1,side:Qt,blending:Zi,uniforms:{power:{value:.35}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float power;varying vec2 st;void main(){
  float a=(.062+.33*pow(st.y,1.92))*(.88+.12*cos(st.x*6.28))*smoothstep(.0,.125,st.y);
  gl_FragColor=vec4(.99,.85,.565,a*power);
  }`}),a=new Ht(i,r),n=bt(0,1,0);return e.add(a),(s,o)=>{let l=t.clone().sub(s);a.quaternion.setFromUnitVectors(n,l.clone().normalize()),a.scale.y=l.length(),a.position.copy(s).lerp(t,.5),r.uniforms.power.value=o,a.visible=o>.001}}function N0(e,t,i){let r=Ei(901),a=St(e),n=ms(e,464171,2711685,16756582,-.56,-13.5,!0),s=I0(e,t),o=P0(e,t,i),l=t?2.89:4.69,{beam:c,block:h,drum:p}=a,f=L0(e,a,l);h(0,-1,-6.8,36,1.15,4.44,1976634),h(0,.09,-6.8,36,.18,4.56,3293261);for(let S=0;S<45;S++)h(S*.8-17.6,0,-4.52,.49,.23,.18,S%2?ha:Ni);let _=nt(e,0,.08,-1.91);_.scale.set(1,.798,.652);let m=St(_),x=bM(_,m);fd(m,1.96,-6.78,3.78,1.99,tc),fd(m,-5.51,-6.86,4.44,2.25,6374231),fd(m,10.08,-7.47,4.8,1.75,5325139),U0(m,6,-6.46,-1),U0(m,-9.36,-6.4,1);for(let S=-7;S<=7;S++){let M=S*1.77;S%3===0&&Ba(_,m,M,.28,-4.69,.81,16763494,!0),Math.abs(S)>3&&(ec(m,M,.269,-5.05,.81),S%3===0&&ec(m,M,1.08,-5.05,.71)),Yt(_,M,.72,-4.36,2.62,16742461,.29)}m.flush();let v=[];for(let S of[-1,1]){h(S*l,-.254,3.62,2.47,.29,16.95,4074293);for(let M=0;M<47;M++){let w=-4.65+.36*M;h(S*l,.001,w,2.54,.156,.354,ni(M%2?7164512:8610134,.82+r()*.24));for(let A of[-1,1]){let T=S*l+A*1.11;h(T,.156,w,.028,.011,.041,ha),M%5===1&&(p(T,-.9,w,.128,1.51,4730422,9),p(T,.44,w,.142,.097,12552791,9),p(T,.56,w,.133,.06,13146986,9))}if(M%5===1&&M<46){let A=S*(l+1.11),T=.459,E=[A,T-.26,w+.9];c([A,T,w],E,.029,D0),c(E,[A,T,w+1.8],.029,D0)}}for(let M=0;M<7;M++){let w=S*(l+1.62+r()*.45),A=1.4*M-1.45;M===3||M===4||(h(w,-.34,A,1.44,.46,1.35,7818040),ec(a,w,.13,A,.88),M===2&&ec(a,w,1.04,A,.64))}for(let M of[-3.7,3.17,9.31]){let w=S*(l+1.09);Ba(e,a,w,.21,M,.87,_s,!0),yi(e,w-S*.39,.183,M,2.83,3.74,16756553,.49)}t||v.push(MM(e,8.9*S,2.25+S*1.3))}for(let S of[-2.79,9.37]){h(0,-.315,S,l*2,.36,1.48,5388354);let M=2*l-2.61,w=Math.round(M/.36);for(let A=0;A<w;A++)h((A-(w-1)/2)*M/w,.041,S,M/w-.009,.117,1.52,A%2?7492966:5588054);for(let A of[-1,1])for(let T=0;T<10;T++){let E=(T-4.5)*M/10;h(E,.167,S+A*.69,M/10,.048,.1,T%2?15643481:3880768)}}let u=i.map(S=>{let M=S.x-.89*S.side,w=S.z+.22;a.block(M,.16,w,.169,.24,.28,Ni);let A=nt(e,M,.4,w),T=St(A);T.block(0,0,0,.14,.16,.24,_s,0,!0),T.flush(!1);let E=Yt(A,0,.16,0,2,16763248,.5),C=yi(e,S.x,.186,S.z,3.28,3.08,16758357,.54);return{hot:E,mark:C}});a.flush();let b=bt(i[0].x,.23,i[0].z),d=SM(e,x.source),y=Yt(e,0,0,0,2.41,16759654,.43);return{floor:()=>.188,step(S,M){let w=s(S,M);f(S),n(S,w,M),v.forEach(C=>C(S)),o(S,M);let A=i[M.focus]||i[0],T=bt(A.x,.38,A.z);b.lerp(T,M.still?1:1-Math.exp(-6.6*M.dt));let E=1-Je(M.age/1.27);return x.aim(b),d(b,(.61+E*.32)*(1-M.shot*.38)),y.position.copy(b),y.material.opacity=.29+E*.23,x.halo.material.opacity=(.63+.066*Math.sin(S*1.22)+E*.12)*(1-M.shot*.54),u.forEach((C,L)=>{let R=L===M.focus;C.hot.material.opacity=R?.77:.05,C.mark.material.opacity=R?.66+E*.31:.02}),w}}}function k0(e){let t=nt(e.right,0,-.427,.028),i=nt(t),r=St(i);r.block(0,-.087,.12,.148,.151,.52,3158335),r.block(0,.044,.166,.164,.125,.69,14082787),r.block(0,.072,.49,.142,.084,.134,5595770),r.block(0,.079,.57,.087,.072,.025,2303546),r.block(0,-.241,-.02,.118,.25,.151,6895149),r.block(0,-.153,.177,.063,.082,.11,ha),r.block(0,.17,.426,.053,.036,.035,Ni),r.block(0,-.011,.055,.17,.061,.381,ha),r.flush();for(let n of i.children)n.material=e.right.material;i.scale.setScalar(1.23),t.visible=!1;let a=nt(i,0,.084,.61);return{wrist:t,hand:i,tip:a}}function F0(e,t){let i=[];function s(d){t.block(d,.202+1.02,-3.13,.195,.55,.076,3351347);for(let T of[.202+1.071,.202+1.49])t.block(d,T,-3.13+.046,.091,.046,.027,12880970);t.beam([d,.202+1.16,-3.13],[d,.202+1.35,-3.13+.3],.046,3351347),t.beam([d,.202+1.31,-3.13],[d,.202+1.35,-3.13+.3],.037,3351347),t.beam([d,.202+.94,-3.13+.19],[d,.202+1.73,-3.13+.378],.058,7880755,!1,!0),t.drum(d,.202+1.285,-3.13+.272,.096,.106,3351347,8),t.drum(d,.202+1.58,-3.13+.353,.085,.197,3351347,8,.161),t.drum(d,.202+1.636,-3.13+.354,.126,.046,12880970,8,.142),t.drum(d,.202+1.764,-3.13+.365,.162,.069,3351347,8,.176);for(let T=0;T<5;T++){let E=T*Bt/5,C=.133*Math.cos(E),L=.133*Math.sin(E);t.drum(d+C,.202+1.791,-3.13+.36+L,.026,.109,12880970,5,.011)}let M=1.809+.202,w=Yt(e,d,M+.239,-3.13+.418,2.52,16747301,.68),A=Yt(e,d,M+.03,-3.13+.246,2.94,16349212,.31);i.push({x:d,y:M,z:-3.13+.356,halo:w,light:A,seed:i.length*2.37,power:1})}let o=new ai,l=new ri(new Float32Array(1080),3).setUsage(oa),c=new ri(new Float32Array(l.array.length),3).setUsage(oa);o.setAttribute("position",l),o.setAttribute("color",c),o.setAttribute("normal",new ri(new Float32Array(l.array.length),3));let h=new Ht(o,new la({vertexColors:!0,side:Qt}));h.frustumCulled=!1,e.add(h);let p=new Ye(16732950),f=new Ye(16755995),_=new Ye(16766023),m=new Ye(16774318),x=0,v=(d,y,S,M)=>{l.setXYZ(x,d,y,S),c.setXYZ(x,M.r,M.g,M.b),x++};function u(d,y,S,M,w,A,T,E){for(let L=0;L<5;L++){let R=Bt*L/5,I=Bt*(L+1)/5,N=d+w*Math.sin(R),P=S+w*Math.cos(R),O=d+w*Math.sin(I),k=S+w*Math.cos(I),H=y+.32*M,j=A*.23;v(N,y,P,T),v(O,y,k,T),v(N+j,H,P,T),v(N+j,H,P,T),v(O,y,k,T),v(O+j,H,k,T),v(N+j,H,P,T),v(O+j,H,k,T),v(d+A,y+M,S-.031,E)}}function b(d,y){x=0;for(let S of i){let{x:M,y:w,z:A,seed:T}=S,E=y.still?1:Je((y.age-.118)/.315);y.state==="lose"?S.power=1-E:y.still||y.dt===0?S.power=1-y.loss:S.power+=(1-S.power)*(1-Math.exp(-7*y.dt));let C=.082*Math.sin(d*9.22+T)+.064*Math.sin(d*14.7+.71*T),L=Math.sin(2.36*d+.37*A)*.071+.049*Math.sin(d*6.34+T),R=S.power*1.055,I=R*(.558+C+y.march*.081),N=R*.129;S.halo.material.opacity=S.power*(.72+C+y.march*.15),S.light.material.opacity=S.power*(.29+C*.39),!(R<.008)&&(u(M,w,A,I,N,R*(.084+L),p,f),u(M-N*.695,w,A+.018,I*(.67-.96*C),N*.56,R*(-.071+L),f,p),u(M+N*.792,w,A+.041,I*(.49+.81*C),N*.47,R*(.086+L),_,f),u(M,w+.013,A+N*.74,I*.682,N*.608,R*(.032+L*.61),m,_))}h.visible=x>0,o.setDrawRange(0,x),x&&(l.needsUpdate=!0,c.needsUpdate=!0)}return{sconce:s,update:b}}function O0(e,t,i){let r=new ai,a=new Float32Array(t*56*9),n=new Float32Array(a.length),s=new ri(a,3).setUsage(oa),o=new ri(n,3).setUsage(oa),l=new ri(new Float32Array(a.length),3);r.setAttribute("position",s),r.setAttribute("color",o),r.setAttribute("normal",l);let c=new Ht(r,new la({vertexColors:!0,side:Qt}));c.frustumCulled=!1,e.add(c);let h=(i?[1183266,3019819,4594486,8793155,2496565,12272208]:[3156803,16048036,16773327,12695731,6842757,16755516]).map(m=>new Ye(m)),p=0;function f(m,x,v,u){let b=h[u];for(let d of[m,x,v])s.setXYZ(p,d.x,d.y,d.z),o.setXYZ(p,b.r,b.g,b.b),p++}function _({x:m,y:x,z:v,yaw:u,bank:b,scale:d,beat:y,fold:S}){let M=Math.cos(u),w=Math.sin(u),A=Math.cos(b),T=Math.sin(b),E=(k,H,j)=>{let $=A*k-T*H;return{x:m+d*(M*$+w*j),y:x+d*(T*k+A*H),z:v+d*(M*j-w*$)}},C=E(0,.099,.241),L=E(0,-.141,.034),R=E(0,.129,-.073),I=E(0,.016,-.412),N=Math.sin(y),P=Math.cos(y-.43),O=1-S;for(let k of[-1,1]){let H=(F,Fe,Be)=>E(k*F,Fe,Be),j=H(.129,.01,.035),$=H(i?.125:.188,-.064,i?-.4:-.57);f(L,C,j,0),f(j,C,R,1),f(L,j,$,i?0:3),f(R,j,$,i?4:1),f(I,$,R,0),i?(f(H(.101,.048,.132),C,H(.119,.259,.092),0),f(H(.101,.052,.119),H(.115,.231,.106),R,2)):(f(H(.065,.066,.19),C,E(0,.046,.39),5),f(L,H(.061,-.205,0),H(.108,-.207,.065),0));let ee=(F,Fe,Be)=>H(Wt(.09+(F-.1)*.086,F,O),Wt(.05-F*.106,Fe+(.26+.71*F)*N*F*.64,O),Wt(.08-F*.546,Be+.11*F*P,O)),se=ee(.36,.204,.065),ce=ee(.596,.29,.179),X=ee(1.04,i?.051:.172,-.269),ne=ee(.824,i?.033:.08,-.195),te=ee(.72,i?-.123:.043,-.348),ae=ee(.534,i?-.039:.013,-.213),q=ee(.421,i?-.174:.014,-.357),re=ee(.285,-.091,-.224);f(j,se,re,1),f(re,se,ce,i?1:2),f(re,ce,q,i?0:3),f(q,ce,ae,i?1:3),f(ce,ae,te,i?2:4),f(ce,te,ne,i?1:0),f(ce,ne,X,i?0:4);let me=ee(.592,.248,.126);f(j,se,me,2),f(se,ce,me,i?3:1),f(ce,X,me,i?3:4)}}return m=>{p=0;for(let x of m)x&&x.scale>.003&&_(x);c.visible=p>0,r.setDrawRange(0,p),p&&(s.needsUpdate=!0,o.needsUpdate=!0)}}var Rr=Ei(143705),H0=Array.from({length:32},(e,t)=>({start:.46+t*.047+Rr()*.109,life:1.14+.41*Rr(),x:(Rr()-.5)*.51,y:1.886+.193*Rr(),z:-3.98-.14*Rr(),arc:2.81+Rr()*4.97,rise:.61+Rr()*2.48,side:t%2?-1:1,depth:4.38+Rr()*1.31,seed:Rr()*Bt,speed:21+Rr()*10,size:.167+Rr()*.119+(t%7===4?.076:0)}));function wM(e){let t=[];for(let i of H0){let r=(e-i.start)/i.life;if(r<0||r>1)continue;let a=Math.sin(r*9+i.seed),n=Je((r-.06)/.69),s=i.size*(.68+.81*n)*Je(r/.09)*(1-Je((r-.813)/.187)),o=i.x+i.side*(i.arc*r**1.62+a*.17*n),l=i.y+1.39*r+i.rise*r**1.71+.133*n*Math.sin(14*r+i.seed),c=i.z+r*i.depth;t.push({x:o,y:l,z:c,scale:s,beat:r*i.speed+i.seed,fold:0,yaw:i.side*(.078+.47*n),bank:i.side*(.14+.29*a)})}return t}var z0=[[-1.65,3.32,-3.65],[1.65,3.32,-3.65],[-3.55,2.65,-5.61],[3.55,2.65,-5.61],[-.55,3.32,-3.65],[1.1,3.32,-3.65]];function TM(e){return[0,1,2,3].map(t=>{let i=11.6+t*.95,r=e/i+[.095,.017,.578,.857][t],a=Math.floor(r),n=(r-a)*i,s=t<2?t:4+t%2,o=t<2?3-t:2+t%2,l=z0[a%2?o:s],c=z0[a%2?s:o],h=3.11+t*.18,p=Math.min(1,n/h),f=Je(p),_=Math.sin(p*Zt),m=Je(p*8)*(1-Je((p-.81)/.19)),x=_*(1.35+t*.22)+m*.072*Math.sin(e*10.4+t),v=Math.sign(c[0]-l[0]);return{x:Wt(l[0],c[0],f),y:Wt(l[1],c[1],f)+x+.075,z:Wt(l[2],c[2],f)+_*(1.69+.22*t),yaw:v*(.72+m*.52)+.13*Math.sin(e*1.84+t),bank:m*Math.cos(Zt*p)*.246,scale:.368+t*.021,beat:e*(11.38+t*.47)+t*.531,fold:1-m}})}function B0(e){let t=O0(e,H0.length,!0),i=O0(e,4,!1);return(r,a)=>{let s=(a.still?0:1-Je(a.shot*2.2))*(1-Je(a.loss*2));i(s>0?TM(r).map(o=>({...o,scale:o.scale*s})):[]),t(!a.still&&a.state==="lose"?wM(a.age):[])}}function V0(e,t){let i=-t-8;return-.28+Math.min(4,i*.206)+.56*Math.sin(e*.39+t*.33)+.26*Math.sin(e*.82-t*.27)+.33*Math.cos(e*.24-t*.69)}function G0(e){let t=nt(e),i=Ei(2702),r=St(t),{drum:a,beam:n,stone:s,tri:o}=r,l=(p,f,_,m,x)=>{a(p,f-.38*m,_,.081*m,1.19*m,3157303,5,.047*m);let v=4;for(let u=0;u<v;u++){let b=(.56-.083*u)*m,d=f+(.18+.38*u)*m,y=i()*Zt;a(p,d,_,b,m*(.81-.031*u),ni(x,.82+u*.136),7,b*.09,!1,y),a(p,d-.07*m,_,b*.65,m*.11,ni(x,.57),7,b*.97,!1,y)}},c=(p,f,_,m,x)=>{a(p,f-.37,_,.136*m,1.48*m,4928561,5,.073*m);for(let v=0;v<5;v++){let u=v*Bt/5,b=p+Math.cos(u)*m*.41,d=_+Math.sin(u)*m*.44;n([p,f+.36*m,_],[b,f+.87*m,d],.041*m,3681589),s(b,f+(1.06+i()*.31)*m,d,.54*m,.65*m,.61*m,ni(x,.82+i()*.42),u)}s(p,f+1.52*m,_,.724*m,.72*m,.71*m,ni(x,1.38),.29)};for(let p=-30;p<30;p++)for(let f=0;f<21;f++){let _=(x,v)=>[x*1.55,V0(x*1.55,-7.3-v*1.36),-7.3-v*1.36],m=ni(f<3?4607285:1851205,.8+i()*.4);o([_(p,f),_(p+1,f),_(p+1,f+1)],m),o([_(p+1,f+1),_(p,f+1),_(p,f)],m)}let h=[{z:-22,h:2.19,t:[2504275,2570581,3230050],step:2.25},{z:-18.4,h:2.08,t:[2374222,2048075,3560298],step:1.87},{z:-15.45,h:1.85,t:[1786184,1261123,2511708],step:1.37},{z:-13.12,h:1.72,t:[2115396,3434078,1851717],step:1.14},{z:-11.28,h:1.51,t:[2318667,2314572,2643027],step:1.05},{z:-9.55,h:1.23,t:[3428161,4285255,6321990],step:1.18}];for(let[p,f]of h.entries())for(let _=-28;_<28;_+=f.step*(i()*.43+.78)){let m=f.z+i()*1.33-.5,x=V0(_,m)-.15,v=f.h*(.54+i()*.58+Math.abs(Math.sin(_*.47))*.3),u=f.t[Math.floor(i()*3)];p>2&&i()<.23&&Math.abs(_)>3.8?c(_,x,m,v*.92,i()>.5?10764330:11363113):l(_,x,m,v,u)}for(let p of[-1,1])for(let f=0;f<42;f++){let _=p*(11+i()*13),m=-7.5+i()*5.4,x=.69+i()*1.78;s(_,-.44,m,x*1.31,x*.96,x*1.34,4542794,f),f%6===0?c(_,.31,m,x*.72,12609585):l(_,.12,m,x*.78,f%2?2311236:3366226)}r.flush(!1)}var rc=11569266,ys=16768930,W0=16761699,gr=14660708,EM=2574195,j0=2303044,AM=3746881,RM=7970130,bo=[6247523,5785172,7953764,7692139,9663331];function vn(e,t,i,r,a,n,s,o=!1){let{drum:l,box:c,block:h,beam:p}=e,f=10,_=i+n;l(t,i,r,a*1.12,.41,8938588,f,a),l(t,i+.4,r,a,n-.38,13872518,f,a*.91),l(t,_-.32,r,a*.96,.095,14922603,f,a*1.04),l(t,_-.1,r,a*1.05,.16,ys,f,a*1.18),l(t,_+.06,r,a*1.19,.14,j0,f,a*1.26),l(t,_+.18,r,a*1.26,.09,gr,f,a*1.25);for(let x=0;x<f;x++){let v=(x+.5)*Bt/f,u=Math.cos(v),b=Math.sin(v),d=t+a*.9*b,y=r+a*.9*u;h(d,_-a*1.38,y,a*.25,a*.88,a*.05,AM,v),(x%3||o)&&h(d+b*.027,_-a*1.29,y+u*.027,a*.13,a*.65,a*.052,W0,v,!0),n>2.55&&(h(d,_-a*2.5,y,a*.21,a*.47,a*.11,6047829,v),h(d+b*.065,_-a*2.5,y+u*.065,a*.08,a*.4,a*.03,16760938,v,!0))}for(let x=0;x<3;x++)l(t,i+.5+x*.27,r,a*(1.01-x*.008),.038,11831657,f);for(let x=0;x<f;x+=2){let v=Bt*x/f;h(t+a*.977*Math.sin(v),i+.06,r+a*.977*Math.cos(v),.12,n-.37,.16,14335125,v)}let m=_+.27;l(t,m,r,a*1.25,s*.26,EM,f,a*.77),l(t,m+.26*s,r,a*.79,s*.68,3101827,f,a*.11);for(let x=0;x<4;x++){let v=.29+x*.143,u=a*(.8-(v-.26)*1.016);l(t,m+v*s,r,u+.025,.057,4612487,f,u+.015)}l(t,m+.94*s,r,a*.145,.2,gr,f,.01);for(let x=0;x<f;x+=2){let v=x*Bt/f,u=(b,d)=>[t+Math.sin(v)*a*d,b,r+Math.cos(v)*a*d];p(u(m,1.252),u(m+s*.26,.795),.018,gr),p(u(m+s*.26,.795),u(m+s*.94,.11),.016,gr)}return l(t,m+s,r,.025,o?.72:.29,16170337,6,.018),m+s}function CM(e,t,i,r,a,n){let{block:s}=e;s(t,r,n,i,a,1.44,rc),s(t,r+a-.18,n,i+.1,.15,1.54,ys),s(t,r+a-.4,n,i+.11,.12,1.58,9267029);for(let l=0;l<6;l++)for(let c=0;c<12;c++){if((l+5)*(c+11)%4===0)continue;let h=t-i/2+(c+.5+l%2*.38)*i/12;s(h,r+.12+l*.34,n+.721,.46,.31,.022,ni(11834240,.81+(c+36)*l%13*.028))}let o=Math.max(1,Math.round(i/.64));for(let l=0;l<o;l++){let c=t-i/2+(l+.5)*i/o;s(c,r+a,n+.54,.36,.42,.46,14859405),l%2===1&&(s(c,r+.55,n+.735,.14,.68,.06,4666440),s(c,r+.68,n+.77,.066,.45,.04,16495441,0,!0),s(c-.54,r,n+.81,.18,a-.45,.29,13411451))}}function $0(e,t,i,r,a,n,s){e.block(t,i-n,r,a,n,.044,s),e.tri([[t-a*.5,i-n,r+.001],[t+a*.5,i-n,r+.001],[t,i-n-.35,r+.001]],s),e.block(t,i,r,a+.24,.08,.12,gr);for(let l of[-1,1])e.block(t+l*(a*.5-.04),i-n,r+.031,.033,n,.023,gr);let o=i-n*.49;e.tri([[t,o+.28,r+.034],[t-.129,o,r+.034],[t,o-.28,r+.034],[t+.129,o,r+.034]],ys,!0),e.block(t,o-.02,r+.04,.43,.04,.025,gr)}function LM(e,t,i){let{block:a,drum:n,beam:s}=t;for(let M of[-1,1]){CM(t,5.8*M,6,.33,2.66,-4.65-1.5),vn(t,5.72*M,.24,-4.65-1.33,.88,3.26,1.46),vn(t,9.83*M,.09,-4.65-1.98,1.1,3.14,2),vn(t,3.5*M,.37,-4.65-2.37,.62,3.65,1.83),a(1.96*M,.31,-4.65,1.16,3.25,2.35,12884597),a(1.7*M,.33,-4.65+1.26,.32,2.14,.44,15710845),a(1.7*M,2.28,-4.65+1.25,.48,.18,.62,ys),a(1.64*M,.28,-4.65+1.3,.47,.35,.61,rc);let w=vn(t,2.58*M,.34,-4.65+.05,.72,3.12,1.67);i.push(ed(e,2.58*M,w+.32,-4.65,11872056,.76,.32,M)),$0(t,M*2.58,3.02,-4.65+.82,.65,1.17,9450308)}a(0,3.15,-4.65,3.8,.6,2.84,11831141),a(0,3.74,-4.65,4.52,.19,2.45,12292202),t.roof(0,3.92,-4.65-.1,4.19,1.21,1.85,3.51,.16,2111589),a(0,5.13,-4.65-.12,3.77,.08,.19,gr);for(let M=-2;M<=2;M++){let w=M*.73;a(w,4.02,-4.65+.71,.38,.52,.21,13078627),a(w,4.14,-4.65+.84,.18,.29,.065,W0,0,!0),t.roof(w,4.54,-4.65+.68,.52,.26,.61,.12,.18,3161438)}for(let M of[-1,1])$0(t,M*1.85,3.78,-4.65+1.32,.54,1.31,10039602);t.tri([[-.25,3.55,-4.65+1.57],[0,3.81,-4.65+1.57],[.25,3.55,-4.65+1.57],[0,3.26,-4.65+1.57]],16764785,!0);for(let M=-3;M<=3;M++)a(M*.55,3.91,-4.65+1,.33,.32,.52,13014897);a(0,3.385,-4.65,3.04,.2,2.27,12028529);for(let M=0;M<21;M++){let w=Zt*M/21,A=Zt*(M+1)/21,T=(E,C)=>[C*Math.cos(E),2.02+C*Math.sin(E),-4.65+1.465];t.tri([T(w,1.36),T(w,1.6),T(A,1.6),T(A,1.36)],M%2?16305807:13931367)}gs(t,0,1.99,-4.65+1.175,1.36,.28,.5,16306331,17);let o=nt(e),l=St(o),c=-4.65-.5;l.block(0,.21,c,2.78,3.09,.12,13525293,0,!0);for(let M=0;M<8;M++)l.block(0,.293+M*.075,-4.65+.82-M*.175,2.67,.091,.191,ni(16762485,.74+M*.045),0,!0),l.block(0,.369+M*.075,-4.65+.921-M*.175,2.5,.016,.015,16768920,0,!0);let h=[];for(let M=0;M<25;M++){let w=Zt*M/24;h.push([1.12*Math.cos(w),1.96+1.12*Math.sin(w),c+.08])}l.tri(h,16764006,!0),l.block(0,.86,c+.063,2.23,1.11,.04,16762213,0,!0);let p=[];for(let M of[-1,1]){for(let E=0;E<3;E++){let C=M*(.69+.237*E);l.block(C,.865,c+.147,.11,1.24-.053*E,.099,11818795),l.block(C,.87,c+.204,.027,1.18,.021,16771730,0,!0)}let w=nt(e,M*1.332,.285,-4.65+1.112);p.push({leaf:w,sign:M});let A=St(w),T=-M;for(let E=0;E<7;E++){let C=(E+.5)*.19,L=1.77+Math.sqrt(Math.max(.025,1.355**2-(1.332-C)**2));A.block(T*C,0,0,.19,L,.115,E%2?6896948:7685688),A.block(T*(C-.092),.002,.06,.009,L-.004,.011,4926514)}for(let E=0;E<3;E++){A.block(T*.664,.22+E*.72,.082,1.328,.103,.078,3220787);for(let C of[.185,.53,.89,1.18])A.block(T*C,.238+E*.72,.131,.064,.064,.035,gr)}A.block(T*1.301,0,.08,.058,3.08,.071,gr),A.drum(T*1.1,.897,.156,.086,.155,gr,6),A.flush()}for(let M=0;M<8;M++){let w=M*Zt/4,A=(T,E)=>[E*Math.cos(T),1.95+E*Math.sin(T),c+.177];l.tri([A(w,0),A(w-.28,.253),A(w,M%2?.39:.606),A(w+.28,.253)],16773045,!0)}l.flush(!1);let f=o.children.map(({geometry:M,material:w})=>{let A=M.getAttribute("color"),T=A.array.slice(),E=new Float32Array(T.length);for(let C=0;C<T.length;C+=3){let L=T[C+1],R=M.getAttribute("position"),I=R.getY(C/3),N=R.getX(C/3),P=(1-.49*Math.min(1,Math.abs(N)/1.2))*(1-.21*Math.min(1,Math.abs(I-1.65))),O=L>.79,k=L>.68;E[C]=w.isMeshBasicMaterial?O?.045:k?.97:(.082+1.43*L*L)*P:.078,E[C+1]=O?.002:k?.089:.006+.016*L,E[C+2]=O?.018:k?.052:.031+.033*L}return{paint:A,gold:T,crimson:E}}),_=-1,m=new Ye(16719941),x=new Ye(16749363),v=Yt(e,0,2.52,-4.65+1.61,5.38,16713254,0),u=[-1,1].map(M=>Yt(e,M*1.17,1.77,-4.65+1.57,2.14,16714274,0));for(let M=0;M<11;M++){let w=Bt*M/11,A=Bt*(M+1)/11,T=(E,C)=>[Math.cos(E)*C,4.59+Math.sin(E)*C,-4.65+.98];t.tri([T(w,0),T(w,.42),T(A,.42)],M%2?14977848:16768124,!0),s(T(w,.43),T(A,.43),.047,gr),s(T(w,.05),T(w,.4),.022,j0)}for(let M of[-1,1]){for(let w=0;w<4;w++){let A=M*(3.21+w*.62);a(A,.33,-4.65-.68,.42,1.71,.21,6768199),a(A,.58,-4.65-.56,.28,1.27,.1,3745081),a(A,.66,-4.65-.503,.17,1.07,.04,16757580,0,!0),a(A,1.15,-4.65-.473,.19,.061,.03,7422516),gs(t,A,2.05,-4.65-.67,.18,.057,.25,ys,7)}for(let w=0;w<23;w++){let A=M*(2.92+w*.19),T=1.81+.3*Math.sin(w*.73);w%4&&t.stone(A,T,-4.65-.71,.17,.42+.14*(w%3),.17,w%3?4544306:8623432,w*.41)}}let b=Yt(e,0,1.58,-4.65+1.63,5.1,16753203,.1),d=yi(e,0,.39,-4.65+2.38,5,4,16756304,.24),y=new xm(16749363,4.5,6,1.35);e.add(y),y.position.set(0,1.9,-4.65+2.35),a(-.44,.44,-4.65-2.22,4.75,3.83,2.29,rc),t.roof(-.44,4.23,-4.65-2.22,4.92,.68,2.4,4.49,.1,3425643),vn(t,1.22,.54,-4.65-2.57,.74,3.72,1.87);let S=vn(t,-.74,.32,-4.65-1.8,.96,4.98,1.96,!0);return i.push(ed(e,-.74,S+.72,-4.65-1.8,12595768,1.27,.5)),vn(t,-1.23,.31,-4.65-3.22,.52,3.8,1.24),(M,w,A,T,E)=>{if(A!==_){for(let{paint:R,gold:I,crimson:N}of f){for(let P=0;P<I.length;P++)R.array[P]=Wt(I[P],N[P],A);R.needsUpdate=!0}_=A,y.color.copy(x).lerp(m,A),b.material.color.copy(y.color),d.material.color.copy(y.color)}for(let{leaf:R,sign:I}of p)R.rotation.y=-I*w*1.448;let C=E?0:Je((T-.14)/.61)*(1-Je((T-1.13)/1.47)),L=A*w*(.63+.33*C+(E?0:.04*Math.sin(M*5.4)));b.material.opacity=(.111+.37*w)*(1-.7*A),d.material.opacity=.16+w*.68,v.material.opacity=L*.35,u.forEach(R=>R.material.opacity=L*.3),y.intensity=2+w*(8.15-3.1*A)+L*4.4}}function ic(e,t,i,r,a,n){e.drum(t,i,r,.12*a,a*.7,4664628,6);let s=n(),o=s>.72?[1453628,1593420,2650196]:s>.26?[1455672,2122583,5870940]:[2702660,3234640,5864257];for(let l=0;l<3;l++)e.drum(t,i+(.29+l*.46)*a,r,(.65-.12*l)*a,(.99-.07*l)*a,o[l],7,0,!1,n()*.82)}function IM(e,t,i,r,a,n){e.drum(t,i,r,.19*a,a*1.46,7355698,6,.12*a);for(let s=0;s<5;s++){let o=s*Bt/5,l=Math.cos(o)*.51*a,c=Math.sin(o)*.52*a;e.beam([t,i+.66*a,r],[t+l,i+1.32*a,r+c],.074*a,6108463),e.stone(t+l,i+1.45*a,r+c,.71*a,.7*a,.74*a,s%2?12143661:14709293,o)}e.stone(t,i+1.94*a,r,a*.91,.79*a,a*.9,15834425,.22);for(let s=0;s<5;s++)e.stone(t+(n()-.5)*a*1.55,i+(1.82+n()*.4)*a,r+(n()-.5)*a*1.6,a*.39,a*.31,a*.45,16760149,s)}function q0(e,t){G0(e);let i=St(e),r=Ei(181),a=[],n=F0(e,i),{block:s,drum:o,beam:l}=i,c=ms(e,869984,4230297,16562544,-.77,-9.95),h=nt(e,0,.07,0),p=St(h),f=LM(h,p,a),_=B0(e);for(let d of[-1,1])n.sconce(d*2.054);p.flush(),h.scale.set(1,.766,1),s(0,-2.3,-6.24,22,2.61,5.54,7821413),s(0,.24,-5.15,20,.09,4.2,10912103);for(let d=0;d<11;d++){let y=.34-d*.026;for(let S=-2;S<=2;S++)s(S*1.01,y-.15,-3.18+.34*d,.995,.15,.33,ni(14923136,.83+r()*.21));s(0,y+.012,-3.18+.34*d,2.69,.012,.338,8991549);for(let S of[-1,1])s(1.178*S,y+.026,-3.18+.34*d,.053,.012,.336,14987105);for(let S of[-1,1])d===2||d===3||(s(S*2.61,y-.38,-3.18+d*.34,.32,.63,.35,9925471),s(S*2.61,y+.23,-3.18+d*.34,.39,.12,.35,15118464))}for(let d of[-1,1]){let y=t?4.82:6.52,S=.5*(y+2.45);s(S*d,-.74,-2.55,y-2.4,.95,2.13,7229522);for(let M=0;M<5;M++){let w=-3.41+M*.416;s(d*S,.143,w,y-2.45,.14+(4-M)*.02,.403,M%2?11637880:11438196)}s(d*S,.126,-1.39,y-2.45,.27,.22,14267261);for(let M=0;M<5;M++){let w=d*(2.86+M*(y-3.26)/4);s(w,.32,-1.38,.22,.26,.21,13410418)}yi(e,d*(y-.9),.357,-2.4,2.82,2.16,16760648,.22)}let m=t?4.94:8.44,x=t?11.35:9.3;s(0,-1.43,(x+.02)*.5,m*2,1.48,x+.18,7498072),s(0,.033,(x+.02)*.5,m*2,.046,x+.18,6516300);let v=Math.ceil(x/.58);for(let d=0;d<v;d++){let y=.18+d*.58;for(let S=-11;S<=11;S++){let M=(S+(d%2?.5:0))*.805;if(Math.abs(M)>m-.31)continue;let w=Math.abs(M),A=w<2.09||[.8,4.45,7.86].some(C=>Math.abs(y-C)<1.15),T=A?10649712:6709611,E=Math.abs(w-2.13)<.29;w>m-1.3&&!A&&r()<.43||s(M,.076,y,.804,.04+r()*.013,.578,ni(E?11769461:T,.86+r()*.24))}}for(let d=0;d<18;d++)for(let y of[-1,1]){let S=.34+d*.523;if(S>x)continue;let M=y*1.62;s(M,.132,S,.038,.008,.52,12883552),d%3===0&&s(M,.137,S,.144,.01,.144,14922852,.78539)}let u=t?4.3:3.83;for(let d=0;d<8;d++){let y=d*Zt/4,S=(w,A,T)=>[w*Math.sin(y+A),T,u+w*Math.cos(y+A)],M=d%2?1.31:1.89;i.tri([S(.09,0,.14),S(.62,-.4,.14),S(M,0,.14)],11175783),i.tri([S(.09,0,.14),S(M,0,.14),S(.62,.4,.14)],7624536)}for(let d of[-1,1]){for(let y=0;y<21;y++){let S=-6.95+y*.93,M=d*((S<-.4?10.4:m)+r()*.9),w=S<-.4?1.23:r()*.53;i.stone(M,w-1.7,S,1.6,1.82,1.9,bo[y%5],r()*Zt),i.stone(M,w-.06,S,1.15,.34,1.62,ni(RM,.77+r()*.28),y),(y+(d<0?1:0))%6===1?IM(i,M+d*.37,w,S,.89+r()*.46,r):y%4!==2&&ic(i,M+d*.31,w,S,.75+r()*.72,r)}for(let y=0;y<13;y++){let S=d*(3.3+y*.8);i.stone(S,-.58,-4.18,1.04,1.26,1.09,bo[y%bo.length],r()*3),y%3===1&&S*d>6&&ic(i,S,.49,-4.12,.6+r()*.48,r)}for(let y=0;y<11;y++){let S=.62+y*.89;if(S>x)continue;let M=d*(m-.19);if(s(M,.09,S,.31,.25,.83,8480340),s(M,.34,S,.36,.06,.85,13019e3),y%3===1)for(let w=0;w<8;w++){let A=r()*6.28,T=r()*.63;i.stone(M+Math.sin(A)*T,.26,S+Math.cos(A)*T,.24,.24,.2,ni(6920536,.7+r()*.5),A)}}for(let y of[.35,3.62,6.93,9.9]){if(y>x)continue;let S=d*(m-.38);s(S,.1,y,.47,.7,.48,rc),s(S,.8,y,.56,.11,.58,ys)}for(let y=0;y<80;y++){let S=d*(m-1.07+r()*1.35),M=r()*x,w=.12+r()*.19;i.stone(S,.126,M,.085,w,.1,r()<.25?16169030:6782542,r()*Bt)}for(let y=0;y<24;y++){let S=d*(1+r()*12);if(i.stone(S,-.99,x+.1+r()*1.8,1.4,1.06+r(),1.79,bo[y%5],r()*Bt),y%6===0){let M=r()+.74,w=!t&&Math.abs(S)<m;ic(i,S,.06,x+1.22,w?.26*M:M,r)}}}for(let d=0;d<27;d++){let y=(r()>.5?1:-1)*(10.8+r()*11),S=r()*13-7;i.stone(y,-.59,S,2,1.3+r()*2,2.8,bo[d%4],r()*Bt),ic(i,y,1.4,S,.77+r()*1.1,r)}i.flush();let b=[];for(let d=0;d<10;d++){let y=(d%2?1:-1)*(.68+r()*.39);yi(e,y,.27,-1.7+r()*.47,.49,.36,16764015,.14)}for(let d=0;d<8;d++){let y=-.16-d*.365,S=nd(y)+.048,M=yi(e,0,S,y,1.5,.42,16760656,0);b.push(M)}return{floor:nd,step(d,y){c(d);let S=y.gate||0;f(d,S,y.loss,y.age,y.still),_(d,y),n.update(d,y),a.forEach(M=>M(d)),b.forEach((M,w)=>M.material.opacity=Je(y.march*1.6-w*.085)*(.46+S*.42)*(1-y.loss))}}}var bs=[{sky:12111615,bounce:12940649,key:16765847,fog:12287364,accent:16761417,light:2.49,ambient:1.03},{sky:7916287,bounce:16755826,key:16766098,fog:480106,accent:6422495,light:1.91,ambient:1.27},{sky:9484525,bounce:6314640,key:10076668,fog:1585738,accent:16758113,light:1.31,ambient:1.08}];function X0(e,t){let i=new Nl,r=new os(-12,12,8,-8,.05,120),a=new Oh(16770748,2.2);a.position.set(-12,16,1),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:48}),a.shadow.bias=-36e-5,a.shadow.normalBias=.022;let n=new gm(14939391,15438952,1.9),s=new Oh(9364223,1.63);s.position.set(4,8,11),i.add(a,n,s);let o=0,l=0,c=0,h=0,p=1,f=!1,_=!1,m=0,x=null,v=0,u=0,b=null,d="",y,S,M,w,A=[],T=[],E=[],C="",L=0,R=-1,I=new Set,N=[],P=[],O=new Set,k=[],H=0,j=0,$=0,ee=0,se=!1,ce=0,X=null,ne=null,te=!1,ae=0,q=null,re=!1,me=0,F=0,Fe=0,Be=0,Ve,we=[],ge=null,Ee=-9,ze=0,ht=null,Mt=-1,mt=[],B=null,D,K=!1,ue=l0(),pe=()=>f?.012:v===0?.097:.038,de=[q0,C0,N0];function De(V){let be=V.clone().project(r);return{x:(be.x+1)*o*.5,y:(1-be.y)*l*.5}}function ye(){se=!1,j=pe(),ee=0}function je(){we=E.map(_e=>({i:_e,x:A[_e].target.x,height:A[_e].height,radius:A[_e].radius})),Ve=m0(o,l,p,f,_,v,we,H);let V=(c+7)/l,be=(h-24)/l,Ne=Math.max(...T.map(_e=>_e.z)),Oe=Math.sin(Ve.pitch)*Ne*p/l;Ve.horizon=Math.min(Ve.horizon+.038,be-Oe-.012),Ve.top=V,Ve.bottom=be,Ve.screenFocus=(V+be)*.5+.034,Ve.targetH=Math.max(Ve.targetH,2.55/Math.max(.36,(be-V)*.75)),ge&&(ge.eye=xe(ge.ids))}function qe(V,be,Ne=0){if(te||re){q=null,ae=0;return}if(Math.abs(V-ae)<1e-4){q=null,ae=V;return}q={from:ae,to:V,span:be,start:m+Ne}}function xe(V){return y0(Ve,v,V.map(be=>({i:be,...T[be],height:A[be].height,radius:A[be].radius})))}function Te(V){if(te||re)return;if(!V){if(!ge)return;if(ae<.001){ae=0,ge=q=null;return}(q?.to!==0||q.start>m)&&(qe(0,Math.max(.24,.48*ae)),q&&(q.eye=X));return}ye();let be=xe(V.ids),Ne=!!(ge&&X&&ae>5e-4),Oe=V.action==="speech",_e=Ne?b0(X,be):Oe?.92:Math.max(1.14,1.02+Math.abs(be.angle-Ve.yaw)*.49);ge={...V,eye:be,span:Oe?1.02:_e},Ne?q={from:ae,to:1,start:m,span:_e,eye:X}:(ae=0,qe(1,_e,Oe?.045:.09))}function at(){if(!q||m<q.start)return;let V=Ui((m-q.start)/q.span);q.progress=Ql(V),ae=Wt(q.from,q.to,q.progress),!(V<1)&&(q=null,ae===0?ge=null:ge&&qe(0,ge.span+.135,ge.hold))}function Ke(){Ve.yaw=H;let V=cd(Ve,v===0&&!ge?ae:0);if(v0(V,(H-pe())*(1-ae),v===0&&u>=6,$*(1-ae),f),v===0&&!ge&&F>0){let _e=F*me*ae;V.height*=1+(f?.047:.236)*_e,V.ty+=(f?.19:.405)*_e}let be=q?.eye,Ne=q?.recover,Oe=Ne&&m<Ne.start+.44?ud(Ne.eye,V,Ql((m-Ne.start)/.44)):be?ud(be,q.to===1&&ge?ge.eye:V,q.progress||0):ge?M0(V,ge.eye,ae):V;X=Oe,x0(r,Oe),i.fog&&(i.fog.color.set(v===0?7828106:bs[v].fog),i.fog.near=Oe.depth+(v===0?1.7:1.84),i.fog.far=Oe.depth+(v===0?17:20))}function Le(V,be,Ne=!0){let Oe=M.floor(be.z,be.x);V.root.position.set(be.x,Oe,be.z),V.home=bt(be.x,Oe,be.z),V.face=-Math.atan2(be.x,8)*.74,V.facing=V.root.rotation.y=V.face,V.target=V.home.clone(),V.start=V.home.clone(),V.mark.position.set(0,.015,0),V.motion=null}function gt(){S&&td(S),S=nt(i),y=id();let V=bs[v];n.color.set(V.sky),n.groundColor.set(V.bounce),n.intensity=V.ambient,a.color.set(V.key),a.intensity=V.light,a.position.set(v===1?9:-11,15,2.6),s.intensity=v===0?1.91:1.68,s.color.set(v===0?10220031:v===1?8899071:16765081),i.fog=new tm(V.fog,47.7,69.5),w=S0(S,v,f),T=e0(v,u,f),M=de[v](S,f,T),A=T.map((be,Ne)=>{let Oe=b.seats[Ne].avatar>=0,_e=Wm(S,b.seats[Ne].avatar,i0(v,u,f),v===2);_e.i=Ne,_e.vacant=!Oe;let vt=new hn().setFromObject(_e.body,!0);return _e.height=vt.max.y,_e.radius=Math.max(.526,(vt.max.x-vt.min.x)*.55),v===0&&(_e.props=w0(_e)),v===2&&(_e.gun=k0(_e)),_e.shadow=yi(_e.root,0,.012,0,1.34,.89,1839653,.64,!0),_e.mark=yi(_e.root,0,.03,0,2.9,2.46,V.accent,0),Le(_e,be),_e}),G=Yt(S,0,v===0?1.18:1.37,v===0?-3.16:-3.85,5.34,V.accent,0),mt=[]}let G;function Ue(V,be,Ne,Oe,_e=!1){if(!(V>0&&be>0))return;let vt=f;o=V,l=be,c=Math.max(0,Ne),h=l-Math.max(0,Oe);let dt=_e?l+Math.min(214,o*.54):l;f=o/dt<.815||o<535&&o<dt*1.03,_=l<665,p=Math.min(r0(o,dt),(h-c-29)/12.8),p=Math.max(8,p),b&&(vt!==f?(gt(),fe()):je())}function Me(V,be=!1){let Ne=V?t0(E.length,f):E.map(dt=>A[dt].home),Oe=A.map(dt=>dt.root.position.clone()),_e=Ne.map(dt=>bt(dt.x,M.floor(dt.z,dt.x),dt.z)),vt=be||te?null:od(Oe,E,_e,f);ce=0,E.forEach((dt,U)=>{let W=A[dt];if(W.start.copy(Oe[dt]),W.target.copy(_e[U]),W.motion=null,W.hello=null,!vt)W.root.position.copy(W.target);else{let J=vt.get(dt);W.motion={trip:J,at:m},ce=Math.max(ce,J.delay+J.duration)}})}function We(V=!1){E.sort((be,Ne)=>ad(T[be],T[Ne])),Me(!0,V)}function ve(){ye(),H=pe(),$=ae=0,q=ge=X=null,x=null}function fe(){ve(),K=!1,L=m-12,ce=ze=0,Ee=-9,ht=null;for(let V of A)Le(V,T[V.i]),V.hello=V.ping=null,V.fadeLevel=0;y=id(),C=Jl(b),b.departure&&!b.verdict&&We(!0),b.verdict&&(K=!0),me=Fe=["win","lose"].includes(C)?1:0,F=Be=C==="lose"?1:0,je()}function Ge(V){C=V,Be=F,Fe=me,L=m}function it(){ye();let V=!!ge&&ae>.001;if(We(te),je(),Ge("march"),ge=null,te||re)return;if(V){for(let Ne of E)A[Ne].motion.at+=.46;ce+=.46}let be=_0(Ve,we,ce,(Ne,Oe)=>{let _e=A[Ne.i];return _e.motion?yo(_e.motion.trip,Math.max(0,Oe+m-_e.motion.at)):_e.target},M.floor);V&&(ae=0,q=null),qe(1,be.span,Math.max(V?.48:0,be.delay)),V&&(q.recover={eye:X,start:m}),ce=Math.max(ce,be.span+be.delay)+.08}function ti(){K=!0;let V=E.slice().sort((Ne,Oe)=>ad(T[Ne],T[Oe]));if(E=V,!V.length)return;try{Me(!1,te)}catch{for(let Ne of V)Le(A[Ne],T[Ne]);return}let be=Math.max(1,ce/1.38);for(let Ne of V)if(A[Ne].motion){let Oe=A[Ne].motion.trip;Oe.duration/=be,Oe.delay/=be}}function Ut(){(ae||ge||q)&&ve();for(let V of A)(V.motion||V.root.position.distanceToSquared(V.home)>1e-4)&&Le(V,T[V.i]),V.fadeLevel=0}function cr(V,be={}){if(!V||V.n<1||V.id<0||V.id>2)return;let Ne=b,Oe=V.id+"|"+V.n+"|"+V.seats.map(Pe=>Pe.avatar).join("."),_e=d!==Oe;if(!_e&&!be.restore&&Ne&&V.seq<Ne.seq)return;let dt=_e||!Ne||Ne.phase==="waiting"&&V.phase!=="waiting"||be.restore;d=Oe,b=V,v=V.id,u=V.n;let U=k,W=!!B;k=be.chosen||[],B=be.interactive||null;let J=!!be.still,Q=!!be.lock,Z=J&&!te||Q&&!re;if(te=J,re=Q,R=V.focus,I=new Set(V.seats.map((Pe,Ze)=>Pe.out?Ze:-1).filter(Pe=>Pe>=0)),P=V.route,O=new Set(V.done),N=V.caught,E=V.team.slice(),ne=V.result<0?null:V.result,_e&&gt(),dt){fe();return}Z&&(ve(),te&&V.departure&&We(!0));let he=Ne.phase!==V.phase||V.seq!==Ne.seq;B&&(!W||he)&&Ut();let Ae=Jl(V)==="speak",ke=V.done.filter(Pe=>!Ne.done.includes(Pe));for(let Pe of ke)A[Pe].ping=m,Ae&&!V.ordered&&!te&&(A[Pe].hello=m);if(V.phase==="select")for(let Pe of k)U.includes(Pe)||(A[Pe].ping=m,Ki(Pe));V.total>Ne.total&&V.phase===Ne.phase&&(Ee=m);let Re=V.action&&V.action.no!==Ne.action?.no;if(!he&&!Re&&V.focus===Ne.focus)return;if(je(),V.departure){if(V.verdict)K=!1,(!Ne.departure||C==="march")&&We(!0),ge=null,je(),Ge(V.verdict),!te&&!re&&(ae<.95?qe(1,.55):q=null);else if(!Ne.departure)try{it()}catch{We(!0),Ge("ready"),ve()}return}Ne.departure&&(Ut(),K=!1);let Qe=Jl(V);if(Ge(Qe),!B)if(Ae&&V.ordered&&R>=0&&!be.aiming)Te({ids:[R],hold:1.72,action:"speech"});else if(v===1&&V.verdict&&ne!=null)Te({ids:[ne],hold:1.3,action:V.verdict});else if(v===2&&V.duel&&V.duel.every(Pe=>Pe>=0))(!Ne.duel||V.duel.join()!=Ne.duel.join())&&Te({ids:V.duel,hold:1.25,action:"pair"});else if(v===2&&Re){let Pe=V.action.by;Pe>=0&&(A[Pe].ping=m);let Ze=P.find(ut=>ut.from===Pe);Mt=Pe,ht=null,ze=m+1.04,Ze&&["take","aim","taser"].includes(V.action.kind)?(ht=Ze.to,ze=m+2.32,Te({ids:[Ze.from,Ze.to],hold:.86,action:"pair"})):Te(null)}else Te(null)}function Ki(V){let be=A[V];be&&!be.vacant&&!te&&!I.has(V)&&!be.motion&&(be.hello==null||m-be.hello>=1.36)&&(be.hello=m)}function Yr(V,be){if(re||te||C==="march")return;if(ae>.001||ge){Te(null);return}se=!0;let Ne=g0(V,be,f);j=pe()+Ne.yaw,ee=Ne.tilt}function Ws(){(ge||ae>0)&&Te(null)}function Go(V){if(!ge)return!1;if(V.gun&&P.some(U=>U.from===V.i))return!0;let be=r.top-r.bottom,Ne=U=>De(U.root.position.clone().add(bt(0,U.height*.55,0))),Oe=Ne(V),_e=l/be,vt=De(V.root.position).y-De(V.root.position.clone().add(bt(0,V.height,0))).y,dt=ge.ids.map(U=>Ne(A[U]));if(ge.action==="speech"){let U=A[ge.ids[0]],W=De(U.root.position),J=De(U.root.position.clone().add(bt(0,U.height,0)));if((Oe.x<vt*.33||Oe.x>o-vt*.33)&&vt>(W.y-J.y)*.865)return!0}if(dt.length===2){let[U,W]=dt,J=W.x-U.x,Q=W.y-U.y,Z=Ui(((Oe.x-U.x)*J+(Oe.y-U.y)*Q)/(J*J+Q*Q||1)),he=Math.hypot(Oe.x-U.x-Z*J,Oe.y-U.y-Z*Q),Ae=T[ge.ids[0]].side===T[ge.ids[1]].side,ke=T[ge.ids[0]].z,Re=T[ge.ids[1]].z;if(Ae&&T[V.i].side===T[ge.ids[0]].side&&T[V.i].z>Math.min(ke,Re)&&T[V.i].z<Math.max(ke,Re)||he<Math.max(_e*1.43,vt*.76+10)||vt>_e*1.98||Oe.y>l*.63||Math.abs(ke-Re)>5.5)return!0}return Oe.y+vt*.45>l*.78||vt>l*.52?!0:dt.some(U=>Math.abs(U.x-Oe.x)<_e*1.61&&Math.abs(U.y-Oe.y)<_e*2.16)}function $o(V,be,Ne,Oe){let _e=V.i,vt=V.root.position,dt=!B&&E.includes(_e)||v===0&&C==="select"&&k.includes(_e),U=_e===R&&!B,W=v===0&&!ge&&["march","ready","win","lose","back"].includes(C),J=W?dt:!!ge?.ids.includes(_e),Q=J?0:Je((ae-.18)/.46),Z=ae>.055&&ge,he=!J&&Z&&Go(V),Ae=W||he?Q:0,Re=ge?.action==="speech"&&ae>.18&&!te?Wt(V.fadeLevel||0,Ae,1-Math.exp(-Ne*(J?27:19))):Ae,Qe=V.fadeLevel=Re>.994?1:Re<.006?0:Re,Pe=Qe>=1;V.root.visible=!Pe&&!V.vacant;let Ze=J?0:Je((ae-.024)/.164);if(V.shadow.material.opacity=.64*(1-Qe),V.fade&&V.fade(1-Qe),Pe){mt[_e]=null,V.cover=null;return}let ut=v===2&&P.find(Nt=>Nt.from===_e),Ft=ut&&A[ut.to].root.position,Rt=0,Ct=V.face;if(V.motion){let{trip:Nt,at:Qi}=V.motion,Ka=be-Qi,Xi=sd(Nt,Ka);if(vt.copy(yo(Nt,Ka)),Ka>=Nt.delay&&Xi<1){Rt=Math.sin(Xi*Nt.length*5.17)*Math.min(1,Math.sin(Zt*Xi)*4);let xf=Nt.sample(Xi-.018),_f=Nt.sample(Xi+.018);Ct=Math.atan2(_f.x-xf.x,_f.z-xf.z)}vt.y=M.floor(vt.z,vt.x)+.069*Math.abs(Rt),(Xi>=1||te)&&(V.motion=null,vt.copy(V.target))}else W&&dt&&!K&&(Ct=-V.target.x*.27);v===1&&(Ct=V.face*1.6,J&&(Ct=Wt(Ct,-Math.sign(vt.x)*.92,ae))),v!==1&&ge?.action==="speech"&&J&&(Ct=Wt(V.face,ge.eye.angle,ae)),ut&&(Ct=Math.atan2(Ft.x-vt.x,Ft.z-vt.z));let zt=Ct-V.facing;V.facing+=Math.atan2(Math.sin(zt),Math.cos(zt))*(te?1:1-Math.exp(-11*Ne)),V.root.rotation.y=V.facing;let Xe=te?0:Math.sin(be*1.59+_e*1.72),di=V.ping!=null&&be-V.ping<.89&&!te?Math.pow(1-(be-V.ping)/.89,2):0,Oi=I.has(_e);if(V.head.rotation.z=V.body.rotation.y=V.left.rotation.y=V.right.rotation.y=0,V.head.rotation.y=Oi?-.42:Xe*.065,V.head.rotation.x=Oi?.29:Xe*.025,V.body.position.y=Oi?-.028:Xe*.009,V.left.rotation.z=-.115-(C==="speak"&&U?.19:0),C==="speak"&&U&&!te&&(V.left.rotation.z-=ae*(.216+.082*Math.sin(3.8*be))),V.right.rotation.z=.13,V.left.rotation.x=Rt*.62,V.right.rotation.x=-Rt*.62,V.gun){let Nt=ut?1:0;V.cock=te?Nt:Wt(V.cock||0,Nt,1-Math.exp(-11*Ne)),V.right.rotation.z=.15*(1-V.cock),V.right.rotation.x=-V.cock*Zt*.492,V.gun.wrist.visible=!!ut}if(!te&&!Oi&&V.hello!=null&&!V.motion&&(be-V.hello>=1.39?V.hello=null:u0(V,X,be,dt&&W)),V.props){let Nt=W&&dt&&!V.motion&&!K?Je((ae-.62)/.29):0;V.props(te?0:be,Nt,E.indexOf(_e),E.length,F,me*(1-F))}V.footA.rotation.x=-Rt*.71,V.footB.rotation.x=Rt*.71;let zi=!!B&&B.includes(_e);V.mark.material.opacity=Oi?0:(dt||U?.71:zi?.22:0)+di*.43;let Ji=De(vt),Ti=De(vt.clone().add(bt(0,V.height+.03,0))),Ya=ut&&De(Ft.clone().add(bt(0,.86,0))).y>Ji.y-2,qt=Math.max(9,(Ji.y-Ti.y)*.395)+2;V.cover=V.root.visible?{left:Ji.x-qt,right:Ji.x+qt,top:Ti.y-3,bottom:Ji.y+2}:null;let ji={picked:k.includes(_e),team:!B&&E.includes(_e),focus:U||J&&ae>.81,candidate:b.seats[_e].tag==="候选",done:O.has(_e),eligible:zi,dim:!!B&&!zi},qi=ae>.82&&J;mt[_e]=ue.block(D,_e,b,ji,{foot:Ji,tip:Ti,down:Ya,alpha:1-Ze,close:qi,hidden:Ze>=1,compact:W&&dt,walk:!!V.motion},{w:o,h:l,bottom:h,head:c,scale:p,zoom:ae,narrow:f,id:v})}function Za(V=!1){if(v!==2||!P.length)return;S.updateMatrixWorld(!0);let be=new Map;for(let Oe of P){let _e=A[Oe.from],vt=A[Oe.to],dt=_e.gun;if(!_e?.root.visible||!vt)continue;let U=P.some(Ze=>Ze.to===Oe.from&&Ze.from===Oe.to),W=dt.wrist.getWorldPosition(bt()),J=U?vt.gun.wrist.getWorldPosition(bt()):vt.root.position.clone().add(bt(0,.873,0)),Q=J.clone().sub(W).normalize(),Z=bt(0,1,0).cross(Q).normalize(),he=Q.clone().cross(Z),Ae=new Ot().makeBasis(Z,he,Q);if(dt.hand.quaternion.setFromRotationMatrix(Ae).premultiply(dt.wrist.getWorldQuaternion(new wr).invert()),dt.hand.updateMatrixWorld(!0),!vt.root.visible)continue;let ke=De(dt.tip.getWorldPosition(bt())),Re=De(J),Qe=bt().setFromMatrixColumn(r.matrixWorld,0).multiplyScalar(.56),Pe=De(J.clone().add(Qe));be.set(Oe.from,{a:ke,b:Re,reciprocal:U,inset:Math.hypot(Re.x-Pe.x,Re.y-Pe.y)+1.4})}if(V)return;let Ne=mt.map(Oe=>Oe?.visible?{left:Oe.left-2,right:Oe.right+2,top:Oe.top-2,bottom:Oe.bottom+2}:null);for(let Oe of P){let _e=be.get(Oe.from);if(!_e||_e.reciprocal&&Oe.from>Oe.to)continue;let vt=ge&&ge.ids.includes(Oe.from)&&ge.ids.includes(Oe.to),dt=Oe.from===R||_e.reciprocal&&Oe.to===R,U=(vt?1:1-Je(ae/.44))*(P.length>2&&!dt?.75:1);if(U<.015)continue;let W=_e.reciprocal?be.get(Oe.to)?.a:_e.b;if(!W)continue;let J=[];for(let Q of A)Q.i!==Oe.from&&Q.i!==Oe.to&&Q.root.visible&&Q.cover&&J.push(Q.cover),Ne[Q.i]&&J.push(Ne[Q.i]);d0(D,h0(_e.a,W,_e.inset,_e.reciprocal),J,U,f)}}function Wo(V,be){if(!b||!be||!o||!l)return[];D=be;let Ne=x==null?0:Ui((V-x)/1e3,0,.175);m+=Ne,x=V;let Oe=m,_e=m-L;at(),C==="march"&&_e>=ce&&(Ge("ready"),_e=0),v===0&&(C==="win"||C==="lose")&&!K&&(_e>1.16&&ae>.001&&!q&&qe(0,1.02),_e>=1.53&&ti());let vt=1-Math.exp(-(se?13:8.4)*Ne);if(H+=vt*(j-H),$+=vt*(ee-$),v===0){let he=C==="win"||C==="lose";me=Wt(Fe,he?1:0,te?1:Je(_e/(he?1.06:.66))),F=Wt(Be,C==="lose"?1:0,te?1:Je(_e/(he?.46:.73)))}if(v===0){let he=F*me;n.intensity=bs[0].ambient*(1-.49*he),a.intensity=bs[0].light*(1-.42*he),s.intensity=1.91*(1-.17*he)}Ke();let dt=C==="march"?Je(_e/Math.max(.1,ce)):["ready","win","lose"].includes(C)?1:0,U=!te&&v===2&&m<ze,W=M.step(te?0:m,{shot:ae,eye:X,w:o,h:l,header:c,gate:me,publicAim:U?ht:null,march:dt,loss:F,focus:U?Mt:R,selected:E,gone:I,state:U?ht==null?"noted":"armed":C,history:N,age:_e,active:ne,spoken:O,still:te||Ne===0,dt:Ne,subjects:ge?.ids||[],fixed:te||re,onThunder:t});if(w&&w(te?0:m,X.pitch,W),v===2){let he=W*(1-.33*ae);n.intensity=bs[2].ambient+he*.87,a.intensity=bs[2].light+he*1.51,s.intensity=1.044+he*.067}G.material.opacity=v<2&&!te&&m-Ee<1.04?.84*(1-Je((m-Ee)/1.04)):0;for(let he of A)$o(he,Oe,Ne,_e);c0(mt,o,c,h);let J=v===1&&_e<4.4&&ne!=null&&(C==="caught"||C==="miss"),Q=y(Oe,J,J?A[ne].root.position:null,te,re),Z=()=>{Za();for(let he of mt)he&&ue.draw(D,he,Q?.power||0)};return v===2&&P.length&&Za(!0),e(i,r,v,Oe,Q,ae,W),Z(),mt}function Ln(){x=null,ye()}function jo(){S&&td(S),S=null,A=[],b=null,mt=[],D=null,a.shadow.dispose?.()}return{accept:cr,resize:Ue,frame:Wo,wave:Ki,pan:Yr,release:ye,pause:Ln,overview:Ws,dispose:jo,hit:(V,be)=>o0(mt,V,be),zoom:()=>ae,active:()=>!te&&(!!q||!!ge||C==="march"||!!se||A.some(V=>V.motion||V.hello!=null)||m-L<2.5),view:()=>({phase:C,zoom:ae,focus:R,gate:me,loss:F,actors:A.map(V=>[V.root.position.x,V.root.position.z])})}}function pd(e,{paused:t,thunder:i,preview:r=!1}={}){let a=e.parentElement,n=e.closest(".parlor"),s=document.createElement("canvas"),o=document.createElement("canvas"),l=o.getContext("2d");e.replaceChildren(s,o);let c=null,h,p,f,_=!0,m=!1,x=0,v=0,u=!0,b=null,d=null,y=[],S,M=0,w=0,A=0,T=0,E=0,C=!0,L=!1,R=1,I=[];function N(q,re,me,F){q.addEventListener(re,me,F),I.push(()=>q.removeEventListener(re,me,F))}function P(q){if(c){try{h.dispose?.(),c.dispose()}catch{}c=null}if(q){let re=document.createElement("canvas");e.replaceChildren(re,o),[p,h]=Km(re)}else{let re={alpha:!0,antialias:!0,powerPreference:"high-performance"},me=s.getContext("webgl2",re);if(!me)throw Error("Use software surface");c=p=new wm({canvas:s,context:me,...re}),c.shadowMap.enabled=!0,c.shadowMap.type=Eh,c.outputColorSpace=xi,c.setClearColor(0,0),h=Zm(c)}e.dataset.surface=c?"gl":"cpu",w=0,A=0,u=!0}try{P(!1)}catch{P(!0)}f=X0((...q)=>h(...q),i);function O(){let q=e.getBoundingClientRect(),re=Math.round(q.width),me=Math.round(q.height);if(!me||!re)return!1;let F=r?null:a.querySelector(".board-inner");if(!r&&!F)return!1;let Fe=F?.getBoundingClientRect()||q;return T=Math.max(0,Fe.top-q.top),E=Math.max(0,q.bottom-Fe.bottom),R=Math.min(devicePixelRatio||1,2,1700/Math.max(re,me)),(w!==re||A!==me)&&(w=re,A=me,p.setPixelRatio(c?Math.min(R,1.75):R),p.setSize(re,me,!1),o.width=Math.round(R*re),o.height=Math.round(R*me)),f.resize(re,me,T,E),d&&(d.style.cssText="left:"+(q.left-Fe.left)+"px;top:"+(q.top-Fe.top)+"px;width:"+re+"px;height:"+me+"px"),u=!1,!0}function k(q){for(let[re,me]of y.entries()){let F=q[re],Fe=!!F?.visible;if(me.hidden===Fe&&(me.hidden=!Fe),!Fe)continue;let Be=Math.floor(Math.min(F.left,F.x)),Ve=Math.floor(Math.min(F.top,F.y)),we=Math.ceil(Math.max(F.right,F.x+F.w)),ge=Math.ceil(Math.max(F.bottom,F.y+F.h)),Ee="left:"+Be+"px;top:"+Ve+"px;width:"+(we-Be)+"px;height:"+(ge-Ve)+"px";me._bounds!==Ee&&(me._bounds=Ee,me.style.cssText=Ee)}}function H(){x&&cancelAnimationFrame(x),x=0,C=!1,f.pause(),S=null}function j(){return document.hidden||t?.()||!e.isConnected}function $(){if(_){if(c)try{P(!0),ee(performance.now());return}catch{}H(),m=!0,e.hidden=!0,a.classList.remove("painted");for(let q of y)q.hidden=!1,q.style.cssText=""}}function ee(q){if(u&&!O())return;l.setTransform(R,0,0,R,0,0),l.clearRect(0,0,w,A);let re=f.frame(q,l);r||k(re),a.classList.add("painted"),e.dataset.camera=f.zoom()>.06?"focus":"overview",v=q}function se(q){if(x=0,!_||m)return;if(j())return H();let re=b?.options.still?6:c?f.active()?40:24:12;if(u||q-v>=1e3/re)try{ee(q)}catch(me){console.warn("Scene fallback",me.name),$()}!m&&!b?.options.still&&ce()}function ce(){!_||m||!b||j()||(C||(C=!0,u=!0),x||(x=requestAnimationFrame(se)))}let X=typeof ResizeObserver<"u"?new ResizeObserver(()=>{u=!0,ce()}):null;X?.observe(e);function ne(q,re={}){if(!_)return;let me=a.querySelector(".scene-keys");if(d!==me&&(X?.disconnect(),X?.observe(e),d=me,d&&X?.observe(d.parentElement),y=d?[...d.children]:[],u=!0),!m){b?.options.chosen?.length&&!re.chosen?.length&&j()&&l.clearRect(0,0,o.width,o.height),b={view:q,options:re};try{if(u&&!O())return;f.accept(q,{...re,restore:re.restore||L}),L=!1,j()||ee(performance.now())}catch(F){console.warn("Scene update fallback",F.name),$()}ce()}}function te(q){let re=e.getBoundingClientRect();return[q.clientX-re.left,q.clientY-re.top]}N(a,"pointerdown",q=>{!q.isPrimary||q.button!==0||q.target.closest(".seat")||!r&&!q.target.closest(".board-inner")||(S={x:q.clientX,y:q.clientY,k:q.pointerId})}),N(a,"pointermove",q=>{if(!S||q.pointerId!==S.k)return;let re=q.clientX-S.x,me=q.clientY-S.y;Math.hypot(re,me)<5&&!S.gesture||(S.gesture||a.setPointerCapture?.(q.pointerId),S.gesture=!0,f.pan(re/w,me/A))});let ae=()=>{S&&(S.gesture&&(M=performance.now()+308),S=null,f.release())};return N(a,"pointercancel",ae),N(a,"pointerup",ae),N(a,"lostpointercapture",ae),N(a,"click",q=>{if(m||j()||q.detail===0||!r&&!q.target.closest(".board-inner"))return;if(performance.now()<M){q.stopPropagation();return}let re=y.indexOf(q.target.closest(".seat")),me=f.hit(...te(q))||(re<0?null:{index:re,label:!1});if(!me){f.zoom()>.01&&f.overview(),q.stopPropagation();return}let F=y[me.index];if(r||!me.label&&!b.options.aiming&&(F?.dataset.act==="guestInfo"||F?.dataset.act==="seat"||F?.dataset.act==="removeBot"||!F?.dataset.act)){f.wave(me.index),q.stopPropagation(),ce();return}if(!F||F.tagName!=="BUTTON"||F.disabled){q.stopPropagation();return}q.target.closest(".seat")!==F&&(q.stopPropagation(),F.click())},!0),N(s,"webglcontextlost",q=>{q.preventDefault(),_&&c&&$()}),N(document,"visibilitychange",()=>{document.hidden?(L=!0,H()):(b&&ne(b.view,{...b.options,restore:!0}),ce())}),N(window,"resize",()=>{u=!0,ce()}),{update:ne,overview:f.overview,refresh(){j()?H():ce()},dispose(){_&&(_=!1,H(),X?.disconnect(),I.forEach(q=>q()),f.dispose(),h.dispose?.(),c&&(c.dispose(),c.forceContextLoss?.()),e.replaceChildren(),a.classList.remove("painted"))}}}var ac=[[0,"night","今夜玩哪一局？"],[5,"dawn","早安，开一局？"],[10,"day","今天玩哪一局？"],[17,"dusk","傍晚，来一局？"],[20,"night","今晚玩哪一局？"]];function Mo(e=new Date){let t=e.getHours(),i=ac.length-1;for(;i&&t<ac[i][0];)i--;let[,r,a]=ac[i];return{id:r,title:a,file:(r==="night"?"wintergarden":r)+".webp"}}function Z0(e,t=()=>new Date){let i=null;function r(){i!==null&&clearTimeout(i),i=null}function a(){r();let n=t(),s=new Date(n.getTime()),o=ac.find(([l])=>l>n.getHours());s.setHours(o?o[0]:24,0,0,0),i=setTimeout(a,Math.max(50,s.getTime()-n.getTime()+25)),typeof i?.unref=="function"&&i.unref(),e(Mo(n))}return{start:a,stop:r}}var Y0={pawn:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM8 4h4v4H8zM4 8h4v4H4zm4 4h4v4H8zm-4 4h4v4H4zM16 4h4v4h-4zm-4 4h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4z"/>',cube:'<path d="M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z"/>  <path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"/>',photo:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/>  <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>',expand:'<path d="M4 13h16v-2H4zm7-8h2V3h-2zM9 7h4V5H9zm4 0h2V5h-2zm2 2h2V7h-2zM7 9h8V7H7zm4 10h2v2h-2zm-2-2h4v2H9zm4 0h2v2h-2zm2-2h2v2h-2zm-8 0h8v2H7z"/>',pivot:'<path d="M17 5h2v2h-2zM5 17h2v2H5zm6-14h2v6h-2zM9 1h2v8H9zm0 8h2v2H9zm10 8H9v2h10zM5 7H3v10h2z"/>  <path d="M13 15h-2v6h2zm2-2h-2v8h2zm0 8h-2v2h2zM5 5h10v2H5zm14 12h2V7h-2z"/>',people:'<path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"/>',clock:'<path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"/>',history:'<path d="M6 2h14v2H6zm0 18h14v2H6zM20 4h2v16h-2zM4 4h2v16H4z"/>  <path d="M2 7h6v2H2zm0 4h6v2H2zm0 4h6v2H2zM16 4h2v16h-2z"/>',speaker:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>',mute:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>',book:'<path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"/>',arrow:'<path d="M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z"/>  <path d="M14 15V7h2v8zm-2 2V5h2v12z"/>',right:'<path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"/>',down:'<path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"/>',back:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/>  <path d="M10 15V7H8v8zm2 2V5h-2v12z"/>',close:'<path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/>',key:'<path d="M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"/>',ticket:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"/>',check:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>',plus:'<path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>',copy:'<path d="M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"/>',chat:'<path d="M20 2H4v2h16zm0 14H6v2h14zm2-12h-2v12h2zM4 4H2v18h2zm2 14H4v2h2zm0-6h4v2H6zm0-4h8v2H6z"/>',send:'<path d="M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z"/>',star:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4z"/>',cards:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>',eye:'<path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>',lock:'<path d="M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"/>',replay:'<path d="M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"/>',flag:'<path d="M4 2h2v20H4z"/>  <path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>',play:'<path d="M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"/>',crown:'<path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/>  <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/>',shuffle:'<path d="M10 19H2v-2h8v2Zm12 0h-8v-2h8v2Zm-10-2h-2v-6h2v6Zm6-10h2v2h2v2h-2v2h-2v2h-2v-4h-4V9h4V5h2v2ZM8 11H2V9h6v2Z"/>',spy:'<path d="M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z"/>',shield:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>',mask:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',dossier:'<path d="M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"/>',case:'<path d="M2 8h2v12H2zm18 0h2v12h-2zM4 6h16v2H4zm0 14h16v2H4zM8 4h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2z"/>',focus:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',menu:'<path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"/>',pair:'<path d="M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"/>',moon:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',undo:'<path d="M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"/>',trophy:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>'};var At={avalon:{name:"阿瓦隆",type:"阵营推理",time:"30–60",min:5,max:10,intro:"三次远征成功，守住梅林。",steps:[["秘密身份","好人要完成三次任务，邪恶阵营要破坏三次。梅林认得大部分坏人，却不能暴露自己。"],["组队与投票","队长点棋子选人，讨论后分别点「发言完毕」，再投票。同意过半才出发。连续三次否决后，下一支队伍讨论完直接出发。"],["执行任务","队员秘密出牌。好人只能出成功，坏人可选失败。通常有一张失败牌就失败，7 人及以上的第四轮需要两张。"],["最后的机会","好人完成三次任务后，刺客还有一次机会指出梅林。命中则邪恶阵营翻盘，猜错则好人获胜。"]],hint:"第一次玩？当好人就观察投票，当坏人也可以先帮忙完成任务。"},undercover:{name:"谁是卧底",type:"语言推理",time:"10–20",min:3,max:8,intro:"说出线索，找出拿到不同词的人。",steps:[["看自己的暗号","多数人拿到同一个词，卧底拿到另一个相近的词。只有暗号是确定的，谁都可能是卧底。"],["描述暗号","每人说一个特征，不要直接说出暗号。说完请点「发言完毕」。线上依次发言，线下自行决定先后。"],["投出怀疑对象","点一位玩家，再确认投票。最高票出局，平票时只在并列玩家中重投。出局后可以旁观。"],["揭晓胜负","找出所有卧底，平民获胜。场上卧底人数达到平民人数，卧底获胜。"]],hint:"第一句可以从使用场景说起，给自己留一点余地。"},cipher:{name:"无间风云",type:"警匪对峙",time:"15–30",min:4,max:8,intro:"查清身份，保住己方首领。",steps:[["确认阵营","每人三张底牌。探长带领忠警，主谋带领黑警，首领牌优先。没有首领牌，就看忠诚与变节哪种更多。"],["轮到你做一件事","调查一张暗牌，或领一件装备，或抢枪牌并指向另一人。领装备和抢枪牌都要亮一张自己的暗牌，全部已亮则免。也可先点「讨论」，说完请点「发言完毕」。"],["争取信任","持枪牌者轮到时可以开枪。若改做调查或领装备，行动后可以换目标。对峙留出 24 秒，旁人可亮一张暗牌担保，发起人也能撤回。每人整局只能担保一次、被担保一次。"],["保护首领","没有人阻止时，目标亮出全部底牌。普通成员出局，首领第一次受伤并补装备，第二次出局。对方首领出局即胜。一人集齐两张首领牌则独赢。"],["装备可以插手","雾港局有 16 种装备，每人只留一件。普通装备在行动阶段使用，对峙装备要在表态前使用。"],["咖啡接手","在别人的回合打出咖啡，等对方结束后轮到你，再从你的位置继续。"]],hint:"初次试玩先查一张牌。看见一张忠诚不等于对方一定是忠警，留意谁在替谁担保。"}},Mi={good:"好人",evil:"邪恶",civilian:"平民",undercover:"卧底",honest:"忠警",crooked:"黑警",solo:"双面人"},oe=(e,t=20)=>`<svg class="glyph" aria-hidden="true" width="${t}" height="${t}" fill="currentColor" viewBox="0 0 24 24">${Y0[e]||""}</svg>`,Se=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Si(e,t=""){let i=gi(e);return`<span aria-hidden="true" class="portrait ${t}" data-animal="${i.name}"><img class="portrait-strip${i.masked?" masked-strip":""}" alt="" draggable="false" src="${i.masked?"./art/cast-venice.jpg":"./art/guests.jpg"}" style="left:-${i.x}%;top:-${i.y}%"></span>`}var xn=e=>`<span aria-hidden="true" class="illustration ${e}"></span>`,nc=e=>`<span class="metadata">${oe("people",17)} ${e.min}–${e.max} 人<i></i>${oe("clock",16)} ${e.time} 分钟</span>`,So=()=>'<span class="trim" aria-hidden="true"></span>';function K0(e){let t=At[e];return`<div class="guide ${e}"><div class="guide-banner"><div class="minor-heading">${oe("book")} 游戏规则</div>
    <h2 id="dialog-title">${t.name}${e==="cipher"?" · 雾港对峙":""}</h2>${nc(t)}
    <p>${t.intro}</p></div>
    <ol>${t.steps.map(([i,r])=>`<li><div><strong>${i}</strong><p>${r}</p></div></li>`).join("")}</ol>
    <aside>${oe("star",16)}${t.hint}</aside></div>`}var ie=(e,t,i="plain",r=!1,a="")=>`<button type="button" class="${i}" data-act="${e}" ${r?"disabled":""} ${a}>${t}</button>`,_n=(e,t,i,r="")=>ie(e,oe(t),"tool",!1,`aria-label="${i}" title="${i}" ${r}`);function wo(e){return`<canvas width="640" height="548" data-realm="${e}" class="miniature" aria-hidden="true"></canvas>`}var sc=e=>'<span class="exhibit">'+wo(e)+"</span>";var PM=(e,t)=>typeof e=="string"&&e.startsWith(t)&&/^[A-Za-z0-9_-]{32}$/.test(e.slice(t.length));function DM(e){let t=crypto.getRandomValues(new Uint8Array(24));return e+btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}function md(e,t,i){let r=["avalon","undercover","cipher"].includes(i)?"invite-"+i+".html":"",a=new URL("./"+r,e);return a.searchParams.set("room",String(t)),a.href}async function oc(e,t,i=""){let r=new AbortController,a=setTimeout(()=>r.abort(),i?15e3:8500);try{let n={"Content-Type":"application/json"};i&&(n["X-Roundtable-Book"]=i);let s=await fetch(e,{method:"POST",headers:n,body:JSON.stringify(t),signal:r.signal,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"}),o=await s.json();if(s.status>=500)throw Error("暂时无法连接房间服务。");if(!s.ok||!o.ok)throw Object.assign(new Error(o.error||"操作没有完成，请重试"),{code:o.errorCode||"REQUEST",active:o.active});return o}finally{clearTimeout(a)}}function Ms(e){return Object.assign(new Error(e),{code:"STORAGE"})}function J0(e,t){if(!e)return null;let i=new URL(e),r=["127.0.0.1","localhost"].includes(i.hostname);if(i.protocol!=="https:"&&!r)throw Error("请使用安全的连接。");let a="WX1.",n=v=>PM(v,a),s=i.href,o="roundtable.wechat.v1";function l(){try{let v=t().getItem(o);return n(v)?v:null}catch{return null}}function c(v){if(!n(v))throw Ms("存档码格式不正确。");try{if(t().setItem(o,v),l()===v)return}catch{}throw Ms("请允许当前浏览器保存网站数据，再使用云存档。")}let h=l();function p(){if(!h){let v=l()||DM(a);c(v),h=v}if(l()!==h)throw Ms("此设备已切换存档，请刷新页面。");return h}async function f(v){let u=p(),b=await oc(s,v,u);if(h!==u||l()!==u)throw Ms("此设备已切换存档，请刷新页面。");return b}async function _(v){let u=v.trim();if(!n(u))throw Ms("请输入以 "+a+" 开头的完整个人存档码。");let b=await oc(s,{op:"book"},u);if(!b.profile)throw Ms("找不到这份存档，请核对后重试。");return{key:u,profile:b.profile,active:b.active}}function m(v){c(v),h=v}function x(){h&&h===l()&&t().removeItem(o),h=null}return{call:f,preview:_,use:m,forget:x,storageName:o,exists:()=>!!h,key:()=>h&&l()===h?h:null}}function lc(){let e=crypto.getRandomValues(new Uint8Array(1))[0]%Er.length;return{avatar:e,nickname:Er[e]}}function Q0(){return'<span class="edition" title="微信和网页共用同一张桌">微信同桌</span>'}function gd(e){return!e||!At[e.id]?"":ie("resume",oe("replay",16)+"继续"+At[e.id].name+" · "+Se(e.code),"resume-room")}function e1(e){return`<div class="archive-bar"><div class="archive-note">${oe(e?"check":"key",17)}
    <span>${e?"已连接云存档":"保存名片或开局时建立云存档"}</span></div>
    ${ie("archive",e?"备份与恢复":"找回存档","inline")}</div>`}function t1(e,t){return`<div class="sheet archive">
    <div class="minor-heading">${oe("lock",17)} 仅自己可见</div><h2 id="dialog-title">个人云存档</h2>
    <p class="note">微信与网页共用同一份 WX1 存档。</p>
    ${t?`<div class="archive-person">${Si(e.avatar)}
      <div><b>${Se(e.nickname)}</b><small>个人资料和已结束的对局自动保存</small></div></div>
      <p>换设备前请备份个人存档码。凭它就能找回名片和战绩，这也是唯一的恢复凭证。</p>
      <div class="archive-warning">${oe("lock",18)}<span>请保存在安全的地方。邀请朋友只需要房间号，别把存档码发给任何人。</span></div>
      ${ie("copyBook",oe("copy",18)+"复制个人存档码","primary")}
      ${ie("revealBook",oe("eye",16)+"显示存档码","secondary",!1,'aria-pressed="false"')}
      <div class="secret-output" hidden><input id="backup-value" aria-label="我的个人存档码" readonly autocomplete="off" spellcheck="false"></div>`:"<p>已经玩过？输入之前备份的个人存档码，在这里继续使用自己的头像、昵称和对局记录。</p>"}
    ${ie("restoreBook",oe("key",17)+(t?"使用其他存档":"输入个人存档码"),t?"secondary":"primary")}
    <p class="privacy-note">无需注册。昵称和头像会显示给同桌玩家。个人记录保存游戏、时间、人数、自己的身份和赛果，不保存聊天内容与他人身份。房间闲置约四小时后失效。</p>
    <div class="archive-actions">
       ${ie("editCard","返回名片","inline")}
       ${t?ie("bookOptions","存档管理","inline"):""}
    </div></div>`}function i1(e){return`<form class="sheet archive" id="restore-book">
    <div class="minor-heading">${oe("key",17)} 跨设备恢复</div><h2 id="dialog-title">找回个人存档</h2>
    <p>请在原设备上点右上角头像，打开「备份与恢复」并复制存档码。</p>
    <label for="restore-value">个人存档码</label>
    <input id="restore-value" type="password" class="field" name="pass" maxlength="90" placeholder="WX1. …" autocomplete="off" autocapitalize="none" spellcheck="false" required>
    ${e?"<small>这会切换本机的存档。请先备份当前存档码，原记录会保留在云端。</small>":""}
    <button class="primary">核对存档</button>${ie("archive","返回","secondary")}</form>`}function r1(e){return`<div class="sheet archive"><h2 id="dialog-title">使用这份存档？</h2>
    <div class="archive-person">${Si(e.avatar)}<strong>${Se(e.nickname)}</strong></div>
    <p>确认后，本设备将同步这份名片和对局记录。</p>
    ${ie("useBook","确认使用","primary")}${ie("archive","取消","secondary")}</div>`}function a1(){return`<div class="sheet archive"><h2 id="dialog-title">存档管理</h2>
    <p>退出后本机将不再关联这份云存档。请先备份存档码，否则无法找回。</p>
    ${ie("archive","返回备份","primary")}
    ${ie("forgetBook","仅在本机退出","secondary")}
    ${ie("erasePrompt","删除我的云存档","danger")}</div>`}function n1(){return`<form class="sheet archive" id="erase-book">
    <h2 id="dialog-title">删除云存档？</h2>
    <p>删除后，所有设备上的这份名片、战绩和存档码都将失效。此操作无法撤销。</p>
    <label for="confirm-erase">请输入「删除」以确认</label>
    <input id="confirm-erase" name="confirm" class="field" required autocomplete="off" pattern="删除" maxlength="2">
    <button class="danger" disabled>永久删除</button>
    ${ie("archive","取消","secondary")}</form>`}function s1(e){return`<div class="sheet archive"><h2 id="dialog-title">已在另一张桌边</h2>
    <p>${Se(At[e.id]?.name)} · ${Se(e.code)}。一份存档只能占一个座位，回到原桌后可以继续或离开。</p>
    ${ie("resume","回到原桌","primary")}${ie("close","返回大厅","secondary")}</div>`}var UM=e=>new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1});function vd(e,t,i=1){let{wins:r,total:a,entries:n,before:s}=t,o=n.map(l=>{let c=At[l.id],h=l.role||Mi[l.side];if(!c)return"";let p=Se(l.count)+" 人",f=l.seconds<60?"不到 1 分钟":Math.max(1,Math.round(l.seconds/60))+" 分钟",_=l.id==="avalon"?"任务 "+l.trace.filter(m=>m==="win").length+" 成 "+l.trace.filter(m=>m==="loss").length+" 败":"共 "+l.rounds+(l.id==="cipher"?" 回合":" 轮");return`<details class="past-game ${l.id}">
      <summary>
        <span class="mini-art">${xn(l.id)}</span>
        <span class="past-name"><b>${c.name}</b><small>${UM(l.at)} · ${p}</small></span>
        <span class="past-label ${l.won?"victory":""}">${l.won?"胜利":"落败"}<small>${Se(h)}</small></span>
        ${oe("down",15)}
      </summary>
      <div class="past-result">${Se(Mi[l.winner])}胜利 · ${_}<small>${f}${l.practice?" · 单人试玩":""}${l.reason?" · "+Se(l.reason):""}</small></div>
    </details>`}).join("");return`<div class="sheet archive results">
    <h2 id="dialog-title">对局记录</h2>
    <div class="stats">
      ${Si(e.avatar)}
      <div><b>${Se(e.nickname)}</b><small>${a?"云端记录":"个人名片"}</small></div>
      <span><strong>${a}</strong>总局数</span><span><strong>${r}</strong>获胜</span>
    </div>
    ${a?`<div class="past-list">${o}</div>`:`<div class="empty">${oe("history",37)}<p>还没有完成的对局</p><small>每次结算都会自动记录你的身份和赛果。</small>${ie("close","去选一局","secondary")}</div>`}
    ${i>1||s?`<div class="book-pages">${ie("newer","上一页","inline",i===1)}<span>${i}</span>${ie("older","下一页","inline",!s)}</div>`:""}
    ${ie("archive",oe("key",16)+"存档备份与恢复","inline archive-link")}</div>`}function cc(e=0){let t=null,i=e;return{advance(r){return t!==null&&(i+=Math.max(0,Math.min(160,r-t))),t=r,i},read(){return i},pause(){t=null}}}function Cr(e,t){let i=Math.min(1,Math.max(0,e/t));return i*i*(3-2*i)}function uc(e=0){let t=cc(e),i=cc(e),r=t;return{focus(a){let n=a?i:t;return n===r?!1:(r.pause(),r=n,r.pause(),!0)},read:()=>r.read(),pause:()=>r.pause(),advance:a=>r.advance(a)}}function o1(e,t,i="",r=!1){if(e&&e.posture===t&&e.mark===i)return e;let a={posture:t,mark:i,pose:null,lighting:[0,0,0,0],move:null};if(!e?.pose||r||i==="private"||e.mark==="private"||e.mark==="nominated"&&i!=="voting"||e.mark==="voting"&&!i)return a;let n=i==="joining"||i==="nominated",s=i==="runoff"&&e.mark!=="runoff";return!n&&!s&&e.posture===t&&!e.move||(a.move={from:e.pose.slice(),glow:e.lighting[3],raised:n,candidate:s,start:null}),a}function l1(e,t,i,r){let a=e.move;a&&a.start==null&&(a.start=i);let n=a?Math.max(0,i-a.start):0;if(!a||r||n>=(a.raised||a.candidate?660:230))return e.pose=t,e.move=null,e.lighting[3]=0,t;let s=Cr(n,220),o=t.map((h,p)=>a.from[p]+(h-a.from[p])*s),l=a.raised?.92:a.candidate?.48:0,c=n<85?a.glow+(l-a.glow)*Cr(n,85):l*(1-Cr(n-85,575));return e.lighting[3]=c,a.raised&&(o[2]+=.32*Math.sin(Math.PI*Cr(n,395))),e.pose=o,o}var Ss=[{id:"lens",title:"显影镜",effect:"查验另一人的一张暗牌，不消耗本轮行动。",when:"任意行动阶段"},{id:"press",title:"记者证",effect:"选一张你亲自查过、仍然有效的暗牌，向全桌公开。",when:"任意行动阶段"},{id:"veil",title:"化名册",effect:"收回你的一张普通明牌，重新混排自己的暗牌。已受伤时不可用。",when:"任意行动阶段"},{id:"swap",title:"调包信",effect:"交换自己与另一人各一张暗牌。可能更换阵营，集齐两张首领牌可独赢。",when:"任意行动阶段"},{id:"seal",title:"封存令",effect:"让另一位持牌者交回枪牌，解除其指向。",when:"任意行动阶段"},{id:"witness",title:"证人保护",effect:"解除本次对峙，发起者交回枪牌。已表态后不能再用。",when:"对峙时"},{id:"shift",title:"换班表",effect:"改变轮转方向，此后按新方向行动。",when:"任意行动阶段"},{id:"aid",title:"急救箱",effect:"移除一名在场首领的受伤标记。已经亮出的牌仍然公开。",when:"任意行动阶段"},{id:"return",title:"接应车",effect:"令一名出局的普通成员以公开身份回到桌边。",when:"任意行动阶段"},{id:"mirror",title:"替身通行证",effect:"仅旁观者可在表态前替代目标。每次对峙限改一次，倒计时继续。",when:"对峙时"},{id:"split",title:"密令改签",effect:"把自己的一张普通暗牌在忠诚与变节间翻转，可能换队。首领牌不能改签。",when:"任意行动阶段"},{id:"coffee",title:"咖啡",effect:"当前回合结束后由你行动，再从你的位置按当前方向轮转。已有接手人时不能用。",when:"其他玩家的回合"},{id:"bag",title:"证物袋",effect:"把一位桌友的装备交给另一位桌友，不能交给自己。收到第二件时由接收者选留一件。",when:"任意行动阶段"},{id:"polygraph",title:"测谎仪",effect:"与另一人互查全部暗牌。双方只在各自的私人笔记里看到结果。",when:"任意行动阶段"},{id:"serum",title:"吐真剂",effect:"指定一位还有暗牌的玩家，由对方自己选一张公开。可以指定自己。",when:"任意行动阶段"},{id:"taser",title:"电击器",effect:"自己行动且没有枪牌时，从另一人接手枪牌并立即选定指向。本回合不能发起对峙。",when:"自己的行动阶段"}];var Eo=Ss.map(e=>e.id),Ao=["quest","sunstone","bloodstone","approve","reject","mark","chest","crown","ballot","lantern"],NM=new Set(Eo.concat(Ao)),xd=new Map,rt=14723153,Kt=11366206,si=16771258,Jt=1974580,To=4605272,hc=7484711,Ts=1209198,_d=7662559,Es=16742739,yn=9644353,ws=2181233,kM=5517387;function h1(e){return NM.has(e)?(xd.has(e)||xd.set(e,za(e,t=>FM(t,e))),xd.get(e)):null}function FM(e,t){let{drum:i,box:r,beam:a,face:n,joint:s,at:o}=e,l=(m,x,v,u,b,d,y,S=0)=>r(m,x-b*.5,v,u,b,d,y,S),c=(m,x,v,u,b=0)=>a(m,x,v,u,8,b),h=(m,x,v,u,b,d,y=0,S=24)=>a([m,x,v],[m,x,v+b],u,d,S,y),p=(m,x,v,u,b,d)=>{let y=[[m-u,x,v],[m,x+b,v],[m+u,x,v],[m,x-b,v]];for(let S=0;S<4;S++)n([y[S],y[(S+1)%4],[m,x,v+u*.6]],d,S===0?et:ei)};function f(m,x,v,u){for(let b of[-1,1])for(let d of[-1,1])l(b*(m-12),x+d*(u-6),v,25,9,9,rt,z),l(b*(m-6),x+d*(u-13),v,9,25,9,rt,z)}function _(m,x,v,u=rt){l(m,x,v,26,35,10,u,z),l(m,x,v+6,13,16,4,Jt),l(m,x+5,v+10,7,17,4,rt)}if(t==="lens"){c([-134,-80,0],[-15,68,0],21,Kt,z),c([-133,-81,0],[-64,6,0],23,hc),c([-144,-95,0],[-133,-81,0],26,rt,z),c([-71,-3,0],[-61,10,0],28,rt,z),h(41,119,-19,107,37,rt,z),h(41,119,18,95,5,Jt),h(41,119,23,85,6,2777963,ei),h(41,119,29,77,4,4697780,ei),h(41,119,-23,89,6,3843763,ei);for(let m=0;m<3;m++)c([8+m*18,171-m*6,36],[-11+m*16,143-m*11,36],5-m,12386292,et);p(93,69,32,7,11,si)}else if(t==="press"){l(0,56,0,254,166,97,Jt),l(0,129,1,258,36,100,9603207,z),l(0,-24,0,256,16,100,Kt,z),l(-61,169,4,78,63,58,To),l(-61,173,34,54,26,7,si,et),l(61,129,52,42,26,12,ws,ei),i(87,146,2,19,18,yn,12,19,z);for(let m=0;m<4;m++)h(10,49,40+m*21,76-m*5,22,[Kt,To,rt,Jt][m],z);h(10,49,126,44,7,ws,ei),h(10,49,135,32,4,2700627,ei),h(-2,66,139,10,2,9556450,et);for(let m=0;m<3;m++)l(-97+m*9,36,52,4,91,6,5327186);for(let m=0;m<4;m++)l(-68+m*39,44,-51,25,37,9,To)}else if(t==="veil"){l(0,67,0,191,254,51,Jt),l(4,70,0,192,243,44,si);for(let m of[-27,27])l(0,70,m,208,262,13,ws);l(-89,70,0,31,260,74,4470098);for(let m of[-40,-18,155,176])l(-89,m,0,34,8,77,rt,z);f(98,70,36,125);for(let m of[-1,1]){c([8,44,38],[m*67,112,38],11,rt,z);for(let x=0;x<3;x++)l(7+m*(35+12*x),83-x*17,39,28,7,9,rt,z)}p(8,66,48,19,40,si),l(27,-56,1,19,49,6,yn)}else if(t==="swap"){l(0,60,0,299,187,28,14067058),l(0,61,10,288,180,20,si),n([[-146,149,25],[146,149,25],[0,34,32]],16500621);for(let m of[-1,1])c([m*143,151,26],[0,34,34],3,Kt),c([m*141,-24,26],[m*36,57,25],2,Kt);h(0,43,27,39,12,yn,0,13),h(0,43,40,30,8,12399928,z,12),p(0,43,50,13,21,si),l(0,60,-18,266,159,4,13469532),l(0,61,-22,255,149,4,si)}else if(t==="seal")l(0,-42,0,211,55,138,Kt,z),l(0,-60,0,218,15,146,5317420),l(0,-12,0,196,17,129,rt,z),i(0,-5,0,60,27,rt,12,39,z),i(0,22,0,43,42,hc,12,27),i(0,64,0,27,64,9650476,12,60),i(0,127,0,60,45,10570036,12,48),i(0,172,0,48,15,rt,12,33,z),i(0,59,0,34,8,rt,12,33,z),p(0,-37,71,16,22,si);else if(t==="witness"){for(let m=0;m<3;m++){let x=126-14*m,v=m*13;l(0,120,v,2*x,129-m*15,19,[Kt,si,ws][m],m<2?z:0),n([[-x,66+m*2,v+10],[x,66+m*2,v+10],[0,-86+14*m,v+10]],[Kt,si,ws][m])}h(0,82,37,54,13,1583428);for(let m=0;m<5;m++){let x=st*m/5,v=u=>[Math.sin(u)*77,82+Math.cos(u)*77,54];n([[0,82,64],v(x),v(x+2*st/5)],m%2?rt:si,z)}p(0,82,63,25,30,rt);for(let m of[-1,1])for(let x=0;x<3;x++)l(m*(84-x*12),96-x*26,41,8,21,6,rt,z)}else if(t==="shift"){h(0,207,-10,28,17,rt,z),h(0,207,8,15,4,Jt),l(0,176,1,36,26,41,Kt,z),h(0,55,-22,124,48,Kt,z),h(0,55,27,121,9,rt,z),h(0,55,37,107,8,1452089);for(let m=0;m<12;m++){let x=Math.sin(m*st/12),v=Math.cos(m*st/12);c([x*80,55+v*80,49],[x*97,55+v*97,49],4,si,z)}s(4,0,55,57,()=>c([0,55,57],[4,120,57],4,16412756,et)),c([4,55,54],[-42,78,54],5,rt,z),h(0,55,58,13,8,rt,z)}else if(t==="bag"){l(0,43,0,218,204,64,7553066),l(0,54,5,228,173,69,13210712),l(0,85,40,222,116,9,9786423),n([[-111,134,47],[111,134,47],[94,87,47],[0,31,48],[-94,87,47]],15910797);for(let m of[-1,1])c([0,33,50],[m*96,90,50],3,Kt,z),l(m*79,39,1,15,198,79,6173994),_(m*79,12,45),l(m*50,161,0,14,52,20,Jt),l(m*50,144,0,24,18,24,rt,z);l(0,188,0,110,18,22,hc),l(0,192,0,74,18,26,6765610),h(0,43,48,36,9,8659254,0,12),h(0,43,58,29,5,13579584,0,12),p(0,43,64,12,16,rt)}else if(t==="polygraph"){l(0,56,-5,262,220,94,Jt),l(0,56,42,245,200,12,Kt,z),l(0,56,50,237,192,11,4281957),l(0,86,55,211,111,13,Jt),l(0,86,63,194,96,5,931899);for(let x=-3;x<=3;x++)l(x*24,86,67,1.6,93,2,2909027);for(let x=-1;x<=1;x++)l(0,86+x*25,67,192,1.6,2,2909027);let m=[[-95,80],[-64,80],[-47,103],[-31,80],[-15,80],[2,125],[20,49],[36,94],[52,80],[93,80]];m.slice(1).forEach(([x,v],u)=>c([...m[u],71],[x,v,71],3.4,8323019,et));for(let x of[-80,80])h(x,-4,56,21,16,Jt,z),h(x,-4,72,16,3,rt,z),l(x,-4,77,4,16,3,Jt);for(let x of[-1,0,1])l(x*23,-5,60,14,11,6,x?Ts:Es,et);for(let x of[-89,89])l(x,-61,0,41,14,71,Kt,z)}else if(t==="serum"){i(0,-74,0,66,17,Kt,12,77,z),i(0,-57,0,76,127,3771804,12,83,ei),i(0,70,0,83,49,9629413,12,35,ei),i(0,119,0,34,48,3771804,12,34,ei),i(0,160,0,43,17,rt,12,43,z),i(0,177,0,27,31,11890492,10,33),i(0,207,0,34,5,15316860,10),i(0,-19,0,81,61,16768949,12,84),p(0,10,86,18,25,1794662);for(let v of[-36,-22])c([v,58,74],[v,72,74],3,si,et);for(let v of[-.4,2.9])o(0,0,0,v,()=>l(-52,-39,58,6,17,6,9629413,et))}else if(t==="taser"){l(0,53,0,168,268,67,Jt),l(0,60,0,184,220,79,13991465),l(0,69,41,152,172,13,3419448);for(let m of[-1,1])l(84*m,70,45,9,180,6,rt,z),l(53*m,188,0,33,25,45,Kt,z),l(53*m,205,0,22,12,33,9761773,et);for(let m=-2;m<=2;m++)l(m*22,-50,37,10,28,7,To);n([[6,144,50],[-51,55,50],[-6,55,50],[41,144,50]],16764214,et),n([[-8,83,51],[50,83,51],[-26,-5,51]],16771695,et),l(0,72,-43,111,120,8,To);for(let m=-2;m<=2;m++)l(0,72+m*18,-49,90,6,6,Jt)}else if(t==="coffee"){for(let[u,b,d,y,S]of[[-92,119,10,2311766,139],[-82,139,9,rt,141],[-73,141,5,16770490,134]])i(-13,u,0,b,d,y,24,S,y===rt?z:0);i(-19,-68,0,58,13,Kt,16,63,z),i(-19,-55,0,63,107,16770490,16,91),i(-19,-29,0,71,51,2311766,16,84);for(let[u,b]of[[-31,71],[22,85]])i(-19,u,0,b,5,rt,16,b+1,z);i(-19,52,0,93,10,Kt,16,93,z),i(-19,62,0,93,4,si,16,91),i(-19,66,0,79,1,4858905,20),i(-19,67,0,71,1,9585442,20),i(-21,68,-3,61,1,4857877,20);let v=[[61,42,0],[111,44,0],[127,24,0],[126,-6,0],[105,-25,0],[45,-38,0]];v.slice(1).forEach((u,b)=>c(v[b],u,12,16770490,z)),e.at(-19,-2,80,0,()=>p(0,0,0,17,20,rt));for(let[u,b]of[[-46,118],[10,159]]){let d=[[u,82,2],[u-10,99,2],[u+10,116,1],[u+11,b+6,1],[u-8,b+23,0]];d.slice(1).forEach((y,S)=>c(d[S],y,5-S*.65,16768949,et))}}else if(t==="aid"||t==="chest"){let m=t==="aid";l(0,46,0,242,177,125,m?Ts:hc),l(0,93,0,245,8,127,Jt),l(0,-42,0,242,12,125,Kt,z);for(let v of[-1,1])l(v*46,147,0,13,36,26,rt,z),l(v*95,49,0,13,185,132,m?8830130:OM),_(v*79,87,68);l(0,169,0,103,23,28,Jt),m?(l(0,25,68,115,32,9,c1),l(0,25,68,32,115,9,c1)):(l(0,30,66,90,73,12,Kt,z),l(0,30,73,71,53,6,Jt),p(0,30,77,16,22,rt))}else if(t==="return"){l(0,24,0,320,88,146,15635526,z),l(0,1,0,326,25,156,Jt),l(-8,96,0,185,71,118,3560040,ei),l(-8,135,0,201,13,127,rt,z),l(-8,152,0,51,21,27,d1,et);for(let m of[-1,1]){for(let x of[-1,1])h(x*99,0,m===1?72:-93,45,21,Jt),h(x*99,0,m===1?94:-101,28,9,Kt,z),h(x*99,0,m===1?103:-106,12,4,9082531,z),l(m*160,39,x*49,7,21,28,m>0?si:Es,et);l(-6,103,m*60,11,62,8,rt,z);for(let x=0;x<9;x++)l(x*17-74,51+x%2*10,m*73,16,10,5,Jt)}}else if(t==="mirror"){h(0,62,-18,121,36,Kt,z,12),h(0,62,20,114,7,ws,ei,12);for(let m of[-1,1])l(m*53,86,36,90,87,20,si),l(m*48,81,49,48,26,9,Jt),l(m*72,136,43,63,17,14,rt,z),l(m*40,37,42,47,23,15,u1),l(m*83,158,40,14,51,13,rt,z);l(0,60,45,36,112,33,u1),p(0,118,55,18,31,_d),l(0,-64,-8,26,56,26,rt,z)}else if(t==="split")for(let m of[-1,1])o(m*53,m*18,m*29,m*.32,()=>{l(0,67,0,156,232,18,rt,z),l(0,67,0,140,216,21,m===1?yn:Ts),p(0,67,14,37,57,m===1?Es:_d),f(65,67,14,97)});else zM(e,t,l,h,p,c)}var OM=5385522,c1=15988970,d1=16768642,u1=14259532;function zM(e,t,i,r,a,n){let{drum:s,at:o,beam:l}=e;if(t==="quest"){i(0,60,0,191,210,12,15911303);for(let c of[-1,1]){n([-114,63+c*110,0],[114,63+c*110,0],22,15314284);for(let h of[-1,1])n([h*108,63+c*110,0],[h*129,63+c*110,0],27,rt,z)}for(let c=0;c<3;c++)i(-11,139-c*17,8,122-c*31,6,7,11627078);r(10,28,9,40,13,yn),a(10,28,24,18,26,rt)}else if(t==="sunstone"||t==="bloodstone"){let c=t==="sunstone",h=c?4514765:16734277;s(0,-74,0,110,22,Jt,10,113),s(0,-52,0,115,14,rt,10,103,z),s(0,-38,0,95,17,c?Ts:yn,10,80,z),s(0,-26,0,36,104,c?2139034:13186881,6,83,ei),s(0,78,0,83,148,h,6,0,ei);for(let p=0;p<5;p++)o(0,0,0,p*st/5,()=>{s(0,-26,86,26,69,rt,4,0,z),a(0,-40,108,10,13,h)})}else if(["approve","reject","mark"].includes(t)){let c=t==="approve"?Ts:t==="reject"?yn:kM;if(r(0,62,-22,131,47,Kt,z),r(0,62,25,132,8,rt,z),r(0,62,34,115,6,c),t==="approve")n([-64,63,52],[-15,12,52],15,si,z),n([-15,12,52],[71,112,52],15,si,z);else if(t==="reject")for(let h of[-1,1])n([-59*h,124,51],[59*h,1,51],15,si,z);else{r(0,62,41,76,6,Es,et),r(0,62,47,61,6,c),a(0,62,55,18,22,Es);for(let h=0;h<4;h++){let p=st*h/4;n([Math.cos(p)*49,62+Math.sin(p)*49,57],[Math.cos(p)*95,62+Math.sin(p)*95,57],6,rt,z)}}}else if(t==="crown"){s(0,-33,0,112,61,Kt,12,121,z),s(0,-20,0,121,33,rt,12,121,z);for(let c=0;c<8;c++)o(0,0,0,st*c/8,()=>{e.roof(0,20,107,96,c%2?100:146,39,9,13,rt,z),s(0,c%2?115:160,107,13,18,si,6,9,z),a(0,56,127,16,22,c%2?_d:Es)})}else if(t==="ballot")i(0,23,0,211,133,146,Ts),i(0,82,0,227,23,159,Kt,z),i(0,94,0,139,7,22,Jt),i(0,129,0,109,111,9,si),i(0,171,0,114,9,10,rt),a(0,18,75,20,27,rt);else if(t==="lantern"){s(0,-64,0,91,33,Jt,8,79),s(0,-33,0,84,14,rt,8,85,z),s(0,-17,0,62,146,d1,8,61,et);for(let c=0;c<8;c++)o(0,0,0,c*st/8,()=>i(0,48,67,10,171,10,Kt,z));s(0,122,0,95,52,rt,8,41,z),s(0,174,0,42,16,Jt,8,38),r(0,209,-6,26,13,rt,z),r(0,209,7,16,4,Jt)}}function Ro(e){let t=e[0],i=e[1],r=e[2];return Math.sqrt(t*t+i*i+r*r)}function wd(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function HM(e,t,i,r){return e[0]=t,e[1]=i,e[2]=r,e}function f1(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e}function p1(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e}function BM(e,t,i){return e[0]=t[0]*i[0],e[1]=t[1]*i[1],e[2]=t[2]*i[2],e}function VM(e,t,i){return e[0]=t[0]/i[0],e[1]=t[1]/i[1],e[2]=t[2]/i[2],e}function yd(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e}function GM(e,t){let i=t[0]-e[0],r=t[1]-e[1],a=t[2]-e[2];return Math.sqrt(i*i+r*r+a*a)}function $M(e,t){let i=t[0]-e[0],r=t[1]-e[1],a=t[2]-e[2];return i*i+r*r+a*a}function m1(e){let t=e[0],i=e[1],r=e[2];return t*t+i*i+r*r}function WM(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function jM(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}function Td(e,t){let i=t[0],r=t[1],a=t[2],n=i*i+r*r+a*a;return n>0&&(n=1/Math.sqrt(n)),e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e}function R1(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function g1(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[0],o=i[1],l=i[2];return e[0]=a*l-n*o,e[1]=n*s-r*l,e[2]=r*o-a*s,e}function qM(e,t,i,r){let a=t[0],n=t[1],s=t[2];return e[0]=a+r*(i[0]-a),e[1]=n+r*(i[1]-n),e[2]=s+r*(i[2]-s),e}function XM(e,t,i,r,a){let n=Math.exp(-r*a),s=t[0],o=t[1],l=t[2];return e[0]=i[0]+(s-i[0])*n,e[1]=i[1]+(o-i[1])*n,e[2]=i[2]+(l-i[2])*n,e}function ZM(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[3]*r+i[7]*a+i[11]*n+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*a+i[8]*n+i[12])/s,e[1]=(i[1]*r+i[5]*a+i[9]*n+i[13])/s,e[2]=(i[2]*r+i[6]*a+i[10]*n+i[14])/s,e}function YM(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[3]*r+i[7]*a+i[11]*n+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*a+i[8]*n)/s,e[1]=(i[1]*r+i[5]*a+i[9]*n)/s,e[2]=(i[2]*r+i[6]*a+i[10]*n)/s,e}function KM(e,t,i){let r=t[0],a=t[1],n=t[2];return e[0]=r*i[0]+a*i[3]+n*i[6],e[1]=r*i[1]+a*i[4]+n*i[7],e[2]=r*i[2]+a*i[5]+n*i[8],e}function JM(e,t,i){let r=t[0],a=t[1],n=t[2],s=i[0],o=i[1],l=i[2],c=i[3],h=o*n-l*a,p=l*r-s*n,f=s*a-o*r,_=o*f-l*p,m=l*h-s*f,x=s*p-o*h,v=c*2;return h*=v,p*=v,f*=v,_*=2,m*=2,x*=2,e[0]=r+h+_,e[1]=a+p+m,e[2]=n+f+x,e}var QM=(function(){let e=[0,0,0],t=[0,0,0];return function(i,r){wd(e,i),wd(t,r),Td(e,e),Td(t,t);let a=R1(e,t);return a>1?0:a<-1?Math.PI:Math.acos(a)}})();function e4(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}var da=class C1 extends Array{constructor(t=0,i=t,r=t){return super(t,i,r),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,i=t,r=t){return t.length?this.copy(t):(HM(this,t,i,r),this)}copy(t){return wd(this,t),this}add(t,i){return i?f1(this,t,i):f1(this,this,t),this}sub(t,i){return i?p1(this,t,i):p1(this,this,t),this}multiply(t){return t.length?BM(this,this,t):yd(this,this,t),this}divide(t){return t.length?VM(this,this,t):yd(this,this,1/t),this}inverse(t=this){return jM(this,t),this}len(){return Ro(this)}distance(t){return t?GM(this,t):Ro(this)}squaredLen(){return m1(this)}squaredDistance(t){return t?$M(this,t):m1(this)}negate(t=this){return WM(this,t),this}cross(t,i){return i?g1(this,t,i):g1(this,this,t),this}scale(t){return yd(this,this,t),this}normalize(){return Td(this,this),this}dot(t){return R1(this,t)}equals(t){return e4(this,t)}applyMatrix3(t){return KM(this,this,t),this}applyMatrix4(t){return ZM(this,this,t),this}scaleRotateMatrix4(t){return YM(this,this,t),this}applyQuaternion(t){return JM(this,this,t),this}angle(t){return QM(this,t)}lerp(t,i){return qM(this,this,t,i),this}smoothLerp(t,i,r){return XM(this,this,t,i,r),this}clone(){return new C1(this[0],this[1],this[2])}fromArray(t,i=0){return this[0]=t[i],this[1]=t[i+1],this[2]=t[i+2],this}toArray(t=[],i=0){return t[i]=this[0],t[i+1]=this[1],t[i+2]=this[2],t}transformDirection(t){let i=this[0],r=this[1],a=this[2];return this[0]=t[0]*i+t[4]*r+t[8]*a,this[1]=t[1]*i+t[5]*r+t[9]*a,this[2]=t[2]*i+t[6]*r+t[10]*a,this.normalize()}},v1=new da,t4=1,i4=1,x1=!1,L1=class{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=t4++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let i in t)this.addAttribute(i,t[i])}addAttribute(e,t){if(this.attributes[e]=t,t.id=i4++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){let t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:i,type:r})=>{if(!this.attributes[i]){console.warn(`active attribute ${i} not being supplied`);return}let a=this.attributes[i];this.gl.bindBuffer(a.target,a.buffer),this.glState.boundBuffer=a.buffer;let n=1;r===35674&&(n=2),r===35675&&(n=3),r===35676&&(n=4);let s=a.size/n,o=n===1?0:n*n*4,l=n===1?0:n*4;for(let c=0;c<n;c++)this.gl.vertexAttribPointer(t+c,s,a.type,a.normalized,a.stride+o,a.offset+c*l),this.gl.enableVertexAttribArray(t+c),this.gl.renderer.vertexAttribDivisor(t+c,a.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((r,{name:a})=>{let n=this.attributes[a];n.needsUpdate&&this.updateAttribute(n)});let i=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(i=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){let e=this.attributes.position;if(e.data)return e;if(!x1)return console.warn("No position buffer data found to compute bounds"),x1=!0}computeBoundingBox(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||(this.bounds={min:new da,max:new da,center:new da,scale:new da,radius:1/0});let r=this.bounds.min,a=this.bounds.max,n=this.bounds.center,s=this.bounds.scale;r.set(1/0),a.set(-1/0);for(let o=0,l=t.length;o<l;o+=i){let c=t[o],h=t[o+1],p=t[o+2];r.x=Math.min(c,r.x),r.y=Math.min(h,r.y),r.z=Math.min(p,r.z),a.x=Math.max(c,a.x),a.y=Math.max(h,a.y),a.z=Math.max(p,a.z)}s.sub(a,r),n.add(r,a).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||this.computeBoundingBox(e);let r=0;for(let a=0,n=t.length;a<n;a+=i)v1.fromArray(t,a),r=Math.max(r,this.bounds.center.squaredDistance(v1));this.bounds.radius=Math.sqrt(r)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}},r4=1,_1={},I1=class{constructor(e,{vertex:t,fragment:i,uniforms:r={},transparent:a=!1,cullFace:n=e.BACK,frontFace:s=e.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=r,this.id=r4++,t||console.warn("vertex shader not supplied"),i||console.warn("fragment shader not supplied"),this.transparent=a,this.cullFace=n,this.frontFace=s,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:i})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${y1(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${y1(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let i=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let n=0;n<i;n++){let s=this.gl.getActiveUniform(this.program,n);this.uniformLocations.set(s,this.gl.getUniformLocation(this.program,s.name));let o=s.name.match(/(\w+)/g);s.uniformName=o[0],s.nameComponents=o.slice(1)}this.attributeLocations=new Map;let r=[],a=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let n=0;n<a;n++){let s=this.gl.getActiveAttrib(this.program,n),o=this.gl.getAttribLocation(this.program,s.name);o!==-1&&(r[o]=s.name,this.attributeLocations.set(s,o))}this.attributeOrder=r.join("")}setBlendFunc(e,t,i,r){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=i,this.blendFunc.dstAlpha=r,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,i){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=i}setStencilOp(e,t,i){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=i}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((i,r)=>{let a=this.uniforms[r.uniformName];for(let n of r.nameComponents){if(!a)break;if(n in a)a=a[n];else{if(Array.isArray(a.value))break;a=void 0;break}}if(!a)return b1(`Active uniform ${r.name} has not been supplied`);if(a&&a.value===void 0)return b1(`${r.name} uniform is missing a value parameter`);if(a.value.texture)return t=t+1,a.value.update(t),bd(this.gl,r.type,i,t);if(a.value.length&&a.value[0].texture){let n=[];return a.value.forEach(s=>{t=t+1,s.update(t),n.push(t)}),bd(this.gl,r.type,i,n)}bd(this.gl,r.type,i,a.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function bd(e,t,i,r){r=r.length?a4(r):r;let a=e.renderer.state.uniformLocations.get(i);if(r.length)if(a===void 0||a.length!==r.length)e.renderer.state.uniformLocations.set(i,r.slice(0));else{if(n4(a,r))return;a.set?a.set(r):s4(a,r),e.renderer.state.uniformLocations.set(i,a)}else{if(a===r)return;e.renderer.state.uniformLocations.set(i,r)}switch(t){case 5126:return r.length?e.uniform1fv(i,r):e.uniform1f(i,r);case 35664:return e.uniform2fv(i,r);case 35665:return e.uniform3fv(i,r);case 35666:return e.uniform4fv(i,r);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return r.length?e.uniform1iv(i,r):e.uniform1i(i,r);case 35671:case 35667:return e.uniform2iv(i,r);case 35672:case 35668:return e.uniform3iv(i,r);case 35673:case 35669:return e.uniform4iv(i,r);case 35674:return e.uniformMatrix2fv(i,!1,r);case 35675:return e.uniformMatrix3fv(i,!1,r);case 35676:return e.uniformMatrix4fv(i,!1,r)}}function y1(e){let t=e.split(`
`);for(let i=0;i<t.length;i++)t[i]=i+1+": "+t[i];return t.join(`
`)}function a4(e){let t=e.length,i=e[0].length;if(i===void 0)return e;let r=t*i,a=_1[r];a||(_1[r]=a=new Float32Array(r));for(let n=0;n<t;n++)a.set(e[n],n*i);return a}function n4(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function s4(e,t){for(let i=0,r=e.length;i<r;i++)e[i]=t[i]}var Md=0;function b1(e){Md>100||(console.warn(e),Md++,Md>100&&console.warn("More than 100 program warnings - stopping logs."))}var Sd=new da,o4=1,P1=class{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:i=150,dpr:r=1,alpha:a=!1,depth:n=!0,stencil:s=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:h="default",autoClear:p=!0,webgl:f=2}={}){let _={alpha:a,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h};this.dpr=r,this.alpha=a,this.color=!0,this.depth=n,this.stencil=s,this.premultipliedAlpha=l,this.autoClear=p,this.id=o4++,f===2&&(this.gl=e.getContext("webgl2",_)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",_)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,i),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,i=0,r=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=i,this.state.viewport.y=r,this.gl.viewport(i,r,e,t))}setScissor(e,t,i=0,r=0){this.gl.scissor(i,r,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,i,r){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===i&&this.state.blendFunc.dstAlpha===r||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=i,this.state.blendFunc.dstAlpha=r,i!==void 0?this.gl.blendFuncSeparate(e,t,i,r):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,i){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===i||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=i||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,i||0))}setStencilOp(e,t,i){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===i||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=i,this.gl.stencilOp(e,t,i))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,i){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][i].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:i,sort:r}){let a=[];if(t&&i&&t.updateFrustum(),e.traverse(n=>{if(!n.visible)return!0;n.draw&&(i&&n.frustumCulled&&t&&!t.frustumIntersectsMesh(n)||a.push(n))}),r){let n=[],s=[],o=[];a.forEach(l=>{l.program.transparent?l.program.depthTest?s.push(l):o.push(l):n.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!t)&&(l.worldMatrix.getTranslation(Sd),Sd.applyMatrix4(t.projectionViewMatrix),l.zDepth=Sd.z)}),n.sort(this.sortOpaque),s.sort(this.sortTransparent),o.sort(this.sortUI),a=n.concat(s,o)}return a}render({scene:e,camera:t,target:i=null,update:r=!0,sort:a=!0,frustumCull:n=!0,clear:s}){i===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(i),this.setViewport(i.width,i.height)),(s||this.autoClear&&s!==!1)&&(this.depth&&(!i||i.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!i||i.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),r&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:n,sort:a}).forEach(o=>{o.draw({camera:t})})}};function l4(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function c4(e,t,i,r,a){return e[0]=t,e[1]=i,e[2]=r,e[3]=a,e}function u4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i*i+r*r+a*a+n*n;return s>0&&(s=1/Math.sqrt(s)),e[0]=i*s,e[1]=r*s,e[2]=a*s,e[3]=n*s,e}function h4(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function d4(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e}function f4(e,t,i){i=i*.5;let r=Math.sin(i);return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=Math.cos(i),e}function M1(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=i[0],l=i[1],c=i[2],h=i[3];return e[0]=r*h+s*o+a*c-n*l,e[1]=a*h+s*l+n*o-r*c,e[2]=n*h+s*c+r*l-a*o,e[3]=s*h-r*o-a*l-n*c,e}function p4(e,t,i){i*=.5;let r=t[0],a=t[1],n=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+s*o,e[1]=a*l+n*o,e[2]=n*l-a*o,e[3]=s*l-r*o,e}function m4(e,t,i){i*=.5;let r=t[0],a=t[1],n=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l-n*o,e[1]=a*l+s*o,e[2]=n*l+r*o,e[3]=s*l-a*o,e}function g4(e,t,i){i*=.5;let r=t[0],a=t[1],n=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+a*o,e[1]=a*l-r*o,e[2]=n*l+s*o,e[3]=s*l-n*o,e}function v4(e,t,i,r){let a=t[0],n=t[1],s=t[2],o=t[3],l=i[0],c=i[1],h=i[2],p=i[3],f,_,m,x,v;return _=a*l+n*c+s*h+o*p,_<0&&(_=-_,l=-l,c=-c,h=-h,p=-p),1-_>1e-6?(f=Math.acos(_),m=Math.sin(f),x=Math.sin((1-r)*f)/m,v=Math.sin(r*f)/m):(x=1-r,v=r),e[0]=x*a+v*l,e[1]=x*n+v*c,e[2]=x*s+v*h,e[3]=x*o+v*p,e}function x4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i*i+r*r+a*a+n*n,o=s?1/s:0;return e[0]=-i*o,e[1]=-r*o,e[2]=-a*o,e[3]=n*o,e}function _4(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e}function y4(e,t){let i=t[0]+t[4]+t[8],r;if(i>0)r=Math.sqrt(i+1),e[3]=.5*r,r=.5/r,e[0]=(t[5]-t[7])*r,e[1]=(t[6]-t[2])*r,e[2]=(t[1]-t[3])*r;else{let a=0;t[4]>t[0]&&(a=1),t[8]>t[a*3+a]&&(a=2);let n=(a+1)%3,s=(a+2)%3;r=Math.sqrt(t[a*3+a]-t[n*3+n]-t[s*3+s]+1),e[a]=.5*r,r=.5/r,e[3]=(t[n*3+s]-t[s*3+n])*r,e[n]=(t[n*3+a]+t[a*3+n])*r,e[s]=(t[s*3+a]+t[a*3+s])*r}return e}function b4(e,t,i="YXZ"){let r=Math.sin(t[0]*.5),a=Math.cos(t[0]*.5),n=Math.sin(t[1]*.5),s=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return i==="XYZ"?(e[0]=r*s*l+a*n*o,e[1]=a*n*l-r*s*o,e[2]=a*s*o+r*n*l,e[3]=a*s*l-r*n*o):i==="YXZ"?(e[0]=r*s*l+a*n*o,e[1]=a*n*l-r*s*o,e[2]=a*s*o-r*n*l,e[3]=a*s*l+r*n*o):i==="ZXY"?(e[0]=r*s*l-a*n*o,e[1]=a*n*l+r*s*o,e[2]=a*s*o+r*n*l,e[3]=a*s*l-r*n*o):i==="ZYX"?(e[0]=r*s*l-a*n*o,e[1]=a*n*l+r*s*o,e[2]=a*s*o-r*n*l,e[3]=a*s*l+r*n*o):i==="YZX"?(e[0]=r*s*l+a*n*o,e[1]=a*n*l+r*s*o,e[2]=a*s*o-r*n*l,e[3]=a*s*l-r*n*o):i==="XZY"&&(e[0]=r*s*l-a*n*o,e[1]=a*n*l-r*s*o,e[2]=a*s*o+r*n*l,e[3]=a*s*l+r*n*o),e}var M4=l4,S4=c4,w4=h4,T4=u4,E4=class extends Array{constructor(e=0,t=0,i=0,r=1){super(e,t,i,r),this.onChange=()=>{},this._target=this;let a=["0","1","2","3"];return new Proxy(this,{set(n,s){let o=Reflect.set(...arguments);return o&&a.includes(s)&&n.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return d4(this._target),this.onChange(),this}set(e,t,i,r){return e.length?this.copy(e):(S4(this._target,e,t,i,r),this.onChange(),this)}rotateX(e){return p4(this._target,this._target,e),this.onChange(),this}rotateY(e){return m4(this._target,this._target,e),this.onChange(),this}rotateZ(e){return g4(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return x4(this._target,e),this.onChange(),this}conjugate(e=this._target){return _4(this._target,e),this.onChange(),this}copy(e){return M4(this._target,e),this.onChange(),this}normalize(e=this._target){return T4(this._target,e),this.onChange(),this}multiply(e,t){return t?M1(this._target,e,t):M1(this._target,this._target,e),this.onChange(),this}dot(e){return w4(this._target,e)}fromMatrix3(e){return y4(this._target,e),this.onChange(),this}fromEuler(e,t){return b4(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return f4(this._target,e,t),this.onChange(),this}slerp(e,t){return v4(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}},A4=1e-6;function R4(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function C4(e,t,i,r,a,n,s,o,l,c,h,p,f,_,m,x,v){return e[0]=t,e[1]=i,e[2]=r,e[3]=a,e[4]=n,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e[9]=h,e[10]=p,e[11]=f,e[12]=_,e[13]=m,e[14]=x,e[15]=v,e}function L4(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function I4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],_=t[11],m=t[12],x=t[13],v=t[14],u=t[15],b=i*o-r*s,d=i*l-a*s,y=i*c-n*s,S=r*l-a*o,M=r*c-n*o,w=a*c-n*l,A=h*x-p*m,T=h*v-f*m,E=h*u-_*m,C=p*v-f*x,L=p*u-_*x,R=f*u-_*v,I=b*R-d*L+y*C+S*E-M*T+w*A;return I?(I=1/I,e[0]=(o*R-l*L+c*C)*I,e[1]=(a*L-r*R-n*C)*I,e[2]=(x*w-v*M+u*S)*I,e[3]=(f*M-p*w-_*S)*I,e[4]=(l*E-s*R-c*T)*I,e[5]=(i*R-a*E+n*T)*I,e[6]=(v*y-m*w-u*d)*I,e[7]=(h*w-f*y+_*d)*I,e[8]=(s*L-o*E+c*A)*I,e[9]=(r*E-i*L-n*A)*I,e[10]=(m*M-x*y+u*b)*I,e[11]=(p*y-h*M-_*b)*I,e[12]=(o*T-s*C-l*A)*I,e[13]=(i*C-r*T+a*A)*I,e[14]=(x*d-m*S-v*b)*I,e[15]=(h*S-p*d+f*b)*I,e):null}function D1(e){let t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],p=e[10],f=e[11],_=e[12],m=e[13],x=e[14],v=e[15],u=t*s-i*n,b=t*o-r*n,d=t*l-a*n,y=i*o-r*s,S=i*l-a*s,M=r*l-a*o,w=c*m-h*_,A=c*x-p*_,T=c*v-f*_,E=h*x-p*m,C=h*v-f*m,L=p*v-f*x;return u*L-b*C+d*E+y*T-S*A+M*w}function S1(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=t[9],_=t[10],m=t[11],x=t[12],v=t[13],u=t[14],b=t[15],d=i[0],y=i[1],S=i[2],M=i[3];return e[0]=d*r+y*o+S*p+M*x,e[1]=d*a+y*l+S*f+M*v,e[2]=d*n+y*c+S*_+M*u,e[3]=d*s+y*h+S*m+M*b,d=i[4],y=i[5],S=i[6],M=i[7],e[4]=d*r+y*o+S*p+M*x,e[5]=d*a+y*l+S*f+M*v,e[6]=d*n+y*c+S*_+M*u,e[7]=d*s+y*h+S*m+M*b,d=i[8],y=i[9],S=i[10],M=i[11],e[8]=d*r+y*o+S*p+M*x,e[9]=d*a+y*l+S*f+M*v,e[10]=d*n+y*c+S*_+M*u,e[11]=d*s+y*h+S*m+M*b,d=i[12],y=i[13],S=i[14],M=i[15],e[12]=d*r+y*o+S*p+M*x,e[13]=d*a+y*l+S*f+M*v,e[14]=d*n+y*c+S*_+M*u,e[15]=d*s+y*h+S*m+M*b,e}function P4(e,t,i){let r=i[0],a=i[1],n=i[2],s,o,l,c,h,p,f,_,m,x,v,u;return t===e?(e[12]=t[0]*r+t[4]*a+t[8]*n+t[12],e[13]=t[1]*r+t[5]*a+t[9]*n+t[13],e[14]=t[2]*r+t[6]*a+t[10]*n+t[14],e[15]=t[3]*r+t[7]*a+t[11]*n+t[15]):(s=t[0],o=t[1],l=t[2],c=t[3],h=t[4],p=t[5],f=t[6],_=t[7],m=t[8],x=t[9],v=t[10],u=t[11],e[0]=s,e[1]=o,e[2]=l,e[3]=c,e[4]=h,e[5]=p,e[6]=f,e[7]=_,e[8]=m,e[9]=x,e[10]=v,e[11]=u,e[12]=s*r+h*a+m*n+t[12],e[13]=o*r+p*a+x*n+t[13],e[14]=l*r+f*a+v*n+t[14],e[15]=c*r+_*a+u*n+t[15]),e}function D4(e,t,i){let r=i[0],a=i[1],n=i[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*a,e[5]=t[5]*a,e[6]=t[6]*a,e[7]=t[7]*a,e[8]=t[8]*n,e[9]=t[9]*n,e[10]=t[10]*n,e[11]=t[11]*n,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function U4(e,t,i,r){let a=r[0],n=r[1],s=r[2],o=Math.hypot(a,n,s),l,c,h,p,f,_,m,x,v,u,b,d,y,S,M,w,A,T,E,C,L,R,I,N;return Math.abs(o)<A4?null:(o=1/o,a*=o,n*=o,s*=o,l=Math.sin(i),c=Math.cos(i),h=1-c,p=t[0],f=t[1],_=t[2],m=t[3],x=t[4],v=t[5],u=t[6],b=t[7],d=t[8],y=t[9],S=t[10],M=t[11],w=a*a*h+c,A=n*a*h+s*l,T=s*a*h-n*l,E=a*n*h-s*l,C=n*n*h+c,L=s*n*h+a*l,R=a*s*h+n*l,I=n*s*h-a*l,N=s*s*h+c,e[0]=p*w+x*A+d*T,e[1]=f*w+v*A+y*T,e[2]=_*w+u*A+S*T,e[3]=m*w+b*A+M*T,e[4]=p*E+x*C+d*L,e[5]=f*E+v*C+y*L,e[6]=_*E+u*C+S*L,e[7]=m*E+b*C+M*L,e[8]=p*R+x*I+d*N,e[9]=f*R+v*I+y*N,e[10]=_*R+u*I+S*N,e[11]=m*R+b*I+M*N,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function N4(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function U1(e,t){let i=t[0],r=t[1],a=t[2],n=t[4],s=t[5],o=t[6],l=t[8],c=t[9],h=t[10];return e[0]=Math.hypot(i,r,a),e[1]=Math.hypot(n,s,o),e[2]=Math.hypot(l,c,h),e}function k4(e){let t=e[0],i=e[1],r=e[2],a=e[4],n=e[5],s=e[6],o=e[8],l=e[9],c=e[10],h=t*t+i*i+r*r,p=a*a+n*n+s*s,f=o*o+l*l+c*c;return Math.sqrt(Math.max(h,p,f))}var N1=(function(){let e=[1,1,1];return function(t,i){let r=e;U1(r,i);let a=1/r[0],n=1/r[1],s=1/r[2],o=i[0]*a,l=i[1]*n,c=i[2]*s,h=i[4]*a,p=i[5]*n,f=i[6]*s,_=i[8]*a,m=i[9]*n,x=i[10]*s,v=o+p+x,u=0;return v>0?(u=Math.sqrt(v+1)*2,t[3]=.25*u,t[0]=(f-m)/u,t[1]=(_-c)/u,t[2]=(l-h)/u):o>p&&o>x?(u=Math.sqrt(1+o-p-x)*2,t[3]=(f-m)/u,t[0]=.25*u,t[1]=(l+h)/u,t[2]=(_+c)/u):p>x?(u=Math.sqrt(1+p-o-x)*2,t[3]=(_-c)/u,t[0]=(l+h)/u,t[1]=.25*u,t[2]=(f+m)/u):(u=Math.sqrt(1+x-o-p)*2,t[3]=(l-h)/u,t[0]=(_+c)/u,t[1]=(f+m)/u,t[2]=.25*u),t}})();function F4(e,t,i,r){let a=Ro([e[0],e[1],e[2]]),n=Ro([e[4],e[5],e[6]]),s=Ro([e[8],e[9],e[10]]);D1(e)<0&&(a=-a),i[0]=e[12],i[1]=e[13],i[2]=e[14];let o=e.slice(),l=1/a,c=1/n,h=1/s;o[0]*=l,o[1]*=l,o[2]*=l,o[4]*=c,o[5]*=c,o[6]*=c,o[8]*=h,o[9]*=h,o[10]*=h,N1(t,o),r[0]=a,r[1]=n,r[2]=s}function O4(e,t,i,r){let a=e,n=t[0],s=t[1],o=t[2],l=t[3],c=n+n,h=s+s,p=o+o,f=n*c,_=n*h,m=n*p,x=s*h,v=s*p,u=o*p,b=l*c,d=l*h,y=l*p,S=r[0],M=r[1],w=r[2];return a[0]=(1-(x+u))*S,a[1]=(_+y)*S,a[2]=(m-d)*S,a[3]=0,a[4]=(_-y)*M,a[5]=(1-(f+u))*M,a[6]=(v+b)*M,a[7]=0,a[8]=(m+d)*w,a[9]=(v-b)*w,a[10]=(1-(f+x))*w,a[11]=0,a[12]=i[0],a[13]=i[1],a[14]=i[2],a[15]=1,a}function z4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i+i,o=r+r,l=a+a,c=i*s,h=r*s,p=r*o,f=a*s,_=a*o,m=a*l,x=n*s,v=n*o,u=n*l;return e[0]=1-p-m,e[1]=h+u,e[2]=f-v,e[3]=0,e[4]=h-u,e[5]=1-c-m,e[6]=_+x,e[7]=0,e[8]=f+v,e[9]=_-x,e[10]=1-c-p,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function H4(e,t,i,r,a){let n=1/Math.tan(t/2),s=1/(r-a);return e[0]=n/i,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=n,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(a+r)*s,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*a*r*s,e[15]=0,e}function B4(e,t,i,r,a,n,s){let o=1/(t-i),l=1/(r-a),c=1/(n-s);return e[0]=-2*o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+i)*o,e[13]=(a+r)*l,e[14]=(s+n)*c,e[15]=1,e}function V4(e,t,i,r){let a=t[0],n=t[1],s=t[2],o=r[0],l=r[1],c=r[2],h=a-i[0],p=n-i[1],f=s-i[2],_=h*h+p*p+f*f;_===0?f=1:(_=1/Math.sqrt(_),h*=_,p*=_,f*=_);let m=l*f-c*p,x=c*h-o*f,v=o*p-l*h;return _=m*m+x*x+v*v,_===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,m=l*f-c*p,x=c*h-o*f,v=o*p-l*h,_=m*m+x*x+v*v),_=1/Math.sqrt(_),m*=_,x*=_,v*=_,e[0]=m,e[1]=x,e[2]=v,e[3]=0,e[4]=p*v-f*x,e[5]=f*m-h*v,e[6]=h*x-p*m,e[7]=0,e[8]=h,e[9]=p,e[10]=f,e[11]=0,e[12]=a,e[13]=n,e[14]=s,e[15]=1,e}function w1(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e[3]=t[3]+i[3],e[4]=t[4]+i[4],e[5]=t[5]+i[5],e[6]=t[6]+i[6],e[7]=t[7]+i[7],e[8]=t[8]+i[8],e[9]=t[9]+i[9],e[10]=t[10]+i[10],e[11]=t[11]+i[11],e[12]=t[12]+i[12],e[13]=t[13]+i[13],e[14]=t[14]+i[14],e[15]=t[15]+i[15],e}function T1(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e[3]=t[3]-i[3],e[4]=t[4]-i[4],e[5]=t[5]-i[5],e[6]=t[6]-i[6],e[7]=t[7]-i[7],e[8]=t[8]-i[8],e[9]=t[9]-i[9],e[10]=t[10]-i[10],e[11]=t[11]-i[11],e[12]=t[12]-i[12],e[13]=t[13]-i[13],e[14]=t[14]-i[14],e[15]=t[15]-i[15],e}function G4(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*i,e[9]=t[9]*i,e[10]=t[10]*i,e[11]=t[11]*i,e[12]=t[12]*i,e[13]=t[13]*i,e[14]=t[14]*i,e[15]=t[15]*i,e}var dc=class extends Array{constructor(e=1,t=0,i=0,r=0,a=0,n=1,s=0,o=0,l=0,c=0,h=1,p=0,f=0,_=0,m=0,x=1){return super(e,t,i,r,a,n,s,o,l,c,h,p,f,_,m,x),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,i,r,a,n,s,o,l,c,h,p,f,_,m,x){return e.length?this.copy(e):(C4(this,e,t,i,r,a,n,s,o,l,c,h,p,f,_,m,x),this)}translate(e,t=this){return P4(this,t,e),this}rotate(e,t,i=this){return U4(this,i,e,t),this}scale(e,t=this){return D4(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?w1(this,e,t):w1(this,this,e),this}sub(e,t){return t?T1(this,e,t):T1(this,this,e),this}multiply(e,t){return e.length?t?S1(this,e,t):S1(this,this,e):G4(this,this,e),this}identity(){return L4(this),this}copy(e){return R4(this,e),this}fromPerspective({fov:e,aspect:t,near:i,far:r}={}){return H4(this,e,t,i,r),this}fromOrthogonal({left:e,right:t,bottom:i,top:r,near:a,far:n}){return B4(this,e,t,i,r,a,n),this}fromQuaternion(e){return z4(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return I4(this,e),this}compose(e,t,i){return O4(this,e,t,i),this}decompose(e,t,i){return F4(this,e,t,i),this}getRotation(e){return N1(e,this),this}getTranslation(e){return N4(e,this),this}getScaling(e){return U1(e,this),this}getMaxScaleOnAxis(){return k4(this)}lookAt(e,t,i){return V4(this,e,t,i),this}determinant(){return D1(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}};function $4(e,t,i="YXZ"){return i==="XYZ"?(e[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(e[0]=Math.atan2(-t[9],t[10]),e[2]=Math.atan2(-t[4],t[0])):(e[0]=Math.atan2(t[6],t[5]),e[2]=0)):i==="YXZ"?(e[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(e[1]=Math.atan2(t[8],t[10]),e[2]=Math.atan2(t[1],t[5])):(e[1]=Math.atan2(-t[2],t[0]),e[2]=0)):i==="ZXY"?(e[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(e[1]=Math.atan2(-t[2],t[10]),e[2]=Math.atan2(-t[4],t[5])):(e[1]=0,e[2]=Math.atan2(t[1],t[0]))):i==="ZYX"?(e[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(e[0]=Math.atan2(t[6],t[10]),e[2]=Math.atan2(t[1],t[0])):(e[0]=0,e[2]=Math.atan2(-t[4],t[5]))):i==="YZX"?(e[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(e[0]=Math.atan2(-t[9],t[5]),e[1]=Math.atan2(-t[2],t[0])):(e[0]=0,e[1]=Math.atan2(t[8],t[10]))):i==="XZY"&&(e[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(e[0]=Math.atan2(t[6],t[5]),e[1]=Math.atan2(t[8],t[0])):(e[0]=Math.atan2(-t[9],t[10]),e[1]=0)),e}var E1=new dc,W4=class extends Array{constructor(e=0,t=e,i=e,r="YXZ"){super(e,t,i),this.order=r,this.onChange=()=>{},this._target=this;let a=["0","1","2"];return new Proxy(this,{set(n,s){let o=Reflect.set(...arguments);return o&&a.includes(s)&&n.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,i=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=i,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return $4(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,i){return E1.fromQuaternion(e),this._target.fromRotationMatrix(E1,t),i||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}},j4=class{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new dc,this.worldMatrix=new dc,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new da,this.quaternion=new E4,this.scale=new da(1),this.rotation=new W4,this.up=new da(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,i=this.children.length;t<i;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,i=this.children.length;t<i;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}};function q4(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}function X4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=i+i,o=r+r,l=a+a,c=i*s,h=r*s,p=r*o,f=a*s,_=a*o,m=a*l,x=n*s,v=n*o,u=n*l;return e[0]=1-p-m,e[3]=h-u,e[6]=f+v,e[1]=h+u,e[4]=1-c-m,e[7]=_-x,e[2]=f-v,e[5]=_+x,e[8]=1-c-p,e}function Z4(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function Y4(e,t,i,r,a,n,s,o,l,c){return e[0]=t,e[1]=i,e[2]=r,e[3]=a,e[4]=n,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e}function K4(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}function J4(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*s-o*c,f=-h*n+o*l,_=c*n-s*l,m=i*p+r*f+a*_;return m?(m=1/m,e[0]=p*m,e[1]=(-h*r+a*c)*m,e[2]=(o*r-a*s)*m,e[3]=f*m,e[4]=(h*i-a*l)*m,e[5]=(-o*i+a*n)*m,e[6]=_*m,e[7]=(-c*i+r*l)*m,e[8]=(s*i-r*n)*m,e):null}function A1(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=i[0],_=i[1],m=i[2],x=i[3],v=i[4],u=i[5],b=i[6],d=i[7],y=i[8];return e[0]=f*r+_*s+m*c,e[1]=f*a+_*o+m*h,e[2]=f*n+_*l+m*p,e[3]=x*r+v*s+u*c,e[4]=x*a+v*o+u*h,e[5]=x*n+v*l+u*p,e[6]=b*r+d*s+y*c,e[7]=b*a+d*o+y*h,e[8]=b*n+d*l+y*p,e}function Q4(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=i[0],_=i[1];return e[0]=r,e[1]=a,e[2]=n,e[3]=s,e[4]=o,e[5]=l,e[6]=f*r+_*s+c,e[7]=f*a+_*o+h,e[8]=f*n+_*l+p,e}function e5(e,t,i){let r=t[0],a=t[1],n=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=Math.sin(i),_=Math.cos(i);return e[0]=_*r+f*s,e[1]=_*a+f*o,e[2]=_*n+f*l,e[3]=_*s-f*r,e[4]=_*o-f*a,e[5]=_*l-f*n,e[6]=c,e[7]=h,e[8]=p,e}function t5(e,t,i){let r=i[0],a=i[1];return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=a*t[3],e[4]=a*t[4],e[5]=a*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function i5(e,t){let i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],_=t[11],m=t[12],x=t[13],v=t[14],u=t[15],b=i*o-r*s,d=i*l-a*s,y=i*c-n*s,S=r*l-a*o,M=r*c-n*o,w=a*c-n*l,A=h*x-p*m,T=h*v-f*m,E=h*u-_*m,C=p*v-f*x,L=p*u-_*x,R=f*u-_*v,I=b*R-d*L+y*C+S*E-M*T+w*A;return I?(I=1/I,e[0]=(o*R-l*L+c*C)*I,e[1]=(l*E-s*R-c*T)*I,e[2]=(s*L-o*E+c*A)*I,e[3]=(a*L-r*R-n*C)*I,e[4]=(i*R-a*E+n*T)*I,e[5]=(r*E-i*L-n*A)*I,e[6]=(x*w-v*M+u*S)*I,e[7]=(v*y-m*w-u*d)*I,e[8]=(m*M-x*y+u*b)*I,e):null}var r5=class extends Array{constructor(e=1,t=0,i=0,r=0,a=1,n=0,s=0,o=0,l=1){return super(e,t,i,r,a,n,s,o,l),this}set(e,t,i,r,a,n,s,o,l){return e.length?this.copy(e):(Y4(this,e,t,i,r,a,n,s,o,l),this)}translate(e,t=this){return Q4(this,t,e),this}rotate(e,t=this){return e5(this,t,e),this}scale(e,t=this){return t5(this,t,e),this}multiply(e,t){return t?A1(this,e,t):A1(this,this,e),this}identity(){return K4(this),this}copy(e){return Z4(this,e),this}fromMatrix4(e){return q4(this,e),this}fromQuaternion(e){return X4(this,e),this}fromBasis(e,t,i){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],i[0],i[1],i[2]),this}inverse(e=this){return J4(this,e),this}getNormalMatrix(e){return i5(this,e),this}},a5=0,k1=class extends j4{constructor(e,{geometry:t,program:i,mode:r=e.TRIANGLES,frustumCulled:a=!0,renderOrder:n=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=a5++,this.geometry=t,this.program=i,this.mode=r,this.frustumCulled=a,this.renderOrder=n,this.modelViewMatrix=new dc,this.normalMatrix=new r5,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}))}};var oi=640,Gi=548,pc=360,fc=1.21;function mc(e,t){return[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)]}function Rs([e,t,i],[r,a,n,s]){let o=e*a+i*r;return[oi/2+(e*r-i*a)*fc,pc-(t*n-o*s)*fc,t*s+o*n]}var n5=`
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
}`,s5=`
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
}`;function O1(e,t){let i={alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"},r=e.getContext("webgl2",i)||e.getContext("webgl",i);if(!r)return null;let a=new P1({...i,canvas:e,width:oi,height:Gi}),n=new I1(r,{vertex:n5,fragment:s5,cullFace:null,uniforms:{orbit:{value:[1,0,1,0]},pose:{value:pn},lighting:{value:pn}}});if(!r.getProgramParameter(n.program,r.LINK_STATUS))return null;let s=new Map;function o(l){s.get(l).geometry.remove(),s.delete(l)}return e.addEventListener("webglcontextlost",l=>{l.preventDefault(),t()},{once:!0}),(l,c,h=pn,p=pn)=>{if(r.isContextLost())return null;if(!s.has(l)){if(l.transient)for(let _ of s.keys())_.transient&&o(_);s.size>=24&&o(s.keys().next().value);let f=new L1(r,Cm(l));s.set(l,new k1(r,{geometry:f,program:n,frustumCulled:!1}))}return n.uniforms.orbit.value=c,n.uniforms.pose.value=h,n.uniforms.lighting.value=p,a.render({scene:s.get(l),sort:!1,frustumCull:!1,update:!1}),e}}var As=e=>Math.max(0,Math.min(255,e+.5))|0,o5=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function F1(e,t,i){return o5?4278190080|As(i)<<16|As(t)<<8|As(e):As(e)<<24|As(t)<<16|As(i)<<8|255}function l5(e,t,i,r){let[a,n,s]=i,[o,l,c,h]=t,p=a*l+s*o,f=a*o-s*l,_=n*c-p*h,m=n*h+p*c,x=Math.max(0,-f*.56+_*.74+m*.36),v=.53+.45*x+.16*Math.max(n,0),u=9*(1-x),b=u,d=u*1.48,[y,S,M]=e.rgb,w=e.material;if(r&&(!e.bone||e.bone[3]<3)){let[A,T,E,C]=r,L=w===et;y+=A*(L?255-y:.1*y+22)+T*(L?255-y:12-.4*y)+E*(L?147-y:-.34*y),S+=A*(L?244-S:17)+T*(L?87-S:3-.52*S)+E*(L?221-S:-.19*S),M+=A*(L?162-M:-.1*M)+T*(L?53-M:26-.28*M)+E*(L?242-M:37);let R=C*(L?.64:w===po?.2:.36);y+=R*(y+66),S+=R*(S+48),M+=R*(M+24)}if(w===et||w===po)return F1(y,S,M);if(w===Vl&&(v=.87+.2*x,u=b=d=0),w===z||w===ei){let A=Math.pow(Math.max(0,-f*.29+_*.39+m*.875),14);if(w===z)v*=1.12,u+=173*A,b+=117*A,d+=79*A;else{let T=A+.12*Math.max(0,1-m);u+=76*T,b+=161*T,d+=178*T}}if(e.bone){let A=Math.max(0,f*.83+_*.55+m*.03)*(1-Math.max(y,S,M)/255);u+=18*A,b+=23.5*A,d+=35*A}return F1(y*v+u,S*v+b,M*v+d)}function z1(e,t=.8){let i=e.width=Math.round(oi*t),r=e.height=Math.round(Gi*t),a=e.getContext("2d"),n=a.createImageData(i,r),s=new Uint32Array(n.data.buffer),o=new Float32Array(i*r);function l(h,p,f,_){let m=h[0],x=p[0],v=f[0],u=h[1],b=p[1],d=f[1],y=Math.max(0,Math.ceil(Math.min(m,x,v))),S=Math.min(i-1,Math.floor(Math.max(m,x,v))),M=Math.max(0,Math.ceil(Math.min(u,b,d))),w=Math.min(r-1,Math.floor(Math.max(u,b,d)));if(y>S||M>w)return;let A=(x-m)*(d-u)-(b-u)*(v-m);if(Math.abs(A)<.001)return;let T=(d-u)/A,E=(m-v)/A,C=(u-b)/A,L=(x-m)/A,R=p[2]-h[2],I=f[2]-h[2];for(let N=M;N<=w;N++){let P=(y-m)*T+(N-u)*E,O=(y-m)*C+(N-u)*L,k=N*i+y;for(let H=y;H<=S;H++,P+=T,O+=C,k++){if(P<-1e-5||O<-1e-5||P+O>1.00001)continue;let j=h[2]+P*R+O*I;j>=o[k]&&(o[k]=j,s[k]=_)}}}let c=[];return(h,p,f=pn,_=null)=>{let[m,x,v,u]=p;s.fill(0),o.fill(-1e5);for(let b of h.faces){let d=cs(b.normal,b.bone,f,!0);if(!b.double&&d[1]*u+(d[0]*x+d[2]*m)*v<-1e-4)continue;let y=l5(b,p,d,_);for(let S=0;S<b.vertices.length;S++){let[M,w,A]=cs(b.vertices[S],b.bone,f),T=M*x+A*m,E=c[S]||(c[S]=[0,0,0]);E[0]=(oi/2+(M*m-A*x)*fc)*t,E[1]=(pc-(w*v-T*u)*fc)*t,E[2]=w*u+T*v}for(let S=1;S<b.vertices.length-1;S++)l(c[0],c[S],c[S+1],y)}return a.putImageData(n,0,0),e}}var c5=new Set([...ql,...Eo,...Ao]);function wi(e,t="still",i=0,r="idle",a=""){return c5.has(e)?`<span class="piece-body ${t==="spin"?"portable":""}" aria-hidden="true" style="--still:url('./art/pieces/${e}.webp')">
    <canvas width="256" height="219" class="piece-mesh" data-piece="${e}" data-mode="${t}" data-side="${i}" data-pose="${r}"${a?' data-mark="'+a+'"':""}></canvas>
  </span>`:""}var gc=(e,t,i)=>Math.max(t,Math.min(e,i)),u5=e=>e==="sunstone"||e==="bloodstone",h5=new Set(ql);function d5(e,t,i){let r=Math.sin(t);return e==="cheer"?[r*.19,-1.95+r*.18,2.1+r*.3,0]:e==="signal"?[r*.2,-.17,2.21+r*.27,0]:e==="ready"?[r*.14,-.18,1.36+r*.15,0]:e==="quiet"?[-.42,0,0,0]:[i?.18*r:0,-.12,.14+(i?.036*r:0),0]}function H1(e,t){let i=uc(),r=[],a=0,n=null,s=0,o=!1,l=new Map,c=new WeakMap;function h(d){let{canvas:y,mode:S}=d,w=S==="spin"?640:S==="moment"?410:S==="token"?244:S==="seat"?190:138;return y.width!==w&&(y.width=w,y.height=Math.round(w*Gi/oi)),d}function p(d){let y=d.dataset.piece,S=d.dataset.mode,M=Number(d.dataset.side),w=h5.has(y),A=S==="spin",T=S==="seat",[E,C]=w?Om(y):[0,u5(y)?.22:.13],L=T?M*.44:w?E:M||(["lens","press","return"].includes(y)?-.37:.29),R={canvas:d,ctx:d.getContext("2d"),id:y,mode:S,key:"",free:A,human:w,isSeat:T,posture:d.dataset.pose,begin:i.read(),home:L,restPitch:C,yaw:L,goal:L,pitch:C,tilt:C,hover:0,over:!1,velocity:0,model:w?fs(y):h1(y)};return c.set(d,R),h(R)}function f(d,y,S){let{canvas:M,id:w,human:A,mode:T,posture:E,free:C,model:L,ctx:R}=d,I=d===n?.slot;if(!L||!M.isConnected)return!1;let N=!t.matches;C&&o&&!I&&N&&(d.goal-=S*.53),!I&&Math.abs(d.velocity)>.01&&(d.goal+=d.velocity*S,d.velocity*=Math.exp(-5*S));let P=I||!N?1:1-Math.exp(-15*S);d.yaw+=(d.goal+d.hover-d.yaw)*P,d.pitch+=(d.tilt-d.pitch)*P;let O=Math.abs(d.goal+d.hover-d.yaw)>.002||Math.abs(d.tilt-d.pitch)>.002||Math.abs(d.velocity)>.01||I,k=T==="moment"&&N,H=N&&(k||d.over||C||E==="signal"||E==="cheer"),j=H?y*.0033:0,$=gc((y-d.begin)/1480,0,1),ee=d.yaw+(k?Math.PI*2*(1-Math.pow(1-$,3)):0),se=mc(ee,d.pitch),ce=A?d5(d.over&&d.isSeat?"signal":E,j,C):[0,0,0,w==="shift"?-j*.62:0];d.hand&&(ce=l1(d.hand,ce,y,!N)),pr[w]&&(ce[0]*=.55,ce[1]*=.27,ce[2]*=.27);let X=[w,T,ee.toFixed(3),d.pitch.toFixed(3),...ce.map(q=>q.toFixed(2)),d.hand?.lighting[3].toFixed(3)].join("|");if(X===d.key)return O||!!d.hand?.move;d.key=X;let ne=!H&&!O&&!C&&!d.hand?.move,te=ne&&l.get(X),ae=te||e(L,se,ce,d.hand?.lighting);if(R.clearRect(0,0,M.width,M.height),R.drawImage(ae,0,0,M.width,M.height),!te&&pr[w]&&se[0]>.45)for(let q of L.glows){let[re,me]=Rs(q.at,se),F=M.width/oi,Fe=R.createRadialGradient(re*F,me*F,0,re*F,me*F,q.r*F*1.6),Be="#"+q.color.toString(16).padStart(6,"0");Fe.addColorStop(0,Be+"a6"),Fe.addColorStop(1,Be+"00"),R.save(),R.globalCompositeOperation="screen",R.fillStyle=Fe,R.fillRect(re*F-q.r*2*F,me*F-q.r*2*F,4*q.r*F,4*q.r*F),R.restore()}if(ne&&!te){let q=document.createElement("canvas");q.width=M.width,q.height=M.height,q.getContext("2d").drawImage(M,0,0),l.size>=52&&l.delete(l.keys().next().value),l.set(X,q)}return M.classList.remove("unavailable"),M.classList.add("sculpted"),O||!!d.hand?.move}function _(d){if(a=0,document.hidden||!r.length)return;let y=n||o?17:33;if(s&&d-s<y-1){a=requestAnimationFrame(_);return}let S=gc(s?(d-s)/1e3:.016,.001,.12),M=t.matches?i.read():i.advance(d),w=!1;s=d;for(let T of r)try{f(T,M,S)&&(w=!0)}catch{T.key="",T.canvas.classList.remove("sculpted"),T.canvas.classList.add("unavailable")}let A=r.some(T=>T.canvas.isConnected&&(T.human&&(T.free||T.over||T.posture==="signal"||T.posture==="cheer")||T.id==="shift"&&(T.free||T.over)||T.mode==="moment"&&M-T.begin<1520));!t.matches&&(w||o||n||A)?a=requestAnimationFrame(_):i.pause()}function m(){!a&&r.length&&!document.hidden&&(a=requestAnimationFrame(_))}function x(d,y=!1){i.focus(y),a&&cancelAnimationFrame(a),a=0;let S=Array.from(d.querySelectorAll("canvas[data-piece]")).filter(M=>M.getClientRects().length);r=S.map(M=>{let w=c.get(M)||p(M);return w.isSeat&&(w.posture=M.dataset.pose,w.hand=o1(w.hand,w.posture,M.dataset.mark,t.matches||document.hidden)),w}),n&&!S.includes(n.canvas)&&(n=null),(t.matches||!r.some(M=>M.free))&&(o=!1),s=0,r.length?_(performance.now()):i.pause()}function v(d=0){for(let y of r.filter(S=>S.free))y.velocity=0,d?y.goal+=d:(y.goal=y.home+Math.round((y.yaw-y.home)/(Math.PI*2))*Math.PI*2,y.tilt=y.restPitch);m()}function u(d){return o=d&&!t.matches&&r.some(y=>y.free),m(),o}document.addEventListener("pointerdown",d=>{if(!d.isPrimary||d.button!==0||n)return;let y=d.target.closest("canvas[data-piece]"),S=c.get(y);if(!S?.free)return;let M=Math.max(100,y.getBoundingClientRect().width);n={slot:S,canvas:y,pointer:d.pointerId,x:d.clientX,y:d.clientY,angle:S.yaw,pitch:S.pitch,width:M,time:performance.now(),last:d.clientX,moved:!1,speed:0},S.velocity=0,S.goal=S.yaw}),document.addEventListener("pointermove",d=>{let y=n;if(!y||d.pointerId!==y.pointer){if(t.matches||d.pointerType!=="mouse")return;let w=d.target.closest(".seat,.cast-seat,.avatar-option,.actions button");for(let A of r){if(A.free)continue;let T=w&&w.contains(A.canvas);!!T!==A.over&&(A.over=!!T,A.hover=T?.37:0,m())}return}let S=d.clientX-y.x;if(Math.abs(S)<4&&!y.moved)return;if(!y.moved){try{y.canvas.setPointerCapture(y.pointer)}catch{n=null;return}y.canvas.classList.add("held"),y.moved=!0}let M=performance.now();y.speed=(d.clientX-y.last)*5500/(y.width*Math.max(8,M-y.time)),y.last=d.clientX,y.time=M,y.slot.goal=y.angle-S*5.5/y.width,y.slot.tilt=gc(y.pitch+(d.clientY-y.y)*.8/y.width,-.14,.52),t.matches&&(s=0),m()},{passive:!0});function b(d){if(!n||d.pointerId!==n.pointer)return;let{slot:y,canvas:S,speed:M,moved:w}=n;n=null,S.classList.remove("held"),S.hasPointerCapture(d.pointerId)&&S.releasePointerCapture(d.pointerId),w&&d.type==="pointerup"&&!t.matches&&(y.velocity=gc(-M,-5,5)),m()}for(let d of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(d,b);return document.addEventListener("visibilitychange",()=>{document.hidden&&(a&&cancelAnimationFrame(a),a=s=0,i.pause(),n?.canvas.classList.remove("held"),n=null)}),{sync:x,auto:u,turn:v}}var f5='<span class="brand"><img alt="" width="43" height="43" src="./art/mark.svg">圆桌密令</span>',xc=e=>_n("sound",e?"speaker":"mute",e?"关闭音效":"开启音效",`aria-pressed="${e}"`),B1={avalon:"crown",undercover:"moon",cipher:"spy"};function V1(e,t){let i=t?"<small>"+(t.linked?"云存档":"我的名片")+"</small>":"";return Si(e.avatar)+"<span>"+Se(e.nickname)+i+"</span>"+oe("down",16)}function G1(e,t,i,r){let a=e.querySelector("main.lobby.theatre");if(!a||a.classList.contains("miniatures")!==i)return!1;let n=e.querySelector(".masthead .profile"),s=a.querySelector(".lobby-foot");if(!n||!s)return!1;let o=V1(t,r);n.dataset.identity!==o&&(n.innerHTML=o,n.dataset.identity=o);let l=s.querySelector(".resume-room"),c=r?.active;return c?(!l||!l.textContent.includes(c.code)||!l.textContent.includes(At[c.id]?.name))&&(l?.remove(),s.insertAdjacentHTML("afterbegin",gd(c))):l?.remove(),!0}function Ed(e,t){let i=e?"人物海报":"立体场景",r=ie("artMode",oe(e?"photo":"cube",18)+"<span>"+i+"</span>","art-mode",!1,'aria-label="切换到'+i+'" title="切换到'+i+'"');return`<section class="sheet hall-options"><h2 id="dialog-title">更多</h2>
    ${ie("history",oe("history",20)+"对局记录","secondary")}
    ${ie("models",oe("pawn",20)+"模型馆","secondary")}
    ${r}
    ${ie("sound",oe(t?"speaker":"mute",19)+(t?"关闭音效":"开启音效"),"secondary")}</section>`}function $1(e,t,i=!0,r=null,a=Mo()){return`<img class="hall-sky" alt="" aria-hidden="true" fetchpriority="high" data-sky="${a.id}" src="./art/night/${a.file}"><header class="masthead${r?" is-online":""}"><div class="bar"><div class="logo-line">${f5}${r?Q0():""}</div>
    <nav aria-label="桌游工具">
      ${ie("toolbox",oe("menu",20)+"更多","hall-more",!1,'aria-label="更多" title="对局记录、模型馆、外观与音效" aria-haspopup="dialog"')}
      ${ie("profile",V1(e,r),"profile",!1,'aria-label="编辑头像和昵称" title="编辑头像和昵称"')}
    </nav></div></header>
    <main class="lobby theatre ${i?"miniatures":"portraits"}">
      <div class="welcome"><span class="flourish"></span><h1>${a.title}</h1><span class="flourish"></span></div>
      <div class="posters">${Object.entries(At).map(([n,s])=>`
        <article class="poster ${n}">
          <button class="cover" type="button" data-act="choose" data-id="${n}" aria-label="选择${s.name}" aria-describedby="details-${n}">
            ${i?'<span class="vista"></span>'+sc(n):xn(n)}
            <span class="shade"></span><span class="foil"></span>${So()}
            <span class="genre">${oe(B1[n],17)}${s.type}</span>

            <span class="cover-text" id="details-${n}">
              <strong>${s.name}</strong>${nc(s)}
              <span class="open-label">开桌 ${oe("arrow",17)}</span>
            </span>
          </button>

        </article>`).join("")}
      </div>
      <div class="lobby-foot">${r?.active?gd(r.active):""}${ie("join",oe("ticket",21)+"输入房间号加入"+oe("arrow",18),"join-entry")}</div>
    </main>`}function vc(e,t,i,r){return`<label class="choice-row"><span><strong>${t}</strong><small>${i}</small></span>
    <input data-opt="${e}" type="checkbox" role="switch" ${r?"checked":""}></label>`}function Ad({id:e,count:t,options:i}){if(e==="avalon"){let r=t===10?4:t>=7?3:2,a=i.advanced&&r>2?r===4?"含莫德雷德和奥伯伦":"含莫德雷德":"经典阵容";return`好人 ${t-r} 人　邪恶 ${r} 人 <span>${a}</span>`}if(e==="undercover"){let r=t>=7&&i.double?2:1;return`平民 ${t-r} 人　卧底 ${r} 人 <span>${t>=7?"可选双卧底":"7 人起可选双卧底"}</span>`}return"每人 3 张底牌 <span>探长与主谋各 1 人</span>"}function Rd(e){let t=e?.gameType,i=e?.playerCount;if(!Object.hasOwn(At,t)||!Number.isInteger(i)||i<At[t].min||i>At[t].max)return null;let r=e.speechMode==="free"||e.speechMode==="ordered"?{speechMode:e.speechMode}:{};return t==="avalon"?{...r,gameType:t,playerCount:i,rolePreset:i>=7&&e.rolePreset==="advanced"?"advanced":"classic",hiddenVote:e.hiddenVote===!0,earlyAssassin:e.earlyAssassin===!0}:t==="undercover"?{...r,gameType:t,playerCount:i,undercoverCount:i>=7&&e.undercoverCount===2?2:1}:{...r,gameType:t,playerCount:i}}function W1(e){let t=Rd(e);if(!t)return null;let{gameType:i,playerCount:r}=t;return{id:i,count:r,options:{free:t.speechMode==="free",advanced:t.rolePreset==="advanced",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,double:t.undercoverCount===2},expanded:!1}}function j1(e){let t=e?At[e.id].name+" · "+e.count+" 人":"";return`<div class="sheet expired ${e?.id||""}">
    <div class="minor-heading">${oe("clock",16)} ${t||"重新入座"}</div>
    <h2 id="dialog-title">座位已失效</h2>
    <p>房间已关闭或座位已被替换。若朋友还在桌边，可以向房主确认最新房间号。</p>
    ${e?ie("restoreTable",oe("cards",19)+"沿用设置开新桌","primary"):""}
    ${ie("join",oe("ticket",19)+"输入房间号加入",e?"secondary":"primary")}
    ${ie("close","返回大厅","inline")}
  </div>`}function fa(e,t){let{id:i,count:r,options:a}=e,n=At[i],s=Array.from({length:n.max-n.min+1},(h,p)=>p+n.min),o={avalon:1,cipher:4}[i],l={avalon:"角色图鉴",cipher:"雾港装备 · 16"}[i],c=o==null?"":ie("browse",oe(o===4?"case":"pair",17)+l,"inline",!1,'data-i="'+o+'"');return`<div class="configuration ${i}">
    <div class="config-art ${i}">
      <div class="setting"><h2 id="dialog-title">${n.name}</h2>${nc(n)}</div>
      <div class="party-preview">${wo(i)}</div>
      ${ie("world",oe("expand",16)+"看棋盘","zoom-art",!1,'aria-label="放大场景" data-id="'+i+'"')}
    </div>
    <div class="config-main">
      <div class="between"><span class="minor-heading">${oe(B1[i])} ${i==="cipher"?"雾港对峙 · 独立玩法":"开桌准备"}</span>
        ${ie("rules",oe("book",16)+" 玩法","inline")}</div>
      <h3>${n.intro}</h3>
      <div class="roster">
        <div class="between"><strong>本桌人数 <small>含自己</small></strong>${c}</div>
        <div class="count-chooser" role="group" aria-label="选择人数">
          ${s.map(h=>ie("setCount",String(h),"",!1,`data-i="${h}" aria-label="${h} 人" aria-pressed="${h===r}"`)).join("")}
        </div>
        <small class="lineup" aria-live="polite">${Ad(e)}</small>
      </div>
      <div class="speech-options" role="group" aria-label="发言方式">
        ${ie("speechMode","线上 · 依次发言","",!1,'data-id="ordered" aria-pressed="'+!a.free+'"')}
        ${ie("speechMode","线下 · 自由发言","",!1,'data-id="free" aria-pressed="'+!!a.free+'"')}
      </div>
      ${i==="avalon"?`<details ${e.expanded?"open":""}><summary>进阶设置 ${oe("down",17)}</summary>
        ${r>=7?vc("advanced","进阶角色","7 人起加入莫德雷德，10 人再加入奥伯伦",a.advanced):""}
        ${vc("hiddenVote","隐藏投票","只显示票数，不公布个人选择",a.hiddenVote)}
        ${vc("earlyAssassin","提前刺杀","猜错梅林则好人立即获胜",a.earlyAssassin)}
        </details>`:i==="undercover"&&r>=7?vc("double","两名卧底","平民需找出两名卧底",a.double):""}

      <div class="config-buttons">
        ${ie("create",oe("people",19)+"和朋友开桌","primary")}
        ${ie("quick",oe("play",18)+"单人试玩","secondary")}
        <p class="note">试玩将自动加入 ${r-1} 位虚拟桌友</p>
        ${i==="cipher"?`<div class="guide-entry"><span>Good Cop Bad Cop 实体版</span>
          <div>${ie("manual",oe("people",16)+"实体桌助手","inline")}${ie("library",oe("book",15)+"16 张装备","inline")}</div></div>`:""}
      </div>
    </div></div>`}function Cd(e){return`<div class="pawn-preview">${wi(gi(e).model,"spin",-.28)}</div>
    <span class="pawn-name">${mr[e]} · 左右拖动可旋转</span>`}function Ld(e,t){return mr.map((i,r)=>gi(r).masked===t?ie("avatar",Si(r),"avatar-option",!1,`title="${i}" aria-label="${i}" aria-pressed="${r===e}" data-i="${r}"`):"").join("")}function q1(e,t=null){return`<form id="profile" class="sheet">
    <h2 id="dialog-title">你的桌边名片</h2>
    <div id="pawn-choice">${Cd(e.avatar)}</div>
    <div class="look-tabs" role="group" aria-label="头像系列">
      ${["动物","面具"].map((i,r)=>ie("avatarGroup",i,"look-tab",!1,'data-i="'+r+'" aria-pressed="'+(Number(gi(e.avatar).masked)===r)+'"')).join("")}
    </div>
    <div class="avatars" id="looks">${Ld(e.avatar,gi(e.avatar).masked)}</div>
    <label for="nickname">昵称</label>
    <input class="field" id="nickname" name="nickname" maxlength="10" autocomplete="nickname" placeholder="输入昵称" value="${Se(e.nickname)}" required>
    <button class="primary">保存名片</button>${t?e1(t.linked):""}</form>`}function _c(e,t,i=!1){return`<form id="join" class="sheet"><div class="minor-heading">${oe("ticket")} 好友邀请</div>
    <h2 id="dialog-title">加入房间</h2>

    <p class="note">${i?t?"收到好友邀请。确认昵称后就能入座。":"输入朋友分享的六位房间号。微信和网页都能加入。":"请向房主索取这个网页版的 6 位房间号。"}</p>
    <input id="room-number" name="code" required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" class="field code" placeholder="000000" aria-label="6 位房间号" autocomplete="off" value="${Se(t)}">
    <label for="nickname">我的昵称</label>
    <div class="identity-edit">${Si(e.avatar)}<input class="field" name="nickname" id="nickname" value="${Se(e.nickname)}" required maxlength="10"></div>
    <button class="primary" ${t.length===6?"":"disabled"}>加入房间 ${oe("arrow",18)}</button>
  </form>`}function X1(e){return`<div class="sheet"><h2 id="dialog-title">对局记录</h2><p class="note">仅保留本机最近 30 局的公开结果。</p>
    ${e.length?`<div class="history-list">${e.map(({id:t,at:i,score:r,count:a,winner:n,trace:s})=>`<div class="history-card ${t}">
       <span class="mini-art">${xn(t)}</span>
       <div><strong>${At[t].name}</strong><small>${Se(i)}　${Se(a)} 人</small></div>
       <div><strong>${Se(n)}</strong><small>${Se(r)}</small>
         ${Array.isArray(s)&&s.length?'<div class="history-trace" aria-label="历轮任务">'+s.slice(0,5).map(o=>o==="win"?'<i title="成功">'+oe("check",12)+"</i>":'<i class="lost" title="失败">'+oe("close",12)+"</i>").join("")+"</div>":""}
       </div></div>`).join("")}</div>`:`<div class="empty">${oe("history",39)}<p>还没有完成的对局</p>${ie("close","去选一局","secondary")}</div>`}
  </div>`}var Ri=Object.freeze({done:"发言完毕",end:"结束讨论",undo:"撤销确认",again:"再次点击可撤销选择",vote:"确认投票",revote:"重新投票",voted:"你已投票",free:"自由发言",ordered:"依次发言",turn:"轮到你发言",out:"你已出局"}),Id="说完请点「"+Ri.done+"」",yc=Object.freeze({sending:"正在提交选票",checking:"正在核对投票状态",retry:"未收到选票，请重新选择"});function bc(e){return!!e&&(typeof e.approved=="boolean"||!!e.players?.length||!!e.mode||!!e.early)}function Mc(e,t){let i=e?.room.game;return!!i&&i.phase==="vote"&&i.phaseId===t&&e.room.status==="playing"&&!!e.privateView&&e.privateView.alive!==!1&&!e.privateView.voted}var p5=e=>e==="speech"||e==="speaking"||e==="discussion";function Z1(e,t){let i=e?.room,r=t?.room,a=r?.game,n=a?.lastVote;if(i?.status!=="playing"||r?.status!=="settled"||a?.gameType!=="undercover"||i.game?.gameId!==a.gameId||!n?.eliminatedId||n.tied)return null;let s=r.players.findIndex(l=>l.id===n.eliminatedId);if(s<0||!["undercover","civilian"].includes(n.eliminatedAlignment))return null;let o=n.eliminatedAlignment==="undercover";return{title:o?"抓到卧底":"未抓到卧底",detail:s+1+" 号 "+r.players[s].nickname+" 出局",type:"result",finding:o?"caught":"miss",label:"查看结果"}}function Cs(e){let{room:t,privateView:i,me:r}=e,a=t.game;if(!a||!p5(a.phase)||!i)return null;let n=i.alive!==!1&&(!a.aliveIds||a.aliveIds.includes(r)),s=!!i.speechDone,o=t.settings.speechMode==="free"||!t.settings.speechMode&&a.phase==="speech",c=(a.aliveIds?.length??a.seats?.filter(f=>!f.out).length??t.players.length)-(a.spokenCount??a.speechDoneCount??0),h=n&&!s&&(o||a.currentSpeakerId===r),p="还差 "+c+" 人发言";return{can:h,free:o,progress:p,undo:n&&s&&t.settings.speechMode==="free",finish:n&&a.phase==="discussion"&&!!i.actions?.endTalk,detail:n?h?Id+" · "+p:s&&a.phase==="discussion"&&i.actions?.endTalk?"已确认 · "+p+"，结束将跳过其余发言":s?"已确认 · "+p:p:Ri.out+" · "+p}}var Y1={select:"正在组队",speech:"队伍讨论",vote:"投票中",mission:"执行中",vote_result:"投票结束"};function K1(e,t=0,i=""){let r=e.game;if(r?.gameType!=="avalon"||!Number.isInteger(t)||t<0||t>5)return null;let a=e.players.length,n=e.status==="playing"&&!r.winner,s=p=>e.players.findIndex(f=>f.id===p)+1,o=p=>(p||[]).map(s).filter(Boolean).map(f=>({n:f,name:e.players[f-1].nickname})),l=r.missionResults||[],c=l.filter(p=>p.success).length,h=[];for(let p=5;p>0;p--){if(t?t!==p:p>r.round)continue;let f=l.find(E=>E.round===p),_=n&&p===r.round&&!!Y1[r.phase]&&!f,m=(r.voteResults||[]).filter(E=>E.round===p),x=m.find(E=>E.approved),v=_&&["speech","vote","mission"].includes(r.phase),u=o(f?.teamIds||x?.teamIds||(v?r.selectedIds:[])),b=s(f?.captainId||x?.captainId||(_?r.captainId:null)),d=f?!!f.direct:!!(v&&r.forceNext),y=r.missionSizes[p-1],S=f?.threshold||(p===4&&a>=7?2:1),M=f?f.success?"won":"lost":_?"live":"future",w=f?f.success?"任务成功":"任务失败":_?Y1[r.phase]:n&&r.phase!=="assassination"?"尚未开始":"未执行",A="";_&&(r.phase==="select"&&(A=r.forceNext?"本次直接出发":"已否决 "+(r.rejectCount||0)+" / 3"),r.phase==="speech"&&(A="已发言 "+r.speechDoneCount+" / "+a),r.phase==="vote"&&(A="已投票 "+r.voteSubmittedCount+" / "+a),r.phase==="mission"&&(A="已出牌 "+r.missionSubmittedCount+" / "+y),r.phase==="vote_result"&&m.length&&(w=x?"提名通过":"提名未通过"));let T=m.map((E,C)=>{let L=p+"-"+(C+1),R=!e.settings.hiddenVote&&Array.isArray(E.choices)&&E.choices.length>0,I=P=>R?o(E.choices.filter(O=>O.approved===P).map(O=>O.playerId)):[],N=E.approve+E.reject;return{key:L,number:C+1,approved:E.approved,approve:E.approve,reject:E.reject,captain:s(E.captainId),width:N?Math.round(100*E.approve/N):0,team:E.approved&&u.length?[]:o(E.teamIds),visible:R,yes:I(!0),no:I(!1),open:R&&i===L}}).reverse();h.push({k:p,round:p,title:w,state:M,current:_,progress:A,team:u,captain:b,direct:d,required:y,threshold:S,rule:S===2?"两张失败牌才会失败":"一张失败牌即失败",teamLabel:v&&!x&&!d?"提名队员":"出发队员",missing:!!f&&!u.length,completed:!!f,failCards:f?.failCards??0,reports:T})}return{expedition:!0,round:t,items:h,won:c,lost:l.length-c,opened:i,heading:r.winner?"本局结束":r.phase==="assassination"?"终局 · 寻找梅林":""}}var Dd={select:"组队",speech:"讨论",discussion:"讨论",vote:"投票",vote_result:"投票结果",mission:"任务",mission_result:"任务结果",assassination:"终局",speaking:"描述",round_result:"揭晓",brief:"确认底牌",turn:"行动",aim:"调整指向",keep:"选择装备",disclose:"公开底牌",duel:"对峙",settlement:"终局"},Q1=(e,t)=>e.players.findIndex(i=>i.id===t)+1;function Ci(e,t){let i=Q1(e,t);return i?i+" 号 "+Se(e.players[i-1].nickname):"桌友"}var m5=(e,t)=>t.map(i=>Ci(e,i)).join("、");function eg(e,t=null){let i=e.game;if(!i||i.gameType!=="avalon")return"";let r=i.phase==="select"&&Array.isArray(t);if(!r&&!["speech","vote","vote_result","mission","mission_result"].includes(i.phase))return"";let a=r?t:i.selectedIds;if(!a.length&&!r)return"";let n=Array.from({length:i.required},(s,o)=>{let l=a[o],c=Q1(e,l);return c?`<span class="crew-seat" title="${Ci(e,l)}"><i>${c}</i><b>${Se(e.players[c-1].nickname)}</b></span>`:'<span class="slot-empty" aria-label="待选">'+oe("plus",14)+"</span>"});return`<div class="crew" aria-label="${r?"正在选择":"本轮队伍"}" data-slots="${i.required}">
    ${n.join("")}${r&&a.length?ie("clearTeam",oe("undo",15)+"重选","redo-pick",!1,'aria-label="重新选择队员"'):""}</div>`}function J1(e){let t=e.game;if(!t)return"已有 "+e.players.length+" 人入座";let i=(r,a,n)=>r+" "+a+" / "+n;switch(t.phase){case"select":return Ci(e,t.captainId)+" 选择 "+t.required+" 名队员";case"speech":case"discussion":return i("已发言",t.speechDoneCount,t.seats?.filter(r=>!r.out).length??e.players.length);case"vote":return i("已投票",t.voteSubmittedCount,t.aliveIds?.length||e.players.length);case"mission":return i("已出牌",t.missionSubmittedCount,t.required);case"speaking":return t.currentSpeakerId?Ci(e,t.currentSpeakerId)+" 发言中":i("已发言",t.spokenCount,t.aliveIds.length);case"assassination":return"等待刺客指出梅林";case"vote_result":return t.lastVote.approved?"提名通过":"提名未通过";case"mission_result":return t.lastMission.success?"远征成功":"远征失败";case"round_result":return t.lastVote.tied?"最高票并列":Ci(e,t.lastVote.eliminatedId)+" 出局";case"settlement":return Mi[t.winner]+"胜利";case"duel":return Ci(e,t.duel.from)+" 与 "+Ci(e,t.duel.to)+" 对峙";case"disclose":return"等待"+Ci(e,t.keeperId)+"选择公开牌";case"keep":return"等待"+Ci(e,t.keeperId)+"保留装备";case"turn":case"aim":return"轮到 "+Ci(e,t.actorId);default:return Dd[t.phase]||"正在进行"}}function wc(e,t=0){return e?.gameType!=="avalon"?"":`<div class="rounds" role="group" aria-label="远征记录">${e.missionSizes.map((i,r)=>{let a=e.missionResults[r],n=a?a.success?"sunstone":"bloodstone":"quest",s=!e.winner&&e.phase!=="assassination"&&e.round===r+1,o=a?a.success?"good":"bad":s?"current":"",l="第 "+(r+1)+" 轮 · "+i+" 人"+(a?a.success?" · 成功":" · 失败":s?" · 本轮":"");return ie("round",wi(n,"icon")+"<b>"+(a?oe(a.success?"check":"close",14):i)+"</b>","stamp "+o,!1,`data-i="${r+1}" title="${l}" aria-label="查看${l}"${t?' aria-pressed="'+(t===r+1)+'"':s?' aria-current="step"':""}`)}).join("")}</div>`}function Ud(e){if(!e)return"";let t=e.gameType==="cipher",i=`<span class="progress-title">第<b>${t?e.turn:e.round}</b>${t?"回合":"轮"}<em>${Dd[e.phase]||"揭晓"}</em></span>`,r=e.gameType==="avalon"?wc(e):`<div class="score">${t&&e.phase!=="brief"&&!e.duel?`<span>${e.direction===1?"顺":"逆"}时针 · 公池 ${e.supply} / ${e.capacity}</span>`:oe("people",16)+" 在场 "+(t?e.seats.filter(a=>!a.out).length:e.aliveIds.length)+" 人"}</div>`;return`<div class="timeline">${i}${r}</div>`}var Sc=(e,t,i="")=>`<div class="record ${i}"><b>${e}</b><p>${t}</p></div>`;function Pd(e,t){let i=e.map(r=>r.n+" 号 "+Se(r.name)).join("、");return`<div class="quest-people" aria-label="${t}　${i}">${e.map(r=>`<span title="${r.n} 号 ${Se(r.name)}"><i>${r.n}</i><b>${Se(r.name)}</b></span>`).join("")}</div>`}function g5(e){let t=`<span class="vote-count" aria-label="同意 ${e.approve}　反对 ${e.reject}"><span class="agree">同意 <b>${e.approve}</b></span><span class="oppose">反对 <b>${e.reject}</b></span></span>`,r=`<span class="totals">${`<span class="balance" aria-hidden="true"><i style="width:${e.width}%"></i></span>`}${t}</span>`,a=(n,s)=>s.length?`<div class="ballot-side"><small>${n}</small>${Pd(s,n)}</div>`:"";return`<section class="vote-line">
    <div class="report-heading"><strong>提名 ${e.number}</strong>${e.captain?`<small>${e.captain} 号队长</small>`:""}<span class="verdict ${e.approved?"agree":"oppose"}">${e.approved?"通过":"否决"}</span></div>
    ${e.team.length?Pd(e.team,"提名"):""}
    ${e.visible?`<details data-report="${e.key}"><summary>${r}<span class="fold-votes">票型 ${oe("down",13)}</span></summary>
    ${a("同意",e.yes)}${a("反对",e.no)}</details>`:`<div class="hidden-tally">${r}<small>隐藏投票</small></div>`}
  </section>`}function tg(e,t){let i=K1(e,t);if(!i)return"";let r=a=>a.team.length?`<div class="quest-team"><small>${a.teamLabel}</small>${Pd(a.team,"队员")}</div>`:a.missing?'<small class="roster-gap">这轮未留存出发名单</small>':"";return`<div class="sheet journal avalon quest-log">
    <div class="minor-heading">${oe("flag",16)} 阿瓦隆 · ${e.players.length} 人</div>
    <div class="quest-heading"><h2 id="dialog-title">远征记录</h2><div class="quest-score"><span class="agree">成功 <b>${i.won}</b></span><span class="oppose">失败 <b>${i.lost}</b></span></div></div>
    <div class="quest-nav">${ie("log","全部","all-rounds",!1,'aria-pressed="'+!t+'"')}${wc(e.game,t)}</div>
    ${!t&&i.heading?`<p class="end-caption">${i.heading}</p>`:""}
    ${i.items.map(a=>`<article class="quest-block ${a.state}">
      <div class="quest-title"><small>第 ${a.round} 轮</small><strong>${a.title}</strong>
        ${a.completed?`<span class="quest-fails">失败牌 <b>${a.failCards}</b> 张</span>`:`<small class="quest-live">${a.progress}</small>`}</div>
      <div class="quest-rule">${a.captain?a.captain+" 号队长 · ":""}${a.required} 人 · ${a.rule}${a.direct?" · 直接出发":""}</div>
      ${r(a)}${a.reports.map(g5).join("")}
    </article>`).join("")}
    ${ie("close",e.game.winner?"回到结算":"回到桌面","secondary")}
  </div>`}function v5(e){let t=e.game;if(!t)return Sc("等待开桌",J1(e),"live");let i=t.gameType,r=e.status==="settled"?"本局结束":(i==="cipher"?"第 "+t.turn+" 回合":"第 "+t.round+" 轮")+" · "+Dd[t.phase],a=i==="avalon"&&t.selectedIds.length&&["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?"<br>队员　"+m5(e,t.selectedIds):"";return Sc(r,J1(e)+a,"live")}function Tc({room:e},t){return t?tg(e,t):""}function Ec({room:e}){let t=e.game,i=e.settings.gameType,r=[];return t?.gameType==="avalon"?tg(e,0):(t?.gameType==="cipher"?t.events.forEach(a=>r.push(Sc("第 "+a.turn+" 回合",Se(a.text)))):t&&t.voteResults.forEach(a=>r.push(Sc(`第 ${a.round} 轮${a.ballot>1?" · 重投":""} · ${a.tied?"平票重投":Ci(e,a.eliminatedId)+" 出局"+(a.eliminatedAlignment?" · "+Mi[a.eliminatedAlignment]:"")}`,a.tally.map(n=>Ci(e,n.playerId)+"　"+n.count+" 票").join("<br>")))),`<div class="sheet journal ${i}"><h2 id="dialog-title">本局记录</h2><p>${At[i].name} · ${e.players.length} 人在座</p>
    ${v5(e)}${r.reverse().join("")}${ie("close",t?.winner?"回到结算":"回到桌面","secondary")}</div>`)}var x5={9:[[50,13.5],[71,18],[90.5,40],[84,70],[62,86],[38,86],[16,70],[9.5,40],[29,18]],10:[[50,13.5],[71,18],[90.5,35],[90.5,65],[71,82],[50,86.5],[29,82],[9.5,65],[9.5,35],[29,18]]},_5={7:[[50,14],[75,18],[90,51],[67,84],[33,84],[10,51],[25,18]],8:[[50,14],[72,17],[90.5,50],[72,83],[50,86],[28,83],[9.5,50],[28,17]]};function Nd(e,t,i=!1){let r=i?_5[t]:x5[t];if(r)return r[e];let a=2*Math.PI*e/t;return[50+41*Math.sin(a),50-(i?37:38)*Math.cos(a)]}var bn={chief:"探长",boss:"主谋",loyal:"忠诚",crooked:"变节"},Vr="ABC",y5={chief:"你是忠警首领。让同伴信任你，一起找出主谋。",boss:"你是黑警首领。隐藏身份，找出对面的探长。",officer:"保护探长。查出主谋，让主谋出局。",insider:"保护主谋。找出探长，让探长出局。"};function Ac(e,t="spin"){return Eo.indexOf(e)<0?"":`<span aria-hidden="true" class="prop-art">${wi(e,t)}</span>`}function kd(e,t=""){return`<span class="actor actor-avalon" data-art="${e.key}"><img class="figure" draggable="false" alt="${Se(t)}" src="${e.painting}"></span>`}function Fd(e){return`<span class="court-seal" aria-hidden="true">
    <img class="personal-seal" draggable="false" alt="" src="${e.seal}">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" focusable="false">
      <path d="M-7-48a48.5 48.5 0 0 0-41 41m0 14a48.5 48.5 0 0 0 41 41m14 0a48.5 48.5 0 0 0 41-41m0-14a48.5 48.5 0 0 0-41-41"/>
      <path fill="currentColor" stroke="none" d="M0-59l3 10-3 6-3-6zM0 59l3-10-3-6-3 6zM-55 0l6-2 4 2-4 2zM55 0l-6-2-4 2 4 2z"/>
    </svg>
  </span>`}function Ls(e,t,i=0){if(e==="avalon"){let a=$l[t.role];return a?`<span class="print" aria-hidden="true">${kd(a)}</span>
      <span class="crest-light" aria-hidden="true">${Fd(a)}</span>`:""}if(e==="cipher"&&t.roleKey==="double")return'<span class="actor two-faces" aria-hidden="true">'+Ls("cipher",{roleKey:"chief"})+Ls("cipher",{roleKey:"boss"})+"</span>";if(e!=="cipher")return"";let r=Hr[t.roleKey]?.[0]??0;return`<span class="actor actor-${e}" aria-hidden="true" style="--x:${r%4*100/3}%;--y:${Math.floor(r/4)*100}%"></span>`}function ig(e){return'<span class="actor mask-art" aria-hidden="true" style="--x:'+e%4*100/3+"%;--y:"+Math.floor(e/4)*100+'%"></span>'}function Mn(e,t,i=!1){return`<span class="file-chip ${e||"unknown"}"><b>${Vr[t]}</b><span>${bn[e]||"未公开"}</span>${e?"<small>"+(i?"明牌":"暗牌")+"</small>":""}</span>`}function Rc(e){return e==="avalon"?"我的身份":e==="undercover"?"我的暗号":"我的档案"}var b5={avalon:["日蚀王庭","圆桌已经集结，你的誓言只属于自己。"],undercover:["假面之夜","记住你的暗号，别让其他人看到。"],cipher:["雾港警署","翻开档案，确认你真正效忠的一方。"]};function M5(e,t,i="reveal"){return`<div class="sheet secret ${t}">
    <div class="minor-heading">${oe("lock",15)} 仅你可见</div>
    <button type="button" data-act="${i}" class="sealed card-back" aria-label="轻触卡背翻开">
      <span class="foil"></span>${So()}<span class="token">${oe({avalon:"shield",undercover:"mask",cipher:"spy"}[t],44)}</span>
      <span class="back-setting">${b5[t][0]}</span>
      <strong id="dialog-title">${e}</strong>
      <small>请避开他人视线</small>
      <span class="back-crown" aria-hidden="true">${oe("star",14)}${oe("star",22)}${oe("star",14)}</span>
    </button>
    ${ie(i,oe("eye",18)+"翻开查看","primary")}
    <small class="peek-hint">回桌后长按「${e}」速览，松手即藏。</small>
  </div>`}function S5(e,t,i){let r=e.room.game.seats.find(s=>s.id===e.me),a=!!e.privateView.actions.lock;return`<div class="file-row">${[...t].map((s,o)=>{let l=e.privateView.files[Number(s)],c=r.face[Number(s)],h=Mn(l,o,c);return a?ie("sortFile",h,i===o?"lifting":"",!1,`aria-label="交换 ${Vr[o]} ${bn[l]}" data-i="${o}" aria-pressed="${i===o}"`):h}).join("")}</div>
    ${a?"<small>"+(i==null?"可点两张牌互换位置，确认后锁定。":"再点一张牌，与 "+Vr[i]+" 交换。")+"</small>":""}`}function ar(e,t,i="012",r=null){let{room:a,privateView:n}=e,s=a.settings.gameType,o=a.game;if(!t)return M5(Rc(s),s);let l=a.players.findIndex(u=>u.id===e.me);if(s==="undercover")return`<div class="sheet secret faceup undercover word-card">
    <div class="code-window">
      <span class="confidential">${oe("lock",14)}仅你可见</span>
      <span class="code-label">你的暗号</span>
      <h2 id="dialog-title" class="code-word">${Se(n.word)}</h2>
      <span class="code-rule" aria-hidden="true"></span>
    </div>
    <div class="role-copy"><p>描述一个特征，别直接说出暗号。</p><small>你也可能是卧底。</small></div>
    ${ie("close",oe("lock",18)+"收起，回到桌面","primary")}
  </div>`;let c=s==="avalon",h=s==="cipher",p=n.role,f=c?n.alignment+"阵营":Mi[n.alignment]+"阵营",_="";c?_=`<p class="calling">${Se(n.summary)}</p><div class="knowledge">
      <b>${Se(n.knowledgeTitle)}</b>
      ${n.knowledgePlayers.length?`<div class="knows">${n.knowledgePlayers.map(u=>`<span><em>${u.seatNumber}</em> ${Se(u.nickname)}</span>`).join("")}</div>`:""}
      <small>${Se(n.caveat)}</small></div>`:_=`<p>${y5[n.roleKey]||""}</p>${S5(e,i,r)}
      ${n.hand.length?`<div class="gear-line">${Ac(n.hand[0].id,"icon")}<span><b>${Se(n.hand[0].title)}</b> · ${Se(n.hand[0].effect)}</span></div>`:""}`;let m=n.canAssassinate&&a.settings.earlyAssassin&&["select","speech","vote"].includes(o.phase),x=h&&n.actions.lock,v=c?n.alignment==="邪恶":h&&n.alignment==="crooked";return`<div class="sheet secret faceup ${s} ${v?"enemy":""}">
    <div class="role-window">
      ${Od(s,n,l)}
      <div class="role-overlay" aria-hidden="true"></div><span class="foil"></span>${So()}
      <span class="confidential" title="离开窗口或 30 秒无操作时自动收起">${oe("lock",14)}仅你可见</span>
      <div class="role-live"><span class="affiliation">${f}</span><h2 id="dialog-title">${Se(p)}</h2></div>
    </div>
    <div class="role-copy">${_}</div>
    ${ie(x?"lock":"close",oe("lock",18)+(x?"确认底牌，入场":"收起，回到桌面"),"primary")}
    ${m?ie("early","提前刺杀","danger"):""}
  </div>`}function Od(e,t,i){let r=Zh(e,t,i),a=Ls(e,t,i);return r?`${e==="avalon"?a:`<div class="print">${a}</div>`}
    <div class="figure-display">${wi(r,"spin",-.32)}</div>
    <div class="face-controls">
      ${ie("togglePrint",oe("photo",15)+"<span>原画</span>","print-toggle",!1,'aria-label="查看原画" aria-pressed="false"')}</div>`:a}function rg(e,t,i,r){let a=e==="undercover"?gi(r).model:Zh(e,t,i);return`<span class="final-portrait ${e}">${a?wi(a,"token",-.19):Ls(e,t,i)}</span>`}var Cc={inspect:"调查",draw:"领装备",take:"拿枪牌",aim:"确认指向",fire:"发起对峙",showFile:"公开底牌",gear:"使用装备",withdraw:"撤回",pass:"不干预",vouch:"为他担保",keep:"保留装备"},Lc=(e,t)=>Se(e.room.players.find(i=>i.id===t)?.nickname||"桌友"),Va=(e,t)=>e.room.players.findIndex(i=>i.id===t)+1,ma=(e,t)=>Va(e,t)+" 号 · "+Lc(e,t),pa=(e,t,i="secondary",r="")=>{let a={inspect:"lens",draw:"chest",take:"mark",fire:"mark",vouch:"witness"}[e];return ie("move",(a?wi(a,"icon"):r?oe(r,17):"")+(t||Cc[e]),i,!1,'data-command="'+e+'"')},$i=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),ag=e=>`<div class="ack">${oe("check",16)}${e}</div>`,w5=e=>Math.max(0,Math.ceil((e.until-Date.now())/1e3)),mA=Object.fromEntries(Ss.map(e=>[e.id,e.title]));function T5(e,t,i){if(i.actions.gear)return"使用装备";let r=i.hand[0]?.id;if(r==="coffee"){if(e.nextId)return"已有下一位行动者";if(t===e.actorId)return"等其他人行动时使用"}return r==="taser"?e.actorId!==t?"限自己的行动阶段":e.seats.find(a=>a.id===t)?.markId?"已有枪牌，不能接手":"暂无可接手的枪牌":r==="bag"&&e.phase==="turn"?"需要两位其他在场玩家和一件装备":"暂无合适时机或目标"}function ng(e,t){let{room:i,privateView:r,me:a}=e,n=i.game,s=r.actions,o=t.mode&&s[t.mode];if(!r.alive)return $i("你已出局","留在桌边旁观，阵营获胜时你也能赢。");if(o&&o.some(f=>f.targetId)){let f={bag:"先点装备持有人，再选接收人。",taser:"先选一位持枪牌的玩家，再选新指向。",serum:"点选一人，由该玩家自行选牌公开。",polygraph:"选一位互查对象。结果只记入双方的私人笔记。"},_={inspect:"点选一名玩家，再私下查看一张暗牌。",take:o.some(m=>m.own!=null)?"点选一名玩家，再选自己的底牌公开。":"底牌已全部公开，点选一名玩家。",aim:"点选新目标，确认前保持原指向。",gear:f[r.hand[0]?.id]||r.hand[0]?.effect};return $i(t.mode==="gear"?r.hand[0].title:t.mode==="take"?"枪牌要指向谁？":t.mode==="aim"?"改指哪一位？":Cc[t.mode]+" · 点选玩家",_[t.mode],ie("cancelMove","取消选择","secondary"),"select-agent")}if(n.phase==="brief")return s.lock?$i("确认你的秘密身份","每人三张底牌，只有你能看到自己的完整档案。",ie("private","查看档案","primary")):$i("等待其他人入场","向桌友隐藏你的身份，开局后不要展示自己的屏幕。",ag("已就绪"));let l=n.seats.find(f=>f.id===a);if(n.phase==="duel"){let f=n.duel,_=ma(e,f.to);if(s.withdraw)return $i("与"+_+"对峙","全员表态或时间到立即结算。此前可以撤回。",pa("withdraw"));if(!s.pass)return $i("等待对峙结果","所有人表态或时间到，立即结算。",ag("已表态"));let m=s.gear?ie("equipment","用装备","secondary"):"",x=s.vouch?"亮一张暗牌可以救下对方。每人仅能担保一次。":s.gear?"你有可以介入的装备，可先查看再决定。":f.to===a&&!l.protected?"可向桌友求援。全员表态或时间到立即结算。":"如果没有人干预，目标将亮出全部底牌。";return $i(f.to===a?"你正被指认":"是否保护"+_+"？",x,pa("pass")+m+(s.vouch?pa("vouch","替人担保","primary"):""))}if(n.phase==="disclose")return s.showFile?$i("吐真剂 · 轮到你亮牌","自行选择一张暗牌，确认后全桌可见。",pa("showFile","选择公开的牌","primary","eye")):$i("等待"+ma(e,n.keeperId)+"亮牌","选牌公开后，继续当前回合。");if(n.phase==="keep")return s.keep?$i("两件装备只留一件","选好之前，其他行动暂时暂停。",ie("equipment","选择保留","primary")):$i("等待"+Lc(e,n.keeperId)+"挑选装备","每人只能保留一件。");if(n.phase==="aim")return s.aim?$i("要更换指向吗？","当前指向 "+ma(e,l.markId),pa("aim","更换目标")+ie("sameAim","保持指向","primary")):$i("等待"+Lc(e,n.actorId)+"确认指向","确认后轮到下一位。");if(n.actorId!==a)return $i(ma(e,n.actorId)+" 行动中",l.markId?"你正指向 "+Va(e,l.markId)+" 号。":"等待对方行动，可查看档案或装备。");let c=(s.inspect?pa("inspect",null,"primary"):"")+(s.draw?pa("draw"):"")+(s.take?pa("take"):"")+(s.fire?pa("fire","对峙 "+Va(e,l.markId)+" 号","danger"):""),h=mn(n,a).filter(f=>f.incoming),p=n.borrowed?"已用电击器，本回合不能发起对峙。":h.length?h.map(f=>f.from).join("、")+" 号正指向你。":l.markId?"你正指向 "+Va(e,l.markId)+" 号，调查或领装备后可以改指。":n.supply?"选一项行动。调查结果仅你可见。":"枪牌已领完，可以调查或领装备。";return $i("轮到你行动",p,c+(s.discuss?ie("discuss","讨论","secondary"):""))}function sg(e,t){if(e.phase==="duel"){let i=e.duel;return`<span>${i.passed.length} / ${e.seats.filter(r=>!r.out).length-1} 已表态</span><strong class="versus">${Va(t,i.from)}号 <em>对峙</em> ${Va(t,i.to)}号</strong>
      <span class="timer" data-until="${i.until}">${t.privateView?.remainingMs==null?w5(i):Math.ceil(t.privateView.remainingMs/1e3)} 秒</span>`}return e.phase==="brief"?`<span>档案确认</span><strong>${e.seats.filter(i=>i.locked).length} / ${e.seats.length}</strong><span>等待入场</span>`:`<span>${e.direction===1?"顺时针":"逆时针"} · 枪牌</span>
    <div class="pool">${Array.from({length:e.capacity},(i,r)=>`<i class="${r<e.supply?"available":""}">${oe("focus",17)}</i>`).join("")}</div>
    <span aria-label="公池剩余 ${e.supply} 枚，共 ${e.capacity} 枚">${e.supply} / ${e.capacity}</span>`}function og(e,t,i){let r=t.seats.find(c=>c.id===e.id);if(r.out)return{out:!0,tag:"出局"};let a=(t.keeperId||t.actorId)===e.id,n=t.phase==="brief"?r.locked?"已就绪":"":t.duel?.to===e.id?"被指认":a?t.phase==="keep"?"选装备":t.phase==="disclose"?"选明牌":"行动中":t.nextId===e.id?"下一位":r.wounded?"受伤":"",s=mn(t,i.me),o=s.find(c=>c.from===Va(i,e.id)),l=s.filter(c=>c.to===Va(i,e.id));return{active:a,tag:n,mark:o?.to||0,incoming:l.map(c=>c.from),wounded:r.wounded,threatened:t.duel?.to===e.id}}function lg(e,t){let i=e.seats.find(a=>a.id===t),r={chief:"探",boss:"主",loyal:"忠",crooked:"变"};return`<span class="strips" aria-label="公开底牌">${i.face.map((a,n)=>`<i class="${a||""}" title="${Vr[n]} ${bn[a]||"未公开"}">${r[a]||Vr[n]}</i>`).join("")}</span>`}function cg(e,t){let i=mn(e,t);if(!i.length)return"";let r=i.map((a,n)=>`<span class="route-pair${n===0?" focus-route":""}${a.live?" showdown":a.mine?" own":a.incoming?" incoming":""}" aria-label="${a.label}"><b>${a.from}</b><i>→</i><b>${a.to}</b></span>`).join("");return`<div class="marker-ledger" role="group" aria-label="枪牌指向"><strong>${e.duel?"对峙中":"枪牌指向"}</strong>${r}</div>`}var E5=(e,t)=>e.privateView.actions[t]||[],zd=(e,t,i,r,a,n=!1)=>ie(e,r,"slot-option"+(a?" chosen":""),n,`data-key="${t}" data-i="${i}" aria-pressed="${a}"`),A5=(e,t,i)=>`<p class="pick-title">${t[0]?.item==="veil"?"选一张自己的普通明牌":"选一张自己的暗牌"}</p><div class="file-row">${e.privateView.files.map((r,a)=>zd("pickFile","own",a,Mn(r,a,!!e.room.game.seats.find(n=>n.id===e.me).face[a]),i===a,!t.some(n=>n.own===a))).join("")}</div>`,R5={showFile:"吐真剂生效，请选择一张自己的暗牌公开。",inspect:"查验结果仅你可见，自动存进私人笔记。",draw:"如手中已有装备，抽完后必须二选一。",take:"此时只建立指向。下次轮到你时才能发起对峙。",fire:"其他人可以在 24 秒内表态。你可以在结算前撤回。",vouch:"消耗本局唯一的担保机会，保护对方并结束本次对峙。",aim:"确认后本回合结束。",withdraw:"回收枪牌，结束本次对峙。"};function Ic(e,t){let{mode:i,player:r,slot:a,own:n}=t,s=i==="gear",o=E5(e,i).filter(A=>!A.targetId||A.targetId===r),l=e.room.players[t.recipient]?.id,c=o.find(A=>(A.slot==null||A.slot===a)&&(A.own==null||A.own===n)&&(!A.recipientId||A.recipientId===l)),h=e.room.players.flatMap((A,T)=>o.some(E=>E.recipientId===A.id)?[{i:T,n:T+1,name:A.nickname}]:[]),p=o[0]?.item==="taser"?"接手后指向谁？":"转交给谁？",f=h.length?`<p class="pick-title">${p}</p>
    <div class="recipient-row">${h.map(A=>zd("pickFile","recipient",A.i,"<b>"+A.n+"</b> <span>"+Se(A.name)+"</span>",t.recipient===A.i)).join("")}</div>`:"",_=r&&e.room.game.seats.find(A=>A.id===r),m=o.some(A=>A.own!=null),x=o.some(A=>A.slot!=null),v=m&&["vouch","draw","take","showFile"].includes(i),u=Jm(e.room.game,e.me,i,r),b=u?`<div class="proposed-target"><small>${u.caption} · 确认后生效</small><strong>${u.from} 号　→　${u.to} 号</strong><span>${Lc(e,r)}</span></div>`:_?`<div class="suspect-line">${Si(e.room.players.find(A=>A.id===r).avatar)}<span>${ma(e,r)}</span></div>`:"",d=s?e.privateView.hand[0].effect:R5[i]||"",y=s?e.privateView.hand[0].title:Cc[i],S=x?`<p class="pick-title">点选对方一张暗牌</p>
    <div class="file-row">${_.face.map((A,T)=>{let E=e.privateView.notes.find(R=>R.targetId===r&&R.slot===T),C=E?E.value:A,L=`<span class="file-chip ${C||"unknown"}"><b>${Vr[T]}</b><span>${bn[C]||"未查验"}</span>
        <small>${A?"公开":E?"你查过":"暗牌"}</small></span>`;return zd("pickFile","slot",T,L,T===a,!o.some(R=>R.slot===T))}).join("")}</div>`:"",M=v?"确认后全桌将看见"+(n==null?"你选的底牌":" "+Vr[n]+"「"+bn[e.privateView.files[n]]+"」")+"。":"";return{html:`<div class="sheet action-sheet cipher">
    <div class="minor-heading">${oe("lock",15)} 仅你可见</div>
    <h2 id="dialog-title">${y}</h2>${s&&!x&&!m&&!h.length?'<div class="confirm-gear">'+Ac(e.privateView.hand[0].id)+"</div>":""}<p>${d}</p>${b}${f}${S}
    ${m?A5(e,o,n):""}
    ${M?`<p class="alert-cost">${oe("eye",17)} <span data-cost>${M}</span></p>`:""}
    ${ie("commit",u?u.confirm:"确认"+(s?"使用":Cc[i]),i==="fire"?"danger":"primary",!c)}
    ${ie("cancelMove","取消","secondary")}</div>`,ready:c,plan:u,message:M,recipients:h,routeTitle:p}}function Co(e,t=!1){let i=e.privateView,r=!!i.actions.keep,a=r?"二选一，未保留的装备放回牌库底。":"装备不占一次常规行动。用完即交回牌库。";return`<div class="sheet gear-sheet cipher">
    <div class="minor-heading">${oe("case",16)} 仅你可见</div>
    <h2 id="dialog-title">${r?"选择保留一件":"我的装备"}</h2>
    <p>${i.hand.length?a:"手中没有装备。轮到你时，可以选择领装备。"}</p>
    <div class="kit-list ${r?"two":""}">${i.hand.map((n,s)=>`<div class="${t&&s===i.hand.length-1?"just-drawn":""}">
      ${r?`<span class="kit-label">${s?e.room.game.received?"新收到":"新抽到":"原有"}</span>`:""}
      ${Ac(n.id)}<h3>${Se(n.title)}</h3><small>${Se(n.when)}</small><p>${Se(n.effect)}</p>
      ${r?ie("keep","保留"+n.title,"primary",!1,`data-id="${n.id}"`):ie("move",T5(e.room.game,e.me,i),"primary",!i.actions.gear,'data-command="gear"')}
    </div>`).join("")}</div></div>`}function ug(e,t){let r=(e.room.game.seats.find(n=>n.id===t)?.face||[]).map((n,s)=>n||e.privateView.notes.find(o=>o.targetId===t&&o.slot===s)?.value),a=Yl(r);return a==="blocked"?"三张已核对 · 确认黑警阵营":a==="clear"?"三张已核对 · 未发现黑警":"线索不足，暂不能确认阵营"}function Pc(e){return`<div class="sheet cipher"><div class="minor-heading">${oe("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">查验笔记</h2>
    <p>只保留仍有效的线索。换牌、改签、重排或公开后，旧线索会移除。</p>
    ${e.privateView.notes.map((t,i,r)=>`<div class="record note-row"><div><b>${ma(e,t.targetId)}</b>
      ${r.findIndex(a=>a.targetId===t.targetId)===i?"<small>"+ug(e,t.targetId)+"</small>":""}
      <small>第 ${t.turn} 回合 · ${Vr[t.slot]} 位</small></div>
      <strong class="label-${t.value}">${bn[t.value]}</strong></div>`).join("")||"<p>还没有线索。选「调查」后，点一位玩家。</p>"}
    ${ie("close","收好笔记","secondary")}</div>`}function hg(e,t){return`<div class="sheet cipher find"><div class="minor-heading">${oe("lock",16)} 已记入私人笔记</div>
    <h2 id="dialog-title">查验结果</h2><p>${ma(e,t.targetId)} 的 ${Vr[t.slot]} 位</p>
    <div class="evidence-card slot-${t.slot}">${Mn(t.value,t.slot)}<i class="scan-line" aria-hidden="true"></i></div>
    <p>${ug(e,t.targetId)}。请勿展示屏幕。</p>
    ${ie("close","收起情报","primary")}</div>`}function dg(e,t){let i=e.room.game.seats.find(a=>a.id===t),r=e.privateView.actions.inspect?.some(a=>a.targetId===t);return`<div class="sheet cipher">
    <div class="guest-object suspect">${wi(gi(e.room.players.find(a=>a.id===t).avatar).model,"spin",-.29)}</div>
    <h2 id="dialog-title">${ma(e,t)}</h2>
    <p>${i.out?"已出局":i.wounded?"首领受伤":"在场"}　·　${i.markId?"枪牌指向 "+ma(e,g.duel?.from===i.id?g.duel.to:i.markId):"没有枪牌"}</p>
    <div class="file-row">${i.face.map((a,n)=>Mn(a,n,!!a)).join("")}</div>
    <p>${i.vouched?"已经替人担保":"尚未担保"}　·　${i.protected?"已被担保过":"未被担保"}</p>
    ${r?ie("checkSeat","调查该玩家","primary",!1,'data-id="'+t+'"'):ie("close","回到桌边","secondary")}</div>`}function fg(){return`<div class="sheet cipher">
    <div class="minor-heading">${oe("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">继续选择装备</h2>
    <p>你有两件装备待取舍。避开他人视线，再打开装备箱。</p>
    ${ie("equipment",oe("case",18)+"挑选装备","primary")}
  </div>`}var C5=(e,t)=>Se(e.players.find(i=>i.id===t)?.nickname||"桌友"),L5=(e,t)=>t.map(i=>Ci(e,i)).join("、"),nr=(e,t,i="primary",r=!1)=>{let a={success:"sunstone",sabotage:"bloodstone",approve:"approve",reject:"reject",team:"quest",vote:"ballot"}[e];return ie(e,(a?wi(a,"icon"):"")+t,i,r)},ui=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),Hd=e=>`<div class="ack">${oe("check",17)} ${e}</div>`;function I5(e,t){let{room:i}=e,r=i.game,a=t.free?Ri.free:t.can?Ri.turn:Ci(i,r.currentSpeakerId)+" 发言",n=(t.finish?ie("endTalk",oe("people",16)+Ri.end,"secondary end-talk",!1,'title="结束全桌讨论，回到你的行动"'):"")+(t.can?nr("speak",Ri.done):t.undo?nr("undoSpeech",Ri.undo,"secondary"):"");return ui(a,t.detail,n,"discussion")}var P5=e=>nr("target","确认刺杀","danger",!e),ga=e=>e.room.players.find(t=>t.id===e.me);function D5({room:e,privateView:t,me:i},r){let a=e.game,n=o=>Ci(e,o),s=r.players;if(r.early||a.phase==="assassination")return t.canAssassinate?ui("谁是梅林？",s[0]?"已选 "+n(s[0])+" · "+Ri.again:"点选一位玩家。猜错则好人立即获胜。",(r.early?nr("cancelEarly","取消","secondary"):"")+P5(s.length),"target"):ui("刺客正在寻找梅林","等待刺杀结果，猜错则好人获胜。");switch(a.phase){case"select":return i===a.captainId?ui("选出 "+a.required+" 名远征队员",s.length?Ri.again:a.forceNext?"本次无需投票，发言后直接出发":"你是队长，也可以选自己。",nr("team","确认队伍","primary",s.length!==a.required),"team"):ui("队长正在选人",n(a.captainId)+" 要选出 "+a.required+" 名队员");case"vote":{if(t.voted)return ui("等待其他人投票","已投票 "+a.voteSubmittedCount+" / "+e.players.length,Hd(Ri.voted));let o=typeof r.approved=="boolean",l=(c,h)=>ie(c?"approve":"reject",(r.approved===c?oe("check",15):"")+h,"secondary ballot-option"+(r.approved===c?" marked":""),!1,'aria-pressed="'+(r.approved===c)+'"');return ui("同意这支队伍吗？",o?Ri.again:r.ballot==="retry"?yc.retry:(e.settings.hiddenVote?"匿名投票":"结束后公开票型")+"，"+(Math.floor(e.players.length/2)+1)+" 票同意即通过。",l(!1,"反对")+l(!0,"同意")+ie("submitVote",Ri.vote,"primary",!o),"team-ballot")}case"vote_result":return ui(a.lastVote.approved?"提名通过":"提名未通过",`${a.lastVote.approve} 票同意 · ${a.lastVote.reject} 票反对`,"","result");case"mission":{let o=a.threshold===2?"本轮需要两张失败牌才失败。":"一张失败牌即可使任务失败。";return a.selectedIds.includes(i)?ui(t.missionSubmitted?"任务执行中":"秘密选择任务牌",o+"不公开出牌人。",t.missionSubmitted?Hd("已提交任务牌"):(t.canFailMission?nr("sabotage","失败","danger"):"")+nr("success","成功")):ui("等待任务队员","你不在队伍中。"+o)}case"mission_result":return ui(a.lastMission.success?"任务成功":"任务失败",`失败牌 ${a.lastMission.failCards} 张 · 已成功 ${a.successCount} 次`,"","result")}return ui("正在入席","等待开局")}function U5({room:e,privateView:t,me:i},r){let a=e.game;if(a.phase==="vote"){if(!t.alive)return ui("等待在场玩家投票","你已出局，本轮仅可旁观。");if(t.voted)return ui("等待其他人投票","已投票 "+a.voteSubmittedCount+" / "+a.aliveIds.length,Hd(Ri.voted));let s=r.players[0];return ui(a.ballot>1?"平票重投":"投给谁？",s?"已选 "+Ci(e,s)+" · "+Ri.again:r.ballot==="retry"?yc.retry:a.ballot>1?"只能投给 "+a.eligibleVoteIds.filter(o=>o!==i).map(o=>e.players.findIndex(l=>l.id===o)+1).sort((o,l)=>o-l).join("、")+" 号":"点选一名在场玩家，不能投给自己。",nr("vote",a.ballot>1?Ri.revote:Ri.vote,"primary",!s),"vote")}let n=a.lastVote;return n.tied?ui("最高票并列",L5(e,n.tiedIds)+" 进入重投","","result"):{...ui(n.eliminatedAlignment==="undercover"?"抓到卧底":"未抓到卧底",C5(e,n.eliminatedId)+" 出局，继续下一轮。","","result"),finding:n.eliminatedAlignment==="undercover"?"caught":"miss"}}function N5(e,t,i){let{room:r,me:a}=e,n=r.game,s=!n,o=s?r.capacity:r.players.length,l=n&&r.settings.gameType==="cipher",c=Array.from({length:o},(h,p)=>{let[f,_]=Nd(p,o,l),m=`style="left:${f}%;top:${_}%"`,x=r.players[p];if(!x)return ie("invite",'<span class="seat-face">'+(p+1)+"</span>空位","seat vacant",!1,m+' aria-label="'+(p+1)+' 号空位，邀请朋友"');let v=l?og(x,n,e):null,u=x.id===a,b=v?.out||n?.aliveIds&&!n.aliveIds.includes(x.id),d=b&&!l?Mi[n?.eliminated?.find($=>$.playerId===x.id)?.alignment]:"",y=x.id===n?.currentSpeakerId,S=x.id===n?.captainId&&n.phase!=="assassination",M=["vote","team","target"].includes(i.type),w=M&&t.players.includes(x.id),A=l&&t.mode&&e.privateView.actions[t.mode]?.some($=>$.targetId===x.id),T=n?.selectedIds?.includes(x.id)&&n.phase!=="select"&&!t.early&&n.phase!=="assassination",E=n?.phase==="vote"&&n.ballot>1&&n.eligibleVoteIds?.includes(x.id),C=i.type==="team"&&!w&&t.players.length>=n.required,L=l?!t.mode||A:i.type==="team"||i.type==="vote"&&!u&&n.eligibleVoteIds.includes(x.id)||i.type==="target"&&!u,R=l?v.tag:s?x.isHost?"房主":x.ready?"已准备":"未准备":b?d||"已出局":S?"队长":y?"发言中":E?"候选":"",I=!s&&!l&&!M&&!L,N=l?(v.mark?" · 指向"+v.mark+"号":"")+(v.incoming?.length?" · 被"+v.incoming.join("、")+"号指向":""):"",P=p+1+"号 "+Se(x.nickname)+N+(u?"（我）":"")+(R?" · "+R:"")+(d?" · 已出局":"")+(T?" · 队员":""),O=s&&ga(e).isHost&&x.bot,k='<i data-piece="'+gi(x.avatar).model+'"></i>',H=`<span class="seat-status">
        ${R?`<span class="seat-tag">${R}</span>`:""}
        ${w||T?'<span class="seat-mark" aria-hidden="true">'+oe(w?"check":"people",14)+"</span>":""}
        ${v?.wounded&&R!=="受伤"?'<span class="wound" aria-label="受伤">伤</span>':""}
        ${O?'<span class="remove-mark">'+oe("close",14)+"</span>":""}
      </span>
      <span class="seat-face">${k}</span>
      ${l?lg(n,x.id):""}
      <span class="seat-caption"><span class="seat-number" aria-hidden="true">${p+1}</span><b>${Se(x.nickname)}</b>${u?"<em>我</em>":""}</span>`,j=`seat ${v?.mark?"holder":""} ${L&&M?"selectable":""} ${v?.active?"acting":""} ${v?.incoming?.length?"has-incoming":""} ${v?.threatened?"threatened":""} ${A?"eligible":""} ${w||T?"picked":""} ${b?"out":""} ${y?"speaking":""} ${u?"mine":""} ${E?"candidate":""}`;return L||O||I?ie(O?"removeBot":I?"guestInfo":"seat",H,j,C,m+` data-id="${x.id}"${M?' aria-pressed="'+w+'"':""} aria-label="${O?"移除":I?"查看棋子 ":l&&!t.mode?"查看":w?"取消选择":C?"队员已选满，":"选择"}${P}"`):`<div class="${j}" ${m} title="${P}${x.bot?" · 虚拟桌友":""}">${H}</div>`});return`<div class="scene-keys" data-board="${r.settings.gameType}" aria-label="玩家座位">${c.join("")}</div>`}function k5(e){let{room:t}=e,i=ga(e),a=(t.settings.undercoverCount===2?7:At[t.settings.gameType].min)-t.players.length,n=t.players.filter(s=>!s.ready).length;return i.isHost?ui(a>0?"还差 "+a+" 人可以开局":n?"还差 "+n+" 人准备":"全员就绪",t.settings.undercoverCount===2&&a>0?"双卧底至少需要 7 人。可以添加虚拟桌友。":t.players.some(s=>s.bot)?"点带 × 的名牌移除虚拟桌友。":"分享房间号，或添加虚拟桌友。",(t.players.length<t.capacity?nr("addBot",oe("plus",17)+"虚拟桌友","secondary"):"")+nr("start","开始对局","primary",a>0||!!n)):ui("等待房主开局",i.ready?"你已准备好，可以和桌友聊聊天。":"准备好后请点下方按钮。",nr("ready",i.ready?"取消准备":"准备",i.ready?"secondary":"primary"))}function Lo(e,t){if(e.room.status==="waiting")return k5(e);if(e.room.game?.phase==="vote"&&!e.privateView?.voted&&["sending","checking"].includes(t.ballot)){let r=e.room.game;return ui(yc[t.ballot],"已投票 "+r.voteSubmittedCount+" / "+(r.aliveIds?.length||e.room.players.length),"","submitting")}let i=Cs(e);return i?I5(e,i):{avalon:D5,undercover:U5,cipher:ng}[e.room.settings.gameType](e,t)}function pg(e,t,i=null){if(i)return`<section class="stage final-moment">
    ${Ud(e.room.game)}<div class="board-inner"></div>
    <div class="directive reveal"><div class="instruction" aria-live="polite"><h2 class="finding ${i.finding}">${i.title}</h2>
    <p>${Se(i.detail)} · ${Dc(e).winner}</p></div>
    <div class="actions">${ie("results",i.label,"primary")}</div></div>
  </section>`;if(e.room.status==="settled")return z5(e);let{room:r}=e,a=r.game,n=r.settings.gameType,s=!a,o=Lo(e,t),l=`<div class="invite"><small>${r.settings.speechMode==="free"?"自由发言":r.settings.speechMode==="ordered"?"依次发言":"房间号"}</small>${ie("copy",e.code+oe("copy",18),"room-code",!1,'aria-label="复制房间号 '+e.code+'"')}${ie("invite","邀请","invite-friends")}</div>`,c=r.players.find(_=>_.disconnected&&!_.bot&&_.id!==e.me&&(ga(e).isHost||_.isHost)),h=c?ie("replacePrompt",Se(c.nickname)+" 已离线 · "+(s?"移出座位":"交给虚拟桌友")+oe("right",14),"absent",!1,'data-id="'+c.id+'"'):"",p=n==="cipher"&&a?.events?.at(-1),f=n==="cipher"&&a?cg(a,e.me):"";return`<section class="stage ${a?"":"waiting"} ${a?.phase==="duel"?"showdown":""} ${o.buttons&&!o.buttons.startsWith("<div")?"new-turn":""}">
    ${h}
    ${a?Ud(a):l}${a?.duel?'<div class="scene-clock">'+sg(a,e)+"</div>":""}${a?.duel?'<div class="deadline-line" aria-hidden="true"></div>':""}
    <div class="board-inner">${N5(e,t,o)}</div>
    ${f||(p?`<button class="radio-log" data-act="log">${oe("history",15)} <span>${Se(p.text)}</span> ${oe("right",14)}</button>`:"")}
    <div class="directive ${o.type==="result"?"reveal":""}">
      <div class="instruction" aria-live="polite"><h2${o.finding?' class="finding '+o.finding+'"':""}>${o.title}</h2>${t.early?"":eg(r,o.type==="team"?t.players:null)}<p>${o.detail}</p></div>
      <div class="actions">${o.buttons||'<div class="pending"><i></i><i></i><i></i></div>'}</div>
    </div>
  </section>`}function mg(e,t){let i=e.room.settings.gameType,r=At[i],a=(n,s,o)=>ie(n,oe(s,18)+"<span>"+o+"</span>","tool labeled",!1,'aria-label="'+o+'" title="'+o+'"');return`<div class="parlor scene-room ${i}">
    <div class="world-stage" aria-hidden="true"></div>
    <header class="table-bar"><div>${_n("exit","back","离开房间")}<h1>${r.name}</h1>
      <span class="table-id">${ie("copy",oe("ticket",17)+e.code,"inline",!1,'title="复制房间号"')}</span></div>
      <nav>${ie("camera",oe("cube",18),"tool scene-camera",!1,'aria-label="固定视角" title="固定视角" aria-pressed="false"')}${xc(t)}${i==="cipher"&&e.room.status==="playing"?a("notes","dossier","查验笔记"):""}${a("rules","book","玩法说明")}${a("log","history","本局记录")}${ie("discussion",oe("chat"),"tool mobile-chat",!1,'aria-label="查看讨论"')}</nav>
    </header>
    <main class="table-layout">
      <div class="play-surface"><div class="scenery" aria-hidden="true"></div><div id="game-area"></div></div>
      <aside class="sidebar">
        <div id="personal"></div>
        <button class="chat-shade" data-act="dismiss-chat" tabindex="-1" aria-label="回到牌桌"></button>
        <section class="conversation" aria-label="同桌讨论" tabindex="-1"><header><strong>${oe("chat",18)} 同桌讨论</strong><small id="roster"></small>${_n("dismiss-chat","close","收起讨论")}</header>
          <button class="chat-context" type="button" data-act="dismiss-chat" hidden></button>
          <div id="messages" tabindex="0" role="log" aria-label="桌友消息"></div>
          <form id="talk"><input name="message" maxlength="100" placeholder="说点什么…" autocomplete="off" aria-label="讨论消息">
          <button aria-label="发送消息">${oe("send",18)}</button></form>
        </section>
        <button class="chat-preview" data-act="discussion"></button>
      </aside>
    </main>
  </div>`}function gg(e,t){let i=e.room.players.find(r=>r.id===t.playerId);return i?`<div class="message">${Si(i.avatar)}<div><small><em>${e.room.players.indexOf(i)+1}</em> ${Se(i.nickname)}${i.id===e.me?" · 我":i.bot?" · 虚拟桌友":""}</small><p>${Se(t.text)}</p></div></div>`:""}function Dc(e){let t=e.room.game,i=t.gameType==="avalon"?t.missionResults.map(r=>r.success?"win":"loss"):[];return{winner:Mi[t.winner]+"胜利",trace:i,score:t.gameType==="avalon"?`任务 ${t.successCount} 成 ${t.failCount} 败`:t.gameType==="cipher"?`共 ${t.turn} 回合`:`共 ${t.round} 轮`}}function F5(e){return e.wordReveal?(e.lastVote?.eliminatedAlignment==="undercover"?"抓到卧底 · ":e.lastVote?.eliminatedAlignment==="civilian"?"未抓到卧底 · ":"")+"平民词「"+e.wordReveal.civilianWord+"」　卧底词「"+e.wordReveal.undercoverWord+"」":e.gameType!=="avalon"?e.winReason:e.failCount>=3?"三次远征失败，邪恶阵营获胜。":e.assassinationEarly?e.winner==="evil"?"刺客提前认出梅林，邪恶阵营获胜。":"刺客提前出手猜错了人，好人阵营获胜。":e.successCount>=3?e.winner==="evil"?"三次远征成功，刺客最终认出梅林，邪恶阵营翻盘。":"三次远征成功，刺客没能认出梅林。":e.winReason}function O5(e){if(!ga(e).isHost)return"<small>等待房主开始下一局</small>";let t=e.room.players.length,i=e.room.settings.gameType,r=Object.entries(At).filter(([s])=>s!==i).map(([,s])=>s);if(r.some(s=>t>=s.min&&t<=s.max))return ie("switch",oe("shuffle",16)+"换个游戏","inline");let a=Math.min(...r.map(s=>s.min)),n=Math.max(...r.map(s=>s.max));return'<small class="switch-limit">'+(t<a?"其他游戏至少需要 "+a+" 人。":"其他游戏最多支持 "+n+" 人。")+"可返回大厅调整人数。</small>"}function z5(e){let t=e.room.game,{winner:i,score:r}=Dc(e),a=t.roleReveals.find(o=>o.playerId===e.me),n=a?(a.alignment===t.winner?"你赢了":"本局落败")+" · "+(a.role||Mi[a.alignment]):"",s=F5(t);return`<section class="finish">
    <div class="laurels">
      ${sc(t.gameType)}
      <div class="verdict"><span class="genre">${r}</span><h2>${i}</h2><span class="personal">${Se(n)}</span></div>
    </div>
    <div class="epilogue"><p>${Se(s)}</p></div>
    ${wc(t)}
    <small class="cast-tip">${t.gameType==="undercover"?"点玩家":"点角色"}查看回顾 ${oe("right",14)}</small>
    <div class="cast" data-total="${t.roleReveals.length}">${t.roleReveals.map((o,l)=>{let c=e.room.players.find(f=>f.id===o.playerId),h=o.alignment===t.winner?'<i class="medal" aria-label="获胜">'+oe("crown",14)+"</i>":"",p=c.id===e.me?"我":Se(c.nickname);return ie("curtain",rg(t.gameType,o,l,c.avatar)+h+"<b>"+p+"</b><small>"+Se(o.role||Mi[o.alignment])+"</small>","cast-seat "+(o.alignment===t.winner?"won":"")+(c.id===e.me?" human":""),!1,`data-i="${l}" style="--rank:${l}" aria-label="查看${l+1}号 ${Se(c.nickname)} ${Se(o.role||Mi[o.alignment])} ${h?"获胜 ":""}的个人回顾"`)}).join("")}</div>
    <div class="actions">${nr("home","返回大厅","secondary")}${ga(e).isHost?nr("rematch",oe("replay",17)+"再来一局"):""}</div>
    ${O5(e)}
  </section>`}function vg(e,t){let i=e.room.game,r=e.room.players.findIndex(o=>o.id===t);if(r<0||!i||e.room.status!=="playing")return"";let a=e.room.players[r],n=[];if(e.room.settings.gameType==="avalon")i.captainId===t&&n.push("本轮队长"),i.selectedIds?.includes(t)&&n.push("本轮队员");else if(i.currentSpeakerId===t&&n.push("发言中"),i.aliveIds&&!i.aliveIds.includes(t)){let o=i.eliminated?.find(l=>l.playerId===t);n.push(o?"第 "+o.round+" 轮出局 · "+Mi[o.alignment]:"已出局")}n.length||n.push("在场");let s=e.messages.filter(o=>o.playerId===t).at(-1);return`<div class="sheet public-guest ${e.room.settings.gameType}">
    <div class="minor-heading">${oe("people",15)} 公开棋子 · ${r+1} 号</div>
    <div class="guest-object">${wi(gi(a.avatar).model,"spin",-.33)}</div>
    <h2 id="dialog-title">${Se(a.nickname)}</h2>
    <p>${n.join(" · ")}${a.bot?" · 虚拟桌友":""}</p>
    ${s?`<blockquote>“${Se(s.text)}”</blockquote>`:""}
    ${ie("close","回到桌面","secondary")}</div>`}var pt,Is=!0,va="lobby",Sn,xg=!1,yg={lobby:[293.66,440,587.33],avalon:[196,293.66,392,493.88,587.33],undercover:[220,329.63,440,523.25,659.26],cipher:[164.81,246.94,329.63,392,493.88]},_g={select:[1,2],open:[0,1,2],phase:[1,3],duel:[2,0,2,0],done:[0,1,2,3,4],send:[3],cancel:[2,0],crest:[1,3,4],dim:[1,0],rescue:[4,2,3]};function Ga(e,t,i,r,a,n="sine",s=.009){let o=pt.createOscillator(),l=pt.createGain();o.type=n,o.frequency.setValueAtTime(e,t),l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(r,t+s),l.gain.exponentialRampToValueAtTime(1e-5,t+i),o.connect(l).connect(a),o.start(t),o.stop(t+i+.05)}var Uc;function H5(e){if(!pt||!["open","select","duel","done","rescue","crest","dim"].includes(e))return;if(!Uc){Uc=pt.createBuffer(1,Math.ceil(pt.sampleRate*.32),pt.sampleRate);let o=Uc.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}let t=e==="open",i=pt.createBufferSource(),r=pt.createBiquadFilter(),a=pt.createGain(),n=pt.currentTime;i.buffer=Uc,r.type="bandpass",r.Q.value=.84,r.frequency.setValueAtTime(t?730:1680,n),r.frequency.exponentialRampToValueAtTime(t?4200:320,n+(t?.14:.06)),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(t?.035:.018,n+(t?.055:.006)),a.gain.exponentialRampToValueAtTime(1e-4,n+(t?.25:.115)),i.connect(r).connect(a).connect(pt.destination),i.start(n),i.stop(n+.31);let s=e==="dim"?.79:e==="duel"?.65:1;Ga(340*s,n+.025,.12,.014,pt.destination,"triangle",.002),Ga(207*s,n+.05,.16,.019,pt.destination,"sine",.002)}function Bd(){if(!Sn)return;let{bus:e,room:t,loop:i,clock:r}=Sn;Sn=null,clearInterval(r);let a=pt.currentTime;e.gain.cancelScheduledValues(a),e.gain.setTargetAtTime(1e-5,a,.055),t.stop(a+.24),i.stop(a+.24),setTimeout(()=>e.disconnect(),500)}function B5(){if(!pt||Is||document.hidden||Sn||va==="lobby")return;let e=pt.createGain(),t=pt.currentTime;e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.6,t+1),e.connect(pt.destination);let i=yg[va],r=pt.createBuffer(1,2*pt.sampleRate,pt.sampleRate),a=r.getChannelData(0),n=0;for(let p=0;p<a.length;p++)n=.985*n+.015*(Math.random()*2-1),a[p]=(va==="cipher"?n+.13*(Math.random()-.5):n)*.085;let s=pt.createBufferSource();s.buffer=r,s.loop=!0,s.connect(e),s.start();let o=pt.createOscillator(),l=pt.createGain();o.frequency.value=i[0]/2,l.gain.value=.011,o.connect(l).connect(e),o.start();let c=0;function h(){let p=pt.currentTime,f=i[[0,1,3,1,2,4][c++%6]];Ga(f,p,5,.013,e,"sine",1),Ga(f*1.5,p+.18,4,.008,e,"sine",.6),va==="undercover"&&Ga(f*2,p+1.1,2.8,.009,e,"sine",.18)}h(),Sn={room:s,loop:o,bus:e,clock:setInterval(h,4800)}}function Nc(){if(!(Is||document.hidden))try{if(!pt&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;pt||=new AudioContext,pt.state==="suspended"&&pt.resume().catch(()=>{}),B5()}catch{}}function Vd(e){Is=!e,xg||(xg=!0,document.addEventListener("visibilitychange",()=>{document.hidden?(Bd(),pt?.suspend().catch(()=>{})):pt&&Nc()}),document.addEventListener("pointerdown",()=>{(!pt||pt.state==="suspended")&&Nc()},{passive:!0})),Is&&(Bd(),pt?.suspend().catch(()=>{}))}function Io(e){va!==e&&Bd(),va=e,document.body.dataset.world=e,pt&&Nc()}function bg(){if(!pt||Is||document.hidden||va!=="cipher"||!Sn)return;let e=pt.currentTime;for(let t of[48,63,81,104])Ga(t,e+Math.random()*.09,1.46,.043,Sn.bus,"sine",.09)}function It(e="select"){if(Is||document.hidden||(Nc(),!pt))return;let t=yg[va],i=pt.currentTime;H5(e);for(let[r,a]of(_g[e]||_g.select).entries()){let n=t[a%t.length]*(e==="duel"?.5:1.4),s=i+r*(e==="done"?.105:.063);Ga(n,s,.58,.035,pt.destination,va==="avalon"?"triangle":"sine"),Ga(n*2,s,.23,.006,pt.destination)}}function Mg(e){let t=e.getContext("2d"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=cc(),a,n=[],s=0,o=0;function l(){e.width=innerWidth,e.height=innerHeight,a=Array.from({length:Math.min(80,Math.ceil(innerWidth/17))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,t:Math.random()*8,v:Math.random()+.3})),p()}function c(f){if(s=0,document.hidden||i.matches||(s=requestAnimationFrame(c),o&&f-o<(n.length?24:40)))return;let _=Math.min(o?(f-o)/1e3:.016,.12),m=r.advance(f);o=f,t.clearRect(0,0,innerWidth,innerHeight);let x=document.body.dataset.world,v=x==="cipher";t.fillStyle=x==="undercover"?"#93ffef":x==="avalon"?"#ffbb55":"#ffda87";for(let u of a){if(v){if(u.y+=_*200*u.v,u.y>innerHeight&&(u.y-=innerHeight),u.y>=.54*innerHeight)continue;t.globalAlpha=(.07+.05*u.v)*Cr(Math.min(u.y,.54*innerHeight-u.y),30),t.fillRect(u.x,u.y,.8,8*u.v);continue}u.y-=_*u.v*(x==="avalon"?15:8),u.x+=_*Math.sin(m*6e-4+u.t)*7,u.y<0&&(u.y+=innerHeight),t.globalAlpha=(.21+.18*Math.sin(u.t+m*.001*u.v))*Cr(Math.min(u.y,innerHeight-u.y),27),t.fillRect(u.x,u.y,1.3*u.v,(x==="avalon"?2.2:1.3)*u.v)}n=n.filter(u=>u.life>0);for(let u of n)u.x+=u.vx*_,u.y+=u.vy*_,u.vy+=250*_,u.life-=_,t.globalAlpha=Math.max(0,u.life),t.fillStyle=u.color,t.fillRect(u.x,u.y,u.r,u.r)}function h(){document.hidden||i.matches||s||(s=requestAnimationFrame(c))}function p(){cancelAnimationFrame(s),s=o=0,r.pause(),n=[],t.clearRect(0,0,innerWidth,innerHeight),h()}return document.addEventListener("pointerdown",h,{passive:!0}),document.addEventListener("keydown",h),window.addEventListener("focus",h),window.addEventListener("resize",l),document.addEventListener("visibilitychange",p),i.addEventListener?.("change",p),l(),(f,_,m=16)=>{if(!(document.hidden||i.matches)){h(),n.length>144&&(n=n.slice(-144));for(let x=0;x<m;x++){let v=Math.random()*2*Math.PI,u=(30+Math.random()*110)*(m>30?2:1);n.push({x:f,y:_,vx:Math.cos(v)*u,vy:Math.sin(v)*u-80,life:.5+Math.random()*.45,r:1+Math.random()*2.5,color:["#ffe7a6","#d7f4dc","#eba759"][x%3]})}}}}var Gd=[["勒索信","Blackmail","换牌","选自己以外的两名在场玩家，各取一张底牌对调，保留原有的明暗状态。重新判断阵营，集齐两张首领牌者立即独赢。"],["咖啡","Coffee","顺序","在别人的回合使用。该回合结束后由你接手，再从你这里按当前方向继续。"],["除颤器","Defibrillator","救援","让已经出局的普通角色重返桌面。首领出局时对局已结束。"],["证物袋","Evidence Bag","转交","选一张别人手中的装备，交给另一位桌友，不能交给自己。超出上限时由接收人先弃到上限，不能先用一张来免弃。"],["闪光弹","Flashbang","洗牌","选一位玩家，由这位玩家混排自己的三张底牌并重新摆放。旧位置的查验笔记不再可靠。"],["警犬组","K-9 Unit","对峙","让一个持有枪牌的席位交回该标记。"],["金属探测器","Metal Detector","调查","按顺序分别调查每个持有枪牌的席位，各查一张暗牌。"],["栽赃证据","Planted Evidence","变节","指定一人，也可以选自己。此人所有普通底牌的阵营反向解读，持续至终局，首领牌不变。"],["测谎仪","Polygraph","调查","你先逐张私查对方的全部暗牌，然后对方同样查看你的全部暗牌。"],["审查报告","Report Audit","公开","每个还有暗牌的玩家各自选一张公开。此牌见于第一、二版。"],["禁制令","Restraining Order","对峙","有人开枪时使用。持枪者必须改指另一名合法目标，并继续执行开枪行动。只剩两人时无法改指。"],["烟雾弹","Smoke Grenade","顺序","反转之后的轮转方向。"],["监控摄像机","Surveillance Camera","调查","有人完成调查时立即使用，公开刚被查过的那张底牌。"],["电击器","Taser","对峙","限自己回合且没有枪牌时。把别人的枪牌移到自己面前，本回合不能用它结算。"],["吐真剂","Truth Serum","公开","指定一位玩家，由那位玩家自己选一张暗牌公开。"],["窃听器","Wiretap","调查","选两名不同玩家，各自查验一张暗牌，结果只有你知道。"]],wg=[["逸马 · 2016 中文玩法","https://gameurlife.pixnet.net/blog/posts/10326772276"],["2Plus · 中文版配件","https://2plus.com.tw/product/q096-good-cop-bad-cop/"],["发行方 · 逐牌检索","https://pullthepingames.com/CardSearch?Game=GoodCopBadCop"],["设计者 · 版本差异","https://forum.boardgamearena.com/viewtopic.php?p=145544"]];function Tg(e){return"https://pullthepingames.com/CardSearch/ComponentDetails?id=GoodCopBadCop_"+e.replace(/[^A-Za-z0-9]/g,"")}var $d={"Report Audit":"第三、四版基础套牌没有这张装备。","Surveillance Camera":"第四版变为持续回查。这里按早期版本，只公开这一次调查的牌。","Truth Serum":"第四版改为由出牌者挑选具体牌位。早期版由被指定的玩家选牌。"},V5=["勒索 交換 換牌","咖啡 順序 插隊","心臟除顫器 心脏除颤器 復活 复活","證物袋 移交 轉交","閃光彈 混洗","警犬 警犬隊 警犬組 收槍","金屬探測器 調查","栽贓證據 倒戈 變節","測謊儀 調查","審查報告 審核報告 公開","禁制令 轉向","煙霧彈 反轉 換方向","監視器 監控攝像機 监视器 監控鏡頭 攝影機 监控摄像头 調查 公開","電擊器 電擊槍 轉移","吐真劑 自白劑 自白剂 公開","竊聽器 調查"],Sg=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·-]/g,"");function Eg(e){let t=Sg(e);return Gd.filter((i,r)=>Sg([...i,V5[r]].join(" ")).includes(t))}function Wd(e){return{turn:1,actor:0,direction:1,coffee:null,count:e,players:Array.from({length:e},(t,i)=>({name:i+1+" 号",status:"active",to:null,up:[!1,!1,!1]}))}}var kc=e=>Math.ceil(e.count/2)-e.players.filter(t=>t.to!==null).length,sr=e=>e?.status!=="out";function Rg(e,t,i,r){let a=JSON.parse(JSON.stringify(e)),n=a.players[i];if(!n)return e;let s=Number(r);switch(t){case"name":if(!String(r).trim())return e;n.name=Array.from(String(r).trim()).slice(0,10).join("");break;case"face":if(![0,1,2].includes(s))return e;n.up[s]=!n.up[s];break;case"to":if(s===-1)n.to=null;else if(sr(n)&&a.players[s]&&sr(a.players[s])&&s!==i&&(kc(a)>0||n.to!==null))n.to=s;else return e;break;case"state":if(!["out","hurt","active"].includes(r))return e;n.status=r,sr(n)&&!sr(a.players[a.actor])&&(a.actor=i),sr(n)||(a.coffee===i&&(a.coffee=null),n.to=null,a.players.forEach(o=>{o.to===i&&(o.to=null)}),a.actor===i&&(a.actor=Ag(a),a.coffee=null));break;case"reverse":a.direction*=-1;break;case"coffee":if(!sr(n)||i===a.actor)return e;a.coffee=a.coffee===i?null:i;break;case"give":if(!sr(n))return e;a.actor=i,a.coffee=null;break;case"next":a.actor=Ag(a),a.coffee=null,a.turn++;break;default:return e}return a}function Ag(e){if(e.coffee!=null&&sr(e.players[e.coffee]))return e.coffee;for(let t=1;t<=e.count;t++){let i=(e.actor+e.direction*t+e.count)%e.count;if(sr(e.players[i]))return i}return e.actor}function jd(e,t){let i=e.players[e.actor];return`<div class="parlor cipher manual">
    <header class="table-bar"><div>${_n("exitManual","back","返回开桌")}<h1>无间风云</h1><span class="physical-tag">实体桌</span></div>
      <nav>${ie("library",oe("book",17)+"装备速查","inline")}</nav></header>
    <main class="surface-cloth">
      <div class="manual-info"><strong>第 ${e.turn} 回合</strong><span>枪牌余 ${kc(e)} / ${Math.ceil(e.count/2)}</span>
        ${ie("pf-reverse",oe("replay",16)+(e.direction===1?"顺时针":"逆时针"),"inline")}</div>
      <h2>${sr(i)?"轮到 "+Se(i.name):"等待调整座位"}</h2>
      <p>${e.coffee!=null?"咖啡 · 下一位 "+Se(e.players[e.coffee].name):"用实体牌发牌，点座位记录公开信息。"}</p>
      <div class="manual-cast">${e.players.map((r,a)=>ie("pf-edit",`
        <span class="manual-avatar">${wi("guest"+a,"seat",-.15,r.status==="out"?"quiet":e.actor===a?"signal":"idle")}${r.name===a+1+" 号"?"":"<i>"+(a+1)+"</i>"}</span><b>${Se(r.name)}</b><span class="strips">${r.up.map((n,s)=>`<i class="${n?"open":""}">${n?"明":"ABC"[s]}</i>`).join("")}</span>
        <small>${r.status==="out"?"出局":r.status==="hurt"?"受伤":"在场"}${r.to!==null?" · → "+(r.to+1)+" 号":""}</small>`,"manual-seat "+(a===e.actor?"current ":"")+(r.status==="out"?"out":""),!1,`data-i="${a}"`)).join("")}
      </div>
      <div class="actions">${ie("pf-undo",oe("back",16)+"撤销","secondary",!t)}
        ${ie("pf-next","下一位"+oe("arrow",17),"primary",!e.players.some(sr))}</div>
      ${ie("pf-reset","重新摆桌","inline")}
    </main></div>`}function qd(e,t){let i=e.players[t];return`<div class="sheet cipher">
    <div class="minor-heading">实体桌 · ${t+1} 号位</div><h2 id="dialog-title">公开标记</h2>
    <form id="seat-name"><input class="field" name="nickname" value="${Se(i.name)}" maxlength="10" aria-label="席位称呼" required><button type="submit" class="secondary">改名</button></form>
    <p class="row-title">状态</p><div class="manual-row">${["在场","受伤","出局"].map((r,a)=>{let n=["active","hurt","out"][a];return ie("pf-state",r,i.status===n?"chosen":"",!1,`data-value="${n}" aria-pressed="${i.status===n}"`)}).join("")}</div>
    <p class="row-title">已公开的底牌</p><div class="manual-row">${i.up.map((r,a)=>ie("pf-face","ABC"[a]+(r?" · 明":" · 暗"),r?"chosen":"",!1,`data-value="${a}" aria-pressed="${r}"`)).join("")}</div>
    ${sr(i)?`<p class="row-title">枪牌指向 · 剩余 ${kc(e)}</p><div class="manual-row">${e.players.map((r,a)=>a===t||!sr(r)?"":ie("pf-to",Se(r.name),i.to===a?"chosen":"",i.to===null&&!kc(e),`data-value="${a}" aria-pressed="${i.to===a}"`)).join("")}${i.to!=null?ie("pf-to","归还","",!1,'data-value="-1"'):""}</div>
    ${e.actor!==t?ie("pf-coffee",e.coffee===t?"取消咖啡标记":"咖啡 · 下回合接手","secondary"):""}
    ${ie("pf-give","设为当前行动者","secondary",e.actor===t)}`:""}
    ${ie("close","完成","primary")}</div>`}function Cg(){return`<div class="sheet library cipher">
    <div class="minor-heading">Good Cop Bad Cop · 实体桌参考</div>
    <h2 id="dialog-title">装备速查</h2>
    <p>早期基础版 16 张，按手中卡面和人数标识使用。雾港联机也有 16 种，牌表和时机不同。</p>
    <div class="catalog-filter"><input id="find-item" class="field" type="search" placeholder="搜牌名、用途或效果" autocomplete="off" aria-label="搜索实体装备">
    <div class="lookup-meta"><span>点牌名看用法</span><output id="match-count" for="find-item">16 / 16</output></div></div>
    <div class="equipment-index">${Gd.map(([e,t,i,r])=>`
      <details data-item="${Se(t)}"><summary><strong>${e}</strong><small>${t}</small><span>${i}</span>${oe("down",15)}</summary>
        <p>${r}</p>
        ${$d[t]?'<p class="edition-note">'+$d[t]+"</p>":""}
        <a class="issuer" href="${Tg(t)}" target="_blank" rel="noreferrer noopener">查阅发行方说明 ${oe("right",14)}</a></details>`).join("")}
      <p class="no-hits" hidden>基础清单未找到匹配项，请核对版本或尝试英文名。</p>
    </div>
    <footer>资料来源 ${wg.map(([e,t])=>`<a href="${t}" target="_blank" rel="noreferrer noopener">${e}</a>`).join("")}</footer></div>`}function Lg({canOpen:e,reveal:t,conceal:i,target:r=document,windowTarget:a=window}){let n=null,s=null,o=l=>{if(!n||l?.pointerId!=null&&n.pointer!==l.pointerId)return;let c=n;n=null,clearTimeout(c.delay),c.button.classList.remove("peeking"),c.open&&(s=c.button,i())};r.addEventListener("pointerdown",l=>{if(s=null,n){o();return}let c=l.target.closest("button.private-action");if(!c||!l.isPrimary||l.button!==0||c.disabled)return;let h=e();if(!h)return;let p={button:c,deal:h,pointer:l.pointerId,x:l.clientX,y:l.clientY,open:!1};n=p,c.classList.add("peeking"),p.delay=setTimeout(()=>{if(n!==p||!c.isConnected||e()!==h)return o();p.open=!0,t()},420)},!0),r.addEventListener("pointermove",l=>{n?.pointer===l.pointerId&&!n.open&&Math.hypot(l.clientX-n.x,l.clientY-n.y)>9&&o()},{capture:!0,passive:!0});for(let l of["pointerup","pointercancel"])r.addEventListener(l,o,!0);return r.addEventListener("visibilitychange",()=>{r.hidden&&o()}),a.addEventListener("pagehide",()=>o()),a.addEventListener("blur",()=>o()),r.documentElement.addEventListener("pointerleave",o),r.addEventListener("contextmenu",l=>{(n||l.target.closest("button.private-action"))&&l.preventDefault()}),r.addEventListener("click",l=>{s&&l.detail!==0&&(l.preventDefault(),l.stopImmediatePropagation()),s=null},!0),o}function Ig({hide:e,hasDraft:t=()=>!1,timeout:i=3e4,target:r=document,win:a=window,channelFactory:n=s=>new BroadcastChannel(s)}){let s,o=!1,l=0,c=0,h=()=>{!o&&!t()||(p(),e())};function p(){o=!1,clearTimeout(l),l=0}function f(){clearTimeout(l),o&&(l=setTimeout(h,i))}function _(){if(r.hidden)return;let x=Date.now();if(!(x-c<280)){c=x;try{s?.postMessage("focus")}catch{}}}function m(){if(!s){try{s=n("roundtable-cover"),s.onmessage=x=>{x.data==="focus"&&h()}}catch{}_()}}return r.addEventListener("visibilitychange",()=>{r.hidden?h():_()}),r.addEventListener("pointerdown",()=>{f(),_()},{capture:!0,passive:!0}),r.addEventListener("keydown",()=>{f(),_()},!0),r.addEventListener("scroll",f,{capture:!0,passive:!0}),a.addEventListener("blur",h),a.addEventListener("focus",_),a.addEventListener("pagehide",()=>{h(),s?.close(),s=null}),a.addEventListener("pageshow",m),m(),{arm(){o||(o=!0,r.hidden?h():f())},disarm:p}}var G5=["任务卷轴","成功水晶","失败水晶","同意票","反对票","指向标记","装备箱","王冠","票箱","发言灯"],$5=["卷轴上的数字是这一轮需要的远征人数。","远征成功，桌上留下一枚青色水晶。","远征失败，桌上留下一枚红色水晶。","支持队长提出的队伍。同意票过半才通过。","不同意队伍时投出。票数平分也不会通过。","只记录公开指向。还没有提交的目标不会被别人看见。","雾港中每人保留一件装备。","终局揭晓胜负，点击任何角色可看个人回顾。","在卧底局中选出怀疑的对象，最高票并列则重投。","轮到你时，给出一句不直接说出词语的描述。"],Ps=[{label:"棋子",theme:"avalon",items:Er.map((e,t)=>["guest"+t,e,"棋子跟随头像，不透露你的身份。"])},{label:"王庭",theme:"avalon",items:Object.values(pr).map(e=>[e.key,e.name,e.goal])},{label:"面具",theme:"undercover",items:ds.map(([e],t)=>["mask"+t,e+"面具","三款游戏通用的玩家外观，与身份无关。"])},{label:"雾港",theme:"cipher",items:[["chief","探长","忠警首领。找出主谋，争取同伴信任。"],["boss","主谋","黑警首领。隐藏身份，找出探长。"],["officer","忠警","保护探长，利用查验与担保让主谋出局。"],["insider","黑警","保护主谋，让探长出局。"],["double","双面人","同时持有两张首领牌的玩家独自获胜。"]]},{label:"装备",theme:"cipher",items:Ss.map(({id:e,title:t,when:i,effect:r})=>[e,t,i+" · "+r])},{label:"任务",theme:"avalon",items:Ao.map((e,t)=>[e,G5[t],$5[t]])}];function W5(e,t,i,r){let a=pr[i];if(a)return{caption:a.signature,art:`<div class="folio-painting">${kd(a,r+"原画")}</div>
      <div class="binding">${Fd(a)}</div>`};if(e===0||e===2||e===3){let n=e===0?Si(t):e===2?ig(t):Ls("cipher",{roleKey:i});return{caption:e===0?Pm[t]:e===2?ds[t][1]:Hr[i][1],art:`<div class="folio-plate" role="img" aria-label="${r}原画">${n}</div>
        <div class="binding">${oe("star",21)}</div>`}}return null}function Pg(e,t,i,r,a=!0){let n=Ps[e],s=n.items,[o,l,c]=s[t],h=Xl(e,t),p=pr[o],f=W5(e,t,o,l),_=!!f&&a,m=(x,v,u,b)=>ie("pickModel",u,b,!1,'data-i="'+x+'" aria-label="'+v+'"');return`<div class="collection chapter-${e} ${n.theme} ${f?"royal-archive":""} ${_?"compare":""}" data-token="${o}">
    <div class="cab-title">${oe("pawn",20)}模型馆 <small>${Ps.reduce((x,v)=>x+v.items.length,0)} 件</small></div>
    <div class="cab-sections">${Ps.map(({label:x},v)=>ie("section",x,"",!1,'data-i="'+v+'" aria-pressed="'+(v===e)+'"')).join("")}</div>
    ${f?`<div class="pair-mode">
      ${ie("compare","立体与原画","",!1,'data-i="1" aria-pressed="'+_+'"')}
      ${ie("compare","只看棋子","",!1,'data-i="0" aria-pressed="'+!_+'"')}</div>`:""}
    <div class="turntable">
      ${m((t+s.length-1)%s.length,"上一件",oe("back",18),"tool prev")}
      <div class="orb"></div>
      ${_?f.art:""}
      <div class="folio-figure">${wi(o,"spin")}</div>
      ${m((t+1)%s.length,"下一件",oe("arrow",18),"tool next")}
    </div>
    <div class="cab-heading" aria-live="polite" aria-atomic="true">${p?`<span class="royal-team ${p.side}">${p.side==="good"?"好人":"邪恶"}</span>`:""}<h2 id="dialog-title">${l}</h2><small>${t+1} / ${s.length}</small></div>
    <p>${f?`<strong>${f.caption}</strong> <span>${c}</span>`:c}</p>
    <div class="cab-controls">
      ${r?"":ie("spinPiece",oe("pivot",18)+"<span>自动旋转</span>","inline",!1,'aria-pressed="false"')}
      ${ie("homePiece",oe("replay",17)+"回正","inline")}
      ${h>=0?ie("adopt",h===i?"已选用":"选作头像和棋子","inline adopt",h===i,'data-i="'+h+'"'):""}
    </div>
    <div class="drawers" aria-label="选择模型">${s.map(([x,v],u)=>ie("pickModel",'<img src="./art/pieces/'+x+'.webp" alt="">'+(f?"<span>"+v+"</span>":""),"model-chip",!1,'aria-label="'+v+'" title="'+v+'" data-i="'+u+'" aria-pressed="'+(u===t)+'"')).join("")}</div>
    <small class="cab-help">${_?"左侧原画 · 右侧可拖动旋转":"拖动模型旋转 · 左右切换"}</small>
  </div>`}function Dg(e,t,i){let r=e?.game,a=r?.roleReveals?.[i];if(e?.status!=="settled"||!a)return"";let n=a.playerId,s=e.players.find(y=>y.id===n),o=e.settings.gameType,l=a.role||Mi[a.alignment],c=r.winner===a.alignment,h=[],p="";if(o==="avalon"){let y=r.voteResults.filter(w=>w.teamIds.includes(n)),S=y.filter(w=>w.approved).length;r.voteResults.length&&h.push(y.length?"曾在 "+y.length+" 次提名中入选，其中 "+S+" 次通过。":"这局没有入选过参与投票的队伍。");let M=r.voteResults.flatMap(w=>w.choices||[]).filter(w=>w.playerId===n);M.length?h.push("公开投票中，同意 "+M.filter(w=>w.approved).length+" 次，反对 "+M.filter(w=>!w.approved).length+" 次。"):r.voteResults.length&&h.push("本局采用隐藏投票，只公布总票数。"),r.voteResults.length||h.push("本局在首次投票前结束。")}else if(o==="undercover"){let y=a.alignment==="undercover"?r.wordReveal.undercoverWord:r.wordReveal.civilianWord,S=r.eliminated.find(w=>w.playerId===n),M=r.voteResults.reduce((w,A)=>w+(A.tally.find(T=>T.playerId===n)?.count||0),0);h.push("暗号「"+y+"」 · "+(S?"第 "+S.round+" 轮出局":"留在了最后")+"。"),h.push("全局收到 "+M+" 票，含平票后的重投。")}else{p='<div class="file-row">'+r.seats.find(M=>M.id===n).face.map((M,w)=>Mn(M,w,!0)).join("")+"</div>";let S=r.events.filter(M=>M.by===n||M.target===n).slice(-3);for(let M of S)h.push("第 "+M.turn+" 回合 · "+M.text);S.length||h.push("本局没有相关的公开行动记录。")}let f=t.filter(y=>y.playerId===n).at(-1),_=r.roleReveals.length,m=(y,S,M)=>ie("curtain",oe(M,19),"tool",!1,'aria-label="'+S+'" data-i="'+(i+y+_)%_+'"'),x=o==="avalon",v=x&&a.alignment==="evil",u=o==="undercover"?"":Mi[a.alignment]+"阵营",b=x?u:`${i+1} 号 · ${Se(s.nickname)}${u?" · "+u:""}`,d=`<div class="turn-page">${m(-1,"上一位","back")}
    ${x?`<b>${Se(s.nickname)}</b>`:""}<span>${i+1} / ${_}</span>
    ${m(1,"下一位","arrow")}</div>`;return o==="undercover"?`<div class="sheet recap undercover word-recap">
      <div class="recap-person">${Si(s.avatar)}<div><small>${b}</small><h2 id="dialog-title">${Se(l)} · ${c?"获胜":"落败"}</h2></div></div>
      <div class="role-copy">${h.map(y=>"<p>"+Se(y)+"</p>").join("")}${f?"<blockquote>“"+Se(f.text)+"”</blockquote>":""}</div>
      ${d}${ie("close","回到结算","secondary")}
    </div>`:`<div class="sheet secret faceup recap ${o} ${c?"winner":""}${v?" enemy":""}" data-seat="${i}">
    <div class="role-window">
      ${Od(o,a,i)}<div class="role-overlay"></div><span class="foil"></span>
      <span class="confidential">${oe(c?"crown":"book",15)}${c?"获胜":"个人回顾"}</span>
      <div class="role-live"><span class="affiliation">${b}</span>
        <h2 id="dialog-title">${Se(l)}</h2></div>
    </div>
    ${x?d:""}
    <div class="role-copy">${p}${h.map(y=>"<p>"+Se(y)+"</p>").join("")}
      ${f?"<blockquote>“"+Se(f.text)+"”</blockquote>":""}</div>
    ${x?"":d}
    ${ie("close","回到结算","secondary")}
  </div>`}var Oc=10380867,vr=15841890,ki=16767627,Do=1842476,Yi=16764530,wn=8384228,Fc=16734012,j5={avalon:{rock:5588545,stone:15055475,base:3616836,edge:16300370,water:4032143,bright:16767866},undercover:{rock:2114635,stone:7391930,base:1125434,edge:14791533,water:1402741,bright:9764850},cipher:{rock:2434619,stone:13396818,base:2236727,edge:13533271,water:3159628,bright:16740430}},Gr={avalon:{title:"日蚀王庭",name:"阿瓦隆",yaw:-.42,pitch:.4,sky:"#ffb44b",light:"#ffdc85",dark:"#54251b"},undercover:{title:"假面之夜",name:"谁是卧底",yaw:-.35,pitch:.37,sky:"#46dfd3",light:"#b2fff5",dark:"#0a464e"},cipher:{title:"雾港警署",name:"无间风云",yaw:.38,pitch:.38,sky:"#ff5049",light:"#ffd7a2",dark:"#641525"}};function q5(e,t){let{drum:i,at:r,box:a}=e,n=j5[t];i(0,-57,0,123,13,Oc,24,153,z),i(0,-44,0,156,7,n.base,24,158),i(0,-37,0,160,4,vr,32,171,z),i(0,-33,0,171,20,n.base,32,187),i(0,-16,0,185,4,n.edge,32,190,z),i(0,-12,0,189,10,Do,40,189),i(0,-3,0,190,3,ki,48,188,z),i(0,0,0,184,1,n.water,48,184,po);let s=Oa(208),o={avalon:[8436653,2910580,3571856,16109193],undercover:[3185049,1261399,1997184,16502149],cipher:[6699077,1910585,8533048,16747097]}[t];for(let l=0;l<320;l++){let c=s()*st,h=60+s()*112,p=Math.cos(c)*h,f=Math.sin(c)*h,_=2+s()*14,m=.5+s()*1.6,x=o[l%13===0?3:l%3];e.face([[p-_,1.2,f],[p,1.2,f+m],[p+_,1.2,f],[p,1.2,f-m]],x,l%13===0?et:0)}for(let l=0;l<36;l++)r(0,0,0,st*l/36,()=>{let c=l%3===0;a(0,c?-11:-9,189,c?5:2,c?7:3,2,c?n.bright:n.edge,c?et:z),c&&a(0,-29,180,17,8,3,n.edge,z)})}function Ds(e,t,i,r,a,n=3233600){let{drum:s}=e;s(t,i,r,a*.05,a*.45,5718832,5);for(let o=0;o<3;o++)s(t,i+a*(.18+o*.2),r,a*(.23-o*.035),a*.42,o===2?n+791046:n,7,0)}function xa(e,t,i,r,a=1,n=Yi){let{drum:s,glow:o}=e;s(t,i,r,3*a,20*a,Oc,6,1.4*a,z),s(t,i+18*a,r,3*a,8*a,n,6,4*a,et),s(t,i+26*a,r,5*a,5*a,vr,6,0,z),o(t,i+22*a,r,24*a,n,.77)}function Po(e,t,i,r,a,n,s,o,l=!1){for(let c=0;c<a;c++)e.at(0,0,0,st*c/a,()=>{e.pane(0,t,i,n+3,s+2,Do,0),e.pane(0,t+1,i+.6,n,s,o),l&&e.face([[-n/2,t+s,i+.6],[n/2,t+s,i+.6],[0,t+s+6,i+.6]],o,et),c%2===0&&e.glow(0,t+s*.5,r,n*2.3,o,.42)})}function X5(e,t){let{at:i,drum:r,box:a,glow:n,beam:s,flag:o,accent:l}=e,c=Oa(781),h=3360090,p=14069369,f=15648130;r(0,1,-13,127,43,6837579,14,114,0,9275991);for(let m=0;m<18;m++){let x=m*st/18,v=112+c()*19,u=15+c()*28,b=Math.cos(x)*v,d=Math.sin(x)*v-13;d>58&&Math.abs(b)<42||(r(b,1,d,24+c()*10,u,c()>.4?10188628:7561547,6,18+c()*11,0,8881736,x),m%3!==1&&Ds(e,b,u,d,27+c()*24))}r(0,42,-14,108,5,f,12,106,z),r(0,47,-14,100,4,8546379,12,99,0,13738352);function _(m,x,v,u,b,d,y=Yi,S=!1){i(m,v,x,0,()=>{let M=u>=20?10:8;r(0,0,0,u+4,7,Oc,M,u+2,z),r(0,7,0,u,b-7,p,M,u*.88),r(0,b-8,0,u,4,ki,M,u,z),r(0,b-4,0,u,5,6638404,M,u+3),r(0,b,0,u+4,4,f,M,u+3,z),Po(e,b-27,u*.93,u,M,u*.19,12,y,!0),b>80&&(r(0,b-50,0,u,3,vr,M,u,z),Po(e,b-81,u*.94,u,M,u*.17,17,16689225,!0)),r(0,b+4,0,u+6,d*.78,h,M,u*.21),r(0,b+4+d*.78,0,u*.27,d*.22,vr,M,0,z);for(let w=0;w<M;w+=2){let A=st*w/M;s([Math.sin(A)*(u+5),b+5,Math.cos(A)*(u+5)],[0,b+d+5,0],.95,ki,3,z)}r(0,b+d+3,0,1.3,S?24:8,ki,5,1,z),S?o(0,b+d+26,0,36,"#c23c28"):n(0,b+d+11,0,8,ki,.53)})}r(-7,50,-34,56,56,9855821,8,51),r(-7,106,-34,54,6,ki,8,55,z),_(-7,-34,109,30,75,59,Yi,!0);for(let m=0;m<10;m++)i(-7,0,-34,m*st/10,()=>{a(0,109,28,4,46,4,15122291,z),a(0,51,54,6,58,6,14724200),e.pane(7,65,54,4,25,16767857)});_(46,-48,52,16,92,44),_(-58,-31,50,19,77,48),_(12,-80,52,15,85,46),_(-87,10,42,14,53,36),_(76,16,47,20,63,54);for(let m=-3;m<=3;m++)m&&i(0,0,-11,m*.355,()=>{a(0,49,82,30,26,12,p),a(0,74,82,32,3,15,vr,z);for(let x=-1;x<=1;x++)a(x*10,77,83,5,6,11,f);e.pane(0,56,88.4,4,12,16752190)});for(let m of[-1,1])_(25*m,61,49,14,45,31);a(0,50,55,29,40,17,10972479),a(0,87,55,30,4,19,vr,z),e.pane(0,50,64,17,25,16756032),e.face([[-8.5,75,64],[8.5,75,64],[0,83,64]],Yi,et),n(0,65,68,47,16757572,.92),t?.gate&&t.gate(e);for(let m=0;m<11;m++)a(0,42-m*3.5,76+8.4*m,28,7,9,10519392,0,15715205);for(let m of[-17,17])if(s([m,55,75],[m,20,163],2.4,vr,5,z),!t?.gate)for(let x=0;x<4;x++)xa(e,m,48-x*11,81+25*x,.64);for(let[m,x,v]of[[-99,47,41],[85,57,42],[-58,62,50],[26,84,34],[-95,-60,45]])Ds(e,m,43,x,v),Ds(e,m-12,44,x+4,v*.7,4744522);for(let m=0;m<8;m++){let x=m*2.41;r(160*Math.cos(x),.8,160*Math.sin(x),9+m%3,7,6447187,5,4)}l("birds",0,0,0,{count:5})}function Z5(e,t){let{at:i,drum:r,box:a,roof:n,beam:s,pane:o,flag:l,glow:c,accent:h}=e,p=15190943,f=3310983,_=9684910,m=1324617;function x(b,d,y,S,M,w){a(b,d,y,S,M,w,m),a(b,d+M,y,S+4,4,w+5,vr,z,_)}function v(b,d,y,S){let M=0;for(let w=1;w<=5;w++){let A=w*Math.PI/10,T=S*(Math.sin(A)-Math.sin(M));r(b,d+S*Math.sin(M),y,S*Math.cos(M),T,f,16,w===5?0:S*Math.cos(A),ei);for(let E=0;E<8;E++){let C=E*st/8,L=R=>[b+(S+1)*Math.cos(C)*Math.cos(R),d+(S+1)*Math.sin(R),y+(S+1)*Math.sin(C)*Math.cos(R)];s(L(M),L(A),1.15,ki,4,z)}M=A}r(b,d+S,y,S*.22,4,vr,10,S*.24,z),r(b,d+S+4,y,S*.15,10,wn,8,S*.13,et),r(b,d+S+14,y,S*.18,13,ki,8,0,z),c(b,d+S+10,y,22,wn,.75)}function u(b,d,y,S,M,w){for(let A=0;A<=S;A++){let T=b+M*A;r(T,d,y,3,w,p,8,2.7),a(T,d+w-6,y,8,6,8,ki,z),A<S&&(s([T,d+w-6,y],[T+M*.5,d+w+1,y],2,p),s([T+M*.5,d+w+1,y],[T+M,d+w-6,y],2,p),o(T+M/2,d+4,y-5,7,w*.54,Yi),c(T+M/2,d+11,y,17,Yi,.64))}a(b+S*M/2,d+w,y,S*M+8,5,8,p,z)}x(0,1,-36,209,15,131),x(-74,1,11,88,9,74),x(93,1,5,58,9,61),r(8,20,-42,64,65,m,12,62),r(8,82,-42,65,6,p,16,65,z),r(8,88,-42,58,29,6068114,16,57),i(8,88,-42,0,()=>Po(e,4,58,58,16,7,17,wn,!0)),r(8,115,-42,61,6,ki,16,61,z),v(8,121,-42,57),a(2,19,6,118,46,54,m),a(2,63,6,128,7,61,p),n(2,70,6,122,25,59,27,8,f,ei),u(-50,20,42,6,18,38);for(let b of[-46,54])r(b,62,16,22,31,m,12,21),i(b,62,16,0,()=>Po(e,7,22,22,8,5,15,Yi)),r(b,90,16,24,5,ki,12,24,z),v(b,95,16,22);i(-81,13,4,0,()=>{a(0,0,0,31,138,31,10450519);for(let b of[-15,15])for(let d of[-15,15])a(b,0,d,4,140,4,p);for(let b=0;b<4;b++)i(0,0,0,b*st/4,()=>{for(let d=0;d<3;d++)o(0,35+27*d,15.7,5,12,3288120,0);o(0,109,15.7,14,14,wn)});a(0,135,0,40,7,40,ki,z),t?.bell?t.bell(e):a(0,142,0,22,37,22,Yi,et);for(let b of[-13,13])for(let d of[-13,13])a(b,141,d,5,34,5,p);a(0,174,0,38,6,38,ki,z),n(0,180,0,43,56,43,0,0,2653053,ei),s([0,236,0],[0,254,0],1.5,ki,5,z),l(0,253,0,27,"#50dfbc"),c(0,156,0,54,Yi,.86)}),i(83,19,-39,0,()=>{a(0,0,0,36,58,55,m),u(-14,0,33,2,14,34),v(0,58,0,27)}),i(8,0,-42,Math.PI,()=>{Po(e,33,63,64,16,7,27,Yi,!0);for(let b=0;b<16;b++)i(0,0,0,(b+.5)*st/16,()=>{a(0,20,63,4,62,4,p),a(0,66,63,7,9,7,vr,z)})});for(let b of[-112,-124,-135])xa(e,-42,1,b,.95,wn);for(let b of[-77,-50,32,58])Ds(e,b,9,-99,31+Math.abs(b)/4,1527372);for(let b=-6;b<=6;b++){let d=14+28*Math.cos(b/6*Math.PI/2),y=b*15;a(y,d-5,75,15.5,6,28,7180162,0,p),b%3===0&&a(y,1,75,11,d-5,22,4681841);for(let S of[62,88])a(y,d,S,2.7,9,2.7,vr,z),b<6&&s([y,d+9,S],[y+15,23+28*Math.cos((b+1)/6*Math.PI/2),S],1.7,vr,4,z);b%4===0&&xa(e,y,d,88,.72,wn)}for(let b=0;b<5;b++)Ds(e,115+b*6,1,45-b*20,37+b%2*17,1267546),Ds(e,-128+b*5,1,-45-b*13,28+b*4,2313549);for(let b of[-120,125]){let d=()=>{let y=[[-48,20,0],[-38,7,0],[-19,5,0],[19,5,0],[38,8,0],[47,19,0]];for(let S=0;S<y.length-1;S++){let[M,w]=y[S],[A,T]=y[S+1];a((M+A)/2,0,0,A-M,Math.min(w,T),10,Do);for(let E of[-1,1])s([M,w,E*5],[A,T,E*5],1.4,ki,4,z)}a(0,5,0,18,6,12,10631232),xa(e,27,8,0,.62)};b===125&&t?.gondola?t.gondola(e,d):i(b===125?10:0,1,b,.12,d)}for(let b=0;b<5;b++)xa(e,Math.cos(b*1.25)*149,2,Math.sin(b*1.25)*147,.77,b%2?Yi:wn);h("lanterns",0,0,0,{count:12})}function Y5(e,t){let{at:i,drum:r,box:a,beam:n,roof:s,pane:o,face:l,glow:c,accent:h}=e,p=4666949,f=2639448,_=2368314,m=Oa(218),x=16733006;function v(u,b,d,y,S,M,w,A=0){i(u,0,b,0,()=>{if(a(0,6,0,d,S-6,y,M,0,6636372),a(0,S-5,0,d+1.6,4,y+1.6,Do),a(0,S,0,d*.74,5,y*.78,4999256),A===1){for(let T=0;T<3;T++)a(0,S+T*8,0,d*(.8-.18*T),9,y*(.8-.18*T),8606036);n([0,S+20,0],[0,S+48,0],1.1,Oc,5,z),r(0,S+45,0,2.3,4,x,5,1,et),c(0,S+47,0,19,Fc,.85)}else if(A===2){a(0,S-.4,0,d+1.2,2,y+1.2,x,et);for(let T of[-1,1])a(T*d*.47,13,y*.501,1.5,S-12,2,x,et)}for(let T=0;T<4;T++)i(0,0,0,st*T/4,()=>{let E=T%2===0?d:y,C=(T%2===0?y:d)/2+.28;for(let L=0;L<w;L++){let R=(L-(w-1)/2)*(E-6)/w;o(R,12,C-.18,(E-8)/w*.76,S-18,1515055,0);for(let I=19;I<S-9;I+=11){if(m()<.51)continue;let N=m();o(R,I,C,(E-6)/w*.59,4.5,N<.56?16757607:N<.8?x:7061217,et)}}if(A===3)for(let L=0;L<2;L++){let R=L*S*.41+11,I=(L+1)*S*.41+11;for(let N of[-1,1])n([-N*E*.49,R,C+1],[N*E*.49,I,C+1],1.17,16762020,4,et)}})})}r(0,1,-52,112,9,p,14,111),a(0,1,-9,254,12,84,f),a(0,11,-9,253,2.6,84,15114861,z);for(let u of[[-101,-42,28,33,107,f,3,1],[-68,-82,31,30,161,p,4,2],[-31,-56,37,37,210,_,4,3],[7,-95,24,28,134,f,3,0],[51,-64,46,43,221,p,5,1],[94,-42,29,32,150,_,3,2],[2,-38,33,39,103,p,4,0],[-75,-20,34,30,72,p,3,0],[61,-14,35,36,94,f,4,2],[112,-11,26,35,63,p,3,0],[-100,15,22,21,44,f,3,2],[22,1,33,28,61,Do,3,1]])v(...u);for(let u=-5;u<=5;u+=2)xa(e,u*22,13,33,.69,16760691);a(0,13,28,247,3,3,x,et),i(-33,13,8,0,()=>{r(0,0,0,16,63,11301203,8,11);for(let u=0;u<3;u++)r(0,15+u*17,0,15-u,4,Fc,8,14-u,et);r(0,61,0,15,6,_,10),r(0,67,0,9,14,16768151,10,10,et),r(0,81,0,15,17,8731445,8,0),c(0,74,0,50,16760696,.96),h("beacon",0,75,0),t?.lens&&t.lens(e)}),i(-16,1,98,-.09,()=>{let u=[[-55,0,-9],[46,0,-9],[51,0,0],[46,0,9],[-55,0,9],[-58,0,0]],b=[[-72,15,-15],[58,15,-15],[71,15,0],[58,15,15],[-72,15,15],[-78,15,0]];e.loft(u,b,5317677,0,13398336),a(26,15,0,38,13,21,8860466),a(26,28,0,46,4,25,2367795);for(let y=0;y<6;y++)o(y*6+11,19,11,3.8,5,Yi,et);function d(y,S,M,w){n([y,14,0],[y,S+7,0],1.8,3941669,6);let A=6;for(let T=0;T<A;T++){let E=(N,P)=>{let O=N/A;return[y+(P?1:-.21)*M*(1-.62*O)+Math.sin(O*3.14)*6,w+O*(S-w)+(P?-10:2),5+Math.sin(O*3.14)*4]},C=E(T,!1),L=E(T,!0),R=E(T+1,!0),I=E(T+1,!1);l([C,L,R,I],T%2?15418932:16738112,Vl),n(C,L,1.25,8267811,4),n(C,I,1,ki,4,z),n(L,R,.9,Yi,4,z)}c(y,S+5,0,12,Yi,.72)}d(-45,94,24,34),d(-13,131,35,38),xa(e,-62,16,4,.72,Fc),xa(e,51,16,1,.68)});for(let u=0;u<4;u++){let b=121+u*10,d=77-u*16;t?.dock?t.dock(e,b,d,u):xa(e,b,1,d,.67,Fc)}h("storm",0,0,0)}var Ug={avalon:X5,undercover:Z5,cipher:Y5},Xd=new Map;function K5(e,t){if(!Object.hasOwn(Ug,e))throw Error("Unknown miniature");return za(e,i=>{q5(i,e),Ug[e](i,t)})}function Uo(e){return Xd.has(e)||Xd.set(e,K5(e)),Xd.get(e)}var J5={avalon:{edge:16306033,accent:16764004,rim:11759674,wood:6370857,felt:4731696,line:9987385,base:2627626},undercover:{edge:15385974,accent:7468231,rim:4427397,wood:2441028,felt:805196,line:3968899,base:1254197},cipher:{edge:15044967,accent:16740949,rim:10048836,wood:4665402,felt:3548215,line:9917006,base:2299946}},Zd={avalon:["merlin","mordred"],undercover:[],cipher:["chief","boss"]},Yd=new Map;function Ng(e){if(!Object.hasOwn(Zd,e))return null;if(!Zd[e].length)return Uo(e);if(!Yd.has(e)){let t=Uo(e),i=J5[e],r=za(e,a=>{let n=Gr[e].yaw;a.at(0,0,0,-n,()=>{for(let s of[-1,1]){let o=s*166,l=78,c=e==="avalon"?.442:.404;a.drum(o,-21,l,36,17,i.wood,16,47),a.drum(o,-4,l,48,7,i.edge,16,49,z),a.drum(o,3,l,47,8,i.base,16,45),e==="avalon"&&(a.drum(o,10.6,l,41,1.4,s<0?16765825:16744006,16,41,et),a.glow(o,15,l,33,s<0?16762462:16737329,.45));let h=e==="avalon"?[0,-.04,.04,0]:[0,-.14,.14,0];a.place(fs(Zd[e][s>0?1:0]),o,11+111*c,l,s*.32,c,h),a.glow(o,14,l,18,i.accent,.41)}})});Yd.set(e,{...t,faces:t.faces.concat(r.faces),glows:t.glows.concat(r.glows)})}return Yd.get(e)}function Us(e){let t=e?.game;if(!t||e.status!=="playing")return null;let i=e.settings.gameType;if(i==="avalon"){let a=Array.from({length:5},(n,s)=>{let o=t.missionResults[s];return o?o.success?"win":"loss":t.round===s+1?"active":"dark"});return{id:i,beads:a,caption:"远征记录 · 青灯成功，红灯失败，金灯是本轮。"}}if(i==="undercover"){let a=e.players.map(n=>t.aliveIds.includes(n.id)?t.phase==="speaking"&&t.currentSpeakerId===n.id?"active":"win":"dark");return{id:i,beads:a,caption:"每盏灯代表一个座位。金灯正在发言，暗灯已出局。"}}let r=Array.from({length:t.capacity},(a,n)=>n<t.supply?"active":"dark");return{id:i,beads:r,caption:"亮灯表示公池里剩余的枪牌。"}}function kg(e,t,i){let r=t.length,a=Math.min(.335,1.38/Math.max(r-1,1));e.save();for(let n=0;n<r;n++){let s=(n-(r-1)/2)*a,o=320+199*Math.sin(s),l=346+77*Math.cos(s),c=t[n],h={active:"#ffe19a",dark:"#2f2735",win:"#77ffdc",loss:"#ff5e54"}[c],p=c==="active";if(c!=="dark"){let _=p?31+5*Math.sin(i*2.1):22,m=e.createRadialGradient(o,l,0,o,l,_);m.addColorStop(0,h+"ee"),m.addColorStop(1,h+"00"),e.fillStyle=m,e.fillRect(o-_,l-_,_*2,_*2)}e.save(),e.translate(o,l),e.rotate(Math.PI*.25),e.fillStyle="#160e17",e.fillRect(-12,-12,24,24),e.lineWidth=1.5,e.strokeStyle=c==="dark"?"#998478":"#ffebbd",e.strokeRect(-12,-12,24,24),e.fillStyle=h;let f=p?9:7;e.fillRect(-f,-f,f*2,f*2),e.restore()}e.restore()}function Kd(e,t,i,r){e.beginPath(),e.arc(t,i,r,0,st)}function _a(e,t,i,r,a,n=.7){let s=e.createRadialGradient(t,i,0,t,i,r);s.addColorStop(0,a),s.addColorStop(.38,a+"80"),s.addColorStop(1,a+"00"),e.globalAlpha=n,e.fillStyle=s,e.fillRect(t-r,i-r,r*2,r*2),e.globalAlpha=1}function Jd(e,t,i,r,a){e.fillStyle=a,e.beginPath(),e.moveTo(t,i-r),e.lineTo(t+r*.19,i-r*.17),e.lineTo(t+r*.83,i),e.lineTo(t+r*.18,i+r*.17),e.lineTo(t,i+r),e.lineTo(t-r*.17,i+r*.18),e.lineTo(t-r*.87,i),e.lineTo(t-r*.17,i-r*.15),e.closePath(),e.fill()}function Og(e,t){let i=Gr[t],{light:r,sky:a}=i,n=t==="avalon",s=t==="undercover",o=n?244:s?383:276,l=n?147:s?145:168,c=n?90:s?96:121;e.save(),_a(e,oi/2,255,292,a,.38),_a(e,o,l,183,a,.68),e.globalAlpha=1;let h=e.createLinearGradient(0,l-c,0,l+c);if(h.addColorStop(0,s?"#fff7dd":n?"#ffe690":"#ffb585"),h.addColorStop(.42,r),h.addColorStop(1,a),Kd(e,o,l,c),e.fillStyle=h,e.fill(),e.save(),e.clip(),n){Kd(e,o+14,l-11,c*.92);let f=e.createRadialGradient(o+14,l-16,0,o+10,l-8,c);f.addColorStop(0,"#2a2333"),f.addColorStop(.8,"#603326"),f.addColorStop(1,"#ba6d32"),e.fillStyle=f,e.fill()}else if(s){let f=Oa(385);for(let _=0;_<19;_++)e.fillStyle=_%2===0?"#1e9fa31a":"#fdf5c143",Kd(e,o+(f()-.5)*182,l+(f()-.5)*180,2+f()*27),e.fill()}else{e.fillStyle="#9d233568";for(let f=0;f<17;f++)e.fillRect(o-c,l-42+f*10,2*c,1+f*.38)}e.restore();for(let f=0;f<3;f++){e.beginPath();let _=c+9+f*(f===1?7:19);e.arc(o,l,_,-Math.PI*.99,-Math.PI*.08),e.strokeStyle=r+(f===0?"ca":"80"),e.setLineDash(f===2?[2,7]:[]),e.lineWidth=f===2?2:1,e.stroke()}e.setLineDash([]);let p=Oa(781);for(let f=0;f<68;f++){let _=p()*st,m=136+p()*127,x=320+m*Math.cos(_),v=246+m*Math.sin(_)*.83;e.globalAlpha=.37+p()*.6,Jd(e,x,v,f%9===0?6:p()*2.4,r)}e.globalAlpha=1,e.strokeStyle=r+"61",e.beginPath(),e.ellipse(320,373,260,95,0,0,st),e.stroke(),e.setLineDash([4,9]),e.beginPath(),e.ellipse(320,373,269,100,0,0,st),e.stroke(),e.restore()}function zg(e,t,i,r){if(!r)return;let a=t.id,n=Gr[a];e.save(),e.clearRect(0,0,oi,Gi),e.drawImage(r,0,0,oi,Gi),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,95,0,485);s.addColorStop(0,n.light+"18"),s.addColorStop(.47,n.dark+"18"),s.addColorStop(.82,"#14172530"),s.addColorStop(1,"#090b2155"),e.fillStyle=s,e.fillRect(0,0,oi,Gi);let o=e.createLinearGradient(60,280,570,280);o.addColorStop(0,n.sky+"1d"),o.addColorStop(.48,"#1d183000"),o.addColorStop(.85,"#05091b36"),o.addColorStop(1,n.light+"1e"),e.fillStyle=o,e.fillRect(0,0,oi,Gi),e.globalCompositeOperation="screen";for(let l of t.glows){let[c,h,p]=Rs(l.at,i);if(p<-10&&l.at[1]<145)continue;let f="#"+l.color.toString(16).padStart(6,"0");_a(e,c,h,l.r*1.46,f,l.strength*.78)}_a(e,178,235,146,n.sky,.14),_a(e,336,440,90,n.light,.16),e.restore()}function Q5(e,t,i,r){let[a,n]=Rs(t.at,i),s=t.length*1.17;e.save(),e.translate(a,n),e.beginPath();let o=l=>3.7*Math.sin(l*.73-r*4)*l/14+l*.43;for(let l=0;l<2;l++)for(let c=0;c<=14;c++){let h=l?14-c:c;e.lineTo(s*h/14,o(h)+(l?(1-h/17)*14:0))}e.closePath(),e.fillStyle=t.color,e.fill(),e.lineWidth=1,e.strokeStyle="#ffdc8f",e.stroke(),e.restore()}function eS(e,t,i,r){let[a,n,s]=Rs(t.at,i);if(s<-22||i[0]<.06)return;let o=-.46+Math.sin(r*.61)*.42;e.save(),e.translate(a,n),e.rotate(o),e.globalCompositeOperation="screen";let l=e.createLinearGradient(0,0,235,0);l.addColorStop(0,"#ffe2aadd"),l.addColorStop(.27,"#ffb38d59"),l.addColorStop(1,"#ff876900"),e.fillStyle=l,e.beginPath(),e.moveTo(0,-4),e.lineTo(232,-44),e.lineTo(232,46),e.lineTo(0,4),e.fill(),_a(e,0,0,19,"#fff7d8",1),e.restore()}function tS(e,t,i,r,a){e.beginPath(),e.moveTo(t-r,i+a),e.quadraticCurveTo(t-r*.6,i-3,t,i),e.quadraticCurveTo(t+r*.45,i-3,t+r,i+a*.83),e.lineWidth=2,e.strokeStyle="#34242a",e.stroke()}var Fg=(()=>{let e=Oa(5917);return Array.from({length:64},()=>[e(),e(),e()])})();function Hg(e,t,i,r,a=0){let{light:n,sky:s}=Gr[t.id];e.save();for(let _ of t.flags)Q5(e,_,i,r);for(let _ of t.accents)if(_.type==="beacon"&&eS(e,_,i,r),_.type==="birds")for(let m=0;m<_.count;m++){let x=(m*13+r*23)%390;e.globalAlpha=Cr(Math.min(x,390-x),45),tS(e,119+x,131-m*8+20*Math.sin(x*.025+m*.22),5+m*.7,Math.sin(m+r*6)*4),e.globalAlpha=1}let o=t.id==="cipher",l=t.id==="undercover";for(let _=0;_<Fg.length;_++){let[m,x,v]=Fg[_],u=(x*414+(o?r*210*(.7+v):-r*(13+12*v))%414+414)%414,b=76+m*484+(o?-u*.093:Math.sin(x*29+r*.86)*18),d=Math.sin(u/414*Math.PI);e.globalAlpha=d*(.3+.55*v),o?(e.fillStyle="#ffcbb951",e.beginPath(),e.moveTo(b,u),e.lineTo(b+1.35,u-15*v),e.lineTo(b+1.5,u-10*v),e.fill()):l&&_%9===0?(_a(e,b,u,18,"#ffb84c",d*.7),e.globalAlpha=d,e.fillStyle="#ffca73",e.fillRect(b-2.7,u-4,5.4,8)):Jd(e,b,u,1.6+v*2.3,n)}e.globalAlpha=1;let c=r*.65,h=oi/2+227*Math.cos(c),p=pc+227*i[3]*Math.sin(c),f=Cr(Math.sin(c),.32);f>0&&(e.globalCompositeOperation="screen",_a(e,h,p,31,s,.7*f),e.globalAlpha=f,Jd(e,h,p,11,"#fffad9"),e.globalAlpha=1),a&&(e.globalCompositeOperation="screen",e.strokeStyle=n,e.globalAlpha=a*.79,e.lineWidth=2,e.beginPath(),e.ellipse(320,375,214+83*(1-a),86+36*(1-a),0,0,st),e.stroke(),_a(e,320,273,220,s,a*.38)),e.restore()}var zc=(e,t,i)=>Math.min(i,Math.max(t,e)),Hc=(e=oi,t=Gi)=>{let i=document.createElement("canvas");return i.width=e,i.height=t,i};function Bg(){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Map,i=new WeakMap,r=uc(2250),a=[],n=1,s=0,o=0,l=!0,c,h,p,f,_=!1,m=!1,x=null,v=H1(d,e),u=()=>document.hidden||!a.length;function b(){c=null;for(let k of t.values())k.key="";T()}function d(k,H,j,$){let ee;if(c===void 0){c=null;try{c=O1(Hc(),b)}catch{c=null}}try{ee=c?.(k,H,j,$)}catch{c=null}return ee||(h||=z1(Hc(),.86),ee=h(k,H,j,$)),ee}function y(k){let H=mc(k.yaw,k.pitch),j=d(k.model,H);zg(k.island.getContext("2d"),k.model,H,j),k.camera=H,k.key=k.yaw+"_"+k.pitch}function S(k,H=!1){let j=H?"cover-"+k:k;if(t.has(j))return t.get(j);let $=Gr[k],ee={id:k,theme:$,model:H?Ng(k):Uo(k),key:"",sky:Hc(),island:Hc(),yaw:$.yaw,pitch:$.pitch,goal:$.yaw,target:$.pitch,rate:0,pulse:-2e3};return Og(ee.sky.getContext("2d"),k),t.set(j,ee),ee}function M(k,H){let j=k.getBoundingClientRect(),$=Math.min(2,Math.max(devicePixelRatio||1,1.33)),ee=zc(Math.ceil(Math.min(k.clientWidth||j.width,(k.clientHeight||j.height)*oi/Gi)*$),156,oi);k.width!==ee&&(k.width=ee,k.height=Math.round(Gi*ee/oi)),H.ctx.setTransform(k.width/oi,0,0,k.height/Gi,0,0)}function w(k,H,j){let{state:$,canvas:ee,ctx:se}=k,ce=r.read()/1e3,X=p?.s!==$;m&&k.zoom&&X&&!e.matches&&($.goal+=j*.28),X&&Math.abs($.rate)>.008&&($.goal+=$.rate*j,$.rate*=Math.exp(-5*j));let ne=$.goal-$.yaw,te=$.target-$.pitch,ae=e.matches||!X?1:1-Math.exp(-13*j);$.yaw+=Math.abs(ne)<5e-4?ne:ne*ae,$.pitch+=Math.abs(te)<5e-4?te:te*ae,$.key!==$.yaw+"_"+$.pitch&&y($),se.clearRect(0,0,oi,Gi),se.drawImage($.sky,0,0),se.drawImage($.island,0,0);let re=Math.max(0,1-(H-$.pulse)/1e3);Hg(se,$.model,$.camera,e.matches?2.25:ce,e.matches?0:re),x?.id===$.id&&kg(se,x.beads,e.matches?0:ce),ee.classList.add("painted")}function A(k){if(s=0,u()){r.pause();return}let j=!!p||m||a.some(({state:X})=>Math.abs(X.goal-X.yaw)>.002)?_?38:17:1e3/(_?16:30);if(!l&&k-o<j-2){s=requestAnimationFrame(A);return}let $=performance.now(),ee=zc(o?(k-o)/1e3:.016,.001,.12);o=k,e.matches||r.advance(k);let se=!1;for(let X of a)if(X.canvas.isConnected)try{w(X,k,ee),se=!0}catch{X.canvas.classList.remove("painted")}l=!1;let ce=performance.now()-$;n=.87*n+.13*ce,n>15&&(_=!0),n<5&&(_=!1),!e.matches&&se?s=requestAnimationFrame(A):r.pause()}function T(){!u()&&!s&&(s=requestAnimationFrame(A))}function E(){let k=document.querySelector("dialog[open]"),H=k||document;if(r.focus(!!k)&&(o=0,k))for(let{state:$,canvas:ee}of a)$.goal=$.yaw,$.target=$.pitch,$.rate=0,ee.classList.remove("held");v.sync(H,!!k);let j=Array.from(H.querySelectorAll("canvas[data-realm]")).filter($=>$.getClientRects().length);j.some($=>$.closest(".observatory"))||(m=!1),p&&!j.includes(p.canvas)&&(p=null),a=j.map($=>{let ee=i.get($);return ee||(ee={canvas:$,state:S($.dataset.realm,!!$.closest(".exhibit")),ctx:$.getContext("2d"),zoom:!!$.closest(".observatory")},i.set($,ee)),M($,ee),ee}),l=!0,a.length?a.some($=>!$.state.camera||!$.canvas.classList.contains("painted"))&&!document.hidden?(s&&cancelAnimationFrame(s),A(performance.now())):T():(cancelAnimationFrame(s),s=0,o=0,r.pause())}let C=k=>a.find(H=>H.zoom&&H.state.id===k)?.state||S(k);function L(k,H){let j=C(k);j.goal+=H,j.rate=0,j.pulse=performance.now(),l=!0,T()}function R(k){let H=C(k),j=Math.round((H.goal-H.theme.yaw)/(2*Math.PI));H.goal=H.theme.yaw+j*2*Math.PI,H.target=H.theme.pitch,H.rate=0,l=!0,T()}function I(k){return m=k&&!e.matches,T(),m}function N(k){let H=t.get(k);!H||e.matches||(H.pulse=performance.now(),T())}function P(k){if(!p||k.pointerId!==p.pointer)return;let{s:H,canvas:j,drag:$,velocity:ee}=p;p=null,$&&k.type==="pointerup"&&(f={button:j.closest("button")||j,time:performance.now()},H.rate=e.matches?0:zc(ee,-3.8,3.8)),j.classList.remove("held"),j.hasPointerCapture(k.pointerId)&&j.releasePointerCapture(k.pointerId),l=!0,T()}document.addEventListener("pointerdown",k=>{if(f=null,k.button!==0||!k.isPrimary||p)return;let H=k.target.closest("canvas[data-realm]"),j=i.get(H);if(!j)return;let $=j.state,ee=H.getBoundingClientRect();p={canvas:H,s:$,pointer:k.pointerId,x:k.clientX,y:k.clientY,yaw:$.yaw,pitch:$.pitch,last:k.clientX,at:performance.now(),drag:!1,velocity:0,width:Math.max(100,ee.width)},$.rate=0,$.goal=$.yaw,$.pulse=performance.now(),T()}),document.addEventListener("pointermove",k=>{let H=p;if(H&&k.pointerId===H.pointer){let j=k.clientX-H.x,$=k.clientY-H.y;if(!H.drag&&Math.abs(j)<6)return;if(!H.canvas.isConnected||!H.canvas.getClientRects().length){p=null;return}if(!H.drag){H.drag=!0;try{H.canvas.setPointerCapture(k.pointerId)}catch{p=null;return}H.canvas.classList.add("held")}let ee=performance.now();H.velocity=(k.clientX-H.last)*4200/(H.width*Math.max(8,ee-H.at)),H.last=k.clientX,H.at=ee,H.s.goal=H.yaw+j*4.2/H.width,H.s.target=zc(H.pitch+$*.55/H.width,.18,.56),l=!0,T();return}},{passive:!0}),document.addEventListener("pointerup",P),document.addEventListener("pointercancel",P),document.addEventListener("lostpointercapture",P),document.addEventListener("click",k=>{f&&performance.now()-f.time<550&&f.button.contains(k.target)&&k.detail!==0&&(k.preventDefault(),k.stopImmediatePropagation()),f=null},!0),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(s),s=o=0,r.pause(),p?.canvas.classList.remove("held"),p=null):E()}),e.addEventListener?.("change",()=>{e.matches&&(m=!1),E()}),window.addEventListener("resize",E,{passive:!0});function O(k){x=Us(k)}return{sync:E,spin:L,reset:R,auto:I,pulse:N,score:O,pieces:v}}function Vg(e,t){let i=e?.room.game,r=t?.room.game;if(!i||!r||i.gameId!==r.gameId||t.room.status!=="playing")return{};if(r.gameType==="avalon"&&r.missionResults.length>i.missionResults.length)return{seal:r.missionResults.length};if(r.gameType==="undercover"&&r.phase==="vote"&&r.ballot>1&&i.phase!=="vote")return{runoff:!0};if(i.phaseId!==r.phaseId||i.phase!==r.phase)return{};let a={vote:"voted",mission:"missionSubmitted",speech:"speechDone",speaking:"speechDone",discussion:"speechDone"}[r.phase];return a&&!e.privateView?.[a]&&t.privateView?.[a]?{received:!0}:{}}function Qd(e,t){return e==="inspect"||e==="gear"&&t?.item==="lens"?"find":e==="gear"&&t?.item==="polygraph"?"notes":e==="draw"?"equipment":e==="keep"?"kept":""}function Gg(e,t,i){if(!t||!i||t.gameId!==i.gameId||t.phase===i.phase)return"";let r={selectTeam:"组队已确认",finishSpeech:"发言完毕",speechDone:"发言完毕",vote:"你已投票",mission:"任务牌已提交",showFile:"已公开底牌",lock:"档案已确认",keep:"装备已保留"}[e],a={speech:"开始讨论",vote:"开始投票",speaking:"下一位发言",vote_result:"查看投票结果",round_result:"查看揭晓",mission:"执行任务",mission_result:"查看任务结果",turn:"继续行动",aim:"确认指向",settlement:"查看结果"}[i.phase];return r&&a?r+" · "+a:""}function $g(e,t){return e.privateView.notes.find(i=>i.targetId===t.targetId&&i.slot===t.slot)}function Wg(e,t){return!e?.hand||!t?.hand?!1:!!e.actions?.keep==!!t.actions?.keep&&!!e.actions?.gear==!!t.actions?.gear&&e.hand.length===t.hand.length&&e.hand.every((i,r)=>i.id===t.hand[r].id)}var iS={avalon:"王庭已点亮烽火，谁值得托付下一次远征？",undercover:"月色隐去面孔，只有言语会留下痕迹。",cipher:"灯塔扫过雾港。今晚，谁会替你作证？"};function No(e,t,i,r="",a=t,n=0){if(a)return`<div class="observatory scene-look ${e}" data-id="${e}">
    <h2 id="dialog-title">${At[e].name}${n?" · "+n+" 人":""}</h2>
    <div class="preview-port"><div class="scene-preview complete-board" data-ensemble="${e}"></div></div>
    <div class="preview-bar"><small>拖动空地调整视角</small>${ie("close",t?"回到桌面":"返回开桌设置","secondary")}</div>
  </div>`;let s=(o,l,c)=>ie("rotate",oe(l,19),"tool rotate-world",!1,'aria-label="'+o+'" data-dir="'+c+'"');return`<div class="observatory ${e}" data-id="${e}">
    ${t||n?`<div class="exhibit-tabs">${ie("showTable","对局场景","inline",!1,'aria-pressed="'+a+'"')}${ie("showIsland","场景模型","inline",!1,'aria-pressed="'+!a+'"')}</div>`:`<div class="small-type">${At[e].name}</div>`}
    <h2 id="dialog-title">${Gr[e].title}${a&&n?" · "+n+" 人桌":""}</h2>
    <div class="globe"><div class="plinth-shadow"></div>${wo(e)}</div>
    <div class="orbit-controls">
    ${s("向左转动场景","back","-1")}
    ${i?"":ie("autoOrbit",oe("pivot",18)+"<span>自动旋转</span>","inline auto-orbit",!1,'aria-pressed="false"')}
    ${s("向右转动场景","arrow","1")}
    ${s("恢复默认视角","replay","0")}
    </div>
    <small>左右拖动或用方向键转动</small>
    <p class="${r?"legend":""}">${r||iS[e]}</p>
    ${ie("close",t?"回到桌面":"返回开桌设置","secondary")}
  </div>`}function qg(e,t){let i=t?.game;if(!e||!i||e.gameId!==i.gameId||t.status!=="playing")return null;let r=e.phaseId!==i.phaseId;if(i.gameType==="cipher"){let a=i.events.at(-1);if(!a||a.number===e.events.at(-1)?.number)return null;let{code:n,by:s,target:o}=a,l=["fire","wound","out"].includes(n),c=["vouch","witness","aid","return","withdraw"].includes(n);return{from:s,to:o?[o]:[""],kind:l?"clash":c?"rescue":n==="inspect"?"trail":"seal"}}return i.gameType==="undercover"?i.phase==="speaking"&&i.currentSpeakerId!==e.currentSpeakerId?{from:e.currentSpeakerId,to:[i.currentSpeakerId],kind:"trail"}:r&&i.phase==="round_result"?i.lastVote.tied?{to:i.lastVote.tiedIds,kind:"seal"}:{to:[i.lastVote.eliminatedId],kind:"clash"}:r&&i.phase==="vote"?{to:[""],kind:"seal"}:null:r?i.phase==="select"?{from:e.captainId,to:[i.captainId],kind:"trail"}:i.phase==="speech"?{from:i.captainId,to:i.selectedIds,kind:"seal"}:i.phase==="vote_result"?{to:i.selectedIds,kind:i.lastVote.approved?"rescue":"clash"}:i.phase==="mission_result"?{to:[""],kind:i.lastMission.success?"rescue":"clash"}:i.phase==="assassination"?{to:[""],kind:"clash"}:null:null}var jg=e=>Math.max(-1,Math.min(1,e));function Xg(e){let t,i,r=0,a=0,n=0,s=0,o=0,l=0,c=0,h=!1;function p(){if(t)for(let v of["--rx","--ry","--mx","--my","--gloss"])t.style.removeProperty(v);cancelAnimationFrame(i),i=0,s=o=l=c=a=n=0,t=null}function f(v){if(i=0,!t?.isConnected||document.hidden||e.matches)return p();let u=Math.max(.002,Math.min(.032,(v-r)/1e3));r=v;for(let b=0;b<2;b++){let d=u*.5;l+=(290*(a-s)-27*l)*d,c+=(290*(n-o)-27*c)*d,s+=l*d,o+=c*d}t.style.setProperty("--mx",50+50*s+"%"),t.style.setProperty("--my",50+50*o+"%"),t.style.setProperty("--rx",-o*4.2+"deg"),t.style.setProperty("--ry",s*6.4+"deg"),t.style.setProperty("--gloss",h?".9":"0"),Math.abs(s-a)+Math.abs(o-n)+Math.abs(l)+Math.abs(c)>.005?i=requestAnimationFrame(f):h||p()}function _(v,u,b){v&&v!==t&&(p(),t=v),t&&(h=!!v,a=u,n=b,i||(r=performance.now()-16,i=requestAnimationFrame(f)))}function m(v){if(e.matches||document.hidden||!v.isPrimary)return;let u=v.target.closest(".poster,.role-window,.card-back,.kit-list>div");if(u&&!u.querySelector(".miniature.held,.piece-mesh.held")){let b=u.getBoundingClientRect();_(u,jg(2*(v.clientX-b.left)/b.width-1),jg(2*(v.clientY-b.top)/b.height-1))}else h&&_(null,0,0)}function x(){h&&_(null,0,0)}return document.addEventListener("pointermove",m,{passive:!0}),document.addEventListener("pointerdown",m,{passive:!0}),document.addEventListener("pointerup",v=>{v.pointerType!=="mouse"&&x()}),document.documentElement.addEventListener("pointerleave",x),document.addEventListener("pointercancel",x),document.addEventListener("visibilitychange",p),e.addEventListener?.("change",p),p}var ct=e=>document.querySelector(e),Ce=ct("#panel"),Wi=ct("#shell");function rS({target:e}){e?.classList?.contains("portrait-strip")&&e.naturalWidth>0&&(e.classList.add("ready"),e.parentElement?.classList.add("has-art"))}document.addEventListener("load",rS,!0);window.addEventListener("online",()=>{for(let e of document.querySelectorAll(".portrait-strip:not(.ready)"))e.complete&&!e.naturalWidth&&(e.src=e.src)});var Jg=location.pathname.replace(/invite-(avalon|undercover|cipher)\.html$/,""),ot=J0(ct('meta[name="roundtable-service"]')?.content,()=>localStorage),rf=ot?"rt.wechat.":"rt.",or=0,Ir=null,Hs=null,zs=0,Fo=!1,ks=[null],Oo=null,aS=Mg(ct("#dust")),Li=matchMedia("(prefers-reduced-motion: reduce)"),_r=Bg(),Qg=matchMedia("(max-width:860px)"),hf=Xg(Li),Zg=0,ya=null,Bc=null,af=null,Fs=lr("fixedView",!1),Zr=null,jc=0;function e2(){clearTimeout(jc),Zr&&(Zr=null,le?.room.status==="settled"&&Fi())}function df(){ya?.dispose(),ya=null}function nS(){let e=Ce.open&&Ce.querySelector(".scene-preview")||null;if(e!==af&&(Bc?.dispose(),Bc=null,af=e,e&&(Bc=pd(e,{preview:!0}))),e&&Et){let t=le?Kl(le.room,le.me):a0(Et.id,Et.count,Pt.avatar);Bc.update(t,{still:Li.matches})}}function sS(){return Ce.open||document.body.classList.contains("chat-open")}function qc(e){let t=ct(".play-surface");if(!t)return;let i=le.room.status==="settled"&&!Zr;t.classList.toggle("result-page",i);let r=ct(".scene-camera");if(r){r.hidden=i;let o=Fs||Li.matches,l=Li.matches?"已减少动态效果":o?"开启自动运镜":"固定视角";r.disabled=Li.matches,r.title=l,r.setAttribute("aria-label",l),r.setAttribute("aria-pressed",String(o))}if(i)return df();let a=Zr?"result":Lo(le,tt).type,n=!!tt.mode||["team","vote","target"].includes(a),s=[...t.querySelectorAll(".scene-keys .seat")];ya||(ya=pd(t.querySelector(".scenery"),{paused:sS,thunder:bg})),ya.update(Kl(le.room,le.me),{restore:e,still:Li.matches,lock:Fs,aiming:n,chosen:n0(le.room,tt,a),interactive:n?s.map((o,l)=>o.tagName==="BUTTON"&&!o.disabled?l:-1).filter(o=>o>=0):null}),(tt.mode||tt.early)&&ya.overview?.()}function ja(){cancelAnimationFrame(Zg),Zg=requestAnimationFrame(()=>{ya?.refresh();try{nS()}catch{af?.classList.add("unavailable")}try{_r.sync()}catch{document.body.classList.add("static-worlds")}})}function lr(e,t,i="localStorage"){try{return JSON.parse(window[i].getItem(rf+e))??t}catch{return t}}function li(e,t,i="localStorage"){try{t===null?window[i].removeItem(rf+e):window[i].setItem(rf+e,JSON.stringify(t))}catch{}}function oS(){return[...crypto.getRandomValues(new Uint8Array(20))].map(e=>e.toString(16).padStart(2,"0")).join("")}function lS(){if(!ot)return{nickname:"赤狐",avatar:0};try{for(let e of["seat","preset","paper-open"])sessionStorage.removeItem("rt.night."+e);if(!ot.exists()){let e=JSON.parse(localStorage.getItem("rt.night.profile")||"null");if(typeof e?.nickname=="string"&&e.nickname.trim()&&Number.isInteger(e.avatar)&&mr[e.avatar])return{nickname:Array.from(e.nickname.trim()).slice(0,10).join(""),avatar:e.avatar}}}catch{}return lc()}var Pt=lr("profile",lS());ot&&ot.exists()&&(or=lr("revision",0));var Lr=lr("sound",!1),En=lr("scenic",!0)!==!1,le=null,Et=null,Os=null,He="",Bo="",Xc="",Ma=null,Yg,nf,ko,hi=lr("seat",null,"sessionStorage"),tt={},sf,ef=!1,zo=0,Wa=0,Zc=-1,$a="012",$r=null,Xt=null,Wr=[],Vc=0,$c,Tn,An,t2=0,Gc=null,Wc="",Ns=0,Xr=0,Rn=0,i2=!0,Yc="";Vd(Lr);var Bs=Ig({hide:cS,hasDraft:()=>le?.room.status==="playing"&&bc(tt)});function cS(){if(bc(tt)&&ct("#game-area")?.contains(document.activeElement)&&document.activeElement.blur(),["archive","restoreBook","confirmBook","eraseBook"].includes(He)){Hs=null,Dt();return}let e=He==="revealed";lf(),He&&["move","notes","find","equipment","assassinate","peek"].includes(He)&&Dt(),$a="012",$r=null,e&&le?.room.status==="playing"&&$e("private",ar(le,!1)),le?.room.status==="playing"&&bc(tt)&&(wa(),Fi())}function jt(e){clearTimeout(Yg);let t=ct("#alerts");t.replaceChildren(),Ce.querySelector(".local-alert")?.remove();let i=Ce.open?document.createElement("div"):t;Ce.open&&(i.className="local-alert",i.role="status",Ce.append(i)),i.textContent=e,Yg=setTimeout(()=>{i===t?i.replaceChildren():i.remove()},le&&e.includes(" · ")?1500:3100)}function Dt(){An=null,Hs=null,Bs.disarm(),He==="move"&&le&&(wa(),Fi()),He="",Tn=null,Ce.close(),Ce.replaceChildren(),hf(),ja(),nf?.isConnected&&nf.focus({preventScroll:!0})}function jr(e=0,t=0){if(!Ps[e]?.items[t]||le||Xt)return;Xr=e,Rn=t,_r.pieces.auto(!1),$e("models",Pg(Xr,Rn,Pt.avatar,Li.matches,i2));let i=Ce.querySelector(".model-chip[aria-pressed=true]");if(i){let r=i.parentElement;r.scrollLeft=i.offsetLeft-r.offsetLeft-(r.clientWidth-i.clientWidth)/2}}function $e(e,t,i=!1){An=null,document.body.classList.contains("chat-open")&&ba(!1),Ce.open||(nf=document.activeElement);let r=Ce.scrollTop,a=He===e,n=a?document.activeElement:null,s=n?.dataset?.act,o=a&&e==="revealed"&&Ce.querySelector(".role-window"),l=a&&(e==="revealed"||e==="curtain")&&!!Ce.querySelector(".role-window.original");He==="config"&&e!=="config"&&Et&&(Et.expanded=!!Ce.querySelector("details")?.open),e!=="confirmBook"&&(Hs=null),He=e,Ce.className=i?"wide":"",Ce.dataset.kind=e;let c=le?.room.game?.duel&&e!=="leave",h=c?'<div class="duel-watch">'+oe("clock",15)+'对峙剩余 <strong data-side-clock role="timer"></strong></div>':"";Ce.innerHTML=ie("close",oe("close",20),"tool dismiss",!1,'aria-label="关闭"')+h+t;let p=o&&Ce.querySelector(".role-window");if(p&&o.querySelector("[data-piece]")?.dataset.piece===p.querySelector("[data-piece]")?.dataset.piece&&o.querySelector(".role-live")?.textContent===p.querySelector(".role-live")?.textContent)p.replaceWith(o),o.parentElement.classList.add("updated");else if(l){let f=Ce.querySelector(".print-toggle");f&&r2(f,!0)}if(c&&o2(),Ce.open||Ce.showModal(),Ce.scrollTop=a?r:0,hf(),ja(),a){if(s){let _=[...Ce.querySelectorAll("button[data-act]:not(:disabled)")].find(x=>x.dataset.act===s&&x.dataset.i===n.dataset.i&&x.dataset.id===n.dataset.id&&x.dataset.dir===n.dataset.dir&&x.dataset.key===n.dataset.key&&x.dataset.value===n.dataset.value),m=_;if(e==="models"&&s==="pickModel"){let x=n.classList.contains("model-chip")?".model-chip[aria-pressed=true]":n.classList.contains("next")?".tool.next":".tool.prev";m=Ce.querySelector(x)||_}m?.focus({preventScroll:!0})}}else{let f=e==="join"&&Ce.querySelector("input:not([type=checkbox])")||Ce.querySelector("#dialog-title")||Ce.querySelector(".dismiss");f?.matches("h2,strong")&&(f.tabIndex=-1),f?.focus({preventScroll:!0})}["revealed","move","notes","find","equipment","assassinate","peek","restoreBook","confirmBook","eraseBook"].includes(e)?Bs.arm():Bs.disarm()}function r2(e,t){e.closest(".role-window").classList.toggle("original",t),e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"查看立体棋子":"查看原画"),e.innerHTML=oe(t?"cube":"photo",15)+"<span>"+(t?"立体":"原画")+"</span>"}function ff(){if(He==="resumePrompt"){Dt(),Cn();return}if(["restoreBook","confirmBook","bookOptions","eraseBook"].includes(He))return n2();if(He==="models"&&Yc==="config"&&Et&&!le){Yc="",$e("config",fa(Et,Pt),!0),Ce.querySelector("[data-act=browse]")?.focus({preventScroll:!0});return}if(He==="world"&&!le)return $e("config",fa(Et,Pt),!0);if(He==="library"&&Xc==="guide")return of("cipher",Bo);if(He==="library"&&Xc==="config"||He==="guide"&&Bo==="config")return $e("config",fa(Et,Pt),!0);Dt()}Ce.addEventListener("cancel",e=>{e.preventDefault(),ff()});Ce.addEventListener("click",e=>{if(e.target!==Ce)return;let t=Ce.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&ff()});function Sa(){qa=!1,Zr=null,clearTimeout(jc),df(),Wa++,clearTimeout(sf),le=null,hi=null,tt={},Zc=-1,zo=0,Ir=null,clearInterval($c),Wc="",Io("lobby"),_r.score(null),li("seat",null,"sessionStorage"),li("preset",null,"sessionStorage"),Dt(),document.title="圆桌密令 · 游戏大厅",document.body.classList.remove("chat-open"),ct("#connection").textContent="",Cn()}var Vs=Z0(e=>{let t=Wi.querySelector(".hall-sky");if(!t||le||Xt){Vs.stop();return}let i=Wi.querySelector(".welcome h1");i&&i.textContent!==e.title&&(i.textContent=e.title),!(t.dataset.sky===e.id&&!(t.complete&&!t.naturalWidth))&&(t.dataset.sky=e.id,t.classList.remove("lit"),t.src="./art/night/"+e.file)});Wi.addEventListener("load",({target:e})=>{e.classList?.contains("hall-sky")&&e.naturalWidth&&e.classList.add("lit")},!0);Wi.addEventListener("error",({target:e})=>{e.classList?.contains("hall-sky")&&!e.src.endsWith("/wintergarden.webp")&&(e.dataset.sky="fallback",e.src="./art/night/wintergarden.webp")},!0);function Vo(){!document.hidden&&Wi.querySelector(".hall-sky")?Vs.start():Vs.stop()}window.addEventListener("pageshow",Vo);window.addEventListener("pagehide",Vs.stop);window.addEventListener("online",Vo);document.addEventListener("visibilitychange",Vo);function Cn(){let e=ot?{active:Ir,linked:or>0}:null;if(G1(Wi,Pt,En,e))return Vo();hf(),Wi.innerHTML=$1(Pt,Lr,En,e,Mo()),Vo(),ja()}function Gs(e){Pt={nickname:e.nickname,avatar:e.avatar},or=e.revision||0,li("profile",Pt),ot&&li("revision",or)}async function Kc(){if(!ot?.exists())return;let e=++zs;try{let t=await $s({op:"book"});if(e!==zs||le||Xt||hi)return;t.profile?Gs(t.profile):or&&(ot.forget(),Gs(lc()),jt("原存档已失效，请重新保存名片。")),Ir=t.active,(!Ce.open||Ir)&&Cn()}catch{e===zs&&jt("云存档暂时无法连接，网络恢复后会重试。")}}async function pf(e){if(!ot){Gs(e);return}if(or&&Pt.nickname===e.nickname&&Pt.avatar===e.avatar)return;++zs;let t=await $s({op:"save",nickname:e.nickname,avatar:e.avatar,revision:or});Gs(t.profile)}function a2(){Os={...Pt},$e("profile",q1(Pt,ot?{linked:!!or}:null))}function n2(){!ot||le||Xt||$e("archive",t1(Pt,or>0))}function s2(){++zs,ot.forget(),li("profile",null),li("revision",null),Pt=lc(),or=0,Ir=null,ks=[null],Oo=null,Sa()}async function Ho(e){if(Fo||Ma)return;let t=document.activeElement;Fo=!0,document.body.classList.add("busy"),t?.setAttribute("aria-busy","true");try{await e()}catch(i){i.code==="PROFILE_CHANGED"&&(await Kc(),He==="profile"&&a2()),jt(typeof i.code=="string"?i.message:"暂时连接不上云存档，请重试。")}finally{t?.removeAttribute("aria-busy"),document.body.classList.remove("busy"),Fo=!1}}async function tf(e){if(!ot)return $e("history",X1(lr("history",[]).filter(i=>Object.hasOwn(At,i.id))));let t={ok:!0,total:0,wins:0,before:null,entries:[]};return ot.exists()?Ho(async()=>{let i=await $s({op:"history",before:e.at(-1)});le||Xt||(ks=e,Oo=i.before,$e("history",vd(Pt,i,e.length)),Ce.scrollTop=0)}):$e("history",vd(Pt,t))}function uS(){!ot||!Ir?.token||le||Xt||(++Wa,Dt(),hi=Ir.token,li("seat",hi,"sessionStorage"),Ir=null,history.replaceState(null,"",Jg),Wi.innerHTML='<main class="lobby">'+vf()+"</main>",gf())}function Kg(e){Et={id:e,count:5,options:{},expanded:!1},$e("config",fa(Et,Pt),!0)}function of(e,t){Bo=t;let i=e==="cipher"?ie("library",oe("book",16)+"实体版装备索引","inline physical-help"):"";$e("guide",K0(e)+i+`<div class="guide-bottom">${ie("rulesBack",t==="game"?"回到桌面":t==="config"?"返回开桌设置":"开始游戏","primary",!1,'data-id="'+e+'"')}</div>`)}function hS(e){if(ot)return;let{room:t}=e,i=t.game,r=lr("history",[]);r.some(a=>a.key===i.gameId)||(r.unshift({key:i.gameId,id:t.settings.gameType,at:new Date().toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),count:t.players.length,...Dc(e)}),li("history",r.slice(0,30)))}function ba(e){let t=ct(".conversation");if(!t)return;e=!!e&&Qg.matches;let i=document.body.classList.contains("chat-open");document.body.classList.toggle("chat-open",e),ya?.refresh();for(let r of Wi.querySelectorAll(".table-bar, #game-area, #personal, .chat-preview"))r.inert=e;e?(i||(Gc=document.activeElement),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),ct("#messages").scrollTop=ct("#messages").scrollHeight,ct(".chat-preview")?.classList.remove("unread"),t.focus({preventScroll:!0})):i&&(t.removeAttribute("role"),t.removeAttribute("aria-modal"),Gc?.isConnected&&Gc.focus({preventScroll:!0}),Gc=null)}Qg.addEventListener?.("change",()=>ba(!1));document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!document.body.classList.contains("chat-open"))return;let t=ct(".conversation"),i=Array.from(t.querySelectorAll('button:enabled,input:enabled,[tabindex="0"],#messages')).filter(n=>n.getClientRects().length),r=i[0],a=i.at(-1);(document.activeElement===t||document.activeElement===(e.shiftKey?r:a))&&(e.preventDefault(),(e.shiftKey?a:r)?.focus())});function dS(e){let t=ct(".chat-context"),i=e.room.game;if(!t)return;let r=i?.phase,a=e.room.status==="playing"&&(Cs(e)?.can||r==="vote"&&e.privateView.alive!==!1&&!e.privateView.voted||r==="select"&&i.captainId===e.me||r==="mission"&&i.selectedIds.includes(e.me)&&!e.privateView.missionSubmitted||r==="turn"&&i.actorId===e.me||r==="aim"&&i.actorId===e.me||(r==="keep"||r==="disclose")&&i.keeperId===e.me||r==="duel");if(t.hidden=!a,!a)return;let n={vote:"轮到你投票",select:"你是队长，请选队",mission:"轮到你出牌",turn:"轮到你行动",aim:"请确认指向",keep:"请选择保留的装备",disclose:"请选择要公开的底牌",duel:"对峙进行中"},s=Cs(e)?.can?Id:n[r];t.dataset.phase!==r&&(t.dataset.phase=r,t.innerHTML=oe("flag",16)+"<span>"+s+"</span>回桌"+oe("right",15))}function fS(e){let t=ct("#messages"),i=e.messages,r=i.at(-1);if((r?.id||0)===Zc)return;let a=t.scrollHeight-t.scrollTop-t.clientHeight<65,n=t.scrollTop;Zc=r?.id||0,t.innerHTML=i.length?i.map(l=>gg(e,l)).join(""):'<div class="silence">'+oe("chat",30)+"<p>这里还很安静</p><small>可以当面说，也可以在这里讨论。</small></div>",t.scrollTop=a||r?.playerId===e.me?t.scrollHeight:n;let s=e.room.players.find(l=>l.id===r?.playerId),o=ct(".chat-preview");o.innerHTML=oe("chat",17)+"<span>"+(s?e.room.players.indexOf(s)+1+" 号 "+Se(s.nickname)+"　"+Se(r.text):"打开同桌讨论")+"</span>"+oe("right",16),o.classList.toggle("unread",!!r&&r.playerId!==e.me&&!document.body.classList.contains("chat-open"))}function wa(){tt={mode:"",player:"",slot:null,own:null,players:[],early:!1}}function o2(){let e=Ce.querySelector("[data-side-clock]");if(!e)return;let t=Math.max(0,Math.ceil((Ns-performance.now())/1e3)),i=t?t+" 秒":"结算中";e.textContent!==i&&(e.textContent=i),e.parentElement.classList.toggle("urgent",t<6)}function mf(){clearInterval($c);let e=ct("[data-until]");if(!e){Wc="";return}let t=Math.max(0,le.privateView?.remainingMs??Number(e.dataset.until)-Date.now()),i=le.room.game.gameId+":"+e.dataset.until,r=performance.now()+t;Ns=i===Wc?Math.min(Ns,r):r,Wc=i;let a=ct(".deadline-line"),n=e.closest(".center-mark");function s(){let o=Math.max(0,Math.ceil((Ns-performance.now())/1e3)),l=o?o+" 秒":"结算中";if(e.textContent!==l&&(e.textContent=l),Ce.open&&o2(),a){let c=Math.min(1,Math.max(0,(Ns-performance.now())/24e3));a.style.setProperty("--left",c),n?.style.setProperty("--life",c),n?.classList.toggle("urgent",o<6),a.classList.toggle("last",o<6)}(!o||!e.isConnected)&&clearInterval($c)}s(),Ns>performance.now()&&($c=setInterval(s,200))}var qa=!1;function Fi(e=!1,t={}){let i=ct("#game-area"),{room:r,me:a}=le,n=r.game,s=qa;_r.score(r),qa=!1;let o=i.contains(document.activeElement)?document.activeElement.dataset:null,l=pg(le,tt,Zr);if(i.source===l){qc(s);return}let c=new Set([...i.querySelectorAll(".crew-seat i")].map(p=>p.textContent));i.source=l,i.innerHTML=l,qc(s);let h=i.querySelector(".actions .ack");if(!Li.matches&&!document.hidden&&!Ce.open&&(t.received&&h?.classList.add("received"),t.seal&&i.querySelector('.stamp[data-i="'+t.seal+'"]')?.classList.add("sealed-now"),t.runoff&&i.querySelector(".scene-keys")?.classList.add("runoff"),n?.phase==="select"&&n.captainId===a&&tt.players.length))for(let p of i.querySelectorAll(".crew-seat"))c.has(p.querySelector("i").textContent)||p.classList.add("joined");ja(),mf(),e&&!ya&&r.status!=="settled"&&i.firstElementChild.classList.add("arrive"),o?.act&&[...i.querySelectorAll("button")].find(f=>f.dataset.act===o.act&&f.dataset.id===o.id&&f.dataset.i===o.i)?.focus({preventScroll:!0})}function l2(e){try{return mS(e),!0}catch(t){return console.error("Table view could not be rendered:",t.name),Ce.close(),Ce.replaceChildren(),He="",le=null,hi=e.token,li("seat",hi,"sessionStorage"),Wi.innerHTML='<main class="lobby"><h2>桌面暂时无法显示</h2>'+ie("retry","重新载入本桌","primary")+ie("home","返回大厅","secondary")+"</main>",!1}}function pS(e,t){let i=e.room.game;return i?i.phase==="duel"||i.currentSpeakerId===e.me&&t?.currentSpeakerId!==e.me||i.phaseId!==t?.phaseId&&(["vote","mission","speech","assassination"].includes(i.phase)||i.actorId===e.me||i.keeperId===e.me||i.captainId===e.me):!1}function mS(e){if(le&&(e.token!==le.token||e.version<le.version))return;if(le&&e.version===le.version){e.room.game?.duel&&(le=e,mf());return}let t=le,i=e.room.game,r=t?.room.game,a=e.room.settings.gameType;if(a==="cipher"&&i&&i.variant!=="harbour-1"){Sa(),jt(ot?"规则版本已更新，请刷新后再试。":"本机服务仍在使用旧规则，请从新版启动器进入。");return}let n=!le||r?.gameId!==i?.gameId,s=n&&!qa,o=n||i?.phaseId!==r?.phaseId,l=a==="cipher"&&i,c=e.room.status==="settled";(n||!c)&&(Zr=null,clearTimeout(jc)),c&&!n&&!qa&&!Li.matches&&!document.hidden&&t.room.status==="playing"&&(Zr=Z1(t,e),Zr&&(jc=setTimeout(e2,2500))),le=e,(!hi||hi!==e.token)&&(hi=e.token,li("seat",hi,"sessionStorage")),n&&(li("preset",Rd(e.room.settings),"sessionStorage"),Dt(),Xc="",ba(!1),document.title=At[a].name+" · 圆桌密令",Io(a),$a="012",$r=null,Vs.stop(),df(),Wi.innerHTML=mg(e,Lr),Zc=-1);let h=l&&i.phase==="duel"&&(!r?.duel||r.duel.to!==i.duel.to||n);if((h||c&&(n||t?.room.status!=="settled"))&&(ba(!1),He&&He!=="leave"&&Dt(),h&&ct("#alerts").replaceChildren()),l&&!e.privateView?.actions?.lock&&($a="012",$r=null),i?.phase==="vote"&&e.privateView?.voted&&!tt.early&&(tt.players=[],tt.approved=null,delete tt.ballot),r?.duel&&i&&!i.duel&&!c&&Ce.open&&Ce.querySelector("[data-side-clock]")){let d=!Ma&&["move","equipment"].includes(He);Dt(),d&&jt("对峙已结束，未提交的操作已收起")}if(He==="peek"&&o&&lf(),(He==="world"||He==="seat")&&pS(e,r)&&Dt(),o){wa();let d=An&&l&&An.gameId===i.gameId&&!h&&!i.duel&&e.privateView.alive&&!c;if((["assassinate","replace","seat","equipment-cover"].includes(He)||He==="move"&&!d||c)&&Dt(),l&&!d&&["equipment","notes"].includes(He)&&(e.privateView.alive!==t?.privateView.alive||r?.duel||h?Dt():He==="equipment"?Wg(t.privateView,e.privateView)||$e("equipment",Co(e)):e.privateView.actions.keep?$e("equipment",Co(e,!0)):JSON.stringify(e.privateView.notes)!==JSON.stringify(t.privateView.notes)&&$e("notes",Pc(e))),c)hS(e),It("done"),!Zr&&!Li.matches&&aS(innerWidth*.42,innerHeight*.36,24);else if(n||i?.phase!==r?.phase||i?.actorId!==r?.actorId){let y=n?"open":i?.phase==="duel"?"duel":"phase";!n&&i?.phase==="mission_result"?y=i.lastMission.success?"crest":"dim":!n&&i?.phase==="vote_result"?y=i.lastVote.approved?"crest":"dim":!n&&i?.phase==="round_result"?y=i.lastVote.tied?"phase":"dim":!n&&l&&r?.duel&&!i.duel&&(y=qg(r,e.room)?.kind==="rescue"?"rescue":"dim"),It(y)}}else i?.phase==="speaking"&&i.currentSpeakerId===e.me&&r?.currentSpeakerId!==e.me&&It("phase");let p=ga(e),f=e.room.status==="playing",_=f?ie("private",oe("lock",16)+Rc(a),"private-action",!1,'title="点按打开，长按快速查看，松开收起"'):"",m=f&&l?ie("equipment",oe("case",16)+"装备"+(e.privateView.hand.length?" · "+e.privateView.hand.length:""),"gear-action"):"",x=`<div class="my-seat">${Si(p.avatar)}<span>${Se(p.nickname)}<small>${p.isHost?"房主":"玩家"} · ${e.room.players.indexOf(p)+1} 号位</small></span>${_}${m}</div>`,v=ct("#personal");v.source!==x&&(v.innerHTML=x,v.source=x);let u=e.room.players.filter(d=>d.bot).length;ct("#roster").textContent=e.room.players.length+" 人"+(u?" · "+u+" 位虚拟桌友":"");let b=f&&e.privateView?.alive===!1;ct("#talk input").disabled=ct("#talk button").disabled=b,ct("#talk input").placeholder=b?"出局后仅可旁观":"说点什么…",ct('.table-bar [data-act="notes"]')?.toggleAttribute("hidden",!f),Fi(n||r?.phase!==i?.phase,Vg(t,e)),fS(e),dS(e),f&&s&&!h&&l&&e.privateView.actions.keep?$e("equipment-cover",fg()):f&&s&&!h?(ba(!1),$e("private",ar(e,!1))):f&&l&&["revealed","peek"].includes(He)&&JSON.stringify(t?.privateView?.files)!==JSON.stringify(e.privateView.files)?(lf(),$e("private",ar(e,!1))):f&&He==="revealed"&&o?l?$e("revealed",ar(e,!0)):!l&&r?.phase!==i?.phase&&$e("revealed",ar(e,!0)):(He==="log"||He==="round")&&gS(),f&&l&&!n&&e.privateView.roleKey!==t.privateView.roleKey&&!h&&He!=="leave"&&(ba(!1),$e("private",ar(e,!1)),jt("你的档案发生变化，请重新确认身份")),f&&l&&He==="find"&&Tn&&!e.privateView.notes.some(d=>d.targetId===Tn.targetId&&d.slot===Tn.slot&&d.value===Tn.value&&d.turn===Tn.turn)&&(Dt(),jt("底牌已变化，这条线索已移除"))}async function $s(e){return ot?ot.call(e):oc("/api/table",e)}function c2(){zo=0,ct("#connection").textContent=""}function Xa(e=ot?1050:700){clearTimeout(sf),hi&&(sf=setTimeout(gf,document.hidden?15e3:e))}function u2(){let e=W1(le?.room.settings||lr("preset",null,"sessionStorage"));Sa(),Et=e,$e("expired",j1(e))}async function gf(){if(!hi)return;if(ef){Xa();return}ef=!0;let e=hi,t=Wa,i=tt.ballot==="checking"?le?.room.game?.phaseId:null;try{let r=ot?le?.version:void 0,a=await $s({op:"sync",token:e,version:r});if(t!==Wa||e!==hi)return;(zo||!le)&&(qa=!0),c2(),document.hidden||(a.unchanged?(qa=!1,le?.version===a.version&&le?.room.game?.duel&&Number.isFinite(a.remainingMs)&&(le.privateView.remainingMs=a.remainingMs,mf())):l2(a),i&&tt.ballot==="checking"&&a.version===le?.version&&Mc(le,i)&&(tt.ballot="retry",Fi()))}catch(r){if(t!==Wa||e!==hi)return;["NO_ROOM","NO_SESSION"].includes(r.code)?u2():(zo++,ct("#connection").textContent="连接中断，正在重新连接…",!le&&!ct("#reconnect")&&(Wi.innerHTML='<main class="lobby" id="reconnect">'+vf()+ie("home","返回大厅","secondary")+"</main>"))}finally{ef=!1;let r=ot?le?.room.game?.duel?600:le?.room.status==="settled"?2600:le?.room.status==="waiting"?1350:1100:650;Xa(Math.min(7500,r*2**zo))}}function vf(){return"<h2>正在回到房间…</h2>"}async function qr(e,t={}){if(Ma)return!1;let i=e==="create"||e==="join",r={op:e,...t};i||(r.token=hi);let a=i?JSON.stringify(r):null;r.requestId=i&&ko?.signature===a&&Date.now()-ko.time<115e3?ko.id:oS();let n=Wa;Ma=r,document.body.classList.add("busy");let s=document.activeElement;s?.setAttribute("aria-busy","true");try{i&&ot&&await pf({nickname:t.nickname,avatar:t.avatar});let o=await $s(r);if(n!==Wa)return!1;if(ko=null,e==="leave")return Sa(),!0;c2();let l=l2(o);return Xa(),l}catch(o){if(n!==Wa)return!1;if(i&&o.code==="ACTIVE_ROOM"&&o.active)return Ir=o.active,$e("resumePrompt",s1(Ir)),!1;o.code==="PROFILE_CHANGED"&&await Kc();let l=typeof o.code=="string";return i&&!l&&(ko={signature:a,id:r.requestId,time:Date.now()}),!i&&["NO_SESSION","NO_ROOM"].includes(o.code)?(e==="leave"?Sa():u2(),!1):e==="leave"&&!l?(jt("连接中断，请稍后再试"),!1):(i||Xa(0),(e!=="play"||t.action!=="vote"||l&&!["TEMPORARY","NETWORK"].includes(o.code))&&jt(l?o.message:"网络连接失败，请重试"),!1)}finally{Ma=null,s?.removeAttribute("aria-busy"),document.body.classList.remove("busy")}}function xr(e,t={}){let i=le.room.game,{phaseId:r,gameId:a}=i;if(e==="vote"){if(Ma||!Mc(le,r)||["sending","checking"].includes(tt.ballot))return Promise.resolve(!1);wa(),tt.ballot="sending",Fi()}return qr("play",{action:e,payload:t,phaseId:r,gameId:a}).then(n=>{!n&&e==="vote"&&Mc(le,r)&&(tt.ballot="checking",Fi(),Xa(0)),n&&le?.room.game?.phaseId===r&&It("send");let s=n&&Gg(e,i,le?.room.game);return s&&!He&&jt(s),n})}function gS(){let e=He==="round"?Tc(le,t2):Ec(le);if(!e||Ce.source===e)return;let t=[...Ce.querySelectorAll("details[open]")].map(a=>a.dataset.report),i=document.activeElement?.closest("details")?.dataset.report,r=Ce.scrollTop;$e(He,e),Ce.source=e;for(let a of Ce.querySelectorAll("[data-report]"))t.includes(a.dataset.report)&&(a.open=!0),a.dataset.report===i&&a.querySelector("summary")?.focus({preventScroll:!0});Ce.scrollTop=r}function vS(){if(Lr=!Lr,Vd(Lr),Io(Xt?"cipher":le?.room.settings.gameType||"lobby"),li("sound",Lr),It(),He==="tools"){$e("tools",Ed(En,Lr));return}let e=ct('[data-act="sound"]'),t=document.activeElement===e;e.outerHTML=xc(Lr),t&&ct('[data-act="sound"]')?.focus({preventScroll:!0}),jt(Lr?"音效已开启":"音效已关闭")}function xS(){let{players:e,settings:t}=le.room,i=Object.entries(At).filter(([r])=>r!==t.gameType).map(([r,a])=>{let n=e.length<a.min||e.length>a.max;return ie("other",`<span class="mini-art">${xn(r)}</span><span>${a.name}<small>${a.min}–${a.max} 人${n?" · 当前人数不符":""}</small></span>${oe("right")}`,"game-row",n,'data-id="'+r+'"')}).join("");$e("switch",`<div class="sheet"><h2 id="dialog-title">换个游戏</h2><p>保留本桌 ${e.length} 人，选好后直接开始下一局。</p>${i}</div>`)}function _S(e){let{room:t}=le,i=Lo(le,tt);if(t.settings.gameType==="cipher")return tt.mode?uf(tt.mode,e):$e("seat",dg(le,e));if(["team","vote","target"].includes(i.type)){if(tt.players.includes(e))tt.players=tt.players.filter(r=>r!==e);else if(i.type==="team"){if(tt.players.length===t.game.required){jt("队员已选满");return}tt.players.push(e)}else tt.players=[e];It("select"),Fi()}}async function yS(){if(!le){Sa();return}if(le.room.status==="settled"){await qr("leave");return}$e("leave",`<div class="sheet"><h2 id="dialog-title">离开房间？</h2><p>${le.room.status==="playing"?"离开后无法重返本局。有其他真人在场时，虚拟桌友会接替你。":"你的座位会被释放。"}${ga(le).isHost?"房主将自动交给下一位真人，最后一位离开后房间关闭。":""}</p>${ie("close","留在桌边","primary")}${ie("leave","确认离开","secondary")}</div>`)}function bS(){let e=ct("#talk input"),t=e.value.trim();t&&qr("chat",{text:t}).then(i=>{i&&(e.value.trim()===t&&(e.value=""),It("send"))})}var lf=Lg({canOpen(){return Ma||document.hidden||Ce.open||le?.room.status!=="playing"||le.privateView?.actions?.lock||le.room.game?.duel?null:le.room.game.gameId},reveal(){$e("peek",ar(le,!0))},conceal(){He==="peek"&&Dt()}});document.addEventListener("click",async e=>{let t=e.target.closest("button[data-act]");if(!t||t.disabled)return;let{act:i,id:r,i:a}=t.dataset;if(i.startsWith("pf-"))return d2(i.slice(3),t.dataset);if((Ma||Fo)&&!["close","sound","dismiss-chat"].includes(i))return;let n=le?.room.settings.gameType;switch(i){case"retry":return location.reload();case"results":return e2();case"toolbox":return $e("tools",Ed(En,Lr));case"camera":Fs=!Fs,li("fixedView",Fs),qc(!1),jt(Fs?"已固定视角":"已开启自动运镜");return;case"sound":return vS();case"models":return Yc="lobby",It("open"),jr(1,0);case"browse":return He!=="config"?void 0:(Yc="config",It("open"),jr(Number(a),0));case"compare":return He!=="models"||Xr>3?void 0:(i2=a==="1",It("select"),jr(Xr,Rn));case"section":return It("select"),jr(Number(a),0);case"pickModel":return It("select"),jr(Xr,Number(a));case"adopt":{let s=Xl(Xr,Rn);if(He!=="models"||s<0||Number(a)!==s)return;let o=Pt.nickname===mr[Pt.avatar]?mr[s]:Pt.nickname;return Ho(async()=>{await pf({nickname:o,avatar:s}),Cn(),It("open"),He==="models"&&jr(Xr,Rn)})}case"homePiece":{let s=Ce.querySelector("[data-act=spinPiece]");return _r.pieces.auto(!1),s&&(s.setAttribute("aria-pressed","false"),s.querySelector("span").textContent="自动旋转"),_r.pieces.turn()}case"spinPiece":{let s=_r.pieces.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"togglePrint":{r2(t,!t.closest(".role-window").classList.contains("original")),ja();return}case"artMode":{Ce.open&&Dt(),En=!En,li("scenic",En),It("open"),Cn(),ct(".masthead .hall-more")?.focus({preventScroll:!0});return}case"curtain":{let s=Dg(le?.room,le?.messages||[],Number(a));if(!s)return;It("select"),$e("curtain",s),Ce.scrollTop=0;return}case"world":return He==="config"&&(Et.expanded=!!Ce.querySelector("details")?.open),Object.hasOwn(At,r)?(It("open"),$e("world",No(r,!!le,Li.matches,Us(le?.room)?.caption,!0,le?0:Et.count))):void 0;case"showIsland":case"showTable":return He!=="world"?void 0:(cf(),$e("world",No(n||Et.id,!!le,Li.matches,Us(le?.room)?.caption,i==="showTable",le?0:Et.count)));case"rotate":{let s=Ce.querySelector(".observatory")?.dataset.id;if(!s)return;let o=Number(t.dataset.dir);return o?_r.spin(s,o*Math.PI/4):(cf(),_r.reset(s)),It("select")}case"autoOrbit":{let s=_r.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"close":return ff();case"manual":return h2();case"exitManual":return li("paper-open",null,"sessionStorage"),Xt=null,Wr=[],Sa(),$e("config",fa(Et,Pt),!0);case"library":return Xc=He,$e("library",Cg());case"move":return uf(t.dataset.command);case"equipment":return $e("equipment",Co(le));case"notes":return $e("notes",Pc(le));case"checkSeat":return uf("inspect",r);case"sameAim":return xr("aim",{targetId:le.room.game.seats.find(s=>s.id===le.me).markId});case"sortFile":{let s=Number(a);if($r==null)$r=s;else{let o=[...$a];[o[s],o[$r]]=[o[$r],o[s]],$a=o.join(""),$r=null}return It(),$e("revealed",ar(le,!0,$a,$r))}case"lock":return Dt(),xr("lock",{order:$a});case"keep":return He==="equipment"&&le.privateView.actions.keep?.some(s=>s.item===r)?f2("keep",{item:r},t):void 0;case"pickFile":return MS(t);case"cancelMove":return Dt(),wa(),Fi();case"commit":return SS();case"choose":return It("open"),Kg(r);case"instructions":return of(r,"lobby");case"history":return tf([null]);case"older":return Oo?tf([...ks,Oo]):void 0;case"newer":return ks.length>1?tf(ks.slice(0,-1)):void 0;case"profile":case"editCard":return a2();case"archive":return n2();case"resume":return uS();case"restoreBook":return $e("restoreBook",i1(!!or));case"useBook":{if(He!=="confirmBook"||!Hs||!ot)return;++zs;let s=Hs;try{ot.use(s.key)}catch(o){return jt(o.message)}Gs(s.profile),ks=[null],Oo=null,Sa(),Ir=s.active,Cn(),jt("已恢复名片和对局记录");return}case"copyBook":{if(He!=="archive"||!or||!ot?.key())return;try{await navigator.clipboard.writeText(ot.key()),jt("存档码已复制。请妥善保存，不要转发。")}catch{jt("请点「显示存档码」后手动复制。")}return}case"revealBook":{if(He!=="archive"||!or||!ot?.key())return;let s=ct("#backup-value"),o=s.parentElement.hidden;s.parentElement.hidden=!o,t.setAttribute("aria-pressed",String(o)),t.innerHTML=oe("eye",16)+(o?"隐藏存档码":"显示存档码"),s.value=o?ot.key():"",o?(s.select(),Bs.arm()):Bs.disarm();return}case"bookOptions":return $e("bookOptions",a1());case"erasePrompt":return $e("eraseBook",n1());case"forgetBook":ot&&He==="bookOptions"&&(s2(),jt("已在本机退出，原云存档仍保留。"));return;case"avatarGroup":return He!=="profile"||t.getAttribute("aria-pressed")==="true"?void 0:(Ce.querySelectorAll(".look-tab").forEach(s=>s.setAttribute("aria-pressed",s===t)),ct("#looks").innerHTML=Ld(Os.avatar,a==="1"),It("select"));case"avatar":{if(He!=="profile"||!go(Number(a)))return;let s=ct("#nickname");return s.value===mr[Os.avatar]&&(s.value=mr[a]),Os.avatar=Number(a),ct("#pawn-choice").innerHTML=Cd(Os.avatar),ja(),Ce.querySelectorAll(".avatar-option").forEach(o=>o.setAttribute("aria-pressed",o===t)),It()}case"restoreTable":return He==="expired"&&Et?$e("config",fa(Et,Pt),!0):void 0;case"join":return $e("join",_c(Pt,"",!!ot));case"rules":return of(n||Et.id,n?"game":"config");case"rulesBack":return Bo==="game"?Dt():Bo==="config"?$e("config",fa(Et,Pt),!0):Kg(r);case"speechMode":{if(He!=="config")return;Et.options.free=r==="free";for(let s of Ce.querySelectorAll(".speech-options button"))s.setAttribute("aria-pressed",String(s===t));return It("select")}case"setCount":{if(He!=="config")return;let{min:s,max:o}=At[Et.id],l=Number(a);return!Number.isInteger(l)||l<s||l>o||l===Et.count?void 0:(Et.count=l,Et.expanded=!!Ce.querySelector("details")?.open,$e("config",fa(Et,Pt),!0),It("select"))}case"quick":case"create":{let{id:s,count:o,options:l}=Et,c={speechMode:l.free?"free":"ordered",rolePreset:o>=7&&l.advanced?"advanced":"classic",hiddenVote:!!l.hiddenVote,earlyAssassin:!!l.earlyAssassin,undercoverCount:o>=7&&l.double?2:1};await qr("create",{gameType:s,count:o,settings:c,...Pt,quick:i==="quick"});return}case"invite":{let s=["127.0.0.1","localhost","[::1]"].includes(location.hostname),o=md(location.href,le.code,ot?n:null);return $e("invite",`<div class="sheet"><h2 id="dialog-title">邀请同桌</h2>
        <p>${ot?"朋友可在微信输入房间号，也可以通过链接在网页入座。":s?"当前是本机试玩。可在新标签页打开链接，模拟另一位玩家。若要用多部手机，请用局域网入口开桌。":"把链接分享给同一网络的朋友。打开后只需确认昵称，就能入座。"}</p>
        <label for="invite-link">房间号　${le.code}</label>
        <input class="field" id="invite-link" value="${Se(o)}" readonly>
        ${ie("copy-link",oe("copy")+"复制邀请链接","primary")}
        ${ot&&navigator.share?ie("sendInvite","系统分享","secondary"):""}</div>`)}case"sendInvite":{if(!ot||He!=="invite"||!navigator.share||!le)return;try{await navigator.share({title:At[n].name+" · 圆桌密令",text:"一起玩"+At[n].name+" · 房间号 "+le.code,url:md(location.href,le.code,n)})}catch(s){s.name!=="AbortError"&&jt("可改用复制邀请链接")}return}case"copy-link":{let s=ct("#invite-link");s.focus(),s.select();try{await navigator.clipboard.writeText(s.value),jt("已复制邀请链接")}catch{jt("链接已选中，可长按或用快捷键复制")}return}case"copy":try{await navigator.clipboard.writeText(le.code),jt("已复制房间号 "+le.code)}catch{jt("在相同网页输入房间号 "+le.code)}return;case"exit":case"home":return yS();case"addBot":case"start":case"leave":case"rematch":return qr(i);case"ready":return qr("ready",{ready:!ga(le).ready});case"replacePrompt":{let s=le.room.players.find(l=>l.id===r&&l.disconnected);if(!s)return;let o=le.room.status==="waiting";return $e("replace",`<div class="sheet"><h2 id="dialog-title">${o?"移出":"替换"}离线玩家？</h2>
        <p>${Se(s.nickname)} 已超过 90 秒未连接。${o?"移出后座位将空出。":"将由虚拟桌友接手，原玩家无法再回到本局。"}${s.isHost?"你将成为新房主。":""}此操作无法撤销。</p>
        ${ie("replace",o?"确认移出":"确认替换","danger",!1,'data-id="'+r+'"')}${ie("close","再等等","secondary")}</div>`)}case"replace":return Dt(),qr("replace",{targetId:r,gameId:le.room.game?.gameId||""});case"removeBot":return qr("removeBot",{targetId:r});case"switch":return xS();case"other":return qr("rematch",{gameType:r});case"log":return Ce.source=Ec(le),$e("log",Ce.source);case"round":{let s=Tc(le,Number(a));if(!s)return;t2=Number(a),Ce.source=s,It("select"),$e("round",s),Ce.scrollTop=0;return}case"discussion":return ba(!0);case"dismiss-chat":return ba(!1);case"private":return $e("private",ar(le,!1));case"reveal":return $r=null,It("open"),$e("revealed",ar(le,!0,$a));case"early":return Dt(),tt.early=!0,tt.players=[],Fi();case"cancelEarly":return wa(),Fi();case"guestInfo":{let s=vg(le,r);s&&$e("seat",s);return}case"seat":return _S(r);case"vote":return xr("vote",{targetId:tt.players[0]});case"clearTeam":return Lo(le,tt).type!=="team"?void 0:(tt.players=[],It("select"),Fi(),ct(".seat.selectable")?.focus({preventScroll:!0}));case"team":return xr("selectTeam",{selectedIds:tt.players});case"approve":case"reject":{let s=i==="approve";return tt.approved=tt.approved===s?null:s,It("select"),Fi()}case"submitVote":return typeof tt.approved=="boolean"&&xr("vote",{approved:tt.approved});case"undoSpeech":case"discuss":case"endTalk":return xr(i,{});case"success":case"sabotage":return xr("mission",{success:i==="success"});case"target":{let s=le.room.players.find(o=>o.id===tt.players[0]);return s?$e("assassinate",`<div class="sheet"><h2 id="dialog-title">确认刺杀${Se(s.nickname)}？</h2><p>猜错则好人获胜。确认后本局立即结束，无法撤销。</p>
        ${ie("assassinate","确认刺杀","danger")}${ie("close","重新选择","secondary")}</div>`):void 0}case"assassinate":return Dt(),xr("assassinate",{targetId:tt.players[0],early:tt.early});case"speak":return Cs(le)?.can&&xr(n==="undercover"?"finishSpeech":"speechDone",{})}});document.addEventListener("input",e=>{if(e.target.id==="confirm-erase"&&(ct("#erase-book .danger").disabled=e.target.value!=="删除"),e.target.id==="find-item"){let t=new Set(Eg(e.target.value).map(r=>r[1])),i=Array.from(Ce.querySelectorAll("details"));i.forEach(r=>{r.hidden=!t.has(r.dataset.item)}),ct("#match-count").textContent=t.size+" / "+i.length,Ce.querySelector(".no-hits").hidden=t.size>0}e.target.id==="room-number"&&(e.target.value=e.target.value.replace(/\D/g,"").slice(0,6),ct("#join .primary").disabled=e.target.value.length!==6)});document.addEventListener("change",e=>{He==="config"&&e.target.dataset.opt&&(Et.options[e.target.dataset.opt]=e.target.checked,Ce.querySelector(".lineup").innerHTML=Ad(Et),It("select"))});document.addEventListener("submit",async e=>{if(e.preventDefault(),Ma||Fo)return;let t=e.target;if(t.id==="restore-book"&&ot&&He==="restoreBook")return Ho(async()=>{let a=await ot.preview(t.elements.pass.value);He!=="restoreBook"||!t.isConnected||document.hidden||(Hs=a,$e("confirmBook",r1(a.profile)))});if(t.id==="erase-book"&&ot&&He==="eraseBook"&&t.elements.confirm.value==="删除")return Ho(async()=>{await $s({op:"erase",confirm:"erase-my-archive"}),s2(),jt("你的云存档已删除")});if(t.id==="talk")return bS();if(t.id==="seat-name")return d2("name",{value:t.elements.nickname.value});let i=t.elements.nickname?.value.trim();if(!i||!i.replace(/[<>]/g,"").trim())return jt("请输入昵称");let r={nickname:i.replace(/[<>]/g,"").trim(),avatar:t.id==="join"?Pt.avatar:Os.avatar};if(t.id==="join"){if(!await qr("join",{...r,code:t.elements.code.value}))return;history.replaceState(null,"",Jg)}if(t.id==="join"&&!ot&&Gs(r),t.id==="profile")return Ho(async()=>{await pf(r),t.isConnected&&Dt(),Cn(),jt(ot?"名片已保存到云端":"名片已更新")})});function cf(){_r.auto(!1);let e=Ce.querySelector(".auto-orbit");e&&(e.setAttribute("aria-pressed","false"),e.querySelector("span").textContent="自动旋转")}Li.addEventListener?.("change",()=>{if(Li.matches&&cf(),le&&qc(!0),He==="models"&&jr(Xr,Rn),He==="world"){let e=le?.room.settings.gameType||Et.id,t=!!Ce.querySelector(".complete-board");$e("world",No(e,!!le,Li.matches,Us(le?.room)?.caption,t,le?0:Et.count))}});document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){if(He==="models"){e.preventDefault();let t=Ps[Xr].items.length;jr(Xr,(Rn+t+(e.key==="ArrowLeft"?-1:1))%t);return}if(He==="curtain"){e.preventDefault(),Ce.querySelectorAll("[data-act=curtain]")[e.key==="ArrowLeft"?0:1]?.click();return}He==="world"&&(e.preventDefault(),_r.spin(Ce.querySelector(".observatory").dataset.id,(e.key==="ArrowLeft"?-1:1)*Math.PI/5))}});document.addEventListener("visibilitychange",()=>{document.hidden?(qa=!!hi,He==="seat"&&Dt(),Xa()):hi&&Xa(0)});window.addEventListener("online",()=>{hi?Xa(0):Xt||Kc()});window.addEventListener("storage",e=>{ot&&(e.key===ot.storageName||e.key===null)&&(li("seat",null,"sessionStorage"),li("profile",null),li("revision",null),location.reload())});document.addEventListener("keydown",e=>{e.key==="Escape"&&!Ce.open&&ba(!1)});if(hi)Wi.innerHTML='<main class="lobby">'+vf()+"</main>",gf();else{Sa();let e=new URL(location.href).searchParams,t=e.get("room"),i=lr("paper-open",null,"sessionStorage");if(/^\d{6}$/.test(t||""))$e("join",_c(Pt,t,!!ot));else if(e.get("view")==="join")$e("join",_c(Pt,"",!!ot));else if(e.get("view")==="court")jr(1,0);else if(e.get("view")==="models")jr(gi(Pt.avatar).chapter,gi(Pt.avatar).index);else if(Object.hasOwn(At,e.get("table")||"")){let r=e.get("table"),a=At[r],n=Number(e.get("count")),s=Number.isInteger(n)&&n>=a.min&&n<=a.max?n:5;Et={id:r,count:s,options:{},expanded:!1},$e("world",No(r,!1,Li.matches,"",!0,s))}else Number.isInteger(i)&&i>=4&&i<=8&&(Et={id:"cipher",count:i,options:{}},h2());Xt||Kc()}function h2(e=!1){Dt();let t=Et.count,i=lr("assistant."+t,lr("assistant",null,"sessionStorage"),"sessionStorage");Xt=!e&&i?.count===t&&i.players?.length===t?i:Wd(t),li("paper-open",t,"sessionStorage");let r=lr("undo."+t,[],"sessionStorage");Wr=Array.isArray(r)&&!e?r.filter(a=>a?.count===t&&a.players?.length===t).slice(-50):[],Vs.stop(),Io("cipher"),document.title="实体桌助手 · 无间风云",Wi.innerHTML=jd(Xt,Wr.length>0),ja()}function d2(e,{i:t,value:i}){if(Xt){if(e==="edit")return Vc=Number(t),$e("manualSeat",qd(Xt,Vc));if(e==="reset")return $e("reset",`<div class="sheet"><h2 id="dialog-title">重新摆桌？</h2><p>将重置本桌公开标记，保留称呼。可撤销上一步。</p>
      ${ie("pf-new","确认重置","primary")}${ie("close","取消","secondary")}</div>`);if(e==="undo"){if(!Wr.length)return;Xt=Wr.pop()}else{let r=e==="new"?Wd(Xt.count):Rg(Xt,e,Vc,i);if(r===Xt)return;e==="new"&&(r.players.forEach((a,n)=>{a.name=Xt.players[n].name}),Dt()),Wr.push(Xt),Wr.length>50&&Wr.shift(),Xt=r}li("assistant."+Xt.count,Xt,"sessionStorage"),li("undo."+Xt.count,Wr,"sessionStorage"),Wi.innerHTML=jd(Xt,!!Wr.length),ja(),(e==="give"||e==="name"||e==="coffee")&&Dt(),He==="manualSeat"&&$e("manualSeat",qd(Xt,Vc)),It(e==="next"?"phase":"select")}}function uf(e,t=""){let i=le?.privateView?.actions?.[e];if(!i?.length)return Dt(),jt("当前行动已更新，请重新选择");if(e==="pass")return xr("pass");if(e==="fire"&&(t=i[0].targetId),!(t&&!i.some(r=>r.targetId===t))){if(Dt(),wa(),tt.mode=e,tt.player=t,It(),!t&&i.some(r=>r.targetId)){Fi();return}$e("move",Ic(le,tt).html)}}function MS(e){if(He!=="move"||e.disabled)return;let{key:t,i}=e.dataset,r=Number(i);if(!["own","slot","recipient"].includes(t)||tt[t]===r)return;Bs.arm(),tt[t]=r;let{ready:a,message:n}=Ic(le,tt);for(let o of Ce.querySelectorAll('[data-act="pickFile"]')){let l=tt[o.dataset.key]===Number(o.dataset.i);o.setAttribute("aria-pressed",String(l)),o.classList.toggle("chosen",l)}let s=Ce.querySelector("[data-cost]");s&&(s.textContent=n),Ce.querySelector('[data-act="commit"]').disabled=!a,It()}async function f2(e,t,i){let r=Qd(e,t),a=le.room.game,n=An={gameId:a.gameId},s=i?.closest(".kit-list>div"),o=i||Ce.querySelector('[data-act="commit"]'),l=o.textContent;o.textContent=r==="kept"?"正在收好…":r==="equipment"?"正在领取…":"正在查验…",s?.classList.add("keeping"),Ce.classList.add("submitting");let c=await xr(e,t);if(n!==An)return;An=null,o.textContent=l,Ce.classList.remove("submitting"),s?.classList.remove("keeping");let h=le?.room.game;if(document.hidden||h?.gameId!==a.gameId||h.duel||le.room.status!=="playing"||!le.privateView.alive){Dt();return}if(!c){a.phaseId!==h.phaseId&&Dt();return}if(wa(),Fi(),r==="notes")return $e("notes",Pc(le));if(r==="find"){let p=$g(le,t);if(p)return Tn=p,$e("find",hg(le,p))}else if(r==="equipment")return $e("equipment",Co(le,!0));if(Dt(),r==="kept"&&le.privateView.hand[0]?.id===t.item&&!Li.matches){let p=ct(".my-seat .gear-action");p?.classList.add("stowed"),p?.addEventListener("animationend",()=>p.classList.remove("stowed"),{once:!0})}}async function SS(){if(He!=="move")return;let{ready:e}=Ic(le,tt);if(!e)return;let t=tt.mode,i=le.room.game.gameId;if(Qd(t,e))return f2(t,e);Dt(),wa(),Fi(),!(!await xr(t,e)||le?.room.game?.gameId!==i||le.room.status!=="playing"||le.room.game.duel||document.hidden)&&(e.item==="split"||e.item==="swap")&&$e("private",ar(le,!1))}
