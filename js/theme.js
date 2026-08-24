const savedTheme=localStorage.getItem('artwear-theme')||'light';
document.documentElement.dataset.theme=savedTheme==='dark'?'dark':'light';
function updateThemeButton(){
  document.querySelectorAll('#themeToggle').forEach(b=>{
    if(b.dataset.storeIcon==='theme' && window.ArtwearAppearance){
      window.ArtwearAppearance.refreshThemeIcon?.();
    }else{
      b.textContent=document.documentElement.dataset.theme==='dark'?'☀':'☾';
    }
  });
}
document.addEventListener('DOMContentLoaded',()=>{
  updateThemeButton();
  document.querySelectorAll('#themeToggle').forEach(b=>b.addEventListener('click',()=>{
    const dark=document.documentElement.dataset.theme!=='dark';
    document.documentElement.dataset.theme=dark?'dark':'light';
    localStorage.setItem('artwear-theme',dark?'dark':'light');
    updateThemeButton();
    if(window.ArtwearAppearance){
      window.ArtwearAppearance.refreshLogoForTheme?.();
      const a=window.ArtwearAppearance.getCachedAppearance?.();
      if(a){
        window.ArtwearAppearance.applyIcons?.(a.icons||{});
        window.ArtwearAppearance.applyHero?.(a.heroLightUrl||'',a.heroDarkUrl||'');
        window.ArtwearAppearance.applyHomeFeatures?.(a.homeFeatures||[]);
        window.ArtwearAppearance.applyProductServices?.(a.productServices||[]);
      }
    }
  }));
});
