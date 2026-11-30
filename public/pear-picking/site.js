// Dil ve tema: ana sitedeki tercihleri (localStorage "language", "darkMode") paylaşır.
(function(){
  var root=document.documentElement;
  function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
  function write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{/* depolama kapalı */}}
  var q=new URLSearchParams(location.search).get('lang');
  var lang=(q==='tr'||q==='en')?q:(read('language')||((navigator.language||'').toLowerCase().indexOf('tr')===0?'tr':'en'));
  var dark=read('darkMode');
  if(dark===null)dark=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches;
  function apply(){
    root.lang=lang;root.classList.toggle('dark',!!dark);
    var t=document.querySelector('[data-title-'+lang+']');
    if(t)document.title=t.getAttribute('data-title-'+lang);
    document.querySelectorAll('[data-set-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-set-lang')===lang)});
    var d=document.getElementById('theme');if(d)d.textContent=dark?'☀︎':'☾';
  }
  apply();
  document.addEventListener('DOMContentLoaded',function(){
    apply();
    document.querySelectorAll('[data-set-lang]').forEach(function(b){b.addEventListener('click',function(){lang=b.getAttribute('data-set-lang');write('language',lang);apply()})});
    var d=document.getElementById('theme');if(d)d.addEventListener('click',function(){dark=!dark;write('darkMode',dark);apply()});
  });
})();
