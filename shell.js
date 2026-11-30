(()=>{
const U=window.KS_UNIT,P='ks:'+U+':';
const st=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},ld=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
let RS=true,lastB=-1;
const tot=L.reduce((a,l)=>a+l.D.m.length+l.D.e.length,0),cnt=ld(P+'cnt')||{};
function snap(){const m={},e={},h={};document.querySelectorAll('#ls .card').forEach((c,i)=>{if(S[i]===undefined)return;
if(c.dataset.t=='m'){const x=c.querySelector('.o.no')||c.querySelector('.o.ok');if(x)m[i]=x.textContent;if(H[i])h[i]=1}
else{const ta=c.querySelector('textarea');e[i]={v:ta?ta.value:'',j:S[i]}}});return {m,e,h}}
function save(){st(P+'L'+cur,snap());st(P+'g',{MIS,STR,BEST,FIX});cnt[cur]=Object.keys(S).length;st(P+'cnt',cnt);
st('ks:prog:'+U,{d:Object.values(cnt).reduce((a,b)=>a+b,0),t:tot})}
function restore(){const sv=ld(P+'L'+cur);if(!sv){RS=false;up();return}const so=SO;SO=0;RS=true;
const need=Object.keys(sv.m).concat(Object.keys(sv.e)).some(i=>+i>=document.querySelectorAll('#ls .card').length);if(need)loadAll();
const cs=[...document.querySelectorAll('#ls .card')];
for(const i in sv.m){const c=cs[i];if(!c)continue;const b=[...c.querySelectorAll('.o')].find(x=>x.textContent==sv.m[i]);if(b)b.click();if(sv.h&&sv.h[i]&&S[i]===1){S[i]=.5;H[i]=1}}
for(const i in sv.e){const c=cs[i];if(!c)continue;const ta=c.querySelector('textarea');if(!ta)continue;ta.value=sv.e[i].v;
const r=[...c.querySelectorAll('button')].find(x=>x.textContent=='اعرض الإجابة');if(r)r.click();
const j=[...c.querySelectorAll('.rv button')].find(x=>x.textContent==(sv.e[i].j?'إجابتي صحيحة':'إجابتي ناقصة'));if(j)j.click()}
SO=so;RS=false;up()}
const _up=up;up=function(){_up();if(!RS)save()};
const _b=build;build=function(){if(lastB!==cur){RS=true;_b();lastB=cur;restore()}else _b()};
const _l=load;load=function(k){_l(k);st(P+'cur',k);st('ks:last',{u:U,k:k,n:window.KS_NAME,l:L[k].n,t:Date.now()})};
const g=ld(P+'g');if(g){Object.assign(MIS,g.MIS||{});Object.assign(STR,g.STR||{});Object.assign(BEST,g.BEST||{});Object.assign(FIX,g.FIX||{})}
const k0=Math.min(Math.max(+ld(P+'cur')||0,0),L.length-1);lastB=-1;load(k0);RS=false;
setTimeout(()=>{const p=ld(P+'pos'+cur);if(p>0){if(p>=document.querySelectorAll('#ls .card').length)loadAll();const c=document.querySelectorAll('#ls .card')[p];if(c)c.scrollIntoView({block:'start'})}},200);
let tm=0;addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const all=[...document.querySelectorAll('#ls .card')],vis=all.filter(c=>c.style.display!='none');let k=vis.findIndex(c=>c.getBoundingClientRect().top>130);if(k<0)k=vis.length-1;if(k>=0)st(P+'pos'+cur,all.indexOf(vis[k]))},300)},{passive:true});
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
function ksToast(){const d=document.createElement('div');d.style.cssText='position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:60;background:#fff;color:#111;padding:10px 14px;border-radius:12px;box-shadow:0 6px 24px #0008;font:600 14px Tahoma';d.textContent='فيه تحديث جديد ';const b=document.createElement('button');b.textContent='حدّث الآن';b.style.cssText='margin-inline-start:8px;padding:4px 10px;border-radius:8px;border:0;background:#3aa0ff;color:#fff;font:inherit';b.onclick=()=>location.reload();d.append(b);document.body.append(d)}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(r=>{r.addEventListener('updatefound',()=>{const w=r.installing;w&&w.addEventListener('statechange',()=>{if(w.state=='installed'&&navigator.serviceWorker.controller)ksToast()})})}).catch(()=>{});
})();
