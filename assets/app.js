(function(){
  var t=document.getElementById('menuToggle'), n=document.getElementById('nav');
  if(t&&n){
    t.addEventListener('click',function(){
      var open=n.classList.toggle('open');
      t.setAttribute('aria-expanded',open?'true':'false');
      t.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
    });
    n.addEventListener('click',function(e){
      if(e.target.closest('a')){n.classList.remove('open');t.setAttribute('aria-expanded','false');}
    });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');t.setAttribute('aria-expanded','false');t.focus();} });
  }
  var f=document.getElementById('previewForm'), r=document.getElementById('formResult');
  if(f){ f.addEventListener('submit',function(e){ e.preventDefault(); r.textContent='This is a preview form — nothing was sent. Call (602) 422-5219 to order.'; }); }
})();
(function(){
  var mc=document.getElementById('mobileCall'), hero=document.querySelector('.hero');
  if(!mc||!hero||!('IntersectionObserver' in window)) return;
  mc.classList.add('is-hidden');
  new IntersectionObserver(function(es){
    var e=es[0];
    mc.classList.toggle('is-hidden', e.isIntersecting || e.boundingClientRect.top>0);
  },{threshold:0}).observe(hero);
})();
