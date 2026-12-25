/* Turns still photographs into a space the camera can move through.
   Each photo has a depth map (img/NAME-d.webp, white = near). For every screen pixel the shader walks
   along the camera ray until it meets the photographed surface, so near things really pass by. */
window.Film=(()=>{
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D T,D;uniform vec2 sz,p,q,F,off;uniform float cz,al,hA,cl,wm;uniform vec4 h;
float d(vec2 u){return texture2D(D,clamp(u,.001,.999)).r;}
void main(){vec2 s=p+(v-q)*sz;float hi=cz>0.?min(1.,1./cz):1.,lo=0.,D1=hi,st=hi/44.;vec2 u;bool hit=false;
for(int i=0;i<44;i++){D1-=st;u=mix(s,F,cz*D1)+off*D1;if(d(u)>=D1){hit=true;break;}}
if(hit){lo=D1;float b=D1+st;for(int i=0;i<5;i++){float m=(lo+b)*.5;u=mix(s,F,cz*m)+off*m;if(d(u)>=m)lo=m;else b=m;}u=mix(s,F,cz*lo)+off*lo;}
vec3 c=texture2D(T,clamp(u,.001,.999)).rgb;float a=al;
if(hA>0.){vec2 e=vec2(.0035,.006);vec2 i=smoothstep(h.xy-e,h.xy+e,u)*(1.-smoothstep(h.zw-e,h.zw+e,u));a*=1.-hA*i.x*i.y;}
c=mix(c,c*vec3(.2,.26,.44)+vec3(.004,.008,.02),wm);gl_FragColor=vec4(c*a,a);}`;
const cv=document.createElement('canvas');cv.className='film';cv.setAttribute('aria-hidden','true');
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});let U={},ok=!!gl;
if(ok){const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));ok=false}return o},P=gl.createProgram();
 gl.attachShader(P,mk(gl.VERTEX_SHADER,VS));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.linkProgram(P);gl.useProgram(P);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 for(const n of['T','D','sz','p','q','F','off','cz','al','hA','cl','h','wm'])U[n]=gl.getUniformLocation(P,n);
 gl.uniform1i(U.T,0);gl.uniform1i(U.D,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
const cache={};let dirty=()=>{};
const load=f=>cache[f]||=(()=>{const o={ready:false},i=new Image();i.onload=()=>{if(ok){o.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,o.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);
  for(const[k,x]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,x)}o.ready=true;dirty()};i.src=`img/${f}.webp`;return o})();
const A=1344/756;let W=0,H=0,box=null,q=1.6;
const size=()=>{if(!box)return;W=box.clientWidth;H=box.clientHeight;const r=Math.min(devicePixelRatio||1,q);const w=Math.round(W*r),h=Math.round(H*r);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;if(ok)gl.viewport(0,0,w,h)}};
/* layer: img, p = point in the photo, at = where that point sits on screen, zoom, F = point being flown toward, cz = distance flown, off = side step */
const draw=L=>{size();if(!W)return false;let all=true;if(ok){gl.clearColor(.1,.12,.14,1);gl.clear(gl.COLOR_BUFFER_BIT)}
 for(const l of L){if(l.al<=.001)continue;const t=load(l.img),d=load((l.dep||l.img)+'-d');if(!t.ready||!d.ready){all=false;continue}
  if(!ok){box.style.background=`url(img/${l.img}.webp) center/cover`;continue}
  const va=W/H,z=l.zoom||1,sx=(va>A?1:va/A)/z,sy=(va>A?A/va:1)/z,at=l.at||[.5,.5];let px=l.p?l.p[0]:.5,py=l.p?l.p[1]:.5;
  if(!l.free){const c=(v,a,s)=>s>=1?.5+(a-.5)*s:Math.min(1-(1-a)*s,Math.max(a*s,v));px=c(px,at[0],sx);py=c(py,at[1],sy)}
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,d.t);
  gl.uniform2f(U.sz,sx,sy);gl.uniform2f(U.p,px,py);gl.uniform2f(U.q,at[0],at[1]);const F=l.F||[.5,.5],o=l.off||[0,0];gl.uniform2f(U.F,F[0],F[1]);gl.uniform2f(U.off,o[0],o[1]);
  gl.uniform1f(U.cz,l.cz||0);gl.uniform1f(U.al,l.al??1);gl.uniform1f(U.hA,l.hA||0);gl.uniform1f(U.wm,l.warm||0);const h=l.hole||[0,0,0,0];gl.uniform4f(U.h,h[0],h[1],h[2],h[3]);gl.drawArrays(gl.TRIANGLES,0,3)}
 return all};
return{cv,load,draw,ok,get q(){return q},set q(v){q=v},mount(b){if(cv.parentNode!==b)b.prepend(cv);box=b;size()},set dirty(f){dirty=f}}})();
