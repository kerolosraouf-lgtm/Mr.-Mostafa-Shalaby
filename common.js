(()=>{
const d=document.documentElement,K='ks:theme',F='ks:fs',isUnit=!!window.KS_UNIT;
const ld=k=>{try{return localStorage.getItem(k)}catch(e){return null}},st=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let th=ld(K)==='light'?'light':'dark';
function apply(){
 if(isUnit)d.dataset.theme=th==='light'?'light':'';else d.classList.toggle('light',th==='light');
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=th==='light'?'#f4f6f8':'#0a0709'}
apply();
if(isUnit){
 // الوحدات عندها زر وضع نهاري خاص بها: نحفظ اختيار الطالب ونرجعه في الزيارة التالية
 new MutationObserver(()=>{const n=d.dataset.theme==='light'?'light':'dark';if(n!==th){th=n;st(K,th);apply()}}).observe(d,{attributes:true,attributeFilter:['data-theme']});
}else{
 d.style.setProperty('--fs',(+ld(F)||16)+'px');
 const s=document.createElement('style');s.textContent=`html.light{--a:#1d6fd0;--bg:#f4f6f8;--c:#fff;--l:#d5dbe1;--t:#14181d;--m:#566370;color-scheme:light}
html.light body::before{display:none}html.light .gd{color:#fff}html.light .unit,html.light .card{box-shadow:none}
#ksx{position:fixed;bottom:14px;left:12px;z-index:70;display:flex;gap:6px;direction:ltr}
#ksx button{width:40px;height:40px;border-radius:50%;border:1px solid var(--l);background:var(--c);color:var(--t);font:700 15px Tahoma;cursor:pointer}
#ksx button:active{transform:scale(.94)}`;
 document.head.append(s);
 addEventListener('DOMContentLoaded',()=>{
  const w=document.createElement('div');w.id='ksx';
  const t=document.createElement('button');t.setAttribute('aria-label','تبديل وضع الليل والنهار');
  const sync=()=>t.textContent=th==='light'?'🌙':'☀️';sync();
  t.onclick=()=>{th=th==='light'?'dark':'light';st(K,th);apply();sync()};
  const mk=(x,dl,a)=>{const b=document.createElement('button');b.textContent=x;b.setAttribute('aria-label',a);
   b.onclick=()=>{const f=Math.min(24,Math.max(13,(+ld(F)||16)+dl));st(F,f);d.style.setProperty('--fs',f+'px')};return b};
  w.append(t,mk('A−',-1,'تصغير الخط'),mk('A+',1,'تكبير الخط'));document.body.append(w)});
}
})();
