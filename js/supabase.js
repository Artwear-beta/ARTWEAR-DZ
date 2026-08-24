(function(){
  const cfg = window.SUPABASE_CONFIG || {};
  window.ArtwearSupabase = { ready:false, client:null, bucket:'product-images' };
  if(!cfg.url || !cfg.publishableKey || typeof window.supabase === 'undefined') return;
  try {
    const client = window.supabase.createClient(cfg.url, cfg.publishableKey);
    window.ArtwearSupabase = { ready:true, client, bucket:'product-images' };
  } catch(err){ console.error('Supabase initialization failed:', err); }
})();
