{
const $=i=>document.getElementById(i),B=document.body,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;

/* ── Ігри та написи з games.js ── */
const TRACK={file:PAGE.trackFile,youtube:PAGE.trackYoutube},ytUrl='https://youtu.be/'+PAGE.trackYoutube;
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n},pic=(s,c,a)=>{const n=el('img',c);n.src=s;n.alt=a||'';return n};
$('motto').textContent=PAGE.motto;$('pres').textContent=PAGE.presents;$('supp').textContent=PAGE.support;$('trkN').textContent=`«${PAGE.trackName}»`;
$('trkT').textContent=`${PAGE.trackAuthor}. ${PAGE.trackNote}.`;
const LOGOS={"spotify": "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z", "applemusic": "M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z", "youtubemusic": "M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"};
LISTEN.filter(x=>x.link).forEach(x=>{const a=el('a'),i=el('i');a.href=x.link;a.target='_blank';a.rel='noopener';a.style.setProperty('--c',x.color);i.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${LOGOS[x.logo]||''}"/></svg>`;const b=el('b');b.append(i);a.append(b,el('span','',x.name));$('listen').append(a)});
const list=GAMES.filter(x=>x.show!==false);if(list.length>2)$('pick').classList.add('many');
list.forEach((G,i)=>{
  const name=G.title+(G.second?': '+G.second:''),st=n=>{n.style.setProperty('--c',G.color||'#ffb03b');n.style.setProperty('--im',`url("${new URL(G.back,document.baseURI)}")`);n.style.setProperty('--d',i*1.1+'s')};
  const p=el('a','plate');p.href=G.link;st(p);
  const b=el('b','',G.title);if(G.second)b.append(el('i','',G.second));
  const tx=el('span');tx.append(b,el('small','',G.short));
  p.append(el('span','pbg'));if(G.art)p.append(pic(G.art,`part ${G.move} move-${G.move}`));p.append(tx,el('span','pgo',G.button||'Грати'));if(G.badge)p.append(el('span','tag',G.badge));
  $('pick').append(p);
  const s=el('section','game');st(s);s.append(el('div','bg'));s.firstChild.style.setProperty('--ps','60% 45%');
  const d=el('div'),h=el('h2','',G.title);if(G.second)h.append(el('span','',G.second));
  const f=el('ul','facts');(G.facts||[]).forEach(q=>{const l=el('li');l.append(el('b','',q[0]),q[1]);f.append(l)});
  const go=el('a','go',(G.button||'Грати'));go.href=G.link;go.setAttribute('aria-label',`${G.button||'Грати'}: ${name}`);
  d.append(h,el('p','lead',G.text),f,go);
  const g=el('div','fig '+G.move),w=el('span');if(G.art)w.append(pic(G.art,'move-'+G.move,name));g.append(w);s.append(d,g);$('games').append(s);
});
if(!still&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.plate').forEach(p=>{p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.style.transform=`perspective(900px) rotateX(${-y*12}deg) rotateY(${x*12}deg) translateZ(14px)`});p.addEventListener('pointerleave',()=>p.style.transform='')});
const figs=[...document.querySelectorAll('.fig>span')];
if(!still)addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;for(const f of figs)f.style.translate=`${x*46}px ${y*30}px`},{passive:true});

let playing=false,level=0;           // level: 0..1, гучність моменту

/* ── Музика ── */
const M={kind:null,ready:null,yt:null,au:null,an:null,buf:null};
function ui(){
  $('snd').setAttribute('aria-pressed',playing);$('sndT').textContent=playing?`«${PAGE.trackName}»`:'Увімкнути музику';
  $('snd').setAttribute('aria-label',playing?'Вимкнути музику':'Увімкнути музику');
  $('play')?.classList.toggle('on',playing);
}
const set=v=>{playing=v;ui()};
function noMusic(){set(false);$('sndT').textContent=`«${PAGE.trackName}» на YouTube`;M.kind='link'}
const local=location.protocol==='file:';
const hasFile=new Promise(ok=>{const a=new Audio();a.preload='metadata';a.onloadedmetadata=()=>ok(true);a.onerror=()=>ok(false);a.src=TRACK.file;setTimeout(()=>ok(a.readyState>0),8000)});
hasFile.then(ok=>{
  if(ok){
    M.kind='file';const a=M.au=new Audio(TRACK.file);a.loop=true;a.preload='auto';
    a.onplay=()=>set(true);a.onpause=()=>set(false);return;
  }
  if(local){noMusic();return}
  M.kind='yt';
  // програвач YouTube вантажимо наперед, щоб він встиг до натискання кнопки
  const box=document.createElement('div');box.id='ytbox';$('scr').append(box);
  window.onYouTubeIframeAPIReady=()=>{
    M.yt=new YT.Player('ytbox',{videoId:TRACK.youtube,host:'https://www.youtube-nocookie.com',playerVars:{playsinline:1,rel:0,loop:1,playlist:TRACK.youtube,origin:location.origin},
      events:{onReady:()=>{M.ok=true;$('play')?.remove();if(M.want){M.yt.setVolume(80);M.yt.playVideo()}},
        onStateChange:e=>{if(e.data===1)set(true);else if(e.data===2||e.data===0)set(false)},onError:noMusic}});
  };
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{box.remove();noMusic()};document.head.append(s);
});
function play(){
  M.want=true;
  if(M.kind==='file'){
    if(!M.an&&!local)try{const c=new(window.AudioContext||webkitAudioContext)(),s=c.createMediaElementSource(M.au);M.ctx=c;M.an=c.createAnalyser();M.an.fftSize=512;M.an.smoothingTimeConstant=.72;s.connect(M.an);M.an.connect(c.destination);M.buf=new Uint8Array(M.an.frequencyBinCount)}catch(e){}
    M.ctx?.resume();M.au.play().catch(()=>set(false));
  }else if(M.ok){M.yt.setVolume(80);M.yt.playVideo()}
  else if(M.kind==='link')location.href=ytUrl;
}
function pause(){M.want=false;if(M.kind==='file')M.au.pause();else if(M.ok)M.yt.pauseVideo()}
const toggle=()=>playing?pause():play();
$('snd').onclick=toggle;$('play').onclick=toggle;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing&&M.kind==='file')pause()});

/* ── Заставка ── */
let t0=0,tf=0,intro=false,timers=[];
const later=(f,ms)=>timers.push(setTimeout(f,ms));
function credit(t){const c=$('cred');c.classList.remove('on');c.textContent=t;void c.offsetWidth;c.classList.add('on')}
function finish(){tf=performance.now();timers.forEach(clearTimeout);timers=[];$('cred').classList.remove('on');B.classList.remove('st0','st1','locked');B.classList.add('st2');intro=false;try{sessionStorage.rinoSeen=1}catch(e){}}
function start(music){
  if(music&&M.kind!=='link')play();
  if(still){t0=-1e6;finish();return}
  t0=performance.now();intro=true;B.classList.remove('st0');B.classList.add('st1');
  later(()=>credit(PAGE.presents),500);
  later(()=>credit(PAGE.support),3300);
  later(finish,6100);
}
$('enter').onclick=()=>start(true);$('quiet').onclick=()=>start(false);
let seen=false;try{seen=sessionStorage.rinoSeen}catch(e){}
if(seen||still||location.hash==='#games'){t0=-1e6;finish()}
document.querySelector('.hero').addEventListener('pointerdown',e=>{if(intro&&performance.now()-t0>900)finish()});

/* ── Лого з частинок ── */
let px=0,py=0,lastMove=-1e9,scatter=1,want=null,boom=false;
addEventListener('pointermove',e=>{px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;lastMove=performance.now()},{passive:true});
const hero=document.querySelector('.hero'),L=Logo3D(hero,$('rhino'));
hero.addEventListener('pointerdown',e=>{if(!intro&&!B.classList.contains('st0')&&!e.target.closest('a,button'))L.blastAt(e)});
[...document.querySelectorAll('.plate')].forEach((p,i)=>{const f=list[i].form==='drone'?1:0;p.addEventListener('pointerenter',()=>want=f);p.addEventListener('pointerleave',()=>want=null);p.addEventListener('focus',()=>want=f);p.addEventListener('blur',()=>want=null)});
function logo(t,dt){
  const T=(t-t0)/1000,idle=B.classList.contains('st0'),es=x=>x*x*(3-2*x);
  if(still)scatter=0;else if(idle)scatter=1;
  else if(intro){scatter=1-es(clamp((T-.5)/4.2,0,1));if(T>4.55&&!boom){boom=true;L.blast(0,0)}}
  else if(L.born){scatter=Math.max(0,scatter-dt/2.2);if(!scatter&&!boom){boom=true;L.blast(0,0)}}
  // час від часу носоріг сам перебудовується в дрон
  const cyc=((t-tf)/1000)%24,auto=!idle&&!intro&&!still&&cyc>17&&list.some(x=>x.form==='drone')?1:0;
  const look=still?0:t-lastMove<2600&&!intro?clamp(px,-1,1)*.5:Math.sin(t/2600)*.34;
  L.draw(t,dt,{scatter,morph:want??auto,level,look});
}

/* ── Дим, підсвічений сонцем (WebGL) ── */
const sm=$('smoke'),gl=sm.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});let U;
if(gl){
  const sh=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);return o},P=gl.createProgram();
  gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 r,m;uniform float t,l;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float F(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
  void main(){vec2 u=gl_FragCoord.xy/r,p=vec2(u.x*r.x/r.y,u.y)*1.7;
  vec2 q=vec2(F(p+t*.035),F(p+vec2(5.2,1.3)-t*.03));float d=F(p*1.1+q*1.7+vec2(-t*.05,-t*.02)+m*.12);
  float band=smoothstep(1.,.12,u.y)*smoothstep(-.1,.25,u.y);d=smoothstep(.42,.95,d)*band;
  vec2 s=(u-vec2(.70,.36))*vec2(r.x/r.y,1.);float sun=exp(-dot(s,s)*3.2)*(1.+l*1.3);
  vec3 c=mix(vec3(.17,.16,.17),vec3(1.,.62,.28),clamp(sun*1.15,0.,1.));float a=d*(.62+l*.25);
  vec2 k=(u-vec2(.12,.62))*vec2(r.x/r.y,1.);float bl=exp(-dot(k,k)*2.6)*(.8+.2*sin(t*.5)+l);c=mix(c,vec3(.20,.50,1.),clamp(bl*.85,0.,1.));vec3 o=c*a+vec3(.10,.30,.75)*bl*.16+vec3(1.,.55,.2)*sun*(.10+l*.20);gl_FragColor=vec4(o,a);}`));
  gl.linkProgram(P);
  if(gl.getProgramParameter(P,gl.LINK_STATUS)){gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0);U={};for(const k of['r','m','t','l'])U[k]=gl.getUniformLocation(P,k)}
}
function smoke(t){if(!U)return;const w=Math.round(sm.clientWidth*.42),h=Math.round(sm.clientHeight*.42);if(sm.width!==w||sm.height!==h){sm.width=w;sm.height=h;gl.viewport(0,0,w,h)}
  gl.uniform2f(U.r,w,h);gl.uniform2f(U.m,px,-py);gl.uniform1f(U.t,t/1000);gl.uniform1f(U.l,level);gl.drawArrays(gl.TRIANGLES,0,3)}

/* ── Іскри ── */
const ev=$('embers'),e=ev.getContext('2d'),E=Array.from({length:innerWidth<760?44:95},()=>({x:Math.random(),y:Math.random(),z:.3+Math.random(),v:.3+Math.random()*.7,p:Math.random()*7}));
function embers(t,dt){const d=Math.min(devicePixelRatio||1,1.5),w=Math.round(ev.clientWidth*d),h=Math.round(ev.clientHeight*d);if(ev.width!==w||ev.height!==h){ev.width=w;ev.height=h}
  e.clearRect(0,0,w,h);e.globalCompositeOperation='lighter';e.lineCap='round';
  for(const o of E){const s=o.v*(1+level*2.4);o.y-=dt*.055*s;o.x+=dt*(.018*s+Math.sin(t/900+o.p)*.012);if(o.y<-.03||o.x>1.03){o.y=1.03;o.x=Math.random()*1.1-.1}
    const a=(.25+.55*Math.abs(Math.sin(t/420*o.v+o.p)))*clamp(o.y*2.4,0,1),X=o.x*w,Y=o.y*h;e.strokeStyle=`rgba(255,${150+o.p*9|0},70,${a})`;e.lineWidth=1.5*d*o.z;e.beginPath();e.moveTo(X,Y);e.lineTo(X-3*d*o.z,Y+6*d*o.z*s);e.stroke()}}

/* ── Кадр ── */
const bars=[...document.querySelectorAll('.eq i')];let vis=true,prev=0,avg=.3;
new IntersectionObserver(x=>vis=x[0].isIntersecting).observe(document.querySelector('.hero'));
function frame(t){
  const dt=Math.min(.05,(t-prev)/1000);prev=t;
  if(playing&&M.an){M.an.getByteFrequencyData(M.buf);let s=0;for(let i=1;i<9;i++)s+=M.buf[i];s/=8*255;avg+=(s-avg)*.01;level+=(clamp((s-avg*.82)*3.2,0,1)-level)*.35;
    bars.forEach((b,i)=>b.style.transform=`scaleY(${clamp(M.buf[[3,9,24,60][i]]/255,.18,1)})`)}
  else{const q=playing?.22+.16*Math.sin(t/700):0;level+=(q-level)*.05;bars.forEach((b,i)=>b.style.transform=`scaleY(${playing?.35+.5*Math.abs(Math.sin(t/(260+i*70)+i)):.18})`)}
  if(vis){logo(t,dt);if(!still){smoke(t);embers(t,dt)}}
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);ui();
}
