(function(){
  function productCard(p){
    const img=(p.images&&p.images[0])||p.image||'';
    const sizes=p.sizes||['S','M','L','XL'];
    return `<article class="product-card" data-id="${p.id}">
      <a class="product-link" href="produit.html?id=${encodeURIComponent(p.id)}" aria-label="Voir ${p.name}">
        <span class="badge">${p.new?'NOUVEAU':'ARTWEAR'}</span>
        <div class="product-image"><img src="${img}" alt="${p.name}" loading="lazy"></div>
        <div class="product-info"><h3>${p.name}</h3><div class="price">${window.formatDA(p.price)}</div><div class="sizes">${sizes.map(s=>`<span>${s}</span>`).join('')}</div></div>
      </a>
      <button class="quick-add" type="button" data-add-id="${p.id}" aria-label="Ajouter ${p.name} au panier">🛒</button>
    </article>`;
  }
  function showToast(message){
    let t=document.getElementById('toast');
    if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t);}
    t.textContent=message;t.classList.add('show');clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>t.classList.remove('show'),1800);
  }
  function renderProducts(target,list){
    const el=document.querySelector(target);if(!el)return;
    el.innerHTML=list.map(productCard).join('');
    el.querySelectorAll('[data-add-id]').forEach(btn=>btn.addEventListener('click',e=>{
      e.preventDefault();e.stopPropagation();
      const p=(window.products||[]).find(x=>String(x.id)===String(btn.dataset.addId));
      if(p && window.addToCart && window.addToCart(p)){showToast('✓ '+p.name+' ajouté au panier');}
    }));
  }
  function waitWithTimeout(promise, ms, fallback){
    return new Promise(resolve=>{
      let done=false;
      const finish=v=>{if(done)return;done=true;clearTimeout(timer);resolve(v);};
      const timer=setTimeout(()=>finish(fallback),ms);
      Promise.resolve(promise).then(finish).catch(()=>finish(fallback));
    });
  }
  function buildShop(appearance){
    const products=Array.isArray(window.products)?window.products:[];
    const el=document.querySelector('#shopProducts');if(!el)return;
    let base=[...products];
    const params=new URLSearchParams(location.search);
    const requested=params.get('category')||'Tous';
    const searchQuery=(params.get('search')||'').trim().toLowerCase();
    const rawList=Array.isArray(appearance?.categoryList)?appearance.categoryList:[];
    const activeCategories=rawList.filter(c=>c&&c.active!==false)
      .sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0));
    const lang=localStorage.getItem('artwear-language')==='ar'?'ar':'fr';
    const categoryLabel=(c)=>lang==='ar' ? String(c.nameAr||c.nameFr||c.name||'').trim() : String(c.nameFr||c.name||'').trim();
    const categoryInternal=(c)=>String(c.nameFr||c.name||'').trim();
    const requestedRaw=requested;
    const selected=activeCategories.find(c=>categoryInternal(c)===requestedRaw || categoryLabel(c)===requestedRaw);
    const cat=selected?categoryInternal(selected):'Tous';
    const filters=document.querySelector('#filters');
    if(filters){
      const allLabel=lang==='ar'?'الكل':'Tous';
      const buttons=[{internal:'Tous',label:allLabel},...activeCategories.map(c=>({internal:categoryInternal(c),label:categoryLabel(c)}))];
      filters.innerHTML=buttons.map(item=>{
        const safeInternal=item.internal.replace(/"/g,'&quot;').replace(/</g,'&lt;');
        const safeLabel=item.label.replace(/"/g,'&quot;').replace(/</g,'&lt;');
        return `<button type="button" class="${item.internal===cat?'active':''}" data-cat="${safeInternal}">${safeLabel}</button>`;
      }).join('');
      filters.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{
        location.href=b.dataset.cat==='Tous'?'boutique.html':'boutique.html?category='+encodeURIComponent(b.dataset.cat);
      });
    }
    if(cat!=='Tous')base=base.filter(p=>String(p.category||'')===String(cat));
    if(searchQuery){
      base=base.filter(p=>
        String(p.name||'').toLowerCase().includes(searchQuery) ||
        String(p.category||'').toLowerCase().includes(searchQuery) ||
        (()=>{const c=activeCategories.find(x=>categoryInternal(x)===String(p.category||''));return !!c && (categoryLabel(c).toLowerCase().includes(searchQuery)||categoryInternal(c).toLowerCase().includes(searchQuery));})() ||
        String(p.description||'').toLowerCase().includes(searchQuery) ||
        String(p.bio||'').toLowerCase().includes(searchQuery)
      );
    }
    const sort=document.querySelector('#sortProducts');
    const applySort=()=>{
      let list=[...base],mode=sort?sort.value:'popular';
      if(mode==='priceAsc')list.sort((a,b)=>Number(a.price||0)-Number(b.price||0));
      else if(mode==='priceDesc')list.sort((a,b)=>Number(b.price||0)-Number(a.price||0));
      else if(mode==='new')list.sort((a,b)=>Number(b.new)-Number(a.new));
      else list.sort((a,b)=>Number(b.popular)-Number(a.popular));
      renderProducts('#shopProducts',list);
    };
    if(sort)sort.onchange=applySort;
    applySort();
  }
  async function init(){
    // Do not let a slow Supabase request freeze Boutique.
    // Render local/fallback products first, then replace them when Supabase responds.
    const localProducts=Array.isArray(window.products)?[...window.products]:[];
    const productsResult=await waitWithTimeout(window.productsReady,2500,localProducts);
    if(Array.isArray(productsResult)&&productsResult.length)window.products=productsResult;
    renderProducts('#featuredProducts',(window.products||[]).filter(p=>p.popular).slice(0,4));

    const shop=document.querySelector('#shopProducts');
    if(!shop)return;

    // Appearance is optional for the initial render. A slow settings request must
    // never prevent the Boutique from responding.
    let appearance=window.ArtwearAppearance?.getCachedAppearance?.()||{};
    buildShop(appearance);
    try{
      const loaded=await waitWithTimeout(
        window.ArtwearAppearance?.load?window.ArtwearAppearance.load():Promise.resolve(appearance),
        2500,
        appearance
      );
      if(loaded && typeof loaded==='object'){
        appearance=loaded;
        buildShop(appearance);
      }
    }catch(e){console.warn('Appearance unavailable',e);}
  }
  document.addEventListener('DOMContentLoaded',init);
})();