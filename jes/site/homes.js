{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],{fits,go,calm}=Site;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),E=(x,a=0,b=1)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
let W=innerWidth,mx=0,my=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=(e.clientX/innerWidth-.5);my=(e.clientY/innerHeight-.5)}});

/* One loop drives whichever scene is showing */
const scenes={};let run=false,last=0,looking=null,slow=0,sway=[0,0];
const tick=ms=>{const S=looking||scenes[Site.now];if(!S||document.hidden){run=false;return}const dt=Math.min(.05,(ms-last)/1000||.016);last=ms;slow+=((dt>.026?1:0)-slow)*.03;if(slow>.6&&Film.q>.8){Film.q-=.2;slow=0}
  if(!calm){sway[0]+=(mx-sway[0])*dt*3;sway[1]+=(my-sway[1])*dt*3}S(calm?0:ms/1000,window.__still?1:dt);if(window.__still){run=false;return}requestAnimationFrame(tick)};
const wake=()=>{if(!run&&(looking||scenes[Site.now])){run=true;requestAnimationFrame(tick)}};
document.addEventListener('visibilitychange',wake);addEventListener('scene',()=>{looking=null;$('#look').hidden=true;$('#form').hidden=true;wake()});Film.dirty=wake;
const side=(t,k=1)=>[(sway[0]*.03+Math.sin(t*.32)*.004)*k,(sway[1]*.018+Math.cos(t*.27)*.003)*k];

/* Scroll films: captions and stops share one timeline u, from 0 to n */
const film=(id,caps,n,layers)=>{const el=$('#'+id),pin=el.querySelector('.pin'),tr=el.querySelector('.track');
  pin.innerHTML=`<div class="load">Opening the view</div>${caps.map((c,i)=>`<div class="cap"><${i?'h2':'h1'}>${c.h}</${i?'h2':'h1'}><p>${c.p}</p>${c.b?`<button class="act">${c.b}</button>`:''}</div>`).join('')}<div class="rail">${caps.map(c=>`<button><span>${c.n}</span></button>`).join('')}</div><div class="cue">Scroll to fly in</div><div class="tagn">Illustrative images</div>`;
  el.insertAdjacentHTML('beforeend','<button class="top" aria-label="Back to top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V5M5 12l7-7 7 7"/></svg></button>');
  const cs=[...pin.querySelectorAll('.cap')],rs=[...pin.querySelectorAll('.rail button')],top=el.querySelector('.top'),len=()=>tr.offsetHeight-el.clientHeight;let u=0;
  const to=v=>el.scrollTo({top:v/n*len(),behavior:calm?'auto':'smooth'});rs.forEach((b,i)=>b.onclick=()=>to(caps[i].at));top.onclick=()=>to(0);cs.forEach((c,i)=>{const b=c.querySelector('button');if(b)b.onclick=caps[i].go});
  scenes[id]=(t,dt)=>{const g=cl(el.scrollTop/len())*n;u+=calm||window.__still?g-u:(g-u)*(1-Math.exp(-dt*6));if(el.scrollTop>len()+el.clientHeight)return;
    const ready=Film.draw(layers(u,t,dt));pin.querySelector('.load').style.display=ready?'none':'';
    let best=0;caps.forEach((c,i)=>{const d=u-c.at,o=cl(1.700-Math.abs(d)/(c.w||.34)*1.700*.62);cs[i].style.opacity=o;cs[i].style.visibility=o>.03?'visible':'hidden';cs[i].style.transform=`translateY(${-d*60}px)`;cs[i].classList.toggle('live',o>.6);if(Math.abs(d)<Math.abs(u-caps[best].at))best=i});
    rs.forEach((b,i)=>b.setAttribute('aria-current',i===best));pin.querySelector('.cue').style.opacity=u<.12?1:0;top.classList.toggle('on',u>.6)};
  addEventListener('scene',e=>{if(e.detail===id)u=cl(el.scrollTop/len())*n});fits[id]=()=>{if(!$('#look').hidden){Film.mount($('#look'));return wake()}W=el.clientWidth;Film.mount(pin);wake()};return{to}};

/* The valley: each photo is flown into, and the next opens out of its far distance */
const V=[{img:'valley',F:[.62,.27],z:1.050,far:.95},{img:'bridge',F:[.74,.46],z:1.050,far:.95},{img:'valley2',F:[.8,.4],z:1.080,far:.95},{img:'shore',F:[.6,.5],z:1.050,far:.9},{img:'ext',F:[.513,.52],z:1.080,far:.3}];
film('lake',[
 {n:'The valley',at:0,h:'Come home to the lake.',p:'Jes grew up on this shore, in Westbank. Come see it the way she does.'},
 {n:'The bridge',at:1.150,h:'She came back across.',p:'Calgary in 2006, her licence there, then home to the Okanagan in 2015.'},
 {n:'Kelowna',at:2.150,h:'Out with the old, in with the dream.',p:'Tyler sold his old home for top dollar and found the next one with Jes.'},
 {n:'Lake Country',at:3.150,h:'Three moves, one agent.',p:'Elizabeth bought her first home with Jes, sold it, then bought her second with her.'},
 {n:'Your door',at:4.300,w:.5,h:'Then, a front door.',p:'See a place properly before you drive out to it.',b:'Step inside',go:()=>go('listing')}],4.300,
 (u,t)=>{const o=side(t),L=[];V.forEach((v,i)=>{const a=i?E(u,i-.3,i+.02):1,gone=i<4?u>i+1.050:false;if(a<=0||gone)return;const f=cl((u-i+.35)/1.400);
   const dolly=v.far*(i===4?E(f,0,1):f*.95),zoom=v.z*(1+f*f*(i===4?.12:.55));L.push({img:v.img,F:v.F,p:[mix(W<720?v.F[0]-.06:.5,v.F[0],E(f)),mix(.5,v.F[1],f*.6)],at:[.5,mix(.5,.44,f)],zoom,cz:dolly,off:o,al:a,warm:0})});return L});

/* The house: the doorway and the open glass are real holes, with the next room already waiting behind them */
const G=window.GEO={door:.288,glass:.035,open:.232};
film('listing',[
 {n:'The path',at:0,h:'The cedar house.',p:'A sample lakefront home on one level. Scroll to walk in.'},
 {n:'The hall',at:1.200,h:'The lake, from the front door.',p:'Oak floor, plaster walls, and nothing between you and the water.'},
 {n:'Living room',at:2.550,w:.62,h:'Stay a while.',p:'Move the time and watch the day go by.'},
 {n:'The terrace',at:4.350,h:'Then keep walking.',p:'Stone underfoot, a fire bowl, and your own dock.',w:.4}],4.800,
 (w,t,dt)=>{const u=w<2.150?w:w<2.950?2.150:w-.8,held=E(w,2.050,2.200);$('#hrs').classList.toggle('on',w>2.120&&w<2.980);hr+=(+clock.value-hr)*(1-Math.exp(-dt*7));const o=side(t),L=[],at=[.5,.485],z=1.080;
  /* each move is part true depth (near things pass) and part lens, so nothing stretches */
  const push=(d,s,share)=>{const w=Math.pow(s,share);return{cz:(1-1/w)/d,zoom:z*s/w}};
  const e=push(G.door,Math.exp(E(u,.05,1.050)*Math.log(8.500)),.2),g=Math.exp(cl((u-1)/1.100)**1.250*Math.log(2.050)),v=push(G.open,Math.exp(E(u,2.250,3.350)*Math.log(5.600)),.2);
  if(u>2.200)L.push({img:'terrace',F:[.5,.5],p:[.5,.46],at,zoom:mix(.8,z,E(u,2.250,3.200)),free:u<3.200,cz:.42*E(u,3.150,4.200),off:o,al:1});
  if(u>1.600&&u<3.450)L.push({img:'living',F:[.473,.5],p:[.473,.5],at,zoom:u<2.250?z*Math.max(1/z,mix(g/1.830,1,E(u,2,2.250))):v.zoom,cz:u<2.250?0:v.cz,off:o,al:E(u,1.780,1.980)*(1-E(u,3.020,3.300)),hole:[475/1344,240/756,795/1344,553/756],hA:E(u,2.300,2.600)});
  const dn=E(hr,1050,1200)*held,dm=(1-E(hr,480,900))*held,liv=L.find(l=>l.img==='living'),out=L.find(l=>l.img==='terrace');if(out)out.warm=dn;if(liv){if(dm>0)L.push({...liv,img:'morning',dep:'living',al:liv.al*dm});if(dn>0)L.push({...liv,img:'night',dep:'living',al:liv.al*dn})}
  if(u<2)L.unshift({img:'hall',F:[.513,.5],p:[.513,.5],at,zoom:u<1?mix(.52,z,E(u,.05,.95)):z*g,free:u<.95,cz:.42*E(u,.95,2.100),off:o,al:1});
  if(u<1.050)L.push({img:'ext',F:[.513,.52],p:[.513,.52],at,zoom:e.zoom,cz:e.cz,off:o,al:1-E(u,.7,.92),hole:[651/1344,284/756,728/1344,499/756],hA:E(u,.1,.3)});
  return L});

/* Look around: a single photo with depth, dragged by hand. Shared by the day view, prints and rooms */
const looker=g=>{let x=0,y=0,X=0,Y=0,d=null;g.onpointerdown=e=>{d=[e.clientX,e.clientY,X,Y];g.setPointerCapture(e.pointerId)};g.onpointermove=e=>{if(!d)return;X=cl(d[2]-(e.clientX-d[0])/Math.max(300,g.clientWidth*.7),-1,1);Y=cl(d[3]-(e.clientY-d[1])/600,-1,1)};g.onpointerup=g.onpointercancel=()=>d=null;
  return{reset(){x=y=X=Y=0},step(dt){const k=1-Math.exp(-dt*7);x+=(X-x)*k;y+=(Y-y)*k;return[x,y]}}};
const view=(r,t,zoom,push)=>{const nar=W<720,o=side(t,1);return{p:[.5+r[0]*(nar?.33:.05),.5+r[1]*.03],zoom,F:[.5,.5],cz:push,off:[o[0]+r[0]*.055,o[1]+r[1]*.03]}};

const L=$('#look'),lg=looker(L.querySelector('.grab'));let t0=0,back=null;
const open=(n,title,el)=>{const b=L.parentNode.getBoundingClientRect(),q=el.getBoundingClientRect();L.style.setProperty('--from',`inset(${q.top-b.top}px ${b.right-q.right}px ${b.bottom-q.bottom}px ${q.left-b.left}px)`);
  back=el;L.hidden=false;L.classList.remove('in');void L.offsetWidth;L.classList.add('in');L.querySelector('h1').textContent=title;lg.reset();Film.mount(L);t0=0;let e=0;
  looking=(t,dt)=>{e+=dt;const v=view(lg.step(dt),t,1.090,.32*(calm?.5:E(e,.2,5)));Film.draw([{img:n,...v,al:1}])};wake();$('#shut').focus({preventScroll:true})};
$('#shut').onclick=()=>{L.hidden=true;looking=null;fits[Site.now]?.();wake();back?.focus({preventScroll:true})};addEventListener('keydown',e=>{if(e.key==='Escape'&&!L.hidden)$('#shut').click()});
$$('[data-look]').forEach(b=>b.onclick=()=>open(b.dataset.look,b.querySelector('span').textContent,b));
const clock=$('#clock')||(()=>{const d=document.createElement('div');d.id='hrs';d.innerHTML='<div><span id="feel"></span><span id="hour"></span></div><input type="range" id="clock" min="420" max="1260" step="10" value="1020" aria-label="Time of day">';$('#listing .pin').append(d);return d.querySelector('input')})();let hr=1020;
const words=()=>{const v=+clock.value,m=v%60,H=Math.floor(v/60);$('#hour').textContent=`${H%12||12}:${String(m).padStart(2,'0')} ${H<12?'am':'pm'}`;$('#feel').textContent=v<560?'Mist on the lake. First coffee.':v<900?'Doors open, floor warming up.':v<1110?'Sun right across the room.':v<1190?'Someone lights the fire.':'Lights across the water.'};
clock.oninput=words;words();
window.__cam=(id,v)=>{const e=$('#'+id);e.scrollTop=v*(e.querySelector('.track').offsetHeight-e.clientHeight);wake()};
}
