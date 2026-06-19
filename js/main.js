const DISCORD = "https://discord.gg/8YDz2UBPEv";
const STATUS = "https://nyroxscripts.betteruptime.com/";
function euro(n){return n.toLocaleString('de-DE',{style:'currency',currency:'EUR'});} 
function priceAfter(p,d){return +(p*(1-d/100)).toFixed(2)}
function qs(s){return document.querySelector(s)}
function renderProducts(){
 const wrap=qs('#products'); if(!wrap) return;
 const q=(qs('#search')?.value||'').toLowerCase(); const cat=qs('#category')?.value||'Alle';
 const data=(window.NYROX_PRODUCTS||[]).filter(p=>(cat==='Alle'||p.category===cat) && [p.name,p.category,p.description].join(' ').toLowerCase().includes(q));
 wrap.innerHTML=data.map(p=>{const sale=p.discountPercent>0; const final=sale?priceAfter(p.price,p.discountPercent):p.price; return `<article class="card product"><img src="${p.image}" alt="${p.name}"><div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px"><span class="tag">${p.status}</span>${sale?`<span class="tag">-${p.discountPercent}% Rabatt</span>`:''}</div><h3>${p.name}</h3><p class="section-text">${p.description}</p><div class="price"><strong>${euro(final)}</strong>${sale?`<span class="old">${euro(p.price)}</span>`:''}</div><ul class="features">${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><a class="btn" href="${p.buyLink||DISCORD}" target="_blank">Auf Discord kaufen</a></article>`}).join('') || `<div class="notice">Keine Produkte gefunden.</div>`;
}
function renderCategories(){const s=qs('#category'); if(!s) return; s.innerHTML=(window.NYROX_CATEGORIES||['Alle']).map(c=>`<option>${c}</option>`).join('')}
function renderTeam(){const w=qs('#team'); if(!w) return; w.innerHTML=(window.NYROX_TEAM||[]).map(m=>`<article class="card"><div class="avatar">${m.name[0]}</div><p class="tag" style="margin-top:18px">${m.tag}</p><h3>${m.name}</h3><b>${m.role}</b><p class="section-text">${m.text}</p></article>`).join('')}
function initAdmin(){const t=qs('#productJson'); if(!t) return; t.value=JSON.stringify(window.NYROX_PRODUCTS,null,2); qs('#copyJson').onclick=()=>navigator.clipboard.writeText(t.value); qs('#downloadJson').onclick=()=>{const content='window.NYROX_PRODUCTS = '+t.value+';\n\nwindow.NYROX_CATEGORIES = '+JSON.stringify(window.NYROX_CATEGORIES,null,2)+';'; const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([content],{type:'text/javascript'})); a.download='products.js'; a.click();};}
function wire(){renderCategories();renderProducts();renderTeam();initAdmin(); qs('#search')?.addEventListener('input',renderProducts); qs('#category')?.addEventListener('change',renderProducts); document.querySelectorAll('[data-discord]').forEach(a=>a.href=DISCORD); document.querySelectorAll('[data-status]').forEach(a=>a.href=STATUS)}
document.addEventListener('DOMContentLoaded',wire);
