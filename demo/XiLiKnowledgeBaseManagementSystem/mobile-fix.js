/* 移动端兜底：
 * 1) 表格页根容器 h-full 塌陷 → 给确定高度
 * 2) 系统管理页：隐藏左侧树，右下角浮动按钮弹出二级菜单，选择后点击原菜单项跳转
 */
(function () {
  'use strict';

  var MOBILE = function () { return window.innerWidth <= 900; };
  var LABELS = ['概览', '用户管理', '部门管理', '报告类库', '章节与实体类编辑',
    '报告生成模板', '日志追踪', '操作日志', 'AI对话记录', '单文档问答记录', '服务配置',
    '用户与权限', '报告模板与章节库', '其它设置'];

  /* ---------- 1. 通用高度修正 ---------- */
  function fixHeights() {
    if (!MOBILE()) return;
    document.querySelectorAll('main > div.h-full').forEach(function (el) {
      el.style.setProperty('height', 'calc(100dvh - 118px)', 'important');
      el.style.setProperty('min-height', '420px', 'important');
    });
    document.querySelectorAll('.n-data-table, .n-data-table-wrapper, .n-data-table-base, .n-data-table-base-table, .n-data-table-base-table-body').forEach(function (el) {
      el.style.setProperty('max-height', 'none', 'important');
    });
  }

  /* ---------- 2. 系统管理：浮动菜单 ---------- */
  function isSystemPage() { return (location.hash || '').indexOf('/system') !== -1; }

  /* 找到左侧树：包含最多已知菜单标签、宽度较窄的容器 */
  function findSidebar() {
    var best = null, bestScore = 0;
    document.querySelectorAll('div, aside, nav').forEach(function (el) {
      if (el.id === 'demo-fab' || el.id === 'demo-sheet') return;
      var w = el.getBoundingClientRect().width;
      if (!w || w > 340) return;
      var txt = el.textContent || '';
      var score = 0;
      LABELS.forEach(function (l) { if (txt.indexOf(l) !== -1) score += 1; });
      if (score > bestScore) { bestScore = score; best = el; }
    });
    return bestScore >= 3 ? best : null;
  }

  function menuItems(sidebar) {
    var nodes = sidebar.querySelectorAll('button, a, [role="menuitem"], [tabindex], .n-menu-item-content');
    var out = [];
    nodes.forEach(function (n) {
      var t = (n.textContent || '').trim();
      if (!t || t.length > 14) return;
      if (out.some(function (o) { return o.t === t; })) return;
      out.push({ t: t, el: n });
    });
    if (!out.length) {
      sidebar.querySelectorAll('div').forEach(function (n) {
        var t = (n.textContent || '').trim();
        if (t && t.length <= 14 && getComputedStyle(n).cursor === 'pointer') out.push({ t: t, el: n });
      });
    }
    return out;
  }

  var sheet = null;

  function closeSheet() {
    if (sheet) { sheet.remove(); sheet = null; }
  }

  function openSheet(items) {
    closeSheet();
    sheet = document.createElement('div');
    sheet.id = 'demo-sheet';
    sheet.style.cssText =
      'position:fixed;inset:0;z-index:9000;background:rgba(15,23,42,.45);display:flex;align-items:flex-end;';

    var panel = document.createElement('div');
    panel.style.cssText =
      'width:100%;max-height:70vh;overflow:auto;background:#fff;border-radius:16px 16px 0 0;' +
      'padding:8px 0 16px;box-shadow:0 -8px 30px rgba(0,0,0,.3);';

    var title = document.createElement('div');
    title.textContent = '系统设置';
    title.style.cssText = 'padding:10px 18px 6px;font-size:14px;font-weight:600;color:#1e293b;';
    panel.appendChild(title);

    items.forEach(function (it) {
      var row = document.createElement('button');
      row.type = 'button';
      row.textContent = it.t;
      row.style.cssText =
        'display:block;width:100%;text-align:left;padding:12px 18px;border:0;background:#fff;' +
        'font:inherit;font-size:14px;color:#334155;cursor:pointer;border-bottom:1px solid #f1f5f9;';
      row.onmouseenter = function () { row.style.background = '#f8fafc'; };
      row.onmouseleave = function () { row.style.background = '#fff'; };
      row.onclick = function () {
        closeSheet();
        try { it.el.click(); } catch (e) { /* ignore */ }
      };
      panel.appendChild(row);
    });

    sheet.appendChild(panel);
    sheet.addEventListener('click', function (e) { if (e.target === sheet) closeSheet(); });
    document.body.appendChild(sheet);
  }

  function setupSystem() {
    if (!MOBILE() || !isSystemPage()) {
      var old = document.getElementById('demo-fab');
      if (old) old.remove();
      return;
    }

    var sidebar = findSidebar();
    if (!sidebar) return;

    sidebar.style.setProperty('display', 'none', 'important');

    var items = menuItems(sidebar);
    if (!items.length) return;

    if (document.getElementById('demo-fab')) return;

    var fab = document.createElement('button');
    fab.id = 'demo-fab';
    fab.type = 'button';
    fab.textContent = '设置';
    fab.style.cssText =
      'position:fixed;right:14px;bottom:74px;z-index:8000;padding:12px 16px;border-radius:999px;' +
      'border:0;background:linear-gradient(135deg,#3b82f6,#4f46e5);color:#fff;font:inherit;' +
      'font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 8px 22px rgba(59,130,246,.45);';
    fab.onclick = function () { openSheet(items); };
    document.body.appendChild(fab);
  }

  function tick() {
    fixHeights();
    setupSystem();
  }

  tick();
  setInterval(tick, 600);
  window.addEventListener('resize', tick);
  window.addEventListener('hashchange', function () { closeSheet(); setTimeout(tick, 300); });
})();
