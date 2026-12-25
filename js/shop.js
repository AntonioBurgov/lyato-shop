// Данни, количка и всичко общо за страниците. Цените са в стотинки евро.
export const FL=['vishna','kaisiya','grozde'];
export const NAME={vishna:'Вишна',kaisiya:'Кайсия',grozde:'Грозде'};
export const PACK={6:1190,12:2190,24:3990};
export const SHIP={office:290,home:390},FREE=3500,ML=330;
export const eur=c=>(c/100).toFixed(2).replace('.',',')+' €';
export const cans=n=>`${n} ${n===1?'кен':'кена'}`;
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const calm=matchMedia('(prefers-reduced-motion:reduce)');
export const ico=(d,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
export const MINUS='M6 12h12',PLUS='M6 12h12M12 6v12',ARROW='M4 12h16M14 6l6 6-6 6';
const KEY='lyato-cart';

// артикул: "vishna-12" или "mix-2-3-1" (вишна, кайсия, грозде)
const parse=id=>{const p=id.split('-');
  if(p[0]==='mix'){const n=p.slice(1).map(Number);return n.length===3&&n.every(x=>Number.isInteger(x)&&x>=0)&&n[0]+n[1]+n[2]===6?{mix:n,size:6}:null}
  return FL.includes(p[0])&&PACK[p[1]]?{f:p[0],size:+p[1]}:null};
export const info=id=>{const p=parse(id);if(!p)return null;const price=PACK[p.size];
  return p.mix?{price,title:'Твоята кутия',sub:p.mix.map((n,i)=>n?`${n}\u00a0×\u00a0${NAME[FL[i]].toLowerCase()}`:'').filter(Boolean).join(', '),imgs:FL.filter((_,i)=>p.mix[i]),mix:true}
              :{price,title:NAME[p.f],sub:cans(p.size)+' по 330 мл',imgs:[p.f],f:p.f}};
export const perL=n=>eur(Math.round(PACK[n]/(n*ML/1000)))+' за литър';

let cart=[];
const read=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');cart=Array.isArray(a)?a.filter(x=>x&&typeof x.id==='string'&&info(x.id)&&x.q>0).map(x=>({id:x.id,q:Math.min(20,Math.floor(x.q)||1)})):[]}catch{cart=[]}};
read();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart))}catch{}draw();document.dispatchEvent(new Event('cart'))};
export const items=()=>cart.map(x=>({...x,...info(x.id)}));
export const count=()=>cart.reduce((a,x)=>a+x.q,0);
export const total=()=>items().reduce((a,x)=>a+x.price*x.q,0);
export const shipping=m=>total()>=FREE?0:SHIP[m];
export const clear=()=>{cart=[];save()};
export const put=(id,q=1)=>{const x=cart.find(x=>x.id===id);if(x)x.q=Math.min(20,x.q+q);else cart.push({id,q});save()};
export const MAX=20;
// вторият клик от двоен клик не поръчва още веднъж
export const once=b=>b._busy?false:(b._busy=true,setTimeout(()=>b._busy=false,900),true);
const set=(id,q)=>{cart=q<=0?cart.filter(x=>x.id!==id):cart.map(x=>x.id===id?{...x,q:Math.min(20,q)}:x);save()};
addEventListener('storage',e=>{if(e.key===KEY){read();draw();document.dispatchEvent(new Event('cart'))}});

export const thumb=x=>`<span class="th ${x.mix?'mix':x.f}">${x.imgs.map(f=>`<img src="assets/img/can-${f}.webp" alt="" width="558" height="900">`).join('')}</span>`;
const dlg=$('#cart');
function draw(){
  const n=count(),t=total();$$('.cn').forEach(e=>e.textContent=n);
  $$('.pill.bag').forEach(b=>b.setAttribute('aria-label',`Количка, ${n===1?'1 артикул':n+' артикула'}`));
  if(!dlg)return;
  const left=FREE-t;$('.free',dlg).hidden=!n;
  $('.free span',dlg).textContent=left>0?`Още ${eur(left)} до безплатна доставка`:'Доставката е безплатна';
  $('.free i',dlg).style.transform=`scaleX(${Math.min(1,t/FREE)})`;
  $('.items',dlg).innerHTML=n?items().map(x=>`<li class="item" data-id="${x.id}">${thumb(x)}<div><b>${x.title}</b><small>${x.sub}</small>${x.q>=MAX?`<small class="mx">Най-много ${MAX} в една поръчка</small>`:''}</div><span class="pr">${eur(x.price*x.q)}</span>
    <div class="st"><button class="pm" data-d="-1" aria-label="По-малко: ${x.title}">${ico(MINUS,16)}</button><output>${x.q}</output><button class="pm" data-d="1" aria-label="Повече: ${x.title}" ${x.q>=20?'disabled':''}>${ico(PLUS,16)}</button></div><button class="rm" data-rm>Махни</button></li>`).join('')
    :`<li class="empty"><img src="assets/img/fruit-vishna.webp" alt="" width="500" height="500"><b>Тук още е сухо.</b><p>Избери вкус или сглоби кутия от шест.</p><a class="btn" href="index.html#kutia" data-close>Сглоби кутия <i>${ico(ARROW)}</i></a></li>`;
  $('footer',dlg).hidden=!n;$('.sub',dlg).textContent=eur(t);
}
export const openCart=()=>{if(dlg&&!dlg.open)dlg.showModal()};
const shut=d=>d.close();
if(dlg){
  dlg.addEventListener('click',e=>{
    if(e.target===dlg||e.target.closest('[data-close]'))return shut(dlg);
    const li=e.target.closest('[data-id]');if(!li)return;const id=li.dataset.id,x=cart.find(x=>x.id===id),b=e.target.closest('button');if(!b||!x)return;
    const d=b.dataset.d;d?set(id,x.q+ +d):set(id,0);
    // списъкът се чертае наново: фокусът се връща на същия бутон
    const same=$(`[data-id="${id}"] ${d?`[data-d="${d}"]`:'[data-rm]'}`,dlg);(same&&!same.disabled?same:$('.x',dlg)).focus({preventScroll:true})});
}
$$('.bag').forEach(b=>b.addEventListener('click',openCart));
const menu=$('#menu');if(menu){$('.burger')?.addEventListener('click',()=>menu.showModal());menu.addEventListener('click',e=>{if(e.target.closest('a,[data-close]'))shut(menu)})}

// кенът скача в количката
export function toss(from,f){
  const bag=$('.bag'),live=$('#live');if(live)live.textContent='';
  const done=()=>{bag.classList.remove('bump');void bag.offsetWidth;bag.classList.add('bump');openCart();if(live)live.textContent='Добавено в количката.'};
  if(calm.matches||!from.animate)return done();
  const a=from.getBoundingClientRect(),b=bag.getBoundingClientRect(),i=new Image;i.src=`assets/img/can-${f}.webp`;i.className='fly';i.alt='';document.body.append(i);
  const x0=a.left+a.width/2-28,y0=a.top+a.height/2-46,x1=b.left+b.width/2-28,y1=b.top+b.height/2-46,top=Math.min(y0,y1)-60;
  i.animate([{transform:`translate(${x0}px,${y0}px) scale(.7) rotate(-10deg)`,easing:'cubic-bezier(.2,.7,.4,1)'},{transform:`translate(${x0+(x1-x0)*.55}px,${top}px) scale(1) rotate(40deg)`,offset:.5,easing:'cubic-bezier(.6,0,.8,.4)'},{transform:`translate(${x1}px,${y1}px) scale(.25) rotate(130deg)`}],{duration:620}).finished.finally(()=>{i.remove();done()});
}
// избор на опаковка с цена (началната страница и страницата на вкуса)
$$('[data-buy]').forEach(c=>{const f=c.dataset.buy,upd=()=>{const n=+$('input:checked',c).value;$('.cost b',c).textContent=eur(PACK[n]);$('.cost span',c).textContent=perL(n)};
  c.addEventListener('change',upd);upd();
  $('[data-add]',c).addEventListener('click',e=>{if(!once(e.currentTarget))return;const q=+($('[data-q]',c)?.textContent||1);put(`${f}-${$('input:checked',c).value}`,q);toss(e.currentTarget,f)});
  const st=$$('[data-step]',c),lim=()=>{const n=+$('[data-q]',c).textContent;st.forEach(b=>b.setAttribute('aria-disabled',+b.dataset.step>0?n>=MAX:n<=1))};
  st.forEach(b=>b.addEventListener('click',()=>{const o=$('[data-q]',c);o.textContent=Math.max(1,Math.min(MAX,+o.textContent+ +b.dataset.step));lim()}));if(st.length)lim()});

export const wavePath=(y,A,ph,w,h)=>{let d=`M0 ${h}`;for(let x=0;x<=w+24;x+=24)d+=`L${x} ${(y+A*Math.sin(x*.0085+ph)+A*.45*Math.sin(x*.021-ph*1.7)).toFixed(1)}`;return d+`L${w+24} ${h}Z`};
// движещо се море в долния край
export function sea(svg,level=.26){let on=false,raf=0;const [a,b]=$$('path',svg);
  const fr=t=>{const w=svg.clientWidth,h=svg.clientHeight,s=t/1000;a.setAttribute('d',wavePath(h*level*.55,Math.min(13,h*.1),s*2.4*.6+1,w,h));b.setAttribute('d',wavePath(h*level,Math.min(11,h*.08),-s*2.1*.6,w,h));if(on&&!calm.matches)raf=requestAnimationFrame(fr)};
  new IntersectionObserver(([e])=>{on=e.isIntersecting;cancelAnimationFrame(raf);if(on)raf=requestAnimationFrame(fr)}).observe(svg);addEventListener('resize',()=>fr(performance.now()))}
draw();
