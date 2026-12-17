// Dil ve tema: ana sitedeki tercihleri (localStorage "language", "darkMode") paylaşır.
(function(){
  var root=document.documentElement;
  function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
  function write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{/* depolama kapalı */}}
  var q=new URLSearchParams(location.search).get('lang');
  var lang=(q==='tr'||q==='en')?q:(read('language')||((navigator.language||'').toLowerCase().indexOf('tr')===0?'tr':'en'));
  var dark=read('darkMode');
  if(dark===null)dark=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches;
  // Metinler public/content.json > header ile aynı
  var labels={
    en:{lang:"TÜRKÇE'YE GEÇ",toDark:'DARK MODE',toLight:'LIGHT MODE'},
    tr:{lang:'SWITCH TO ENGLISH',toDark:'KARANLIK MOD',toLight:'AYDINLIK MOD'}
  };
  function apply(){
    root.lang=lang;root.classList.toggle('dark',!!dark);
    var t=document.querySelector('[data-title-'+lang+']');
    if(t)document.title=t.getAttribute('data-title-'+lang);
    document.querySelectorAll('[data-alt-'+lang+']').forEach(function(i){i.alt=i.getAttribute('data-alt-'+lang)});
    var l=labels[lang],b=document.getElementById('lang'),d=document.getElementById('theme'),m=document.getElementById('mode-label');
    if(b)b.textContent=l.lang;
    if(m)m.textContent=dark?l.toLight:l.toDark;
    if(d)d.setAttribute('aria-label',dark?l.toLight:l.toDark);
  }
  apply();
  document.addEventListener('DOMContentLoaded',function(){
    apply();
    document.getElementById('lang').addEventListener('click',function(){lang=lang==='tr'?'en':'tr';write('language',lang);apply()});
    document.getElementById('theme').addEventListener('click',function(){dark=!dark;write('darkMode',dark);apply()});
  });
})();
