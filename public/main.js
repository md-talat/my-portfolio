const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
if($('#menu'))$('#menu').onclick=()=>$('header').classList.toggle('open');
$$('nav a').forEach(a=>a.onclick=()=>$('header').classList.remove('open'));
function spy(){let id='home';$$('section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id});
if(innerHeight+scrollY>=document.body.scrollHeight-5)id='contact';
$$('nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+id))}
if($('#home')){addEventListener('scroll',spy);spy()}
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('show',e.isIntersecting)),{threshold:.05});
$$('.fade').forEach(e=>io.observe(e));
const skills={HTML:95,CSS:75,JavaScript:20,PowerPoint:90,Canva:80,'Premiere Pro':70,'After Effects':70};
if($('#rings'))for(const[n,v]of Object.entries(skills)){const [file,short]={HTML:['html','HT'],CSS:['css','CS'],JavaScript:['js','JS'],PowerPoint:['powerpoint','Pp'],Canva:['canva','Ca'],'Premiere Pro':['premiere','Pr'],'After Effects':['aftereffects','Ae']}[n],img=el('img',{src:'assets/logos/'+file+'.png',alt:'',onerror:()=>img.replaceWith(short)}),b=el('b',{},img),r=el('div',{className:'ring'},b),s=el('strong',{textContent:'0%'}),box=el('div',{},r,s,n);$('#rings').append(box);
let run;new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();let t0;const step=t=>{t0??=t;const p=Math.min((t-t0)/1500,1),x=Math.round(v*p);r.style.setProperty('--p',x);s.textContent=x+'%';if(p<1)run=requestAnimationFrame(step)};run=requestAnimationFrame(step)},{threshold:.6}).observe(box)}

$$('[data-f]').forEach(b=>b.onclick=()=>{$$('[data-f]').forEach(x=>x.classList.toggle('solid',x==b));$$('figure').forEach(f=>f.hidden=b.dataset.f!='All'&&f.dataset.t!=b.dataset.f)});
if($('#mail'))$('#mail').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href='mailto:mushfiqtalat@gmail.com?'+new URLSearchParams({subject:f.get('s')||'Portfolio message',body:f.get('m')+'\n\n'+f.get('n')+' ('+f.get('e')+')'}).toString().replace(/\+/g,'%20')};
