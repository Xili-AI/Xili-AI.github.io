/* 移动端兜底：
 * 真实前端的 tab 面板是 absolute inset-0，根容器 h-full 在窄屏（父级高度 auto）下
 * 会塌成 0，导致表格行存在但被裁掉。这里给根容器一个确定的视口高度。 */
(function () {
  'use strict';

  var H = 'calc(100dvh - 118px)';

  function fix() {
    if (window.innerWidth > 900) return;

    document.querySelectorAll('main > div.h-full').forEach(function (el) {
      el.style.setProperty('height', H, 'important');
      el.style.setProperty('min-height', '420px', 'important');
    });

    // 页内相对定位容器需要撑满根容器
    document.querySelectorAll('main > div.h-full > div').forEach(function (el) {
      var cs = window.getComputedStyle(el);
      if (cs.position === 'relative' || cs.flexGrow === '1') {
        el.style.setProperty('min-height', '0', 'important');
      }
    });

    // 表格内部不要再限制高度
    document.querySelectorAll('.n-data-table, .n-data-table-wrapper, .n-data-table-base, .n-data-table-base-table, .n-data-table-base-table-body').forEach(function (el) {
      el.style.setProperty('max-height', 'none', 'important');
    });
  }

  fix();
  setInterval(fix, 500);
  window.addEventListener('resize', fix);
})();
