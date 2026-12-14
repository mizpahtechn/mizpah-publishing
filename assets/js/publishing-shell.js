(()=>{'use strict';
if(!document.getElementById('hm-whatsapp-icon-styles')){const style=document.createElement('style');style.id='hm-whatsapp-icon-styles';style.textContent='.hm-footer-contact a.hm-footer-whatsapp,.mizpah-footer-contact a.hm-footer-whatsapp{display:inline-flex;align-items:center;gap:8px;color:inherit!important;text-decoration:inherit!important;font:inherit!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important}.hm-whatsapp-icon{display:inline-block;flex:0 0 20px;vertical-align:middle}.hm-footer-brand>a{display:inline-flex;align-items:center;justify-content:flex-start;width:fit-content;max-width:100%;padding:10px 14px;background:#fff;border:1px solid rgba(255,255,255,.72);border-radius:8px;box-shadow:0 3px 14px rgba(0,0,0,.18)}.hm-footer-brand img{display:block;max-width:100%;object-fit:contain;object-position:left center}';document.head.append(style);}
if(!document.getElementById('pub-logo-styles')){const style=document.createElement('style');style.id='pub-logo-styles';style.textContent='.pub-logo{display:block;flex:0 1 340px;width:clamp(260px,30vw,340px);line-height:0}.pub-logo img{display:block;width:100%;height:auto;max-height:130px;object-fit:contain;object-position:left center}@media(max-width:760px){.pub-logo{width:clamp(240px,60vw,290px);flex:0 1 290px}.pub-logo img{max-height:108px}}';document.head.append(style);}
const links=[['Home','/index.html'],['Books & Guides','/digital-library.html'],['Poultry Series','/poultry-hatchery-knowledge-series.html'],['Academy','/academy.html'],['Contact Us','/contact.html'],['My Library','/knowledge-library.html']];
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
const whatsappIcon='<svg class="hm-whatsapp-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="15" fill="#25D366"/><path fill="#fff" d="M23.1 18.6c-.35-.18-2.06-1.02-2.38-1.14-.32-.12-.55-.18-.78.18-.23.35-.9 1.14-1.1 1.37-.2.24-.4.27-.75.09-.35-.17-1.48-.54-2.82-1.74-1.04-.93-1.74-2.07-1.94-2.42-.2-.35-.02-.54.15-.71.16-.16.35-.41.53-.62.17-.2.23-.35.35-.59.12-.23.06-.44-.03-.62-.09-.17-.78-1.88-1.07-2.58-.28-.68-.57-.59-.78-.6h-.67c-.24 0-.62.09-.94.44-.32.35-1.23 1.2-1.23 2.93s1.26 3.4 1.44 3.63c.17.24 2.49 3.79 6.02 5.31.84.36 1.49.58 2 .74.84.27 1.61.23 2.22.14.67-.1 2.07-.85 2.36-1.67.29-.82.29-1.52.2-1.67-.09-.15-.32-.24-.67-.41z"/><path fill="#fff" d="M16 3.5C9.1 3.5 3.5 9.1 3.5 16c0 2.2.58 4.37 1.68 6.27L3.4 28.6l6.49-1.7A12.45 12.45 0 0 0 16 28.5c6.9 0 12.5-5.6 12.5-12.5S22.9 3.5 16 3.5zm0 22.75c-1.96 0-3.88-.53-5.56-1.52l-.4-.24-3.85 1.01 1.03-3.75-.26-.42A10.25 10.25 0 0 1 5.5 16C5.5 10.21 10.21 5.5 16 5.5S26.5 10.21 26.5 16 21.79 26.25 16 26.25z"/></svg>';
const ensureWhatsAppFooter=()=>{
 document.querySelectorAll('footer,.hm-footer-contact,.mizpah-footer-contact').forEach(footer=>{
  let section=footer.matches('.hm-footer-contact,.mizpah-footer-contact')?footer:footer.querySelector('.hm-footer-contact,.mizpah-footer-contact');
  if(!section&&footer.matches('footer')){
   section=document.createElement('section');section.className='mizpah-footer-contact';section.setAttribute('aria-label','Contact and support');
   section.innerHTML='<h3>Contact &amp; Support</h3><p>For publication enquiries, customer assistance and account support, contact our team.</p><a href="mailto:info@mizpahtechnology.com.ng">info@mizpahtechnology.com.ng</a><a href="tel:+2347068645654">+234 706 864 5654</a>';
   footer.append(section);
  }
  if(!section)return;
  const staticWrap=footer.querySelector('.hm-footer-whatsapp-static');
  let link=section.querySelector('a.hm-footer-whatsapp,a[href*="wa.me/2347068645654"]')||(staticWrap&&staticWrap.querySelector('a.hm-footer-whatsapp'))||footer.querySelector('a.hm-footer-whatsapp');
  if(!link){
   link=document.createElement('a');link.href='https://wa.me/2347068645654?text=Hello%20Mizpah%20Publishing%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20books%20and%20publications.';
   link.target='_blank';link.rel='noopener noreferrer';link.className='hm-footer-whatsapp';link.textContent='Chat with us on WhatsApp';
   link.setAttribute('aria-label','Chat with Mizpah Publishing on WhatsApp');
  }
  if(staticWrap)staticWrap.remove();
  link.classList.add('hm-footer-whatsapp');link.href='https://wa.me/2347068645654?text=Hello%20Mizpah%20Publishing%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20books%20and%20publications.';
  link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label','Chat with Mizpah Publishing on WhatsApp');
  const email=section.querySelector('a[href^="mailto:"]');
  const phone=section.querySelector('a[href^="tel:"]');
  // Keep every footer's contact details in one consistent order: email, phone, WhatsApp.
  // Move the existing elements rather than creating duplicates or leaving the CTA wrapper outside the contact column.
  if(email&&phone&&email.nextElementSibling!==phone)email.insertAdjacentElement('afterend',phone);
  if(phone&&link.previousElementSibling!==phone)phone.insertAdjacentElement('afterend',link);
  else if(!phone&&email&&link.previousElementSibling!==email)email.insertAdjacentElement('afterend',link);
  else if(!phone&&!email&&!section.contains(link))section.append(link);
  link.removeAttribute('style');
  if(staticWrap&&staticWrap.isConnected)staticWrap.remove();
  if(!link.querySelector('.hm-whatsapp-icon'))link.insertAdjacentHTML('afterbegin',whatsappIcon);
 });
};
if(!document.getElementById('hm-whatsapp-icon-styles')){const style=document.createElement('style');style.id='hm-whatsapp-icon-styles';style.textContent='.hm-footer-whatsapp{display:inline-flex!important;align-items:center!important;gap:8px!important;visibility:visible!important;opacity:1!important}.hm-whatsapp-icon{display:block!important;flex:0 0 22px!important;width:22px!important;height:22px!important;max-width:22px!important;visibility:visible!important;opacity:1!important}';document.head.append(style);}
ensureWhatsAppFooter();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ensureWhatsAppFooter,{once:true});
if(!window.__mizpahWhatsAppFooterObserver&&document.documentElement){window.__mizpahWhatsAppFooterObserver=new MutationObserver(()=>ensureWhatsAppFooter());window.__mizpahWhatsAppFooterObserver.observe(document.documentElement,{childList:true,subtree:true});}document.querySelectorAll('.mizpah-footer-links a[href="/#contact"]').forEach(el=>el.href='/index.html#contact');
})();