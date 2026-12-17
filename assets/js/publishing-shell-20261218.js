(()=>{'use strict';
// Shared footer: use the exact Academy footer on all pages except Academy and My Library.

const run=()=>{
  const path=(location.pathname.replace(/\/+$/,'')||'/index.html');
  const normalized=path==='/'?'/index.html':path;
  const keepExistingFooter=['/academy.html','/academy','/knowledge-library.html','/knowledge-library'].includes(normalized);
  if(keepExistingFooter)return;
  const cssPath='/assets/css/mizpah-shared-footer.css?v=unified-footer-20261217-06';
  if(!document.querySelector('link[data-mizpah-shared-footer]')){
    const link=document.createElement('link');link.rel='stylesheet';link.href=cssPath;link.dataset.mizpahSharedFooter='true';document.head.append(link);
  }
  const links=[['Home','/index.html'],['Books & Guides','/digital-library.html'],['Poultry Series','/poultry-hatchery-knowledge-series.html'],['Academy','/academy.html'],['Contact Us','/contact.html'],['My Library','/knowledge-library.html']];
  const active=normalized.startsWith('/book-')?'/poultry-hatchery-knowledge-series.html':(['/knowledge-product.html','/knowledge-checkout.html'].includes(normalized)?'/digital-library.html':normalized==='/academy-course.html'?'/academy.html':normalized);
  document.querySelectorAll('header.nav:not(.hm-masthead)').forEach((header,index)=>{
    const wrap=header.querySelector('.navin')||header.querySelector('.wrap');if(!wrap)return;
    const brand=wrap.querySelector('.brand');if(brand)brand.remove();
    let logo=wrap.querySelector('.pub-logo');
    if(!logo){logo=document.createElement('a');logo.className='pub-logo';logo.href='/index.html';logo.setAttribute('aria-label','Mizpah Publishing House home');logo.innerHTML='<img src="/assets/images/mizpah-publishing-house-logo.webp" alt="Mizpah Publishing House — Knowledge Today, A Better Tomorrow">';wrap.insertBefore(logo,wrap.querySelector('nav')||wrap.firstChild);}
    let nav=wrap.querySelector('nav');if(!nav){nav=document.createElement('nav');wrap.append(nav);}
    nav.className='links';nav.setAttribute('aria-label','Publishing navigation');nav.innerHTML=links.map(([label,url])=>'<a href="'+url+'"'+(active===url?' class="active" aria-current="page"':'')+'>'+label+'</a>').join('');nav.id=nav.id||'publishing-navigation-'+index;
    let toggle=wrap.querySelector('.pub-menu-toggle');if(!toggle){toggle=document.createElement('button');toggle.type='button';toggle.className='pub-menu-toggle';toggle.textContent='Menu';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls',nav.id);toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});nav.before(toggle);}
  });
  document.querySelectorAll('.top .wrap').forEach(el=>{
    el.innerHTML='<span>Practical Knowledge <span aria-hidden="true">|</span> Better Business</span><span class="pub-contact"><a href="tel:+2347068645654" aria-label="Call Mizpah Publishing at +234 706 864 5654">+234 706 864 5654</a> <span aria-hidden="true">·</span> <a href="mailto:info@mizpahtechnology.com.ng">Publication &amp; account support</a></span>';
  });
  const footerMarkup='<div class="mizpah-footer-inner"><section class="mizpah-footer-brand" aria-label="Mizpah Publishing"><a href="/index.html" aria-label="Mizpah Publishing home"><img class="mizpah-footer-logo" src="/assets/images/mizpah-publishing-house-logo.webp" alt="Mizpah Publishing House"></a><p>Practical books, specialist publications and structured learning for agriculture, enterprise and professional growth.</p></section><nav class="mizpah-footer-links" aria-label="Publishing links"><a href="/index.html">Home</a><a href="/digital-library.html">Books &amp; Guides</a><a href="/poultry-hatchery-knowledge-series.html">Poultry Series</a><a href="/academy.html">Academy</a><a href="/knowledge-library.html">My Library</a><a href="/contact.html">Contact Us</a></nav><section class="mizpah-footer-contact" aria-label="Contact and support"><h3>Contact &amp; Support</h3><a href="mailto:info@mizpahtechnology.com.ng">info@mizpahtechnology.com.ng</a><a href="tel:+2347068645654" aria-label="Call Mizpah Publishing at +234 706 864 5654">+234 706 864 5654</a><a class="hm-footer-whatsapp" href="https://wa.me/2347068645654?text=Hello%20Mizpah%20Publishing%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20books%20and%20publications." target="_blank" rel="noopener noreferrer" aria-label="Chat with Mizpah Publishing on WhatsApp"><svg class="hm-whatsapp-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="15" fill="#25D366"/><path fill="#fff" d="M23.1 18.6c-.35-.18-2.06-1.02-2.38-1.14-.32-.12-.55-.18-.78.18-.23.35-.9 1.14-1.1 1.37-.2.24-.4.27-.75.09-.35-.17-1.48-.54-2.82-1.74-1.04-.93-1.74-2.07-1.94-2.42-.2-.35-.02-.54.15-.71.16-.16.35-.41.53-.62.17-.2.23-.35.35-.59.12-.23.06-.44-.03-.62-.09-.17-.78-1.88-1.07-2.58-.28-.68-.57-.59-.78-.6h-.67c-.24 0-.62.09-.94.44-.32.35-1.23 1.2-1.23 2.93s1.26 3.4 1.44 3.63c.17.24 2.49 3.79 6.02 5.31.84.36 1.49.58 2 .74.84.27 1.61.23 2.22.14.67-.1 2.07-.85 2.36-1.67.29-.82.29-1.52.2-1.67-.09-.15-.32-.24-.67-.41z"/></svg><span>Chat with us on WhatsApp</span></a><p class="mizpah-footer-division">A publishing division of Mizpah Technology Limited</p></section><div class="mizpah-footer-bottom"><span>© '+new Date().getFullYear()+' Mizpah Technology Limited. All rights reserved.</span><nav aria-label="Policies"><a href="/privacy-policy.html">Privacy Policy</a><a href="/cancellation-refund-policy.html">Refunds &amp; Cancellation</a><a href="/terms-and-conditions.html">Terms &amp; Conditions</a><a href="/contact.html">Contact Us</a></nav></div></div>';
  let footers=[...document.querySelectorAll('footer')];
  let footer=footers.find(item=>item.classList.contains('mizpah-site-footer'))||footers[0];
  if(!footer){footer=document.createElement('footer');document.body.append(footer);}
  footers.filter(item=>item!==footer).forEach(item=>item.remove());
  footer.className='mizpah-site-footer';
  footer.setAttribute('role','contentinfo');
  if(footerMarkup.trim()) footer.innerHTML=footerMarkup;
  document.querySelectorAll('.mizpah-footer-links a[href="/#contact"]').forEach(el=>el.href='/index.html#contact');
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})()  const active=normalized.startsWith('/book-')?'/poultry-hatchery-knowledge-series.html':(['/knowledge-product.html','/knowledge-checkout.html'].includes(normalized)?'/digital-library.html':normalized==='/academy-course.html'?'/academy.html':normalized);
  document.querySelectorAll('header.nav:not(.hm-masthead)').forEach((header,index)=>{
    const wrap=header.querySelector('.navin')||header.querySelector('.wrap');if(!wrap)return;
    const brand=wrap.querySelector('.brand');if(brand)brand.remove();
    let logo=wrap.querySelector('.pub-logo');
    if(!logo){logo=document.createElement('a');logo.className='pub-logo';logo.href='/index.html';logo.setAttribute('aria-label','Mizpah Publishing House home');logo.innerHTML='<img src="/assets/images/mizpah-publishing-house-logo.webp" alt="Mizpah Publishing House — Knowledge Today, A Better Tomorrow">';wrap.insertBefore(logo,wrap.querySelector('nav')||wrap.firstChild);}
    let nav=wrap.querySelector('nav');if(!nav){nav=document.createElement('nav');wrap.append(nav);}
    nav.className='links';nav.setAttribute('aria-label','Publishing navigation');nav.innerHTML=links.map(([label,url])=>'<a href="'+url+'"'+(active===url?' class="active" aria-current="page"':'')+'>'+label+'</a>').join('');nav.id=nav.id||'publishing-navigation-'+index;
    let toggle=wrap.querySelector('.pub-menu-toggle');if(!toggle){toggle=document.createElement('button');toggle.type='button';toggle.className='pub-menu-toggle';toggle.textContent='Menu';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls',nav.id);toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});nav.before(toggle);}
  });
  document.querySelectorAll('.top .wrap').forEach(el=>{
    el.innerHTML='<span>Practical Knowledge <span aria-hidden="true">|</span> Better Business</span><span class="pub-contact"><a href="tel:+2347068645654" aria-label="Call Mizpah Publishing at +234 706 864 5654">+234 706 864 5654</a> <span aria-hidden="true">·</span> <a href="mailto:info@mizpahtechnology.com.ng">Publication &amp; account support</a></span>';
  });
  const footerMarkup='<div class="mizpah-footer-inner"><section class="mizpah-footer-brand" aria-label="Mizpah Publishing"><a href="/index.html" aria-label="Mizpah Publishing home"><img class="mizpah-footer-logo" src="/assets/images/mizpah-publishing-house-logo.webp" alt="Mizpah Publishing House"></a><p>Practical books, specialist publications and structured learning for agriculture, enterprise and professional growth.</p></section><nav class="mizpah-footer-links" aria-label="Publishing links"><a href="/index.html">Home</a><a href="/digital-library.html">Books &amp; Guides</a><a href="/poultry-hatchery-knowledge-series.html">Poultry Series</a><a href="/academy.html">Academy</a><a href="/knowledge-library.html">My Library</a><a href="/contact.html">Contact Us</a></nav><section class="mizpah-footer-contact" aria-label="Contact and support"><h3>Contact &amp; Support</h3><a href="mailto:info@mizpahtechnology.com.ng">info@mizpahtechnology.com.ng</a><a href="tel:+2347068645654" aria-label="Call Mizpah Publishing at +234 706 864 5654">+234 706 864 5654</a><a class="hm-footer-whatsapp" href="https://wa.me/2347068645654?text=Hello%20Mizpah%20Publishing%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20books%20and%20publications." target="_blank" rel="noopener noreferrer" aria-label="Chat with Mizpah Publishing on WhatsApp"><svg class="hm-whatsapp-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="15" fill="#25D366"/><path fill="#fff" d="M23.1 18.6c-.35-.18-2.06-1.02-2.38-1.14-.32-.12-.55-.18-.78.18-.23.35-.9 1.14-1.1 1.37-.2.24-.4.27-.75.09-.35-.17-1.48-.54-2.82-1.74-1.04-.93-1.74-2.07-1.94-2.42-.2-.35-.02-.54.15-.71.16-.16.35-.41.53-.62.17-.2.23-.35.35-.59.12-.23.06-.44-.03-.62-.09-.17-.78-1.88-1.07-2.58-.28-.68-.57-.59-.78-.6h-.67c-.24 0-.62.09-.94.44-.32.35-1.23 1.2-1.23 2.93s1.26 3.4 1.44 3.63c.17.24 2.49 3.79 6.02 5.31.84.36 1.49.58 2 .74.84.27 1.61.23 2.22.14.67-.1 2.07-.85 2.36-1.67.29-.82.29-1.52.2-1.67-.09-.15-.32-.24-.67-.41z"/></svg><span>Chat with us on WhatsApp</span></a><p class="mizpah-footer-division">A publishing division of Mizpah Technology Limited</p></section><div class="mizpah-footer-bottom"><span>© '+new Date().getFullYear()+' Mizpah Technology Limited. All rights reserved.</span><nav aria-label="Policies"><a href="/privacy-policy.html">Privacy Policy</a><a href="/cancellation-refund-policy.html">Refunds &amp; Cancellation</a><a href="/terms-and-conditions.html">Terms &amp; Conditions</a><a href="/contact.html">Contact Us</a></nav></div></div>';
  let footers=[...document.querySelectorAll('footer')];
  let footer=footers.find(item=>item.classList.contains('mizpah-site-footer'))||footers[0];
  if(!footer){footer=document.createElement('footer');document.body.append(footer);}
  footers.filter(item=>item!==footer).forEach(item=>item.remove());
  footer.className='mizpah-site-footer';
  footer.setAttribute('role','contentinfo');
  if(footerMarkup.trim()) footer.innerHTML=footerMarkup;
  document.querySelectorAll('.mizpah-footer-links a[href="/#contact"]').forEach(el=>el.href='/index.html#contact');
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();