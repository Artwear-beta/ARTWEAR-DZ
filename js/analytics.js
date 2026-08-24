/* ARTWEAR DZ tracking layer
   Meta Pixel is optional and configured from Admin > Paramètres.
   No tracking ID is required in the source code.
*/
(function () {
  const cfg = window.ARTWEAR_CONFIG || {};
  let readyResolve;
  const ready = new Promise(resolve => { readyResolve = resolve; });

  function meta(eventName, params = {}) {
    if (typeof window.fbq === "function") window.fbq("track", eventName, params);
  }

  window.ArtwearAnalytics = {
    ready,
    pageView() { meta("PageView"); },
    viewContent(product) {
      const p = {content_name: product.name,content_ids:[String(product.id)],content_type:"product",value:product.price,currency:cfg.currency};
      meta("ViewContent", p);
    },
    addToCart(product, quantity = 1, size = "") {
      const value = product.price * quantity;
      meta("AddToCart", {content_name:product.name,content_ids:[String(product.id)],content_type:"product",value,currency:cfg.currency});
    },
    beginCheckout(items, value) {
      meta("InitiateCheckout", {content_type:"product",value,currency:cfg.currency,num_items:items.length});
    },
    purchase(order) {
      meta("Purchase", {content_type:"product",content_ids:order.items.map(i=>String(i.id)),value:order.total,currency:cfg.currency});
    }
  };

  function installMetaPixel(pixelId){
    if(!pixelId || window.__artwearMetaPixelInstalled) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
    (window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", pixelId);
    window.__artwearMetaPixelInstalled=true;
    window.__artwearMetaPixelId=pixelId;
  }

  async function init(){
    try{
      const settings=await window.ArtwearStore?.getStoreSettings?.();
      const id=String(settings?.appearance?.integrations?.metaPixelId||cfg.metaPixelId||'').trim();
      installMetaPixel(id);
    }catch(e){console.warn('Tracking settings unavailable',e);}
    readyResolve(true);
    window.ArtwearAnalytics.pageView();
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
