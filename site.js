
const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}})}
const form=document.querySelector('#brief');
if(form){form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form), get=k=>String(d.get(k)||'').trim();let message=['Assalam-o-Alaikum TWA Digital Solutions!','I would like a project quote.','Name: '+get('name'),'Business: '+(get('business')||'Not specified'),'Service: '+get('service'),'Budget: '+get('budget'),'Timeline: '+get('timeline'),'Project details: '+get('details')];const params=new URLSearchParams(location.search);const source=params.get('utm_source');const campaign=params.get('utm_campaign');if(source)message.push('Source: '+source.slice(0,60));if(campaign)message.push('Campaign: '+campaign.slice(0,100));const url='https://wa.me/923496707648?text='+encodeURIComponent(message.join('\n'));window.location.href=url})}
(function(){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const effects=[...document.querySelectorAll('.innovation-stage,.hero-rail,.runway,.laser-streams')];
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>target.classList.toggle('offscreen-effects',!isIntersecting)),{rootMargin:'45px'});effects.forEach(e=>observer.observe(e));}
 // No mousemove listeners on cards; avoid repeated style/layout work when scrolling.
 // Preserve the useful showcase controls and the visible, automatic 3D crystal.
 const cards=[...document.querySelectorAll('#projects .workcard')],buttons=[...document.querySelectorAll('.stage-controls button')];
 buttons.forEach((button,i)=>button.addEventListener('click',()=>{
   cards.forEach((c,k)=>c.classList.toggle('active',k===i));
   buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
   if(window.innerWidth<=650&&cards[i])cards[i].scrollIntoView({block:'nearest',behavior:reduced?'auto':'smooth'});
 }));
})();

(function(){const share=document.querySelector('#share-site'),status=document.querySelector('.share-status'),params=new URLSearchParams(location.search);
if(share){const url='https://twadigitalsolutions.site/?utm_source=whatsapp&utm_medium=organic&utm_campaign=website_preview';share.addEventListener('click',async()=>{try{if(navigator.share){await navigator.share({title:'TWA Digital Solutions',text:'See your website preview before payment. Ask about your project.',url});return;}if(navigator.clipboard){await navigator.clipboard.writeText(url);status.textContent='Website link copied.';return;}}catch(e){if(e.name==='AbortError')return;}status.textContent='Share this link: '+url;});}
const source=params.get('utm_source'),campaign=params.get('utm_campaign');
if(source||campaign){for(const link of document.querySelectorAll('a[href^="https://wa.me/923496707648"]')){const u=new URL(link.href),text=u.searchParams.get('text')||'Assalam-o-Alaikum TWA Digital Solutions!';const parts=[text];if(source)parts.push('Source: '+source.slice(0,60));if(campaign)parts.push('Campaign: '+campaign.slice(0,100));u.searchParams.set('text',parts.join('\n'));link.href=u.toString();}}
})();
