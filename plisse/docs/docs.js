
const s=document.querySelector('.search');const links=[...document.querySelectorAll('.side a')];
s&&s.addEventListener('input',()=>{const q=s.value.trim().toLowerCase();links.forEach(a=>{a.style.display=!q||(a.dataset.k||'').includes(q)?'':'none'})});
document.querySelector('.menu-btn')?.addEventListener('click',()=>document.body.classList.toggle('nav-open'));
