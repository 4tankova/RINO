/* Лого з частинок. Кожна частинка знає три місця: на носорозі, на дроні та у вільному польоті. */
function Logo3D(hero,box,forms){
  const cv=document.createElement('canvas');cv.id='pts';cv.setAttribute('aria-hidden','true');box.before(cv);
  const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:true,powerPreference:'high-performance'});
  const fail=()=>{cv.remove();box.classList.add('flat');return{draw(){},blast(){},set(){},ready:Promise.resolve()}};
  if(!gl)return fail();
  const VS=`precision highp float;
  attribute vec3 a,b;attribute float s,q;attribute vec4 ca,cb;
  uniform vec2 res,ctr,ms;uniform float k,sz,t,m,sc,lv,mp,sw,wide;uniform vec2 yaw;uniform vec3 bl;varying vec3 c;varying float al;
  mat3 Y(float x){float C=cos(x),S=sin(x);return mat3(C,0.,-S,0.,1.,0.,S,0.,C);}
  mat3 X(float x){float C=cos(x),S=sin(x);return mat3(1.,0.,0.,0.,C,S,0.,-S,C);}
  vec3 flow(vec3 p,float T){return vec3(sin(p.y*1.3+T)+cos(p.z*1.7-T*.7),sin(p.z*1.1+T*.9)+cos(p.x*1.5+T*.6),sin(p.x*1.2-T*.8)+cos(p.y*1.4+T));}
  void main(){
    float q2=fract(q*91.7),q3=fract(q*517.3),q4=fract(q*2711.9);
    float mm=smoothstep(0.,1.,clamp(m*1.7-q*.7,0.,1.)),g=smoothstep(0.,1.,clamp(sc*1.8-q2*.8,0.,1.));
    vec3 A=a*8.,D=b*8.;
    A+=vec3(0.,0.,1.)*lv*(.12+.5*q3*q3)+normalize(vec3(A.xy,.4))*lv*.10*q2;
    D.y+=sin(t*1.7)*.12;
    A=X(-.08)*Y(yaw.x)*A;D=X(.42)*Y(yaw.y)*D;
    vec3 p=mix(A,D,mm);float w=4.*mm*(1.-mm);
    p+=flow(p*.7+q3*2.,t*1.2)*w*(.35+q2*.9);
    float R=wide*sqrt(q3)*1.25+.5,an=q4*6.2831+t*.5/(.5+R*.25)+sc*2.;
    vec3 G=vec3(cos(an)*R,sin(an)*R*.62+sin(t*.5+q*20.)*.15,(q2-.5)*7.);
    float h=4.*g*(1.-g);float ca_=h*2.2;p=mix(p,G,g);p.xy=mat2(cos(ca_),sin(ca_),-sin(ca_),cos(ca_))*p.xy;p+=flow(p*.5,t)*h*.45;
    p+=flow(A*2.+q*9.,t*1.6)*.008;
    vec2 d=p.xy-ms;float f=exp(-dot(d,d)*.6)*mp*(1.-g);p.xy+=normalize(d+.001)*f*(.8+q2*1.5);p.z+=f*3.4*q3;p.xy+=vec2(-d.y,d.x)*f*(.35+.25*sin(t*1.4+q*6.));
    vec2 e=p.xy-bl.xy;float rr=length(e),fr=rr-bl.z*8.5,wv=exp(-fr*fr*1.3)*exp(-bl.z*1.7);p.xy+=e/(rr+.05)*wv*(.8+q2*1.6);p.z+=wv*3.2*(q3-.2);
    float z=1./max(.25,1.-p.z/17.);
    vec2 o=(ctr+p.xy*k*z)/res*2.;gl_Position=vec4(o,-p.z*.05,1.);
    float sp=exp(-pow((p.x+p.y*.45-sw)*1.15,2.))*(1.-g);
    vec3 st=ca.rgb;st=mix(st*st*1.45,vec3(1.,.66,.22),smoothstep(.12,.4,st.r-st.b)*.75);c=mix(st,cb.rgb*1.15,mm);vec3 far=mix(vec3(1.,.62,.28),vec3(.42,.66,1.),step(.55,q4));c=mix(c,far,g*.85);
    c+=c*sp*.75+vec3(1.,.86,.66)*sp*.16;c+=vec3(1.,.55,.22)*(wv*1.1+f*.55+w*.18+h*.12);c*=1.+lv*.45;
    float tw=pow(.5+.5*sin(t*(1.+q2*3.)+q*70.),46.);c+=tw*.55*(1.-g*.4);
    al=mix(1.,.30+.6*q3,g);gl_PointSize=max(1.,sz*(s*3.277)*z*(1.+tw*.35+wv*.6)*mix(1.,.75+q3*q3*1.5,g));
  }`,FS=`precision mediump float;varying vec3 c;varying float al;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);if(r>1.)discard;float a=al*smoothstep(1.,.55,r);gl_FragColor=vec4(c*(1.08-.28*r)*a,a);}`;
  const sh=(ty,x)=>{const o=gl.createShader(ty);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();
  gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return fail();gl.useProgram(P);
  const U={};for(const n of['res','ctr','ms','k','sz','t','m','sc','lv','mp','sw','wide','yaw','bl'])U[n]=gl.getUniformLocation(P,n);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
  let N=0,born=0;const small=innerWidth<760||(navigator.hardwareConcurrency||8)<4;const max=/[?&]max/.test(location.search);let use=small&&!max?34000:60000;
  const ready=new Promise((ok,no)=>{const x=document.createElement('script');x.src='assets/particles.js?v=4';x.onload=()=>{const u=atob(window.PARTICLES),a=new Uint8Array(u.length);for(let i=0;i<u.length;i++)a[i]=u.charCodeAt(i);window.PARTICLES=null;ok(a.buffer)};x.onerror=no;document.head.append(x)}).then(b=>{
    N=b.byteLength/24;gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,b,gl.STATIC_DRAW);
    const at=(n,z,ty,o)=>{const l=gl.getAttribLocation(P,n);if(l<0)return;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,z,ty,true,24,o)};
    at('a',3,gl.SHORT,0);at('s',1,gl.UNSIGNED_SHORT,6);at('b',3,gl.SHORT,8);at('q',1,gl.UNSIGNED_SHORT,14);at('ca',4,gl.UNSIGNED_BYTE,16);at('cb',4,gl.UNSIGNED_BYTE,20);born=performance.now()}).catch(()=>{cv.remove();box.classList.add('flat')});
  let bx=0,by=0,b0=-1e9,mx=99,my=99,mp=0,mt=0,over=false,yaw=-.5,m=0,slow=0;
  const geo=()=>{const h=hero.getBoundingClientRect(),r=box.getBoundingClientRect(),k=Math.min(r.width*.96/9.7,r.height*.97/8.5);return{h,k,cx:r.left+r.width/2-h.left,cy:r.top+r.height/2-h.top}};
  const loc=e=>{const g=geo();return[(e.clientX-g.h.left-g.cx)/g.k,-(e.clientY-g.h.top-g.cy)/g.k]};
  hero.addEventListener('pointermove',e=>{[mx,my]=loc(e);mt=performance.now();over=true},{passive:true});hero.addEventListener('pointerleave',()=>over=false);
  return{ready,get born(){return born},
    blast(x,y){bx=x;by=y;b0=performance.now()},blastAt(e){const p=loc(e);this.blast(p[0],p[1])},
    draw(t,dt,o){ // o: scatter, morph, level, look
      if(!N)return;const G=geo(),d=Math.min(devicePixelRatio||1,2),W=Math.round(G.h.width*d),H=Math.round(G.h.height*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
      // на слабких пристроях плавно зменшуємо кількість частинок
      if(dt>.034)slow++;else slow=Math.max(0,slow-.5);if(!max&&slow>50&&use>16000){use=Math.round(use*.75);slow=0}
      m+=(o.morph-m)*Math.min(1,dt*1.5);if(Math.abs(o.morph-m)<.004)m=o.morph;
      yaw+=(o.look-yaw)*Math.min(1,dt*2.4);mp+=((over?(t-mt<450?1:.42):0)-mp)*Math.min(1,dt*5);
      const n=Math.min(use,N);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(U.res,W,H);gl.uniform2f(U.ctr,(G.cx-G.h.width/2)*d,(G.h.height/2-G.cy)*d);gl.uniform2f(U.ms,mx,my);gl.uniform1f(U.k,G.k*d);gl.uniform1f(U.sz,G.k*d*Math.sqrt(46/n)*1.16);
      gl.uniform1f(U.t,t/1000%1000);gl.uniform1f(U.m,m);gl.uniform1f(U.sc,o.scatter);gl.uniform1f(U.lv,o.level);gl.uniform1f(U.mp,mp);gl.uniform1f(U.sw,((t/1000)%7)/7*26-13);gl.uniform1f(U.wide,Math.hypot(G.h.width,G.h.height)/2/G.k);
      gl.uniform2f(U.yaw,yaw,t/1000*.45);gl.uniform3f(U.bl,bx,by,Math.min(9,(t-b0)/1000));gl.drawArrays(gl.POINTS,0,n);
    }};
}
