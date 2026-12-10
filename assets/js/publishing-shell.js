(()=>{'use strict';
if(!document.getElementById('pub-logo-styles')){const style=document.createElement('style');style.id='pub-logo-styles';style.textContent='.pub-logo{display:block;flex:0 1 340px;width:clamp(260px,30vw,340px);line-height:0}.pub-logo img{display:block;width:100%;height:auto;max-height:130px;object-fit:contain;object-position:left center}@media(max-width:760px){.pub-logo{width:clamp(240px,60vw,290px);flex:0 1 290px}.pub-logo img{max-height:108px}}';document.head.append(style);}\nconst links=[['Home','/index.html'],['Books & Guides','/digital-library.html'],['Poultry Series','/poultry-hatchery-knowledge-series.html'],['Academy','/academy.html'],['Contact Us','/contact.html'],['My Library','/knowledge-library.html']];
const path=(location.pathname.replace(/\/+$/,'')||'/index.html')==='/'?'/index.html':(location.pathname.replace(/\/+$/,'')||'/index.html');
const activePath=path.startsWith('/book-')?'/poultry-hatchery-knowledge-series.html':(['/knowledge-product.html','/knowledge-checkout.html'].includes(path)?'/digital-library.html':path==='/academy-course.html'?'/academy.html':path);
document.querySelectorAll('header.nav:not(.hm-masthead)').forEach((header,index)=>{
 const wrap=header.querySelector('.navin')||header.querySelector('.wrap');
 if(!wrap)return;
 const brand=wrap.querySelector('.brand');
 if(brand)brand.remove();
 let logo=wrap.querySelector('.pub-logo');
 if(!logo){logo=document.createElement('a');logo.className='pub-logo';logo.href='/index.html';logo.setAttribute('aria-label','Mizpah Publishing House home');logo.innerHTML='<img src="/assets/images/mizpah-publishing-house-logo.webp" alt="Mizpah Publishing House — Knowledge Today, A Better Tomorrow">';wrap.insertBefore(logo,wrap.querySelector('nav')||wrap.firstChild);}
 let nav=wrap.querySelector('nav');
 if(!nav){nav=document.createElement('nav');wrap.append(nav);}
 nav.className='links';nav.setAttribute('aria-label','Publishing navigation');
 nav.innerHTML=links.map(([label,url])=>'<a href="'+url+'"'+(activePath===url?' class="active" aria-current="page"':'')+'>'+label+'</a>').join('');
 nav.id=nav.id||'publishing-navigation-'+index;
 let toggle=wrap.querySelector('.pub-menu-toggle');
 if(!toggle){toggle=document.createElement('button');toggle.type='button';toggle.className='pub-menu-toggle';toggle.textContent='Menu';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls',nav.id);toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});nav.before(toggle);}

});
document.querySelectorAll('.top .wrap').forEach(el=>{
 el.innerHTML='<span>Practical Knowledge <span aria-hidden="true">|</span> Better Business</span><span class="pub-contact"><a href="tel:+2347068645654" aria-label="Call Mizpah Publishing at +234 706 864 5654">+234 706 864 5654</a> <span aria-hidden="true">·</span> <a href="mailto:info@mizpahtechnology.com.ng">Publication &amp; account support</a></span>';
});
document.querySelectorAll('.hm-footer-contact').forEach(section=>{if(!section.querySelector('a[href="tel:+2347068645654"]')){const phone=document.createElement('a');phone.href='tel:+2347068645654';phone.className='hm-footer-phone';phone.setAttribute('aria-label','Call Mizpah Publishing at +234 706 864 5654');phone.textContent='+234 706 864 5654';const email=section.querySelector('a[href^="mailto:"]');if(email)email.insertAdjacentElement('afterend',phone);else section.append(phone);}});

document.querySelectorAll('.mizpah-footer-identity span').forEach(el=>el.textContent='A publishing division of Mizpah Technology Limited · © 2026');
document.querySelectorAll('.mizpah-footer-inner').forEach(footer=>{let contact=footer.querySelector('.mizpah-footer-contact');if(!contact){contact=document.createElement('div');contact.className='mizpah-footer-contact';contact.innerHTML='<a href="tel:+2347068645654" aria-label="Call Mizpah Publishing at +234 706 864 5654">+234 706 864 5654</a><a href="mailto:info@mizpahtechnology.com.ng">info@mizpahtechnology.com.ng</a>';const nav=footer.querySelector('.mizpah-footer-links');footer.insertBefore(contact,nav||null);}});
document.querySelectorAll('footer').forEach(footer=>{if(!footer.querySelector('.hm-footer-contact,.mizpah-footer-contact')){const contact=document.createElement('section');contact.className='mizpah-footer-contact';contact.setAttribute('aria-label','Contact and support');contact.innerHTML='<h3>Contact &amp; Support</h3><p>For publication enquiries, customer assistance and account support, contact our team.</p><a href="mailto:info@mizpahtechnology.com.ng">info@mizpahtechnology.com.ng</a><a href="tel:+2347068645654">+234 706 864 5654</a>';footer.append(contact);}});
document.querySelectorAll('.hm-footer-contact,.mizpah-footer-contact').forEach(section=>{if(!section.querySelector('a[href^="https://wa.me/2347068645654"]')){const whatsapp=document.createElement('a');whatsapp.href='https://wa.me/2347068645654?text=Hello%20Mizpah%20Publishing%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20books%20and%20publications.';whatsapp.target='_blank';whatsapp.rel='noopener noreferrer';whatsapp.className='hm-footer-whatsapp';whatsapp.textContent='Chat with us on WhatsApp';whatsapp.setAttribute('aria-label','Chat with Mizpah Publishing on WhatsApp');const phone=section.querySelector('a[href^="tel:"]');if(phone)phone.insertAdjacentElement('afterend',whatsapp);else section.append(whatsapp);}});
document.querySelectorAll('.hm-footer-contact a,.mizpah-footer-contact a,.contact-aside a,.pub-contact a').forEach(link=>{if((link.textContent||'').trim().toLowerCase()==='info@mizpahtechnology.com.ng'||(link.getAttribute('href')||'').toLowerCase().includes('info@mizpahtechnology.com.ng')){link.href='mailto:info@mizpahtechnology.com.ng';link.removeAttribute('target');link.removeAttribute('download');link.setAttribute('aria-label','Email Mizpah Technology at info@mizpahtechnology.com.ng');}});
document.querySelectorAll('.mizpah-footer-links a[href="/#contact"]').forEach(el=>el.href='/index.html#contact');
})();