import {FL,NAME,$,$$,calm,put,once,toss,cans,sea,wavePath} from './shop.js';
const html=document.documentElement,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
html.classList.remove('nojs');
const wraps=$$('.sw'),hd=$('.hd'),shopW=$('#magazin'),shop=$('.shop');
const TONE={nachalo:'light',sastav:'light',kutia:'dark',magazin:'dark','za-nas':'light'};
let H=0,W=0,flat=false,cur='';

/* ---------- сцени: следващата залива предишната с вълна, движена от превъртането ---------- */
function size(){
  flat=innerHeight<520&&innerWidth>innerHeight;html.classList.toggle('flat',flat);
  W=innerWidth;H=$('#nachalo .sc').offsetHeight;
  if(!flat){const h=shop.offsetHeight;shopW.style.height=h+H+'px';shop.style.top=H-h+'px'}else shopW.style.height='';
  tick()}
const k_=w=>w.classList.contains('wipe')&&!flat?clamp(-w.getBoundingClientRect().top/H):null;
function tick(){
  let on='nachalo';
  for(const w of wraps){const s=w.firstElementChild,r=w.getBoundingClientRect(),k=k_(w);
    if(k!==null){s.style.clipPath=k<=0?'inset(100% 0 0)':k>=1?'none':`path("${wavePath(lerp(H+70,-80,k),42*Math.sin(Math.PI*k)+8,k*4.4,W,H)}")`;
      if(k>.32)enter(w);if(k>.93)on=w.id}
    else if(w!==wraps[0]){if(r.top<H*.6)enter(w);if(r.top<50)on=w.id}
    w._k=k}
  if(on!==cur){cur=on;hd.dataset.tone=TONE[on];$$('.nav a').forEach(a=>a.hash==='#'+on||(on==='magazin'&&a.hash==='#vkusove')?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
  const past=on==='za-nas'&&!flat&&$('#za-nas .sc').getBoundingClientRect().top<-8;
  hd.classList.toggle('up',past);hd.classList.toggle('solid',on==='magazin'&&shopW.getBoundingClientRect().top<0);
  heroOn(on==='nachalo'&&($('#sastav')._k??0)<.9);bubblesOn($('#sastav').classList.contains('on')&&on!=='magazin'&&on!=='za-nas'&&($('#kutia')._k??0)<1);
}
const enter=w=>{if(w.classList.contains('on'))return;w.classList.add('on');$$('.lines',w).forEach(l=>l.classList.add('on'));w.dispatchEvent(new Event('enter'))};
let q=0;addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;tick()})},{passive:true});
// къде да спре превъртането за всяка връзка
const place=id=>{const el=document.getElementById(id);if(!el)return null;const w=el.closest('.sw');if(!w)return null;const base=w.offsetTop;
  if(w.classList.contains('wipe')&&!flat)return base+H+2;if(w===shopW&&el!==w){let y=0,e=el;while(e&&e!==shop){y+=e.offsetTop;e=e.offsetParent}return base+y-110}return base};
const go=(id,soft=true)=>{const y=place(id);if(y===null)return;scrollTo({top:y,behavior:soft&&!calm.matches?'smooth':'instant'})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#"]');if(!a||a.pathname.replace(/index\.html$/,'')!==location.pathname.replace(/index\.html$/,''))return;const id=a.hash.slice(1);if(place(id)===null)return;e.preventDefault();history.replaceState(null,'','#'+id);go(id)});
// с клавиатура: ако фокусът влезе в още незалята сцена, я показваме
document.addEventListener('focusin',e=>{const w=e.target.closest?.('.sw.wipe');if(w&&(w._k??1)<.95&&e.target.matches(':focus-visible'))go(w.id,false)});

/* ---------- начало: плискане + живо продължение за всеки вкус ---------- */
const hero=$('#nachalo'),film=$('.film'),pick=$$('.pick [data-f]'),says=$$('.say'),play=$('.play');
const tall=matchMedia('(max-aspect-ratio:1/1),(max-width:820px)');
const FIRST=.6; // първата картинка е точно този кадър (18), затова клипът тръгва от него без скок
let now=-1,run=0,vis=true,auto=!calm.matches,timer=0,sets={};
const clip=(f,part)=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.setAttribute('aria-hidden','true');v.tabIndex=-1;v.loop=part==='loop';v.src=`assets/hero/${f}-${tall.matches?'m':'d'}-${part}.mp4`;return v};
const pair=f=>sets[f]??=(()=>{const p={a:clip(f,'in'),b:clip(f,'loop')};film.append(p.a,p.b);return p})();
const hush=()=>Object.values(sets).forEach(p=>[p.a,p.b].forEach(v=>v.pause()));
// неподвижна картинка с кена: при намалено движение, отказан или счупен клип
function still(f){$('.film source')?.remove();$('.film img').src=`assets/hero/${f}-${tall.matches?'m':'d'}.webp`;hush();Object.values(sets).forEach(p=>{p.a.classList.remove('show');p.b.classList.remove('show')})}
function taste(i,user){
  if(i===now)return;const prev=now,f=FL[i],my=++run;now=i;
  hero.firstElementChild.className='sc hero '+f;
  says.forEach((s,j)=>{s.classList.toggle('on',j===i);s.classList.toggle('lines',true);s.inert=j!==i});
  pick.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('.what').textContent=`${NAME[f]} · 330 мл`;
  // кадрите започват с предишния вкус; ако идваме от друг, прескачаме до самото плискане
  const off=prev<0?FIRST:(prev+1)%3===i?0:.36;says[i].style.setProperty('--d',(prev<0?.35:.55-off*.6)+'s');
  if(calm.matches)return still(f);
  const p=pair(f),others=()=>Object.entries(sets).forEach(([g,o])=>{if(g!==f){o.a.classList.remove('show');o.b.classList.remove('show');o.a.pause();o.b.pause()}});
  p.b.classList.remove('show');p.b.pause();p.b.currentTime=0;p.a.currentTime=off;
  p.a.style.zIndex=1;p.b.style.zIndex=1;Object.entries(sets).forEach(([g,o])=>{if(g!==f)o.a.style.zIndex=o.b.style.zIndex=0});
  const start=()=>{if(my!==run)return;p.a.classList.add('show');others();if(vis)p.a.play().catch(e=>{if(my===run&&e.name==='NotAllowedError')still(f)});next()};
  p.a.onerror=p.b.onerror=()=>{if(my===run){still(f);next()}};
  p.a.onended=()=>{if(my!==run)return;p.b.classList.add('show');if(vis)p.b.play().catch(()=>{});setTimeout(()=>my===run&&p.a.classList.remove('show'),80);pair(FL[(i+1)%3])};
  p.a.seeking||p.a.readyState<2?(()=>{let ok=false;const g=()=>{if(!ok&&p.a.readyState>=2&&!p.a.seeking){ok=true;start()}};p.a.addEventListener('seeked',g);p.a.addEventListener('canplay',g);g()})():start();
  if(user)stop();
}
function next(){clearTimeout(timer);if(auto&&vis)timer=setTimeout(()=>{if(auto&&vis&&!document.hidden)taste((now+1)%3);else next()},7000)}
function stop(){auto=false;clearTimeout(timer);play.classList.add('off');play.setAttribute('aria-label','Пусни смяната на вкусовете')}
function heroOn(v){if(v===vis)return;vis=v;const p=sets[FL[now]];if(!p)return;if(!v)return hush(),clearTimeout(timer);const c=p.b.classList.contains('show')?p.b:p.a;c.play().catch(()=>{});next()}
pick.forEach((b,i)=>b.addEventListener('click',()=>{stop();taste(i,true)}));
play.addEventListener('click',()=>{if(auto)stop();else{auto=true;play.classList.remove('off');play.setAttribute('aria-label','Спри смяната на вкусовете');taste((now+1)%3)}});
hero.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&e.target!==play)stop()});
tall.addEventListener('change',()=>{Object.values(sets).forEach(p=>{p.a.remove();p.b.remove()});sets={};const i=now;now=-1;taste(i)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&vis&&now>=0){const p=sets[FL[now]];if(p){const c=p.b.classList.contains('show')?p.b:p.a;c.play().catch(()=>{})}next()}});
if(calm.matches)play.hidden=true;
$$('[data-six]').forEach(b=>b.addEventListener('click',()=>{if(!once(b))return;put(b.dataset.six+'-6');toss(b,b.dataset.six)}));

/* ---------- състав: мехурчета и броячи ---------- */
const cv=$('#sastav canvas'),cx=cv.getContext('2d');let bub=false,sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const BB=Array.from({length:120},()=>[R(),R(),R(),.4+R()*1.2,1.5+15*R()**3.5]);
function foam(t){if(!bub)return;const w=cv.clientWidth,h=cv.clientHeight,dp=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*dp)){cv.width=Math.round(w*dp);cv.height=Math.round(h*dp)}cx.setTransform(dp,0,0,dp,0,0);cx.clearRect(0,0,w,h);const s=t/1000,z=h/720;
  for(const b of BB){const r=b[4]*Math.min(1.3,z),y=h+40-((b[1]*(h+100)+s*70*z*b[3])%(h+100)),x=b[0]*w+Math.sin(s*2+b[2]*20)*6;cx.beginPath();cx.arc(x,y,r,0,7);cx.fillStyle='rgba(255,150,175,.10)';cx.fill();cx.strokeStyle='rgba(255,190,205,.5)';cx.lineWidth=1.3;cx.stroke();cx.beginPath();cx.arc(x-r*.35,y-r*.35,r*.2,0,7);cx.fillStyle='rgba(255,255,255,.8)';cx.fill()}
  if(!calm.matches)requestAnimationFrame(foam)}
function bubblesOn(v){if(v===bub)return;bub=v;if(v)requestAnimationFrame(foam)}
$('#sastav').addEventListener('enter',()=>$$('.fact dd').forEach((e,i)=>{const a=+e.dataset.from,b=+e.dataset.to,u=e.dataset.u||'';if(calm.matches)return;const t0=performance.now()+750+i*100;const f=t=>{const k=clamp((t-t0)/900);e.textContent=Math.round(lerp(a,b,1-(1-k)**3))+u;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}));

/* ---------- кутия ---------- */
const slots=$$('.slot'),box=Array(6).fill(null),out=$$('.row output'),goB=$('.go'),fill=$('.fill');
const upd=()=>{const n=box.filter(Boolean).length,c=FL.map(f=>box.filter(x=>x===f).length),full=n===6;
  slots.forEach((s,i)=>{const f=box[i];if(f){s.className='slot '+f;$('img',s).src=`assets/img/can-${f}.webp`;requestAnimationFrame(()=>box[i]&&s.classList.add('on'));s.setAttribute('aria-label',`Махни ${NAME[f].toLowerCase()} от място ${i+1}`);s.disabled=false}else{s.classList.remove('on');s.setAttribute('aria-label',`Празно място ${i+1}`);s.disabled=true}});
  out.forEach((o,i)=>o.textContent=c[i]);$$('.row').forEach((r,i)=>{$('[data-m]',r).disabled=!c[i];$('[data-p]',r).disabled=full});
  $('.box .ct').textContent=n+' / 6';$('.box .bar i').style.transform=`scaleX(${n/6})`;
  goB.setAttribute('aria-disabled',!full);$('span',goB).textContent=full?'Поръчай кутията':`Избери още ${cans(6-n)}`;$('small',goB).hidden=!full;fill.textContent=full?'Изпразни кутията':'Напълни вместо мен'};
const add=f=>{const i=box.indexOf(null);if(i>=0){box[i]=f;upd()}};
$$('.row').forEach((r,i)=>{$('[data-p]',r).addEventListener('click',()=>add(FL[i]));$('[data-m]',r).addEventListener('click',()=>{const j=box.lastIndexOf(FL[i]);if(j>=0){box[j]=null;upd()}})});
slots.forEach((s,i)=>s.addEventListener('click',()=>{if(box[i]){box[i]=null;upd()}}));
let filling=0;
fill.addEventListener('click',()=>{clearInterval(filling);if(!box.includes(null)){box.fill(null);return upd()}
  const step=()=>{const c=FL.map(f=>box.filter(x=>x===f).length);add(FL[c.indexOf(Math.min(...c))]);if(!box.includes(null))clearInterval(filling)};step();filling=setInterval(step,130)});
goB.addEventListener('click',()=>{if(box.includes(null)){$('.box').animate([{transform:'none'},{transform:'translateX(-7px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:260});return}
  if(!once(goB))return;const c=FL.map(f=>box.filter(x=>x===f).length),one=c.indexOf(6);put(one>=0?FL[one]+'-6':'mix-'+c.join('-'));toss(goB,box[0]);setTimeout(()=>{box.fill(null);upd()},700)});
$('#kutia').addEventListener('enter',()=>{let i=0;const t=setInterval(()=>{if(i<3&&box.filter(Boolean).length===i)add(FL[i++]);else clearInterval(t)},calm.matches?0:240)},{once:true});
upd();

sea($('.sea'),.42);
addEventListener('resize',size);new ResizeObserver(()=>size()).observe(shop);
size();taste(0);document.fonts?.ready.then(size);
addEventListener('load',()=>{size();if(location.hash)go(location.hash.slice(1),false)});
