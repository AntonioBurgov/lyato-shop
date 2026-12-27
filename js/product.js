import {$,sea} from './shop.js';
document.documentElement.classList.remove('nojs');
const s=$('.sea');if(s)sea(s,.45);
const hd=$('.hd'),pd=$('.pd'),f=()=>{const past=pd?scrollY>(pd.offsetHeight>innerHeight*1.15?10:pd.offsetHeight-90):scrollY>10;hd.classList.toggle('solid',past);hd.dataset.tone=pd&&!past?'light':'dark'};addEventListener('scroll',f,{passive:true});f();
