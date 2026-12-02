/* 移动端重构层
 *  - 页面根容器确定高度（修复 h-full 塌陷）
 *  - 文档卡片：复选框左浮动、标题环绕、元信息内联换行，字号用 clamp 随屏宽缩放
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
    s.textContent = [
      '@media (max-width:900px){',
      /* 卡片容器：以列表自身宽度为基准（container query 单位） */
      '.doc-table-pane tbody{display:block!important;width:100%!important;min-width:0!important;',
      'container-type:inline-size;}',
      '.doc-table-pane table{display:block!important;width:100%!important;min-width:0!important;}',
      '.doc-table-pane colgroup,.doc-table-pane thead{display:none!important;}',
      '.doc-table-pane .n-data-table,.doc-table-pane .n-data-table-base,',
      '.doc-table-pane .n-data-table-base-table,.doc-table-pane .n-data-table-base-table-body,',
      '.doc-table-pane .n-scrollbar,.doc-table-pane .n-scrollbar-container,',
      '.doc-table-pane .n-scrollbar-content{width:100%!important;min-width:0!important;max-width:100%!important;}',
      /* 卡片：内边距 = 自身宽度的 2.4%，卡片间距 = 2.1%，全部按容器宽等比 */
      '.doc-table-pane tbody tr{display:block!important;width:100%!important;box-sizing:border-box;',
      'padding:3.2vw!important;padding:2.4cqw!important;',
      'margin:0 0 3vw 0!important;margin:0 0 2.1cqw 0!important;',
      'border:1px solid #e2e8f0;border-radius:12px;background:#fff;box-shadow:0 1px 2px rgba(15,23,42,.05);}',
      '.doc-table-pane tbody tr::after{content:"";display:block;clear:both;}',
      '.doc-table-pane tbody tr:last-child{margin-bottom:0!important;}',
      /* 复选框：宽度 = 3% 容器宽（下限 20px），右侧间距 1.6%，顶部 0.5% */
      '.doc-table-pane tbody td:first-child{float:left!important;display:flex!important;align-items:flex-start!important;',
      'justify-content:flex-start!important;width:max(20px,3vw)!important;width:max(20px,3cqw)!important;',
      'margin:0.6vw 2vw 0 0!important;margin:0.6cqw 1.6cqw 0 0!important;padding:0!important;',
      'border:0!important;background:transparent!important;min-height:0!important;}',
      '.doc-table-pane tbody td:first-child::before{display:none!important;}',
      /* 标题：字号 = 2.1% 容器宽（14~16.5px），下方间距 1.6% */
      '.doc-table-pane tbody td:nth-child(2){display:block!important;width:auto!important;',
      'padding:0 0 1.8vw 0!important;padding:0 0 1.6cqw 0!important;',
      'margin:0!important;border:0!important;background:transparent!important;}',
      '.doc-table-pane tbody td:nth-child(2)::before{display:none!important;}',
      '.doc-table-pane tbody td:nth-child(2)>*{display:block!important;white-space:normal!important;',
      'overflow:visible!important;text-overflow:clip!important;word-break:break-word!important;',
      'font-size:clamp(14px,2.1cqw,16.5px)!important;font-weight:600!important;',
      'color:#0f172a!important;line-height:1.45!important;}',
      /* 元信息：块间距 1.5%，横向间隔 2.4%，间距与卡片同基准 */
      '.doc-table-pane tbody td:nth-child(n+3){display:inline-flex!important;align-items:center;',
      'gap:1.4vw!important;gap:1.4cqw!important;width:auto!important;max-width:100%!important;',
      'margin:1.5vw 2.4vw 0 0!important;margin:1.5cqw 2.4cqw 0 0!important;padding:0!important;',
      'border:0!important;background:transparent!important;white-space:normal!important;vertical-align:middle;}',
      '.doc-table-pane tbody td:nth-child(n+3)::before{content:attr(data-lbl);flex:0 0 auto;color:#94a3b8;',
      'font-size:clamp(10.5px,1.6cqw,12px);line-height:1.4;}',
      '.doc-table-pane tbody td:nth-child(n+3):last-child{float:right!important;margin-right:0!important;}',
      '.doc-table-pane tbody td:nth-child(n+3)>*{min-width:0!important;max-width:100%!important;',
      'font-size:clamp(11.5px,1.75cqw,13px)!important;line-height:1.4!important;',
      'word-break:break-word!important;white-space:normal!important;}',
      '}',
    ].join('');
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
