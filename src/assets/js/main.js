// Anthony: completar estos tres valores antes de publicar.
const CONFIG = { whatsapp: '50689132836', checkout: '', youtube: '' };
document.addEventListener('DOMContentLoaded',()=>{
const links = {'whatsapp': CONFIG.whatsapp ? 'https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent('Hola, quisiera información sobre los programas nutricionales.') : '', checkout:CONFIG.checkout, youtube:CONFIG.youtube};
for(const [key,url] of Object.entries(links)){document.querySelectorAll('[data-'+key+']').forEach(a=>{if(url){a.href=url;a.removeAttribute('aria-disabled');if(key!=='checkout'){a.target='_blank';a.rel='noopener';}}else{a.addEventListener('click',e=>{e.preventDefault();});}});}
});