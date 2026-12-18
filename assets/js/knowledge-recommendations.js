(()=>{'use strict';
const endpoint='https://ouebgmhtyekqnyrkfrcp.supabase.co/functions/v1/knowledge-center-commerce';
const hosts=[...document.querySelectorAll('[data-kc-recommendations]')];
if(!hosts.length)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=(n,c='NGN')=>new Intl.NumberFormat(c==='USD'?'en-US':'en-NG',{style:'currency',currency:c,maximumFractionDigits:2}).format(Number(n||0)/100);
const coverUrl=value=>{try{return new URL(String(value||''),location.origin).href}catch(_){return ''}};
function track(id,type){
 try{
  const eventKey=(crypto&&crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random()).replaceAll('-','');
  fetch(endpoint+'/recommendation-event',{method:'POST',mode:'cors',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({recommended_product_id:id,event_type:type,event_key:eventKey}),keepalive:true}).catch(()=>{});
 }catch(_){}
}
function render(host,products){
 const books=products.slice(0,6);
 host.innerHTML=books.map(p=>{
  const cover=coverUrl(p.cover_image_url);
  return '<article class="card recommendation-card">'+
   '<div class="cover">'+(cover?'<img src="'+esc(cover)+'" alt="Complete cover of '+esc(p.title)+'" loading="lazy" decoding="async">':'<span aria-hidden="true">▤</span>')+'</div>'+
   '<div class="cardbody"><span class="tag">RECOMMENDED PUBLICATION</span>'+
   '<h3>'+esc(p.title)+'</h3>'+
   '<p>'+esc(p.summary||'Explore this practical Mizpah Publishing title.')+'</p>'+
   '<div class="price">'+(Number(p.price_minor)===0?'Free':money(p.price_minor,p.currency))+'</div>'+
   '<div class="card-actions"><a class="button" href="/knowledge-product.html?slug='+encodeURIComponent(p.slug)+'" data-reco-link="'+esc(p.id)+'">View details &amp; buy</a></div>'+
   '<p class="access-note">Secure checkout · Added to your Mizpah account after purchase</p></div></article>';
 }).join('');
 host.hidden=false;
 books.forEach(p=>track(p.id,'impression'));
 host.addEventListener('click',e=>{const a=e.target.closest('[data-reco-link]');if(a)track(a.dataset.recoLink,'click');});
}
hosts.forEach(async host=>{
 host.hidden=false;
 host.setAttribute('aria-live','polite');
 host.innerHTML='<div class="empty recommendation-loading">Loading recommended books…</div>';
 try{
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  let r;
  try{r=await fetch(endpoint+'/recommendations',{method:'GET',mode:'cors',credentials:'omit',cache:'no-store',headers:{'Accept':'application/json'},signal:controller.signal});}
  finally{clearTimeout(timeout);}
  if(!r.ok)throw new Error('The recommendations service returned HTTP '+r.status+'.');
  const d=await r.json();
  if(!d.success||!Array.isArray(d.recommendations)||!d.recommendations.length)throw new Error('No published recommendations were returned.');
  render(host,d.recommendations);
 }catch(error){
  console.error('Mizpah recommendations failed:',error);
  host.hidden=false;
  host.innerHTML='<div class="empty recommendation-error">The recommended books could not be loaded just now. Please refresh the page to try again.</div>';
 }
});
})();