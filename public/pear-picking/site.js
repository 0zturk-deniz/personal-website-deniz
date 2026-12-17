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
  // Arka plandaki armutlar: [katman, x %, y %, boy (vmin), yalnızca geniş ekran]
  // Golconda gibi dik ve çapraz ızgarada; boylar tüm yüzeye eşit dağılır, hiçbir köşe öne çıkmaz.
  var pears=[
    ['mid',6,9,15],['far',23,6,10,1],['near',39,11,20],['far',57,7,9,1],['mid',74,10,14],['far',91,6,10],
    ['far',14,28,9],['near',31,32,19,1],['far',49,29,10],['mid',65,32,15,1],['far',82,28,9,1],['near',98,31,20],
    ['near',5,51,20],['far',22,53,9,1],['mid',40,50,14,1],['near',57,53,19],['far',74,50,10,1],['mid',90,53,15,1],
    ['far',14,73,10,1],['mid',31,71,15],['far',48,74,9,1],['mid',66,72,14,1],['near',82,74,20],['far',98,71,9,1],
    ['mid',5,94,14,1],['near',22,92,19,1],['far',40,95,10],['mid',57,93,15],['far',74,95,9,1],['mid',91,94,14]
  ];
  function hang(){
    var sky=document.querySelector('.backdrop');if(!sky)return;
    pears.forEach(function(p){
      var i=document.createElement('i');
      i.className=p[0]+(p[4]?' wide':'');
      i.style.left=p[1]+'%';i.style.top=p[2]+'%';i.style.setProperty('--s',p[3]);
      sky.appendChild(i);
    });
  }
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
    hang();apply();
    document.getElementById('lang').addEventListener('click',function(){lang=lang==='tr'?'en':'tr';write('language',lang);apply()});
    document.getElementById('theme').addEventListener('click',function(){dark=!dark;write('darkMode',dark);apply()});
  });
})();
