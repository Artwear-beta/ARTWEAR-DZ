(function(){
  window.formatDA = function(value){
    const n = Number(value) || 0;
    return n.toLocaleString('fr-DZ') + ' DA';
  };
  window.safeJson = function(value, fallback){
    try { return JSON.parse(value); } catch(e) { return fallback; }
  };
})();
