(function(){
  'use strict';
  function ensureUI(){
    if(document.getElementById('aw-search-overlay')) return;
    const wrap=document.createElement('div');
    wrap.id='aw-search-overlay';
    wrap.innerHTML=`<div class="aw-search-backdrop" data-search-close></div><div class="aw-search-panel" role="dialog" aria-modal="true" aria-label="Recherche"><button type="button" class="aw-search-close" data-search-close aria-label="Fermer">×</button><label for="aw-search-input">Recherche</label><div class="aw-search-row"><input id="aw-search-input" type="search" placeholder="Rechercher un produit..." autocomplete="off"><button type="button" id="aw-search-submit">🔍</button></div></div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener('click',e=>{if(e.target.matches('[data-search-close]')) close();});
    wrap.querySelector('#aw-search-submit').addEventListener('click',submit);
    wrap.querySelector('#aw-search-input').addEventListener('keydown',e=>{if(e.key==='Enter')submit();if(e.key==='Escape')close();});
  }
  function open(value){
    ensureUI();
    const overlay=document.getElementById('aw-search-overlay');
    const input=document.getElementById('aw-search-input');
    overlay.classList.add('open'); input.value=value||''; setTimeout(()=>input.focus(),0);
  }
  function close(){const el=document.getElementById('aw-search-overlay');if(el)el.classList.remove('open');}
  function submit(){
    const q=(document.getElementById('aw-search-input')?.value||'').trim();
    if(!q){close();return;}
    if(location.pathname.endsWith('boutique.html')){
      const url=new URL(location.href); url.searchParams.set('search',q); url.searchParams.delete('category'); location.href=url.toString();
    }else location.href='boutique.html?search='+encodeURIComponent(q);
  }
  document.addEventListener('DOMContentLoaded',()=>{
    ensureUI();
    document.querySelectorAll('.search-toggle').forEach(btn=>btn.addEventListener('click',e=>{e.preventDefault();open('');}));
    const params=new URLSearchParams(location.search); const q=params.get('search');
    if(q && location.pathname.endsWith('boutique.html')){
      const input=document.getElementById('aw-search-input'); if(input) input.value=q;
    }
  });
  window.ArtwearSearch={open,close};
})();
