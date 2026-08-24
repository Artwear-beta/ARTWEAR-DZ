(function(){
  const S=()=>window.ArtwearSupabase;
  const demoWilayas = [
    'Adrar','Chlef','Laghouat','Oum El Bouaghi','Batna','Béjaïa','Biskra','Béchar','Blida','Bouira','Tamanrasset','Tébessa','Tlemcen','Tiaret','Tizi Ouzou','Alger','Djelfa','Jijel','Sétif','Saïda','Skikda','Sidi Bel Abbès','Annaba','Guelma','Constantine','Médéa','Mostaganem','M’Sila','Mascara','Ouargla','Oran','El Bayadh','Illizi','Bordj Bou Arréridj','Boumerdès','El Tarf','Tindouf','Tissemsilt','El Oued','Khenchela','Souk Ahras','Tipaza','Mila','Aïn Defla','Naâma','Aïn Témouchent','Ghardaïa','Relizane','Timimoun','Bordj Badji Mokhtar','Ouled Djellal','Béni Abbès','In Salah','In Guezzam','Touggourt','Djanet','El M’Ghair','El Meniaa'
  ];
  const demoDelivery={homePrice:800,officePrice:600,wilayas:demoWilayas.map((name,i)=>({id:String(i+1),name,homePrice:800,officePrice:600,officeName:'Point relais '+name,offices:[{id:'1',name:'Bureau principal '+name,address:'',phone:'',price:600,active:true}],municipalities:[],active:true}))};

  async function loadProducts(){
    const s=S(); if(!s.ready) return window.products||[];
    const {data,error}=await s.client.from('products').select('*').eq('active',true).order('created_at',{ascending:false});
    if(error){console.warn('Supabase products unavailable; using demo products.',error);return window.products||[];}
    if(data && data.length) window.products=data.map(p=>({...p, new:!!p.is_new, createdAt:p.created_at, updatedAt:p.updated_at}));
    return window.products||[];
  }
  async function getStoreSettings(){
    const s=S();
    const fallback={id:1,delivery:demoDelivery,appearance:{logoUrl:'',heroUrl:'',categories:{},integrations:{googleSheetsUrl:'',metaPixelId:''}}};
    if(!s.ready) return fallback;
    const {data,error}=await s.client.from('store_settings').select('delivery,appearance').eq('id',1).maybeSingle();
    if(error || !data) return fallback;
    return {
      id:1,
      delivery:data.delivery||demoDelivery,
      appearance:data.appearance||{logoUrl:'',categories:{},integrations:{googleSheetsUrl:'',metaPixelId:''}}
    };
  }
  async function getDeliverySettings(){
    const settings=await getStoreSettings();
    return settings.delivery||demoDelivery;
  }
  async function saveOrder(order){
    const s=S(); if(!s.ready){localStorage.setItem('artwear-last-order',JSON.stringify(order));return order;}
    const row={order_id:order.orderId,customer:order.customer,delivery:order.delivery,items:order.items,subtotal:order.subtotal,shipping:order.shipping,total:order.total,payment_method:order.paymentMethod,status:order.status};
    const {error}=await s.client.from('orders').insert(row);
    if(error) throw error;
    // Optional Google Sheets integration. It never blocks the Supabase order if Sheets is unavailable.
    try{
      const settings=await getStoreSettings();
      const url=String(settings.appearance?.integrations?.googleSheetsUrl||window.ARTWEAR_CONFIG?.googleAppsScriptUrl||'').trim();
      if(url){
        fetch(url,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(order),keepalive:true}).catch(e=>console.warn('Google Sheets sync unavailable',e));
      }
    }catch(e){console.warn('Google Sheets settings unavailable',e);}
    return order;
  }
  async function getCurrentUser(){
    const s=S(); if(!s.ready) return null;
    const {data}=await s.client.auth.getUser(); return data?.user||null;
  }
  function isAdminUser(user){
    const role = user?.app_metadata?.role ?? user?.user_metadata?.role;
    return String(role||'').trim().toLowerCase() === 'admin';
  }
  async function isAdmin(user){ return isAdminUser(user); }

  window.ArtwearStore={loadProducts,getStoreSettings,getDeliverySettings,saveOrder,isAdmin,getCurrentUser,isAdminUser,demoDelivery};
  window.productsReady=loadProducts();
})();
