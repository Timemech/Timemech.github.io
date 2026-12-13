(function() {
  var menu = document.getElementById('menu'),
      line = document.getElementById('navLine');
  var links = menu.querySelectorAll('a'),
      active = menu.querySelector('a.act') || links[0];

  function go(a) {
    line.style.left = a.offsetLeft + 'px';
    line.style.top = (a.offsetTop + linewindowtopoffset) + 'px';
    line.style.width = a.offsetWidth + 'px';
  }

  links.forEach(function(a) {
    a.addEventListener('mouseenter', function() { go(a); });
    a.addEventListener('focus', function() { go(a); });
  });

  menu.addEventListener('mouseleave', function() { go(active); });
  menu.addEventListener('focusout', function() { go(active); });

  function init() {
    linewindowtopoffset = window.innerWidth <= 760 ? 50 : 58;

    line.style.transition = 'none';
    go(active);
    line.offsetWidth;
    line.style.transition = '';
  }

  window.addEventListener('resize', init);
  window.addEventListener('load', init);
  init();
})();