(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const norm=t=>t.replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u0652]/g,'').toLowerCase();
const LIMIT=8,q=$('#q'),more=$('#more'),tabs=$$('.tabs button'),groups=$$('.grp');let cur='w',all=false;
function draw(){const s=norm(q.value.trim());let found=0;
 groups.forEach(g=>{let n=0;g.querySelectorAll('.track').forEach((li,i)=>{const ok=s?norm(li.dataset.s).includes(s):g.dataset.g===cur&&(all||i<LIMIT);li.hidden=!ok;if(ok)n++});g.hidden=!n;found+=n});
 const total=$$('.grp[data-g="'+cur+'"] .track').length;
 tabs.forEach(b=>b.setAttribute('aria-pressed',!s&&b.dataset.k===cur));
 $('#none').hidden=found>0;more.hidden=!!s||total<=LIMIT;more.textContent=all?'عرض أقل':'عرض كل الأغاني ('+total+')';}
tabs.forEach(b=>b.onclick=()=>{cur=b.dataset.k;all=false;q.value='';draw()});
q.oninput=draw;more.onclick=()=>{all=!all;draw();if(!all)$('#works').scrollIntoView()};draw();
const links=$$('nav a'),secs=links.map(a=>$(a.getAttribute('href'))),fab=$('.fab'),bar=$('nav .w');let last;
function spy(){let i=-1;secs.forEach((s,k)=>{if(s.getBoundingClientRect().top<innerHeight*.35)i=k});
 if(innerHeight+scrollY>=document.body.scrollHeight-4)i=secs.length-1;
 if(i!==last){last=i;links.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  if(i>=0){const a=links[i].getBoundingClientRect(),b=bar.getBoundingClientRect();bar.scrollBy({left:a.left+a.width/2-(b.left+b.width/2)})}}
 const c=$('#contact').getBoundingClientRect();fab.classList.toggle('off',scrollY<300||c.top<innerHeight*.8);}
addEventListener('scroll',spy,{passive:true});spy();
})();
