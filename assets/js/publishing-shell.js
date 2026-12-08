(()=>{'use strict';
const links=[['Home','/index.html'],['Books & Guides','/digital-library.html'],['Poultry Series','/poultry-hatchery-knowledge-series.html'],['Academy','/academy.html'],['My Library','/knowledge-library.html']];
const path=(location.pathname.replace(/\/+$/,'')||'/index.html')==='/'?'/index.html':(location.pathname.replace(/\/+$/,'')||'/index.html');
const activePath=path.startsWith('/book-')?'/poultry-hatchery-knowledge-series.html':(['/knowledge-product.html','/knowledge-checkout.html'].includes(path)?'/digital-library.html':path==='/academy-course.html'?'/academy.html':path);
document.querySelectorAll('header.nav:not(.hm-masthead)').forEach((header,index)=>{
 const wrap=header.querySelector('.navin')||header.querySelector('.wrap');
 if(!wrap)return;
 const brand=wrap.querySelector('.brand');
 if(brand)brand.remove();
 let nav=wrap.querySelector('nav');
 if(!nav){nav=document.createElement('nav');wrap.append(nav);}
 nav.className='links';nav.setAttribute('aria-label','Publishing navigation');
 nav.innerHTML=links.map(([label,url])=>'<a href="'+url+'"'+(activePath===url?' class="active" aria-current="page"':'')+'>'+label+'</a>').join('');
 nav.id=nav.id||'publishing-navigation-'+index;
 let toggle=wrap.querySelector('.pub-menu-toggle');
 if(!toggle){toggle=document.createElement('button');toggle.type='button';toggle.className='pub-menu-toggle';toggle.textContent='Menu';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls',nav.id);toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});nav.before(toggle);}

});
document.querySelectorAll('.top .wrap').forEach(el=>{
 el.innerHTML='<span>Practical Knowledge <span aria-hidden="true">|</span> Better Business</span><span><a href="mailto:info@mizpahtechnology.com.ng">Publication &amp; account support</a></span>';
});
document.querySelectorAll('.mizpah-footer-identity span').forEach(el=>el.textContent='A publishing division of Mizpah Technology Limited · © 2026');
document.querySelectorAll('.mizpah-footer-links a[href="/#contact"]').forEach(el=>el.href='/index.html#contact');
})();