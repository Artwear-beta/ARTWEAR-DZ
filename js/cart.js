(function(){
  const CART_KEY = 'artwear-cart';
  window.CART_KEY = CART_KEY;

  function getCart(){
    return window.safeJson(localStorage.getItem(CART_KEY) || '[]', []);
  }
  function saveCart(cart){
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
    renderCart();
  }
  function sameItem(item,id,size){
    // Product IDs may be UUID strings or numbers. Never coerce UUIDs with Number().
    return String(item?.id ?? '') === String(id ?? '') && String(item?.size ?? '') === String(size ?? '');
  }
  function addToCart(product, size, quantity){
    if(!product || product.id===undefined || product.id===null) return false;
    const chosenSize = size || (product.sizes && product.sizes.includes('M') ? 'M' : (product.sizes || ['S'])[0]);
    const qty = Math.max(1, Number(quantity) || 1);
    const cart = getCart();
    const existing = cart.find(item => sameItem(item, product.id, chosenSize));
    if(existing) existing.quantity += qty;
    else cart.push({id:product.id, name:product.name, price:Number(product.price)||0, size:chosenSize, quantity:qty, image:(product.images&&product.images[0])||product.image||''});
    saveCart(cart);
    if(window.ArtwearAnalytics && typeof ArtwearAnalytics.addToCart === 'function') ArtwearAnalytics.addToCart(product, qty, chosenSize);
    return true;
  }
  function removeFromCart(id,size){
    saveCart(getCart().filter(item => !sameItem(item,id,size)));
  }
  function changeCartQty(id,size,delta){
    const cart=getCart(), item=cart.find(x=>sameItem(x,id,size));
    if(!item) return;
    item.quantity=Math.max(1, (Number(item.quantity)||1) + Number(delta));
    saveCart(cart);
  }
  function cartSubtotal(){ return getCart().reduce((sum,item)=>sum+(Number(item.price)||0)*(Number(item.quantity)||0),0); }
  function updateCartCount(){
    const count=getCart().reduce((sum,item)=>sum+(Number(item.quantity)||0),0);
    document.querySelectorAll('.cart-count').forEach(el=>el.textContent=count);
  }
  function updateSummary(){
    const sub=cartSubtotal();
    const ship=sub ? Number((window.ARTWEAR_CONFIG||{}).shippingFlat || 800) : 0;
    [['cartSubtotal',sub],['cartShipping',ship],['cartTotal',sub+ship]].forEach(([id,value])=>{
      const el=document.getElementById(id); if(el) el.textContent=window.formatDA(value);
    });
  }
  function renderCart(){
    const box=document.getElementById('cartItems');
    if(!box){ updateCartCount(); return; }
    const cart=getCart();
    if(!cart.length){
      const icon=(window.ArtwearAppearance?.getCachedAppearance?.()?.icons?.cart)||'🛒';
      box.innerHTML='<div class="empty-cart"><div class="empty-icon store-icon" data-store-icon="cart">'+icon+'</div><h2>Votre panier est vide</h2><p>Ajoutez un produit depuis la boutique.</p><a class="btn btn-primary" href="boutique.html">VOIR LA BOUTIQUE</a></div>';
      updateSummary(); return;
    }
    box.innerHTML=cart.map((item,index)=>`<article class="cart-item">
      <div class="cart-thumb"><img src="${item.image||''}" alt="${item.name||''}"></div>
      <div class="cart-item-info"><h3>${item.name||''}</h3><span>Taille : <b>${item.size||''}</b></span><strong>${window.formatDA(item.price)}</strong>${index===cart.length-1?`<a class="cart-add-another" href="boutique.html" aria-label="Ajouter un autre produit après ${item.name||''}">AJOUTER UN AUTRE PRODUIT</a>`:''}</div>
      <div class="cart-qty"><button type="button" data-minus-index="${index}">−</button><span>${item.quantity}</span><button type="button" data-plus-index="${index}">+</button></div>
      <b class="cart-line-total">${window.formatDA((Number(item.price)||0)*(Number(item.quantity)||0))}</b>
      <button class="remove-item" type="button" data-remove-index="${index}" aria-label="Supprimer">×</button>
    </article>`).join('');
    box.querySelectorAll('[data-minus-index]').forEach(btn=>btn.onclick=()=>{
      const item=getCart()[Number(btn.dataset.minusIndex)]; if(item) changeCartQty(item.id,item.size,-1);
    });
    box.querySelectorAll('[data-plus-index]').forEach(btn=>btn.onclick=()=>{
      const item=getCart()[Number(btn.dataset.plusIndex)]; if(item) changeCartQty(item.id,item.size,1);
    });
    box.querySelectorAll('[data-remove-index]').forEach(btn=>btn.onclick=()=>{
      const index=Number(btn.dataset.removeIndex), cart=getCart();
      if(index>=0 && index<cart.length){ cart.splice(index,1); saveCart(cart); }
    });
    updateSummary();
  }
  window.getCart=getCart; window.saveCart=saveCart; window.addToCart=addToCart; window.removeFromCart=removeFromCart;
  window.changeCartQty=changeCartQty; window.cartSubtotal=cartSubtotal; window.updateCartCount=updateCartCount; window.renderCart=renderCart;
  document.addEventListener('DOMContentLoaded',()=>{updateCartCount();renderCart();});
})();
