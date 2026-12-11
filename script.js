<<<<<<< HEAD
(function(){
  var root=document.documentElement,btn=document.getElementById('themeBtn');
  btn.addEventListener('click',function(){
    var dark=root.getAttribute('data-theme')==='dark';
    root.setAttribute('data-theme',dark?'light':'dark');
    btn.textContent=dark?'☾':'☀';
    btn.setAttribute('aria-label',dark?'Switch to dark theme':'Switch to light theme');
  });
})();
(function(){
  var t=document.getElementById('pTrack');
  function step(){var c=t.querySelector('.pc');return c?c.getBoundingClientRect().width+20:300}
  document.getElementById('pNext').addEventListener('click',function(){t.scrollBy({left:step(),behavior:'smooth'})});
  document.getElementById('pPrev').addEventListener('click',function(){t.scrollBy({left:-step(),behavior:'smooth'})});
})();
=======
(function(){
  var root=document.documentElement,btn=document.getElementById('themeBtn');
  btn.addEventListener('click',function(){
    var dark=root.getAttribute('data-theme')==='dark';
    root.setAttribute('data-theme',dark?'light':'dark');
    btn.textContent=dark?'☾':'☀';
    btn.setAttribute('aria-label',dark?'Switch to dark theme':'Switch to light theme');
  });
})();
(function(){
  var t=document.getElementById('pTrack');
  function step(){var c=t.querySelector('.pc');return c?c.getBoundingClientRect().width+20:300}
  document.getElementById('pNext').addEventListener('click',function(){t.scrollBy({left:step(),behavior:'smooth'})});
  document.getElementById('pPrev').addEventListener('click',function(){t.scrollBy({left:-step(),behavior:'smooth'})});
})();
>>>>>>> 42ba5da4d649558aad2d5f2bb520638031a8639c
