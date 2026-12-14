const s=document.querySelector('.search');const links=[...document.querySelectorAll('.side a')];
s&&s.addEventListener('input',()=>{const q=s.value.trim().toLowerCase();links.forEach(a=>{a.style.display=!q||(a.dataset.k||'').includes(q)?'':'none'})});
document.querySelector('.menu-btn')?.addEventListener('click',()=>document.body.classList.toggle('nav-open'));
links.forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('nav-open')));
const secs=[...document.querySelectorAll('main section')];const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id))}})},{rootMargin:'-30% 0px -60% 0px'});secs.forEach(x=>io.observe(x));