/* ARTWEAR DZ — unique visitor counter
   One visitor is counted once per browser per local calendar day.
*/
(function(){
  const KEY = 'artwear-visitor-id';
  function visitorId(){
    try{
      let id=localStorage.getItem(KEY);
      if(!id){ id=(crypto&&crypto.randomUUID)?crypto.randomUUID():'v-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2); localStorage.setItem(KEY,id); }
      return id;
    }catch(e){ return 'v-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2); }
  }
  function localDay(){ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
  async function track(){
    try{
      const s=window.ArtwearSupabase; if(!s?.ready) return;
      const row={visitor_id:visitorId(),visit_date:localDay(),page_path:location.pathname};
      const {error}=await s.client.from('site_visitors').upsert(row,{onConflict:'visitor_id,visit_date',ignoreDuplicates:true});
      if(error) console.warn('Visitor tracking unavailable:',error.message);
    }catch(e){ console.warn('Visitor tracking unavailable:',e); }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',track,{once:true}); else track();
})();
