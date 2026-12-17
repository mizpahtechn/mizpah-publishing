(()=>{'use strict';
const endpoint='https://ouebgmhtyekqnyrkfrcp.supabase.co/functions/v1/knowledge-center-commerce';
const hosts=[...document.querySelectorAll('[data-kc-recommendations]')];
if(!hosts.length)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=(n,c='NGN')=>new Intl.NumberFormat(c==='USD'?'en-US':'en-NG',{style:'currency',currency:c,maximumFractionDigits:2}).format(Number(n||0)/100);
function track(id,type){
 fetch(endpoint+'/recommendation-event',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({recommended_product_id:id,event_type:type,event_key:crypto.randomUUID().replaceAll('-','')})}).catch(()=>{});
}
hosts.forEach(async host=>{
 try{
  const r=await fetch(endpoint+'/recommendations');
  const d=await r.json();
  if(!r.ok||!d.success||!Array.isArray(d.recommendations)||!d.recommendations.length){host.hidden=true;return;}
  host.innerHTML=d.recommendations.map(p=>'<article class="card recommendation-card">'+
   '<div class="cover">'+(p.cover_image_url?'<img src="'+esc(p.cover_image_url)+'" alt="Cover of '+esc(p.title)+'" loading="lazy">':'<span aria-hidden="true">▤</span>')+'</div>'+
   '<div class="cardbody"><span class="tag">RECOMMENDED PUBLICATION</span>'+
   '<h3>'+esc(p.title)+'</h3>'+
   '<p>'+esc(p.summary||'Explore this practical Mizpah Publishing title.')+'</p>'+
   '<div class="price">'+(Number(p.price_minor)===0?'Free':money(p.price_minor,p.currency))+'</div>'+
   '<div class="card-actions"><a class="button" href="/knowledge-product.html?slug='+encodeURIComponent(p.slug)+'" data-reco-link="'+esc(p.id)+'">View details &amp; buy</a></div>'+
   '<p class="access-note">Secure checkout · Added to your Mizpah account after purchase</p></div></article>').join('');
  host.hidden=false;
  d.recommendations.forEach(p=>track(p.id,'impression'));
  host.addEventListener('click',e=>{const a=e.target.closest('[data-reco-link]');if(a)track(a.dataset.recoLink,'click');});
 }catch(_){host.hidden=true;}
});
})();