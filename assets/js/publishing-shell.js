(()=>{'use strict';if(!document.querySelector('link[data-mizpah-shared-footer]')){const footerCss=document.createElement('link');footerCss.rel='stylesheet';footerCss.href='/assets/css/mizpah-shared-footer.css?v=all-pages-centered-footer-20261217';footerCss.dataset.mizpahSharedFooter='true';document.head.append(footerCss);}
if(!document.getElementById('hm-whatsapp-icon-styles')){const style=document.createElement('style');style.id='hm-whatsapp-icon-styles';style.textContent='.hm-footer-contact a.hm-footer-whatsapp,.mizpah-footer-contact a.hm-footer-whatsapp{display:inline-flex;align-items:center;gap:8px;color:inherit!important;text-decoration:inherit!important;font:inherit!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important}.hm-whatsapp-icon{display:inline-block;flex:0 0 20px;vertical-align:middle}.hm-footer-brand>a{display:inline-flex;align-items:center;justify-content:flex-start;width:fit-content;max-width:100%;padding:10px 14px;background:#fff;border:1px solid rgba(255,255,255,.72);border-radius:8px;box-shadow:0 3px 14px rgba(0,0,0,.18)}.hm-footer-brand img{display:block;max-width:100%;object-fit:contain;object-position:left center}';document.head.append(style);}
if(!document.getElementById('pub-logo-styles')){const style=document.createElement('style');style.id='pub-logo-styles';style.textContent='.pub-logo{display:block;flex:0 1 340px;width:clamp(260px,30vw,340px);line-height:0}.pub-logo img{display:block;width:100%;height:auto;max-height:130px;object-fit:contain;object-position:left center}@media(max-width:760px){.pub-logo{width:clamp(240px,60vw,290px);flex:0 1 290px}.pub-logo img{max-height:108px}}';document.head.append(style);}
if(!document.getElementById('mizpah-footer-centering-styles')){const style=document.createElement('style');style.id='mizpah-footer-centering-styles';style.textContent=`
footer:not(.hm-footer),footer.mizpah-site-footer{ text-align:center!important; }
footer:not(.hm-footer)>.wrap,footer:not(.hm-footer)>.hm-shell,footer:not(.hm-footer)>.mizpah-footer-inner,footer:not(.hm-footer) .wrap,footer:not(.hm-footer) .hm-shell,footer:not(.hm-footer) .mizpah-footer-inner{margin-left:auto!important;margin-right:auto!important;text-align:center!important;}
footer:not(.hm-footer) .hm-footer-main{justify-items:center!important;text-align:center!important;}
footer:not(.hm-footer) .hm-footer-main>*,footer:not(.hm-footer) .hm-footer-brand,footer:not(.hm-footer) .hm-footer-contact{justify-self:center!important;text-align:center!important;}
footer:not(.hm-footer) .hm-footer-brand>a{margin-left:auto!important;margin-right:auto!important;}
footer:not(.hm-footer) .hm-footer-links,footer:not(.hm-footer) .hm-footer-bottom,footer:not(.hm-footer) .hm-footer-bottom nav,footer:not(.hm-footer) .mizpah-footer-links{justify-content:center!important;text-align:center!important;}
footer:not(.hm-footer) .hm-footer-contact{align-items:center!important;}
footer .contact>.wrap{justify-content:center!important;align-items:center!important;text-align:center!important;}
footer .mizpah-footer-identity{align-items:center!important;text-align:center!important;}
footer .mizpah-footer-contact{justify-content:center!important;align-items:center!important;text-align:center!important;}

/* Homepage footer: editorial three-column layout, not a centered stack. */
footer.hm-footer{background:#08251b!important;color:#dce6de!important;text-align:left!important;padding:48px 0 24px!important;}
footer.hm-footer>.hm-shell{width:min(1180px,calc(100% - 48px))!important;max-width:1180px!important;margin:0 auto!important;text-align:left!important;}
footer.hm-footer .hm-footer-main{display:grid!important;grid-template-columns:minmax(0,1.35fr) minmax(150px,.7fr) minmax(240px,1fr)!important;gap:clamp(28px,4vw,64px)!important;align-items:start!important;justify-items:stretch!important;padding:0 0 34px!important;border-bottom:1px solid rgba(255,255,255,.18)!important;text-align:left!important;}
footer.hm-footer .hm-footer-main>div,footer.hm-footer .hm-footer-brand,footer.hm-footer .hm-footer-contact{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:flex-start!important;justify-self:stretch!important;width:100%!important;min-width:0!important;margin:0!important;text-align:left!important;}
footer.hm-footer .hm-footer-brand>a{display:inline-flex!important;align-items:center!important;justify-content:flex-start!important;width:fit-content!important;max-width:100%!important;margin:0 0 14px!important;padding:9px 13px!important;background:#fff!important;border:1px solid rgba(255,255,255,.45)!important;border-radius:7px!important;}
footer.hm-footer .hm-footer-brand img{display:block!important;width:min(245px,100%)!important;max-height:88px!important;object-fit:contain!important;object-position:left center!important;}
footer.hm-footer .hm-footer-brand p{max-width:390px!important;margin:0!important;color:#c4d1c6!important;font-size:13px!important;line-height:1.8!important;text-align:left!important;}
footer.hm-footer h3{margin:4px 0 16px!important;color:#fff!important;font:600 16px Georgia,serif!important;}
footer.hm-footer .hm-footer-links{display:grid!important;grid-template-columns:1fr!important;justify-content:start!important;justify-items:start!important;align-content:start!important;gap:12px!important;width:100%!important;margin:0!important;text-align:left!important;}
footer.hm-footer .hm-footer-links a,footer.hm-footer .hm-footer-contact a{display:block!important;width:fit-content!important;max-width:100%!important;color:#e7cb83!important;font-size:13px!important;line-height:1.6!important;text-align:left!important;overflow-wrap:anywhere!important;}
footer.hm-footer .hm-footer-contact p{margin:0 0 12px!important;color:#c4d1c6!important;font-size:13px!important;line-height:1.75!important;text-align:left!important;}
footer.hm-footer .hm-footer-contact a.hm-footer-whatsapp{display:inline-flex!important;align-items:center!important;gap:9px!important;width:fit-content!important;margin-top:8px!important;}
footer.hm-footer .hm-footer-bottom{display:flex!important;flex-direction:row!important;justify-content:space-between!important;align-items:center!important;gap:18px 28px!important;flex-wrap:wrap!important;padding-top:20px!important;color:#aebfb2!important;text-align:left!important;}
footer.hm-footer .hm-footer-bottom nav{display:flex!important;flex-direction:row!important;justify-content:flex-end!important;align-items:center!important;gap:10px 20px!important;flex-wrap:wrap!important;width:auto!important;margin:0!important;}
footer.hm-footer .hm-footer-bottom nav a{color:#e7cb83!important;font-size:12px!important;text-align:left!important;}
@media(max-width:760px){
 footer.hm-footer>.hm-shell{width:calc(100% - 36px)!important;}
 footer.hm-footer .hm-footer-main{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:28px 24px!important;}
 footer.hm-footer .hm-footer-brand{grid-column:1/-1!important;}
 footer.hm-footer .hm-footer-bottom{align-items:flex-start!important;flex-direction:column!important;}
 footer.hm-footer .hm-footer-bottom nav{justify-content:flex-start!important;}
}
@media(max-width:520px){
 footer.hm-footer{padding:36px 0 22px!important;}
 footer.hm-footer>.hm-shell{width:calc(100% - 32px)!important;}
 footer.hm-footer .hm-footer-main{grid-template-columns:minmax(0,1fr)!important;gap:24px!important;padding-bottom:26px!important;}
 footer.hm-footer .hm-footer-brand{grid-column:auto!important;}
 footer.hm-footer .hm-footer-brand img{width:min(220px,75vw)!important;}
 footer.hm-footer .hm-footer-bottom{gap:14px!important;}
 footer.hm-footer .hm-footer-bottom nav{gap:10px 16px!important;}
}
`;document.head.append(style);}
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
document.querySelectorAll('footer').forEach((footer,index)=>{
 footer.className='mizpah-site-footer';
 footer.setAttribute('role','contentinfo');
 footer.innerHTML='<div class="mizpah-footer-inner"><section class="mizpah-footer-brand" aria-label="Mizpah Publishing"><a href="/index.html" aria-label="Mizpah Publishing home"><img class="mizpah-footer-logo" src="/assets/images/mizpah-publishing-house-logo.webp" alt="Mizpah Publishing House"></a><p>Practical books, specialist publications and structured learning for agriculture, enterprise and professional growth.</p></section><nav class="mizpah-footer-links" aria-label="Publishing links"><a href="/index.html">Home</a><a href="/digital-library.html">Books &amp; Guides</a><a href="/poultry-hatchery-knowledge-series.html">Poultry Series</a><a href="/academy.html">Academy</a><a href="/knowledge-library.html">My Library</a></nav><section class="mizpah-footer-contact" aria-label="Contact and support"><h3>Contact &amp; Support</h3><a href="tel:+2347068645654" aria-label="Call Mizpah Publishing at +234 706 864 5654">+234 706 864 5654</a><a href="mailto:info@mizpahtechnology.com.ng">info@mizpahtechnology.com.ng</a><a class="hm-footer-whatsapp" href="https://wa.me/2347068645654?text=Hello%20Mizpah%20Publishing%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20books%20and%20publications." target="_blank" rel="noopener noreferrer" aria-label="Chat with Mizpah Publishing on WhatsApp"><svg class="hm-whatsapp-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="15" fill="#25D366"/><path fill="#fff" d="M23.1 18.6c-.35-.18-2.06-1.02-2.38-1.14-.32-.12-.55-.18-.78.18-.23.35-.9 1.14-1.1 1.37-.2.24-.4.27-.75.09-.35-.17-1.48-.54-2.82-1.74-1.04-.93-1.74-2.07-1.94-2.42-.2-.35-.02-.54.15-.71.16-.16.35-.41.53-.62.17-.2.23-.35.35-.59.12-.23.06-.44-.03-.62-.09-.17-.78-1.88-1.07-2.58-.28-.68-.57-.59-.78-.6h-.67c-.24 0-.62.09-.94.44-.32.35-1.23 1.2-1.23 2.93s1.26 3.4 1.44 3.63c.17.24 2.49 3.79 6.02 5.31.84.36 1.49.58 2 .74.84.27 1.61.23 2.22.14.67-.1 2.07-.85 2.36-1.67.29-.82.29-1.52.2-1.67-.09-.15-.32-.24-.67-.41z"/></svg><span>Chat with us on WhatsApp</span></a><p class="mizpah-footer-division">A publishing division of Mizpah Technology Limited</p></section><div class="mizpah-footer-bottom"><span>© <span class="mizpah-footer-year">'+new Date().getFullYear()+'</span> Mizpah Technology Limited. All rights reserved.</span><nav aria-label="Policies"><a href="/privacy-policy.html">Privacy Policy</a><a href="/cancellation-refund-policy.html">Refunds &amp; Cancellation</a><a href="/terms-and-conditions.html">Terms &amp; Conditions</a><a href="/contact.html">Contact Us</a></nav></div></div>';
});
document.querySelectorAll('.mizpah-footer-links a[href="/#contact"]').forEach(el=>el.href='/index.html#contact');
})();