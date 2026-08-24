(function(){
  const CACHE_KEY='artwear-appearance-cache';
  let currentAppearance=null;
  function getCached(){try{return JSON.parse(localStorage.getItem(CACHE_KEY)||'null')}catch(e){return null}}
  function cacheAppearance(a){try{localStorage.setItem(CACHE_KEY,JSON.stringify(a||{}))}catch(e){}}
  function currentTheme(){return document.documentElement.dataset.theme==='dark'?'dark':'light'}
  function logoUrlFor(a){return currentTheme()==='dark'?(a?.logoDarkUrl||''):(a?.logoLightUrl||'')}
  function reveal(){document.documentElement.classList.remove('appearance-pending')}
  function logoSlot(a,key){
    const d={x:0,y:0,scale:1},v=a?.logoSlots?.[key]||{};
    return {x:Number.isFinite(Number(v.x))?Number(v.x):d.x,y:Number.isFinite(Number(v.y))?Number(v.y):d.y,scale:Number.isFinite(Number(v.scale))?Number(v.scale):d.scale};
  }
  function ensureLogoElement(el,url,a){
    let mainSlot=el.querySelector('.store-logo-main-slot');
    let img=el.querySelector('.store-logo-image');
    if(!mainSlot){
      el.innerHTML='';
      mainSlot=document.createElement('span');mainSlot.className='store-logo-main-slot';
      img=document.createElement('img');img.className='store-logo-image';img.alt='ARTWEAR DZ';img.decoding='async';mainSlot.appendChild(img);el.appendChild(mainSlot);
    }
    const mainKey=currentTheme()==='dark'?'mainDark':'mainLight';
    const ms=logoSlot(a,mainKey);
    mainSlot.style.setProperty('--logo-x',`${ms.x}px`);mainSlot.style.setProperty('--logo-y',`${ms.y}px`);mainSlot.style.setProperty('--logo-scale',ms.scale);
    const revealImage=()=>{img.style.visibility='visible';el.classList.add('logo-ready');reveal();};
    if(url && img.src!==url){
      img.style.visibility='hidden';
      img.addEventListener('load',revealImage,{once:true});img.addEventListener('error',revealImage,{once:true});img.src=url;
    }else if(url){img.style.visibility='visible';el.classList.add('logo-ready');}
    else{img.removeAttribute('src');img.style.visibility='hidden';el.classList.remove('logo-ready');}
    return img;
  }
  function applyStoreFont(a){
    const sizes=a?.storeFontSizes||{};
    const small=Math.max(80,Math.min(125,Number(sizes.small)||100))/100;
    const large=Math.max(80,Math.min(125,Number(sizes.large)||100))/100;
    document.documentElement.style.setProperty('--aw-small-scale',String(small));
    document.documentElement.style.setProperty('--aw-large-scale',String(large));
    applyGlobalTypography(small,large);
    const url=String(a?.storeFont?.url||'').trim();
    const styleId='artwear-store-font-style';
    let style=document.getElementById(styleId);
    if(!url){
      if(style) style.remove();
      document.documentElement.style.removeProperty('--aw-store-font');
      return;
    }
    if(!style){style=document.createElement('style');style.id=styleId;document.head.appendChild(style);}
    const safeUrl=url.replace(/\\/g,'');
    style.textContent=`@font-face{font-family:'ARTWEAR Custom Font';src:url("${safeUrl}") format("truetype");font-display:swap;font-style:normal;font-weight:100 900;}html{--aw-store-font:'ARTWEAR Custom Font',Arial,Helvetica,sans-serif}body,body *{font-family:var(--aw-store-font)!important}`;
    if(document.fonts&&document.fonts.load){document.fonts.load('16px "ARTWEAR Custom Font"').catch(()=>{});}
  }

  function applyGlobalTypography(smallScale,largeScale){
    const root=document.documentElement;
    const selector='body *:not(script):not(style):not(link):not(meta):not(svg):not(path)';
    document.querySelectorAll(selector).forEach(el=>{
      if(el.closest('script,style,link,meta')) return;
      const cs=getComputedStyle(el);
      const px=parseFloat(cs.fontSize);
      if(!Number.isFinite(px)||px<=0) return;
      if(!el.dataset.awBaseFontSize){
        el.dataset.awBaseFontSize=String(px);
        el.dataset.awFontScaleGroup=px<=18?'small':'large';
      }
      const base=parseFloat(el.dataset.awBaseFontSize);
      const group=el.dataset.awFontScaleGroup||'small';
      el.style.setProperty('--aw-element-font-size',base+'px');
      el.style.setProperty('font-size',`calc(var(--aw-element-font-size) * ${group==='large'?largeScale:smallScale})`,'important');
    });
    root.dataset.typographyApplied='true';
  }

  function applyBackgroundFromAppearance(a){
    const dark=currentTheme()==='dark';
    const url=dark?(a?.backgroundDarkUrl||'assets/background-noir.png'):(a?.backgroundLightUrl||'assets/background-light.png');
    document.body.style.backgroundImage=`url("${url}")`;
    document.body.style.backgroundRepeat='no-repeat';
    document.body.style.backgroundPosition='center top';
    document.body.style.backgroundSize='cover';
    document.body.style.backgroundAttachment='fixed';
  }
  function applyLogo(lightUrl,darkUrl){
    const a={logoLightUrl:lightUrl||'',logoDarkUrl:darkUrl||'',logoSlots:currentAppearance?.logoSlots||{}};
    const url=logoUrlFor(a);
    document.querySelectorAll('.cart-brand img,.checkout-brand img').forEach(img=>{if(url && img.src!==url) img.src=url;});
    document.querySelectorAll('.logo').forEach(el=>{ensureLogoElement(el,url,a);});
    if(url){const ready=document.querySelector('.logo .store-logo-image');if(ready && ready.complete) reveal();}else reveal();
  }
  function applyLogoFromAppearance(a){
    currentAppearance=a||{};
    applyLogo(currentAppearance.logoLightUrl||'', currentAppearance.logoDarkUrl||'');
  }
  function applySiteBars(siteBars){
    const bars=siteBars||{};
    const dark=currentTheme()==='dark';
    const defaults={topbar:{light:{background:'#f5f5f5',opacity:1},dark:{background:'#101010',opacity:1}},header:{light:{background:'#f5f5f5',opacity:1},dark:{background:'#101010',opacity:1}},footer:{light:{background:'#f5f5f5',opacity:1},dark:{background:'#101010',opacity:1}}};
    const hexToRgb=(hex)=>{const n=parseInt(hex.slice(1),16);return `${(n>>16)&255},${(n>>8)&255},${n&255}`;};
    ['topbar','header','footer'].forEach(key=>{
      const d=defaults[key][dark?'dark':'light'], c=bars[key]?.[dark?'dark':'light']||{};
      const color=/^#[0-9a-fA-F]{6}$/.test(String(c.background||''))?String(c.background):d.background;
      const opacity=Math.max(0,Math.min(1,Number.isFinite(Number(c.opacity))?Number(c.opacity):d.opacity));
      document.querySelectorAll(key==='topbar'?'.topbar':key==='header'?'.site-header':'.footer').forEach(el=>{
        const rgb=hexToRgb(color); el.style.setProperty('--site-bar-bg',`rgba(${rgb},${opacity})`); el.style.setProperty('--site-bar-bg-solid',color); el.style.backgroundColor=`rgba(${rgb},${opacity})`;
      });
    });
  }

  function applyCardStyles(cardStyles){
    const styles=cardStyles||{};
    const dark=currentTheme()==='dark';
    const defaults={
      productCard:{light:{background:'#ffffff',opacity:.06},dark:{background:'#ffffff',opacity:.05}},
      productInfo:{light:{background:'#ffffff',opacity:.06},dark:{background:'#ffffff',opacity:.05}},
      productServices:{light:{background:'#ffffff',opacity:.05},dark:{background:'#ffffff',opacity:.04}},
      checkoutSteps:{light:{background:'#ffffff',opacity:.05},dark:{background:'#ffffff',opacity:.04}},
      cartReview:{light:{background:'#ffffff',opacity:.05},dark:{background:'#ffffff',opacity:.04}},
      cartItem:{light:{background:'#ffffff',opacity:.04},dark:{background:'#ffffff',opacity:.035}},
      deliveryInfo:{light:{background:'#ffffff',opacity:.06},dark:{background:'#ffffff',opacity:.05}},
      deliveryMode:{light:{background:'#ffffff',opacity:.04},dark:{background:'#ffffff',opacity:.035}},
      payment:{light:{background:'#ffffff',opacity:.04},dark:{background:'#ffffff',opacity:.035}},
      summary:{light:{background:'#ffffff',opacity:.06},dark:{background:'#ffffff',opacity:.05}}
    };
    const selectors={
      productCard:'.product-card',
      productInfo:'.product-info-section > div',
      productServices:'.service-grid span',
      checkoutSteps:'.checkout-steps',
      cartReview:'.cart-checkout-page .cart-review',
      cartItem:'.cart-item',
      deliveryInfo:'.cart-checkout-layout .order-form',
      deliveryMode:'.delivery-choice',
      payment:'.payment-box',
      summary:'.summary'
    };
    const hexToRgb=(hex)=>{const n=parseInt(hex.slice(1),16);return `${(n>>16)&255},${(n>>8)&255},${n&255}`;};
    Object.keys(selectors).forEach(key=>{
      const d=defaults[key][dark?'dark':'light'], c=styles[key]?.[dark?'dark':'light']||{};
      const color=/^#[0-9a-fA-F]{6}$/.test(String(c.background||''))?String(c.background):d.background;
      const opacity=Math.max(0,Math.min(1,Number.isFinite(Number(c.opacity))?Number(c.opacity):d.opacity));
      document.querySelectorAll(selectors[key]).forEach(el=>{
        const rgb=hexToRgb(color);
        el.style.backgroundColor=`rgba(${rgb},${opacity})`;
        el.style.setProperty('--aw-card-bg',`rgba(${rgb},${opacity})`);
      });
    });
  }

  function applyNavPosition(position,animate=true){
    const value=Math.max(-180,Math.min(180,Number(position)||0));
    document.documentElement.style.setProperty('--aw-nav-x',value+'px');
    document.querySelectorAll('.nav-links').forEach(el=>{
      el.style.transform=`translateX(${value}px)`;
      el.style.setProperty('transition',animate?'transform .2s ease':'none','important');
    });
    const preload=document.getElementById('aw-nav-preload');
    if(preload) preload.remove();
  }

  function applyTopbar(topbar){
    const t=topbar||{};
    const left=String(t.leftText ?? '💳 Paiement à la livraison');
    const right=String(t.rightText ?? '🚚 Livraison dans les 58 wilayas');
    const valid=a=>['left','center','right'].includes(a)?a:'left';
    document.querySelectorAll('[data-topbar-item="left"]').forEach(el=>{el.textContent=left;el.style.textAlign=valid(t.leftAlign);});
    document.querySelectorAll('[data-topbar-item="right"]').forEach(el=>{el.textContent=right;el.style.textAlign=valid(t.rightAlign);});
  }
  function applyDeliveryTexts(deliveryTexts,icons){
    const t=deliveryTexts||{};
    const vals={title:String(t.title??'MODE DE LIVRAISON'),homeTitle:String(t.homeTitle??'Livraison à domicile'),homeText:String(t.homeText??'Votre adresse complète'),officeTitle:String(t.officeTitle??'Livraison au bureau'),officeText:String(t.officeText??'Point / bureau de livraison')};
    document.querySelectorAll('[data-delivery-text]').forEach(el=>{const k=el.dataset.deliveryText;if(vals[k]!=null)el.textContent=vals[k];});
    const dark=currentTheme()==='dark';
    [['home','deliveryHome','🏠'],['office','deliveryOffice','🏢']].forEach(([target,key,fallback])=>{
      const el=document.querySelector('[data-delivery-icon="'+target+'"]'); if(!el)return;
      const raw=(icons||{})[key]; let item=raw&&(raw.light||raw.dark)?raw[dark?'dark':'light']:raw;
      if(typeof item==='string')item={mode:'emoji',emoji:item}; item=item||{};
      if(item.mode==='png'&&item.pngUrl){let img=el.querySelector('.store-icon-image');if(!img){el.textContent='';img=document.createElement('img');img.className='store-icon-image';img.alt='';el.appendChild(img);}img.src=item.pngUrl;}
      else{const img=el.querySelector('.store-icon-image');if(img)img.remove();el.textContent=item.emoji||fallback;}
    });
  }
  function getAppearanceLanguage(){return localStorage.getItem('artwear-language')==='ar'?'ar':'fr';}
  function localizedAppearance(a){
    const lang=getAppearanceLanguage(); const loc=a?.i18n?.[lang];
    if(!loc)return a||{};
    const out={...(a||{})};
    if(loc.topbar)out.topbar={...(out.topbar||{}),...loc.topbar};
    if(loc.heroText)out.heroText={...(out.heroText||{}),...loc.heroText};
    if(Array.isArray(loc.homeFeatures))out.homeFeatures=(out.homeFeatures||[]).map((f,i)=>({...f,...(loc.homeFeatures[i]||{})}));
    if(Array.isArray(loc.productServices))out.productServices=(out.productServices||[]).map((f,i)=>({...f,...(loc.productServices[i]||{})}));
    if(loc.deliveryTexts)out.deliveryTexts={...(out.deliveryTexts||{}),...loc.deliveryTexts};
    if(loc.navPositionX!==undefined)out.navPositionX=Number(loc.navPositionX)||0;
    return out;
  }
  function applySocialLinks(socialLinks){
    const links=socialLinks||{};
    document.querySelectorAll('[data-social-link]').forEach(el=>{
      const key=el.dataset.socialLink;
      const value=String(links[key]||'').trim();
      const safe=/^https?:\/\//i.test(value)?value:'';
      el.href=safe||'#';
      if(safe){
        el.target='_blank';
        el.rel='noopener noreferrer';
        el.removeAttribute('aria-disabled');
      }else{
        el.removeAttribute('target');
        el.removeAttribute('rel');
        el.setAttribute('aria-disabled','true');
      }
    });
  }
  async function loadAppearance(){
    const cached=getCached();
    if(cached){
      currentAppearance=cached;
      const ca=localizedAppearance(cached);
      applyLogoFromAppearance(ca);
      applyBackgroundFromAppearance(ca);
      applyStoreFont(ca);
      applySiteBars(ca.siteBars||{});
      applyNavPosition(ca.navPositionX||0,false);
      applyCardStyles(ca.cardStyles||{});
      applyCategories(ca.categories||{},ca.categoryList||[]);
      applyIcons(ca.icons||{});
      applyHomeFeatures(ca.homeFeatures||[]);
      applyProductServices(ca.productServices||[]);
      applyHero(ca.heroLightUrl||'',ca.heroDarkUrl||'');
      applyHeroText(ca.heroText||{});
      applySocialLinks(ca.socialLinks||{});
      applyTopbar(ca.topbar||{});
      applyDeliveryTexts(ca.deliveryTexts||{},ca.icons||{});
      applyProductServices(ca.productServices||[]);
    }
    try{
      if(!window.ArtwearStore || typeof window.ArtwearStore.getStoreSettings!=='function'){reveal();return currentAppearance||{};}
      const settings=await window.ArtwearStore.getStoreSettings();
      const appearance=settings?.appearance||{};
      currentAppearance=appearance;
      cacheAppearance(appearance);
      const la=localizedAppearance(appearance);
      applyLogoFromAppearance(la);
      applyBackgroundFromAppearance(la);
      applyStoreFont(la);
      applySiteBars(la.siteBars||{});
      applyNavPosition(la.navPositionX||0,false);
      applyCardStyles(la.cardStyles||{});
      applyCategories(la.categories||{},la.categoryList||[]);
      applyIcons(la.icons||{});
      applyHomeFeatures(la.homeFeatures||[]);
      applyProductServices(la.productServices||[]);
      applyHero(la.heroLightUrl||'',la.heroDarkUrl||'');
      applyHeroText(la.heroText||{});
      applySocialLinks(la.socialLinks||{});
      applyTopbar(la.topbar||{});
      applyDeliveryTexts(la.deliveryTexts||{},la.icons||{});
      reveal();
      return la;
    }catch(e){
      console.warn('Appearance settings unavailable',e);
      if(!cached) reveal();
      return currentAppearance||{};
    }
  }
  function refreshLogoForTheme(){
    if(currentAppearance){applyLogoFromAppearance(currentAppearance);applyBackgroundFromAppearance(currentAppearance);applySiteBars(currentAppearance.siteBars||{});applyCardStyles(currentAppearance.cardStyles||{});}
    else {const cached=getCached(); if(cached){applyLogoFromAppearance(cached);applyBackgroundFromAppearance(cached);applySiteBars(cached.siteBars||{});applyCardStyles(cached.cardStyles||{});} else loadAppearance();}
  }
  function applyCategories(categories, categoryList){
    const grid=document.querySelector('.collection-grid');
    if(!grid)return;
    let list=Array.isArray(categoryList)?categoryList:[];
    if(!list.length){
      list=Object.keys(categories||{}).map((name,i)=>({id:name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,imageUrl:categories?.[name]||'',active:true,showOnHome:i<6,order:i}));
    }
    list=list.filter(c=>c&&c.active!==false&&c.showOnHome).sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0)).slice(0,6);
    grid.innerHTML=list.map(c=>{
      const internalName=String(c.nameFr||c.name||'Catégorie');
      const lang=localStorage.getItem('artwear-language')==='ar'?'ar':'fr';
      const name=lang==='ar' ? String(c.nameAr||internalName) : internalName;
      const img=c.imageUrl||categories?.[internalName]||'';
      const href='boutique.html?category='+encodeURIComponent(internalName);
      return `<a class="category-card${img?' has-category-image':''}" data-category="${name.replace(/"/g,'&quot;')}" href="${href}">${img?`<img class="category-image" src="${img.replace(/"/g,'&quot;')}" alt="${name.replace(/"/g,'&quot;')}" loading="lazy">`:''}<span class="category-title">${name}</span></a>`;
    }).join('');
  }
  function applyIcons(icons){
    const defaults={
      dtf:{emoji:'▣'},fabric:{emoji:'♢'},delivery:{emoji:'▱'},support:{emoji:'◌'},cart:{emoji:'🛒'},payment:{emoji:'💳'},facebook:{emoji:'f'},instagram:{emoji:'◎'},tiktok:{emoji:'♪'},search:{emoji:'🔍'},theme:{light:'🌙',dark:'☀️'}
    };
    const dark=currentTheme()==='dark';
    document.querySelectorAll('[data-store-icon]').forEach(el=>{
      const key=el.dataset.storeIcon; if(!key)return;
      const raw=(icons||{})[key];
      let item;
      if(raw && (raw.light||raw.dark)) item=raw[dark?'dark':'light'];
      else if(key==='theme' && raw && !raw.light && !raw.dark) item=raw;
      else item=raw;
      const def=defaults[key];
      const fallback=key==='theme'?(dark?def.dark:def.light):(def?.emoji||'');
      item=typeof item==='string'?{mode:'emoji',emoji:item,pngUrl:''}:{...(item||{})};
      if(item.mode==='png' && item.pngUrl){
        let img=el.querySelector('.store-icon-image');
        if(!img){el.textContent='';img=document.createElement('img');img.className='store-icon-image';img.alt='';img.loading='lazy';el.appendChild(img);}
        img.src=item.pngUrl;
      }else{
        const img=el.querySelector('.store-icon-image');if(img)img.remove();
        el.textContent=item.emoji||fallback;
      }
    });
  }
  function applyHomeFeatures(features){
    const appearance=currentAppearance||{};
    const bar=appearance.homeFeaturesBar||{};
    const dark=currentTheme()==='dark';
    const cfg=bar[dark?'dark':'light']||{};
    const color=/^#[0-9a-fA-F]{6}$/.test(String(cfg.background||''))?String(cfg.background):'#ffffff';
    const opacity=Math.max(0,Math.min(1,Number.isFinite(Number(cfg.opacity))?Number(cfg.opacity):(dark?.045:.06)));
    const hexToRgb=(hex)=>{const n=parseInt(hex.slice(1),16);return `${(n>>16)&255},${(n>>8)&255},${n&255}`;};
    document.querySelectorAll('[data-home-features-bar]').forEach(el=>{
      el.style.setProperty('--features-bg',`rgba(${hexToRgb(color)},${opacity})`);
      el.style.setProperty('--features-bg-solid',color);
    });
    const defaults=[
      {title:'IMPRESSION DTF',text:'Haute qualité',iconLight:{mode:'emoji',emoji:'▣',pngUrl:''},iconDark:{mode:'emoji',emoji:'▣',pngUrl:''}},
      {title:'TISSUS PREMIUM',text:'Confort garanti',iconLight:{mode:'emoji',emoji:'♢',pngUrl:''},iconDark:{mode:'emoji',emoji:'♢',pngUrl:''}},
      {title:'LIVRAISON 58 WILAYAS',text:'Paiement à la livraison',iconLight:{mode:'emoji',emoji:'▱',pngUrl:''},iconDark:{mode:'emoji',emoji:'▱',pngUrl:''}},
      {title:'SERVICE CLIENT 7/7',text:'Nous sommes là pour vous',iconLight:{mode:'emoji',emoji:'◌',pngUrl:''},iconDark:{mode:'emoji',emoji:'◌',pngUrl:''}}
    ];
    const list=Array.isArray(features)?features:[];
    document.querySelectorAll('.features article').forEach((article,i)=>{
      if(i>3)return;
      const item={...defaults[i],...(list[i]||{})};
      const title=article.querySelector('strong');
      const text=article.querySelector('small');
      if(title)title.textContent=item.title||defaults[i].title;
      if(text)text.textContent=item.text||defaults[i].text;
      const iconEl=article.querySelector('[data-feature-icon]');
      if(iconEl){
        const raw=item[dark?'iconDark':'iconLight'];
        const icon=typeof raw==='string'?{mode:'emoji',emoji:raw,pngUrl:''}:{...(defaults[i][dark?'iconDark':'iconLight']),...(raw||{})};
        if(icon.mode==='png' && icon.pngUrl){
          let img=iconEl.querySelector('.store-icon-image');
          if(!img){iconEl.textContent='';img=document.createElement('img');img.className='store-icon-image';img.alt='';img.loading='lazy';iconEl.appendChild(img);}
          img.src=icon.pngUrl;
        }else{
          const img=iconEl.querySelector('.store-icon-image');if(img)img.remove();
          iconEl.textContent=icon?.emoji || defaults[i]?.[dark?'iconDark':'iconLight']?.emoji || '';
        }
      }
    });
  }
  function applyProductServices(services){
    const defaults=[
      {title:'58 wilayas',text:'Livraison',iconLight:{mode:'emoji',emoji:'🚚',pngUrl:''},iconDark:{mode:'emoji',emoji:'🚚',pngUrl:''}},
      {title:'À la livraison',text:'Paiement',iconLight:{mode:'emoji',emoji:'💳',pngUrl:''},iconDark:{mode:'emoji',emoji:'💳',pngUrl:''}},
      {title:'DTF Premium',text:'Qualité',iconLight:{mode:'emoji',emoji:'✓',pngUrl:''},iconDark:{mode:'emoji',emoji:'✓',pngUrl:''}}
    ];
    const dark=currentTheme()==='dark'; const list=Array.isArray(services)?services:[];
    document.querySelectorAll('.product-detail .service-grid').forEach(grid=>{
      const cards=grid.querySelectorAll(':scope > span');
      cards.forEach((card,i)=>{const item={...defaults[i],...(list[i]||{})}; const title=card.querySelector('b'),text=card.querySelector('small'),iconEl=card.firstElementChild;
        if(title)title.textContent=item.title||defaults[i].title; if(text)text.textContent=item.text||defaults[i].text;
        if(iconEl){const raw=item[dark?'iconDark':'iconLight']; const icon={...defaults[i][dark?'iconDark':'iconLight'],...(typeof raw==='string'?{mode:'emoji',emoji:raw}:{...(raw||{})})}; if(icon.mode==='png'&&icon.pngUrl){let img=iconEl.querySelector('.store-icon-image');if(!img){iconEl.textContent='';img=document.createElement('img');img.className='store-icon-image';img.alt='';iconEl.appendChild(img);}img.src=icon.pngUrl;}else{const img=iconEl.querySelector('.store-icon-image');if(img)img.remove();iconEl.textContent=icon.emoji||defaults[i][dark?'iconDark':'iconLight'].emoji;}}
      });
    });
  }
  function applyHeroText(heroText){
    const t=heroText||{};
    const eyebrow=String(t.eyebrow??'ANIME · SPORT · GAMING · CULTURE');
    const title=String(t.title??'PORTE CE\nQUE TU\nAIMES');
    const description=String(t.description??'Des designs uniques pour les passionnés d’anime, de sport, de gaming et de culture.');
    document.querySelectorAll('[data-hero-text="eyebrow"]').forEach(el=>{el.textContent=eyebrow;});
    document.querySelectorAll('[data-hero-text="description"]').forEach(el=>{el.textContent=description;});
    document.querySelectorAll('[data-hero-text="title"]').forEach(el=>{
      const lines=title.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
      el.innerHTML='';
      if(!lines.length){el.textContent='';return;}
      lines.forEach((line,i)=>{
        const node=document.createElement(i===lines.length-1?'em':'span');
        node.textContent=line;
        el.appendChild(node);
        if(i<lines.length-1) el.appendChild(document.createElement('br'));
      });
    });
  }

  function applyHero(lightUrl,darkUrl){
    const hero=document.querySelector('.hero-full-image'); if(!hero) return;
    // Light and dark hero images are strictly separated. Never fall back to the opposite mode.
    const url=currentTheme()==='dark'?darkUrl:lightUrl;
    if(!url){hero.classList.remove('has-hero-image');hero.style.removeProperty('--hero-image');return;}
    hero.classList.add('has-hero-image');hero.style.setProperty('--hero-image',`url("${url}")`);
  }

  function refreshThemeIcon(){
    const cached=getCached();
    const icons=currentAppearance?.icons||cached?.icons||{};
    const dark=currentTheme()==='dark';
    const raw=icons.theme;
    const item=raw && (raw.light||raw.dark) ? raw[dark?'dark':'light'] : (icons[dark?'themeDark':'themeLight']||icons.theme);
    const fallback=dark?'☀️':'🌙';
    document.querySelectorAll('[data-store-icon="theme"]').forEach(el=>{
      if(item?.mode==='png' && item.pngUrl){
        let img=el.querySelector('.store-icon-image');
        if(!img){el.textContent='';img=document.createElement('img');img.className='store-icon-image';img.alt='';el.appendChild(img);}
        img.src=item.pngUrl;
      }else{
        const img=el.querySelector('.store-icon-image'); if(img) img.remove();
        el.textContent=item?.emoji || fallback;
      }
    });
  }
  let typographyTimer=null;
  function scheduleTypography(){
    clearTimeout(typographyTimer);
    typographyTimer=setTimeout(()=>{
      const a=currentAppearance||getCached()||{};
      const sizes=a.storeFontSizes||{};
      applyGlobalTypography(Math.max(80,Math.min(125,Number(sizes.small)||100))/100,Math.max(80,Math.min(125,Number(sizes.large)||100))/100);
    },80);
  }
  const typographyObserver=new MutationObserver(()=>scheduleTypography());
  document.addEventListener('DOMContentLoaded',()=>{
    loadAppearance();
    typographyObserver.observe(document.body,{childList:true,subtree:true});
  });
  window.ArtwearAppearance={load:loadAppearance,applyStoreFont,applyGlobalTypography,applySiteBars,applyLogo,applyCategories,applyIcons,applyHomeFeatures,applyProductServices,applyHero,applyHeroText,applyDeliveryTexts,applyNavPosition,refreshLogoForTheme,refreshThemeIcon,getCachedAppearance:getCached};
})();
