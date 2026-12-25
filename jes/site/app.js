{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fits={};
const pages=['home','listing','stage','lake','plan','answers'];let now='';
const show=(n,keep)=>{const about=n==='about';if(!pages.includes(n))n='home';const fresh=n!==now;now=n;for(const s of $$('.scene'))s.hidden=s.id!==n;
  for(const b of $$('nav button')){if(b.dataset.go===(about?'about':n))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
  const el=$('#'+n);if(el.classList.contains('roll')&&!keep){el.scrollTop=0;if(about)el.scrollTop=$('#about').offsetTop+$('.pg').offsetTop-24}fits[n]?.();dispatchEvent(new CustomEvent('scene',{detail:n}))};
for(const a of document.querySelectorAll('.qs a'))a.onclick=e=>{e.preventDefault();const t=document.querySelector(a.getAttribute('href'));t.scrollIntoView({behavior:calm?'auto':'smooth'});t.tabIndex=-1;t.focus({preventScroll:true})};const go=n=>{if(location.hash.slice(1)===n)show(n);else location.hash=n};window.Site={fits,go,get now(){return now},calm};
for(const b of $$('[data-go]'))b.onclick=()=>go(b.dataset.go);addEventListener('hashchange',()=>show(location.hash.slice(1)));
const F=$('#form');let from=null;const ask=t=>{from=document.activeElement;{const v=$('#fm').value;if(!mine)$('#fm').value=t||v||'Hi Jes, ';else if(t&&!v.includes(t.replace('Hi Jes, ','')))$('#fm').value=v+'\n\n'+t.replace('Hi Jes, ','')}$('#fs').textContent='This concept doesn’t send yet. To reach Jes, call or text 250-859-6686.';F.hidden=false;$('#fn').focus({preventScroll:true})};
const shut=()=>{F.hidden=true;from?.focus({preventScroll:true})};Site.ask=ask;$('#x').onclick=shut;F.onclick=e=>{if(e.target===F)shut()};addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!F.hidden)shut();else $('#slip').classList.remove('on')});addEventListener('scene',()=>$('#slip').classList.remove('on'));
const seal=()=>{const f=!F.hidden,l=!$('#look').hidden;for(const e of[$('header'),...$$('.scene')])e.inert=f||l;$('#look').inert=f};new MutationObserver(seal).observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden']});
let mine=false;$('#fm').oninput=()=>mine=true;
F.firstElementChild.onsubmit=e=>{e.preventDefault();$('#fs').textContent='On the live site this lands with Jes. This is a concept, so nothing was sent.'};
for(const b of $$('[data-ask]'))b.onclick=()=>ask(b.dataset.ask);
$('#down').onclick=()=>$('#home').scrollTo({top:$('#table').offsetTop,behavior:calm?'auto':'smooth'});$('#htop').onclick=()=>$('#home').scrollTo({top:0,behavior:calm?'auto':'smooth'});$('#home').addEventListener('scroll',()=>$('#htop').classList.toggle('on',$('#home').scrollTop>$('#table').offsetTop+$('#table').offsetHeight*.6),{passive:true});

/* The Table: every position is in photo pixels, so objects sit on the photographed wood at true scale */
const things=[
 {id:'keys',n:'First keys',w:307,h:314,say:'I want my first home',t:'Change your mind as often as you need',p:'Shauna was a first-time buyer. She went from condo to townhouse to house and back again. Jes stayed patient the whole way.',m:['Walk into a home','listing']},
 {id:'paint',n:'Paint swatches',w:358,h:358,say:'I’ve got a place to get ready to sell',t:'She sees the room before the buyer does',p:'Jes earned an interior decorating diploma before her licence. She walks through your home with you first, then the painting and tidying start.',m:['Try it on a room','stage']},
 {id:'draw',n:'A child’s drawing',w:376,h:470,say:'there are little ones coming with me',t:'Room for everyone',p:'Robert’s family of five moved here from Ontario after a colleague sent them to Jes. Patient and professional is how they put it.',m:['Fly the valley','lake']},
 {id:'tape',n:'Packing tape',w:342,h:336,say:'it’s time to sell the family home',t:'Forty years in one house',p:'Brenda sold a 40-year family home through rate hikes, a wildfire and insurance trouble. She remembers kindness and calm.',m:['Get a home ready to sell','stage']},
 {id:'tag',n:'Luggage tag',w:260,h:418,say:'I’m moving from away',t:'Thirty homes, nights and weekends',p:'Patrick, from Calgary, saw more than 30 properties with Jes, evenings and weekends included, until one was an exact match.',m:['Fly the valley','lake']}];
const sets={
 wide:{src:'img/tablewide.webp',w:1344,h:756,mat:[396,0,710,240],here:[120,150],home:[[150,455,-6,.8],[405,470,5,.72],[655,450,-3,.62],[905,470,0,.72],[1165,470,10,.68]],slot:i=>[470+i*100,118,[-8,6,-4,0,9][i],.46]},
 tall:{src:'img/tabletall.webp',w:756,h:1344,mat:[45,276,668,408],here:[40,330],home:[[135,790,-7,.8],[378,792,6,.7],[622,805,-4,.55],[235,1040,0,.6],[510,1035,12,.55]],slot:i=>[[130,360],[290,360],[125,500],[262,515],[372,610]][i].concat([-8,6,-4,0,9][i],i===2?.34:.44)}};
const obs=$('#obs'),mat=$('#mat'),slip=$('#slip'),T=$('#table');let on=[],G={};
obs.innerHTML=things.map(o=>`<button class="ob" id="o-${o.id}" aria-label="Slide over: ${o.n}"><img src="img/${o.id}.webp" alt=""></button><span class="lb" id="l-${o.id}">${o.n}</span>`).join('');
const spot=(e,o,x,y,r,s)=>{const w=o.w*s*G.k,h=o.h*s*G.k;e.style.width=w+'px';e.style.height=h+'px';e.style.transform=`translate(${x-w/2}px,${y-h/2}px) rotate(${r}deg)`};
fits.table=()=>{const W=T.clientWidth,H=T.clientHeight,S=sets[W/H<1.050?'tall':'wide'],im=$('#wood');if(!W)return;
  if(!im.src.endsWith(S.src))im.src=S.src;const k=Math.max(W/S.w,H/S.h),ox=(W-S.w*k)/2,oy=S===sets.tall?(H-S.h*k)*(H<580?.9:1):0;G={k,ox,oy,S};
  Object.assign(im.style,{width:S.w*k+'px',height:S.h*k+'px',left:ox+'px',top:oy+'px'});
  const m=S.mat;Object.assign(mat.style,{left:ox+m[0]*k+'px',top:oy+m[1]*k+'px',width:m[2]*k+'px',height:m[3]*k+'px'});Object.assign($('#here').style,{left:S.here[0]*k+'px',top:S.here[1]*k+'px'});
  $('#table .say').style.maxWidth=S===sets.wide?ox+m[0]*k-W*.04-16+'px':'';const floor=H-$('#note').offsetHeight-44;
  things.forEach((o,i)=>{const e=$('#o-'+o.id),l=$('#l-'+o.id),j=on.indexOf(o.id);let[x,y,r,s]=j<0?S.home[i]:S.slot(j);if(j<0&&S===sets.tall&&H<580)s*=.84;let sx=ox+x*k,sy=oy+y*k;
    if(j<0){const hh=(o.h-92)*s*k/2;sy=Math.min(sy,floor-hh);l.style.transform=`translate(calc(${sx}px - 50%),${sy+hh+2}px)`}
    spot(e,o,sx,sy,r,s);l.classList.toggle('off',j>=0)});
  slip.style.left=(S===sets.tall?W/2:ox+(m[0]+m[2]*.42)*k)+'px';G.sy=Math.max(12,oy+(m[1]+m[3])*k+10);$('#here').style.opacity=on.length?0:.9};
const tell=(t,p,m)=>{const k=$('#more');k.hidden=!m;if(m){k.textContent=m[0];k.onclick=()=>go(m[1])}slip.children[0].textContent=t;slip.children[1].textContent=p;slip.style.top='0px';const room=T.clientHeight-$('#note').offsetHeight-24-slip.offsetHeight;slip.style.top=Math.max(8,Math.min(G.sy,room))+'px';slip.classList.add('on')};
const write=()=>{const s=on.map(i=>things.find(o=>o.id===i).say),L=s.length<2?s[0]||'':s.slice(0,-1).join(', ')+' and '+s.at(-1);
  $('#msg').textContent=s.length?`Hi Jes, ${L}.`:'Hi Jes,';$('#sm').textContent=s.length?'Tap anything on the linen to hear its story again.':'Your note writes itself as you go.';$('#send').disabled=!s.length;$('#note').classList.toggle('long',s.length>1)};
const put=o=>{if(!on.includes(o.id))on.push(o.id);write();fits.table();tell(o.t,o.p,o.m)};
for(const o of things){const e=$('#o-'+o.id);let d=null;
  e.onpointerdown=v=>{e.setPointerCapture(v.pointerId);const b=T.getBoundingClientRect(),q=e.getBoundingClientRect();d={x:v.clientX,y:v.clientY,cx:q.left-b.left+q.width/2,cy:q.top-b.top+q.height/2,m:0};slip.classList.remove('on')};
  e.onpointermove=v=>{if(!d)return;const a=v.clientX-d.x,b=v.clientY-d.y;d.m=Math.max(d.m,Math.hypot(a,b));if(d.m<6)return;e.classList.add('drag');$('#l-'+o.id).classList.add('off');
    const w=e.offsetWidth,h=e.offsetHeight;e.style.transform=`translate(${d.cx+a-w/2}px,${d.cy+b-h/2}px) rotate(${Math.max(-9,Math.min(9,v.movementX||0))}deg)`;mat.classList.toggle('hot',v.clientY<mat.getBoundingClientRect().bottom+24)};
  const up=v=>{if(!d)return;const tap=d.m<6;d=null;e.classList.remove('drag');mat.classList.remove('hot');if(v.type==='pointercancel')return fits.table();
    if(tap||v.clientY<mat.getBoundingClientRect().bottom+24)return put(o);on=on.filter(i=>i!==o.id);write();fits.table()};
  e.onpointerup=up;e.onpointercancel=up;e.onclick=v=>{if(v.detail===0)put(o)}}
T.addEventListener('pointerdown',e=>{if(!e.target.closest('.ob,#slip,#note'))slip.classList.remove('on')});
$('#cls').onclick=()=>slip.classList.remove('on');$('#send').onclick=()=>Site.plan(on.at(-1));Site.table=()=>on;

/* Stage It */
const parts=[['photos',0,80,226,265,.5,.45,'Pack away the family photos'],['laundry',490,400,422,174,.55,.45,'Fold the laundry'],['mugs',436,533,414,101,.4,.55,'Clear the coffee table'],['boxes',935,385,409,320,.42,.62,'Move the boxes out'],['toys',240,640,890,116,.92,.5,'Pick up the toys']];
const room=$('#room'),view=$('#view'),X=$('#stage');
$('#cl').innerHTML=parts.map(p=>`<button class="c" aria-label="${p[7]}" style="left:${p[1]/13.44}%;top:${p[2]/7.56}%;width:${p[3]/13.44}%;height:${p[4]/7.56}%"><img src="img/c-${p[0]}.webp" alt=""><i style="left:${p[5]*100}%;top:${p[6]*100}%"></i></button>`).join('');
$('#pips').innerHTML='<i></i>'.repeat(5);const cs=$$('#cl .c');let staged=false;
const glide=x=>view.scrollTo({left:room.offsetWidth*x-view.clientWidth/2,behavior:calm?'auto':'smooth'});
fits.stage=()=>{if(X.classList.contains('cmp'))requestAnimationFrame(()=>setX(+$('#cmp').value));const W=X.clientWidth,H=X.clientHeight;if(!W)return;const dk=$('#stage .dock').offsetHeight,h=W<720?Math.max(H-dk-4,W*756/1344):Math.max(H,W*756/1344),w=h*1344/756;Object.assign(room.style,{width:w+'px',height:h+'px',marginTop:Math.min(0,(H-h)*(H<480?.85:.45))+'px'});
  if(!room.dataset.r){room.dataset.r=1;view.scrollLeft=w*.52-W/2}};
const tidy=()=>{const g=cs.filter(c=>c.classList.contains('gone')).length;$$('#pips i').forEach((p,i)=>p.classList.toggle('on',i<g+(staged?1:0)));
  if(!staged)$('#stat').textContent=g<5?`${['Five things','Four things','Three things','Two things','One thing'][g]} left to clear`:'Clear. Now paint, light and stage it.';
  const nx=cs.findIndex(c=>!c.classList.contains('gone'));if(g)glide(nx<0?.52:(parts[nx][1]+parts[nx][3]*parts[nx][5])/1344)};
cs.forEach(c=>c.onclick=()=>{c.classList.add('gone');c.disabled=true;(cs.find(x=>!x.disabled)||$('#go')).focus({preventScroll:true});tidy()});
$('#go').onclick=()=>{if(X.dataset.done){Site.plan('paint');return}
  if(staged)return;
  const left=cs.filter(c=>!c.classList.contains('gone'));left.forEach((c,i)=>setTimeout(()=>c.classList.add('gone'),calm?0:i*160));
  setTimeout(stage,left.length&&!calm?left.length*160+600:0)};
const stage=()=>{{if(staged)return;staged=true;X.classList.add('staged');glide(.52);$('#go').disabled=true;$('#stat').textContent='Paint, daylight, a few good pieces.';tidy();$('#go').disabled=true;
  setTimeout(()=>{X.classList.add('cmp');X.dataset.done=1;setX(50);view.style.overflowX='hidden';$('#sh').textContent='Same room. Same sofa.';$('#sp').textContent='Slide to compare. Now picture yours.';$('#stat').textContent='Now see what yours needs.';$('#go').textContent='Plan mine';$('#go').disabled=false},calm?50:3000)}};
const setX=v=>{const w=room.offsetWidth,l=view.scrollLeft+view.clientWidth*v/100;room.style.setProperty('--x',l/w*100+'%')};
$('#cmp').oninput=e=>setX(+e.target.value);
{let dn=false;const mv=e=>{const v=Math.max(4,Math.min(96,(e.clientX-view.getBoundingClientRect().left)/view.clientWidth*100));$('#cmp').value=v;setX(v)};$('#cmp').onpointerdown=e=>{dn=true;e.preventDefault();$('#cmp').setPointerCapture(e.pointerId);mv(e)};$('#cmp').onpointermove=e=>dn&&mv(e);$('#cmp').onpointerup=$('#cmp').onpointercancel=()=>dn=false}

fits.home=()=>fits.table();write();tidy();addEventListener('load',()=>show(location.hash.slice(1)));
new ResizeObserver(()=>{for(const s of $$('.scene'))if(!s.hidden)fits[s.id]?.()}).observe($('main'));document.fonts?.ready.then(()=>fits.table());
{const ids=['fn','fc','fm'],hot=window.claude?.hot;hot?.snapshot?.(()=>({open:!F.hidden,v:ids.map(i=>$('#'+i).value)}));hot?.ready?.(d=>{if(d?.v){ids.forEach((i,k)=>$('#'+i).value=d.v[k]);if(d.open)F.hidden=false}})}
}
