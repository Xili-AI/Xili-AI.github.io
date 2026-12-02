/* 演示区在窄屏竖屏时提示横屏（真实系统为桌面端设计，未做移动端适配）。
 * 站点其他部分不受影响。 */
(function () {
  'use strict';

  var wrap = document.querySelector('.demo-embed');
  if (!wrap) return;

  var coarse = window.matchMedia('(pointer: coarse)');
  var small = window.matchMedia('(max-width: 900px)');

  var box = document.createElement('div');
  box.className = 'demo-rotate';
  box.innerHTML =
    '<div class="ph"></div>' +
    '<b>请将手机横过来</b>' +
    '<small>本系统为桌面端设计，横屏体验更完整</small>' +
    '<button type="button">仍要竖屏查看</button>';
  wrap.appendChild(box);

  var dismissed = false;
  box.querySelector('button').addEventListener('click', function () {
    dismissed = true;
    update();
  });

  function portrait() { return window.innerHeight > window.innerWidth; }
  function isPhone() { return small.matches || coarse.matches; }

  function update() {
    box.classList.toggle('is-on', !dismissed && isPhone() && portrait());
  }

  window.addEventListener('resize', update);
  window.addEventListener('orientationchange', function () { setTimeout(update, 160); });
  update();
})();
