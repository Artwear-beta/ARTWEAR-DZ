(function () {
  'use strict';
  var KEY='artwear-page-transition-v1';
  function isInternal(a){
    if(!a || !a.href) return false;
    if(a.target && a.target !== '_self') return false;
    if(a.hasAttribute('download')) return false;
    var href=a.getAttribute('href')||'';
    if(!href || href[0]==='#' || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return false;
    try {
      var u=new URL(a.href, location.href);
      return u.origin===location.origin;
    } catch(e){ return false; }
  }
  function startOut(){
    document.documentElement.classList.add('artwear-page-leaving');
    try { sessionStorage.setItem(KEY,'1'); } catch(e){}
  }
  function setup(){
    var root=document.documentElement;
    root.classList.add('artwear-page-ready');
    var had=false;
    try { had=sessionStorage.getItem(KEY)==='1'; sessionStorage.removeItem(KEY); } catch(e){}
    if(had){
      root.classList.add('artwear-page-enter');
      requestAnimationFrame(function(){ requestAnimationFrame(function(){root.classList.remove('artwear-page-enter');});});
    }
    document.addEventListener('click', function(e){
      if(e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a=e.target.closest ? e.target.closest('a') : null;
      if(!isInternal(a)) return;
      var u=new URL(a.href, location.href);
      if(u.href===location.href) return;
      e.preventDefault();
      startOut();
      setTimeout(function(){ location.href=u.href; }, 180);
    }, true);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();