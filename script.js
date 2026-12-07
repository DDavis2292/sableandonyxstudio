const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
if(menu&&nav){
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);menu.textContent=open?'Close −':'Menu +'});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu +'}));
}
// Service rows pre-select the matching service in the quote form (homepage only)
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{
  const s=document.querySelector('#service'); if(s) s.value=a.dataset.service;
}));
// Arriving from services.html with ?service=... pre-selects the quote form service
const svcParam = new URLSearchParams(location.search).get('service');
if (svcParam) { const s = document.querySelector('#service'); if (s) s.value = svcParam; }
// Quote form builds a mailto draft (homepage only)
const form=document.querySelector('#quote-form');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const data=new FormData(e.target);
    const brief='SABLE & ONYX STUDIO — PROJECT BRIEF\n\n'+Array.from(data,([k,v])=>k+': '+v).join('\n\n');
    window.location.href='mailto:ddavis@SableAndOnyxStudio.com?subject='+encodeURIComponent('Project inquiry — '+data.get('Service'))+'&body='+encodeURIComponent(brief);
    document.querySelector('#status').textContent='Your email draft is ready in your email app. Please send it to complete your inquiry. If it did not open, email DDavis@SableAndOnyxStudio.com directly.';
  });
}
const year=document.querySelector('#year'); if(year) year.textContent=new Date().getFullYear();
