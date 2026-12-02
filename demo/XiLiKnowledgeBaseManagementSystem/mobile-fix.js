/* 移动端重构层
 *  - 页面根容器给确定高度（修复 h-full 在窄屏塌陷）
 *  - 文档表格 -> 卡片行（NN/g：小屏不要横向硬滚，按条目卡片化）
 *  - 系统管理：左侧树 -> 右下角浮动按钮 + 底部二级菜单
 */
(function () {
  'use strict';

  var MOBILE = function () { return window.innerWidth <= 900; };
  var SYS_LABELS = ['概览','用户管理','部门管理','报告类库','章节与实体类编辑','报告生成模板',
    '日志追踪','操作日志','AI对话记录','单文档问答记录','服务配置','用户与权限','报告模板与章节库','其它设置'];

  function injectCSS() {
    if (document.getElementById('demo-mobile-css')) return;
    var s = document.createElement('style');
    s.id = 'demo-mobile-css';
    s.textContent =
      '@media (max-width:900px){' +
      /* 表格卡片化 */
      '.doc-table-pane thead{display:none!important;}' +
      '.doc-table-pane tbody tr{display:block!important;border:1px solid #e2e8f0;border-radius:12px;' +
      'padding:10px 12px!important;margin-bottom:10px;background:#fff;box-shadow:0 1px 2px rgba(15,23,42,.05);}' +
      '.doc-table-pane tbody tr:hover{background:#fff!important;}' +
      '.doc-table-pane tbody td{display:flex!important;justify-content:space-between;align-items:center;gap:10px;' +
      'border:0!important;padding:3px 0!important;min-height:0!important;}' +
      '.doc-table-pane tbody td::before{content:attr(data-lbl);flex:0 0 auto;color:#94a3b8;font-size:11.5px;}' +
      '.doc-table-pane tbody td:first-child{justify-content:flex-start;padding-top:0!important;}' +
      '.doc-table-pane tbody td:first-child::before{content:"";display:none;}' +
      '.doc-table-pane tbody td:nth-child(2){font-weight:600;color:#0f172a;padding-bottom:6px!important;}' +
      '.doc-table-pane tbody td:nth-child(2)::before{content:"";display:none;}' +
      '.doc-table-pane tbody td:nth-child(2)>*{font-size:14.5px!important;font-weight:600!important;}' +
      '.doc-table-pane .n-data-table-td{white-space:normal!important;}' +
      '}';
    document.head.appendChild(s);
  }

  function fixHeights() {
    if (!MOBILE()) return;
    document.querySelectorAll('main > div.h-full').forEach(function (el) {
      el.style.setProperty('height', 'calc(100dvh - 118px)', 'important');
      el.style.setProperty('min-height', '420px', 'important');
    });
    document.querySelectorAll('.n-data-table,.n-data-table-wrapper,.n-data-table-base,.n-data-table-base-table,.n-data-table-base-table-body').forEach(function (el) {
      el.style.setProperty('max-height', 'none', 'important');
    });
  }

  /* 给每个 td 打上表头文字，卡片化时作为左侧标签 */
  function labelCells() {
    if (!MOBILE()) return;
    document.querySelectorAll('.doc-table-pane').forEach(function (pane) {
      var heads = [];
      pane.querySelectorAll('thead th').forEach(function (th) { heads.push((th.textContent || '').trim()); });
      if (!heads.length) return;
      pane.querySelectorAll('tbody tr').forEach(function (tr) {
        Array.prototype.forEach.call(tr.children, function (td, i) {
          if (!td.dataset.lbl) td.dataset.lbl = heads[i] || '';
        });
      });
    });
  }

  /* -------- 系统管理浮动菜单 -------- */
  function isSystem() { return (location.hash || '').indexOf('/system') !== -1; }

  function findSidebar() {
    var best = null, score = 0;
    document.querySelectorAll('div,aside,nav').forEach(function (el) {
      if (el.id === 'demo-system-fab') return;
      var w = el.getBoundingClientRect().width;
      if (!w || w > 340) return;
      var t = el.textContent || '', n = 0;
      SYS_LABELS.forEach(function (l) { if (t.indexOf(l) !== -1) n += 1; });
      if (n > score) { score = n; best = el; }
    });
    return score >= 3 ? best : null;
  }

  function clickableIn(root) {
    var out = [];
    root.querySelectorAll('button,a,[role="menuitem"],[tabindex],.n-menu-item-content').forEach(function (n) {
      var t = (n.textContent || '').trim();
      if (!t || t.length > 14) return;
      if (out.some(function (o) { return o.t === t; })) return;
      out.push({ t: t, el: n });
    });
    return out;
  }

  var dialog = null;
  function closeDialog() { if (dialog) { dialog.remove(); dialog = null; } }

  function openSheet(title, items) {
    closeDialog();
    dialog = document.createElement('div');
    dialog.id = 'demo-sheet';
    dialog.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(15,23,42,.45);display:flex;align-items:flex-end;';
    var p = document.createElement('div');
    p.style.cssText = 'width:100%;max-height:70vh;overflow:auto;background:#fff;border-radius:16px 16px 0 0;padding:6px 0 18px;box-shadow:0 -8px 30px rgba(0,0,0,.3);';
    var h = document.createElement('div');
    h.textContent = title;
    h.style.cssText = 'padding:12px 18px 8px;font-size:14px;font-weight:600;color:#1e293b;';
    p.appendChild(h);
    items.forEach(function (it) {
      var r = document.createElement('button');
      r.type = 'button'; r.textContent = it.t;
      r.style.cssText = 'display:block;width:100%;text-align:left;padding:12px 18px;border:0;border-bottom:1px solid #f1f5f9;background:#fff;font:inherit;font-size:14px;color:#334155;cursor:pointer;';
      r.onclick = function () { closeDialog(); try { it.el.click(); } catch (e) {} };
      p.appendChild(r);
    });
    dialog.appendChild(p);
    dialog.addEventListener('click', function (e) { if (e.target === dialog) closeDialog(); });
    document.body.appendChild(dialog);
  }

  function setupSystem() {
    var fab = document.getElementById('demo-system-fab');
    if (!MOBILE() || !isSystem()) { if (fab) fab.remove(); return; }
    var sb = findSidebar();
    if (!sb) return;
    sb.style.setProperty('display', 'none', 'important');
    var items = clickableIn(sb);
    if (!items.length || fab) return;
    var f = document.createElement('button');
    f.id = 'demo-system-fab'; f.type = 'button'; f.textContent = '设置';
    f.style.cssText = 'position:fixed;right:14px;bottom:74px;z-index:8000;padding:12px 18px;border-radius:999px;border:0;' +
      'background:linear-gradient(135deg,#3b82f6,#4f46e5);color:#fff;font:inherit;font-size:13px;font-weight:600;' +
      'cursor:pointer;box-shadow:0 8px 22px rgba(59,130,246,.45);';
    f.onclick = function () { openSheet('系统设置', items); };
    document.body.appendChild(f);
  }

  function tick() { injectCSS(); fixHeights(); labelCells(); setupSystem(); }
  tick();
  setInterval(tick, 700);
  window.addEventListener('resize', tick);
  window.addEventListener('hashchange', function () { closeDialog(); setTimeout(tick, 300); });
})();
