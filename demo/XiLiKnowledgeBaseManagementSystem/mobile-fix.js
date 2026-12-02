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
      'html,body{overflow-x:clip!important;}',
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
      /* ===== 文档审核：原文档在上、解析结果在下，整页纵向滚动 ===== */
      '.rv-main{display:flex!important;flex-direction:column!important;gap:10px!important;',
      'overflow-y:auto!important;overflow-x:hidden!important;min-height:0!important;-webkit-overflow-scrolling:touch;}',
      '.rv-pdf{flex:0 0 auto!important;width:100%!important;height:auto!important;overflow:visible!important;}',
      '.rv-pdf>.flex-1{height:38vh!important;min-height:220px!important;flex:0 0 auto!important;}',
      '.rv-chunks{width:100%!important;flex:0 0 auto!important;height:auto!important;overflow:visible!important;}',
      '.rv-chunks>.flex-1{overflow:visible!important;height:auto!important;max-height:none!important;}',
      '.rv-root>div:first-child{flex-wrap:wrap!important;gap:6px!important;align-items:flex-start!important;}',
      '.rv-root>div:first-child h1{font-size:15px!important;line-height:1.35!important;white-space:normal!important;word-break:break-word!important;}',
      '.rv-chunks .level1-select{width:122px!important;}',
      '.rv-chunks .level2-select{min-width:0!important;}',,
      '/* 审核页工具栏：窄屏允许换行，操作按钮靠右 */',
      '.rv-chunks>div:first-child{flex-wrap:wrap!important;row-gap:4px!important;}',
      '.rv-chunks>div:first-child>div{flex-wrap:wrap!important;justify-content:flex-end!important;row-gap:4px!important;}',
      '.rv-root>div:first-child>div:last-child{margin-left:auto!important;}',
      '.rv-root>div:first-child h1{font-size:13.5px!important;word-break:normal!important;overflow-wrap:anywhere!important;}',
      '/* 底部导航：图标在上、文字在下，6 项等分不溢出 */',
      '.demo-nav{justify-content:space-between!important;gap:0!important;padding:0 2px!important;overflow:visible!important;}',
      '.demo-nav-item,.demo-nav-item>div{transition:none!important;}',
      '.demo-nav-item{flex:1 1 0!important;min-width:0!important;flex-direction:column!important;gap:1px!important;padding:2px 0!important;border-radius:10px!important;}',
      '.demo-nav-item>div{width:20px!important;height:20px!important;}',
      '.demo-nav-item svg{width:15px!important;height:15px!important;}',
      '.demo-nav-item>span{font-size:10px!important;line-height:1.15!important;white-space:nowrap!important;letter-spacing:-0.02em;}',,
      /* ===== AI 对话：会话抽屉 + 引用底部弹层 ===== */
      '.ai-convs{position:fixed!important;left:0!important;top:0!important;bottom:0!important;width:84vw!important;max-width:310px!important;z-index:9003!important;border-radius:0 16px 16px 0!important;transform:translateX(-105%);transition:transform .26s ease;box-shadow:10px 0 30px rgba(15,23,42,.25);display:flex!important;max-height:none!important;height:100%!important;}',
      '.ai-convs.open{transform:translateX(0)!important;}',
      '.ai-chat{flex:1 1 auto!important;min-height:0!important;}',
      '.ai-chat>div:first-child{padding:8px 12px!important;gap:6px!important;}',
      '.ai-chat>div:first-child p{display:none!important;}',
      '.ai-chat>div:first-child h3{font-size:14px!important;max-width:132px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
      '.ai-chat>div:nth-child(2){padding:12px!important;}',
      '.ai-chat>div:last-child{padding:8px!important;}',
      '.ai-chat .ai-btn{padding:4px 9px!important;border-radius:999px!important;border:1px solid #e2e8f0!important;background:#f8fafc!important;color:#475569!important;font:inherit;font-size:11px!important;line-height:1.2!important;cursor:pointer;flex:0 0 auto;}',
      '.ai-ctx-label{display:none!important;}',
      '.ai-sources{position:fixed!important;right:0!important;top:0!important;bottom:0!important;left:auto!important;width:88vw!important;max-width:380px!important;height:100%!important;max-height:none!important;z-index:9003!important;border-radius:16px 0 0 16px!important;transform:translateX(105%);transition:transform .26s ease;box-shadow:-10px 0 30px rgba(15,23,42,.25);}',
      '.ai-sources.open{transform:translateX(0)!important;}',
      '.ai-sources>div:first-child{padding-right:34px!important;}',
      '.ai-close{position:absolute;right:8px;top:8px;width:26px;height:26px;border-radius:999px;border:0;background:#f1f5f9;color:#64748b;font:inherit;font-size:13px;line-height:26px;text-align:center;cursor:pointer;z-index:5;}',
      '.ai-backdrop{position:fixed;inset:0;background:rgba(15,23,42,.42);z-index:9001;opacity:0;pointer-events:none;transition:opacity .2s;}',
      '.ai-backdrop.open{opacity:1;pointer-events:auto;}',
      /* ===== 报告生成列表 ===== */
      '.rep-head{flex-direction:column!important;align-items:stretch!important;gap:10px!important;margin-bottom:10px!important;}',
      '.rep-head>div:last-child{width:100%!important;justify-content:space-between!important;gap:8px!important;}',
      '.rep-head>div:last-child>div:first-child{flex:1 1 auto!important;min-width:0!important;}',
      '.rep-head .n-select{width:100%!important;}',
      '.rep-head p{display:none!important;}',
      '.rep-stats{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;margin-bottom:10px!important;}',
      '.rep-stats>div{padding:10px!important;gap:8px!important;border-radius:12px!important;min-width:0!important;}',
      '.rep-stats p.text-xl{font-size:20px!important;line-height:1.1!important;}',
      '.rep-row{padding:12px!important;}',
      '.rep-row>div{flex-wrap:wrap!important;gap:10px!important;align-items:flex-start!important;}',
      '.rep-row>div>div.min-w-0{flex:1 1 0!important;min-width:0!important;}',
      '.rep-row>div>div[class*="w-full"]{flex:0 0 100%!important;width:100%!important;}',
      '.rep-row>div>div:last-child{width:100%!important;justify-content:flex-end!important;flex-wrap:wrap!important;gap:6px!important;}',
      '.rep-row .truncate{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;}',
      /* ===== 知识库筛选：标签 + 控件单行 ===== */
      '.kb-filters{flex-direction:column!important;gap:8px!important;align-items:stretch!important;}',
      '.kb-filters>div{width:100%!important;flex-direction:row!important;align-items:center!important;gap:8px!important;}',
      '.kb-filters>div>span{flex:0 0 62px!important;width:62px!important;}',
      '.kb-filters .n-select{flex:1 1 auto!important;width:auto!important;max-width:100%!important;}',
      '.kb-filters>div:last-child{justify-content:flex-end!important;}',
      /* ===== PPT 编辑器工具栏 ===== */
      /* ===== PPT 编辑器：仅保留画布，工具收进浮层 ===== */
      '.ppt-head{flex-wrap:nowrap!important;gap:8px!important;align-items:center!important;padding:6px 8px!important;}',
      '.ppt-head>div:first-child{flex:1 1 auto!important;min-width:0!important;}',
      '.ppt-head>div:first-child>div{min-width:0!important;}',
      '.ppt-head>div:first-child>div>div:first-child{min-width:0!important;}',
      '.ppt-actions{display:none!important;}',
      '.ppt-head .text-\\[11px\\]{display:none!important;}',
      '.ppt-more{margin-left:auto;flex:0 0 auto;width:32px;height:32px;border-radius:9px;border:1px solid #e2e8f0;background:#fff;color:#475569;font:inherit;font-size:17px;line-height:1;cursor:pointer;}',
      '.ppt-body{overflow:hidden!important;position:relative;}',
      '.ppt-body>div[class*="w-[360px]"]{display:none!important;}',
      '.ppt-page .pptist-embedded{min-width:0!important;width:100%!important;}',
      '.ppt-page .editor-header{display:none!important;}',
      '.ppt-page .layout-content{position:relative!important;}',
      '.ppt-page .layout-content-center{flex:1 1 100%!important;width:100%!important;min-width:0!important;}',
      '.ppt-page .remark.center-bottom{display:none!important;}',
      '.ppt-page .thumbnails.layout-content-left{display:none!important;}',
      '.ppt-page .toolbar.layout-content-right{display:none!important;}',
      '.ppt-page .add-element-handler{display:none!important;}',
      '.ppt-page.show-thumbs .thumbnails.layout-content-left{display:block!important;position:absolute!important;left:0!important;top:0!important;bottom:0!important;width:172px!important;z-index:26!important;background:#fff;overflow-y:auto!important;box-shadow:8px 0 22px rgba(15,23,42,.18);}',
      '.ppt-page.show-props .toolbar.layout-content-right{display:flex!important;position:absolute!important;right:0!important;top:0!important;bottom:0!important;width:min(78vw,290px)!important;z-index:26!important;background:#fff;overflow-y:auto!important;flex-direction:column!important;box-shadow:-8px 0 22px rgba(15,23,42,.18);}',
      '.ppt-page.show-insert .add-element-handler{display:flex!important;position:absolute!important;left:0!important;right:0!important;top:100%!important;transform:none!important;margin:0!important;z-index:26!important;background:#fff;overflow-x:auto!important;overflow-y:hidden!important;padding:5px 6px!important;border-bottom:1px solid #e2e8f0;box-shadow:0 8px 18px rgba(15,23,42,.14);-webkit-overflow-scrolling:touch;}',
      '#ppt-toggles{position:fixed;left:50%;transform:translateX(-50%);bottom:66px;z-index:60;display:flex;gap:5px;padding:4px 6px;background:rgba(255,255,255,.97);border:1px solid #e2e8f0;border-radius:999px;box-shadow:0 8px 22px rgba(15,23,42,.2);}',
      '#ppt-toggles button{border:0;background:#f1f5f9;color:#334155;font:inherit;font-size:12px;line-height:1;padding:7px 12px;border-radius:999px;cursor:pointer;}',
      '#ppt-toggles button.on{background:#2563eb;color:#fff;}',
      '.ppt-backdrop{position:fixed;inset:0;z-index:25;background:rgba(15,23,42,.28);opacity:0;pointer-events:none;transition:opacity .2s;}',
      '.ppt-backdrop.on{opacity:1;pointer-events:auto;}',
      '/* 预设问题：单行横向滚动，避免占满聊天区 */',
      '#demo-presets{flex-wrap:nowrap!important;overflow-x:auto!important;padding:0 10px 6px!important;gap:6px!important;-webkit-overflow-scrolling:touch;scrollbar-width:none;}',
      '#demo-presets::-webkit-scrollbar{display:none;}',
      '#demo-presets button{flex:0 0 auto!important;white-space:nowrap!important;font-size:11.5px!important;padding:5px 10px!important;}',
      /* ===== 系统设置：返回按钮 + 表格卡片化 ===== */
      '.sys-head{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;padding:10px 12px!important;flex-wrap:wrap!important;}',
      '.sys-head>div{flex:0 0 auto!important;}',
      '.sys-head>div:first-child{flex:1 1 auto!important;min-width:0!important;}',
      '.sys-head h3{font-size:15px!important;}',
      '.sys-back{flex:0 0 auto;width:30px;height:30px;border-radius:9px;border:1px solid #e2e8f0;background:#fff;color:#334155;font:inherit;font-size:15px;line-height:1;cursor:pointer;}',
      '.sys-cards .n-data-table,.sys-cards .n-data-table-wrapper,.sys-cards .n-data-table-base,.sys-cards .n-data-table-base-table,.sys-cards .n-data-table-base-table-body,.sys-cards .n-scrollbar,.sys-cards .n-scrollbar-container,.sys-cards .n-scrollbar-content{width:100%!important;min-width:0!important;max-width:100%!important;}',
      '.sys-cards table,.sys-cards tbody{display:block!important;width:100%!important;min-width:0!important;}',
      '.sys-cards colgroup,.sys-cards thead{display:none!important;}',
      '.sys-cards tbody{container-type:inline-size;}',
      '.sys-cards tbody tr{display:block!important;box-sizing:border-box;padding:2.4cqw!important;margin:0 0 2.1cqw 0!important;border:1px solid #e2e8f0;border-radius:12px;background:#fff;box-shadow:0 1px 2px rgba(15,23,42,.05);}',
      '.sys-cards tbody tr:last-child{margin-bottom:0!important;}',
      '.sys-cards tbody td{display:flex!important;align-items:baseline!important;gap:1.6cqw!important;width:100%!important;max-width:100%!important;padding:0.8cqw 0!important;margin:0!important;border:0!important;background:transparent!important;font-size:clamp(11.5px,1.8cqw,13px)!important;white-space:normal!important;word-break:break-word!important;}',
      '.sys-cards tbody td::before{content:attr(data-lbl);flex:0 0 64px;color:#94a3b8;font-size:clamp(10.5px,1.6cqw,12px);}',
      '.sys-cards tbody td[data-lbl=""]::before{content:none!important;flex:0 0 0!important;}',
      '.sys-cards tbody td:empty{display:none!important;}',
      '.sys-cards tbody td>*{min-width:0!important;max-width:100%!important;}',
      '.sys-cards tbody td .n-button{margin:1px 4px 1px 0;}',
      '.sys-cards tbody td .n-tag{margin:1px 4px 1px 0;}',
      '.sys-rowhead{flex-wrap:wrap!important;gap:8px!important;align-items:flex-start!important;}',
      '.sys-rowhead>div:first-child{flex:1 1 100%!important;min-width:0!important;flex-wrap:wrap!important;}',
      '.sys-rowhead>div:first-child>span:last-child{white-space:normal!important;word-break:break-word!important;line-height:1.35;}',
      '.sys-rowhead>div:last-child{flex:1 1 100%!important;flex-wrap:nowrap!important;gap:4px!important;justify-content:center!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:2px;}',
      '.sys-rowhead>div:last-child::-webkit-scrollbar{display:none;}',
      '.sys-rowhead .n-button{height:26px!important;padding:0 5px!important;flex:0 0 auto!important;}',
      '.sys-rowhead .n-button__content{font-size:10.5px!important;line-height:1!important;white-space:nowrap!important;}',
      '.sys-rowhead .n-button{display:inline-flex!important;align-items:center!important;}',
      '.sys-rowhead .n-button__icon{order:1!important;display:inline-flex!important;margin:0 3px 0 0!important;}',
      '.sys-rowhead .n-button__content{order:2!important;}',
      '.sys-rowhead>div:last-child>button:nth-child(1) .n-button__content,',
      '.sys-rowhead>div:last-child>div:nth-child(2) .n-button__content,',
      '.sys-rowhead>div:last-child>button:nth-child(3) .n-button__content,',
      '.sys-rowhead>div:last-child>button:nth-child(4) .n-button__content{font-size:0!important;}',
      '.sys-rowhead>div:last-child>button:nth-child(1) .n-button__content::after{content:"导出";font-size:10.5px;}',
      '.sys-rowhead>div:last-child>div:nth-child(2) .n-button__content::after{content:"导入";font-size:10.5px;}',
      '.sys-rowhead>div:last-child>button:nth-child(3) .n-button__content::after{content:"字段配置";font-size:10.5px;}',
      '.sys-rowhead>div:last-child>button:nth-child(4) .n-button__content::after{content:"新增章节";font-size:10.5px;}',
      '.sys-rowhead .n-button__content{font-size:10px!important;}',
      '.sys-rowhead .n-upload{display:inline-flex!important;flex:0 0 auto!important;width:auto!important;}',      '.sys-rowhead .n-upload{display:inline-flex!important;width:auto!important;}',
      '.sys-cards .n-tree-node{padding:4px 0!important;border-bottom:1px solid #f4f7fb;}',
      '.sys-cards .n-tree-node-content{flex-direction:row!important;align-items:center!important;flex-wrap:nowrap!important;gap:6px!important;}',
      '.sys-cards .n-tree-node-content__text{flex:1 1 auto!important;min-width:0!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;}',
      '.sys-cards .n-tree-node-content__text .text-sm{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font-size:13px!important;}',
      '.sys-cards .n-tree-node-content__suffix{flex:0 0 auto!important;width:auto!important;margin-left:auto!important;justify-content:flex-end!important;}',
      '.sys-cards .n-tree-node-content__suffix>div{flex-wrap:nowrap!important;justify-content:flex-end!important;gap:3px!important;}',
      '.sys-cards .n-tree-node-content__suffix>div>span{font-size:0!important;margin-right:0!important;}',
      '.sys-cards .n-tree-node-content__suffix>div>span::before{content:none!important;}',
      '.sys-cards .n-tree-node-content__suffix .n-switch{transform:scale(.82);transform-origin:center;margin-right:2px;}',
      '.sys-cards .n-tree-node-content__suffix .n-button{height:22px!important;min-width:22px!important;padding:0 4px!important;margin:0!important;flex:0 0 auto!important;}',
      '.sys-cards .n-tree-node-content__suffix .n-button__content{font-size:11px!important;line-height:1!important;}',      '.sys-rowhead2{flex-wrap:nowrap!important;align-items:flex-start!important;gap:8px!important;}',
      '.sys-rowhead2>div:first-child{flex:1 1 auto!important;min-width:0!important;}',
      '.sys-rowhead2>div:first-child>div{min-width:0!important;}',
      '.sys-rowhead2>button{flex:0 0 auto!important;height:28px!important;padding:0 8px!important;}',
      '.sys-rowhead2 .n-button__content{font-size:10.5px!important;white-space:nowrap!important;line-height:1!important;}',      '.sys-cards .flex:has(>.n-input){flex-wrap:nowrap!important;gap:8px!important;}',
      '.sys-cards .flex>.n-input{flex:1 1 auto!important;width:auto!important;min-width:0!important;max-width:100%!important;}',
      '.sys-cards .flex>.n-button{flex:0 0 auto!important;}',      '}',
    ].join('');
    document.head.appendChild(s);
  }

  function fixHeights() {
    var mob = MOBILE();
    document.querySelectorAll('main > div.h-full').forEach(function (el) {
      if (mob) {
        el.style.setProperty('height', 'calc(100dvh - 118px)', 'important');
        el.style.setProperty('min-height', '420px', 'important');
      } else {
        el.style.removeProperty('height');
        el.style.removeProperty('min-height');
      }
    });
    document.querySelectorAll('.n-data-table,.n-data-table-wrapper,.n-data-table-base,.n-data-table-base-table,.n-data-table-base-table-body').forEach(function (el) {
      if (mob) el.style.setProperty('max-height', 'none', 'important');
      else el.style.removeProperty('max-height');
    });
  }

  function labelCells() {
    if (!MOBILE()) return;
    document.querySelectorAll('.doc-table-pane,.sys-cards').forEach(function (pane) {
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
    var direct = document.querySelector('div.w-56');
    if (direct && (direct.textContent || '').indexOf('概览') !== -1) return direct;
    var best = null, score = 0;
    document.querySelectorAll('div,aside,nav').forEach(function (el) {
      if (el.id === 'demo-system-fab') return;
      var w = el.getBoundingClientRect().width;
      if (!w || w > 340 || w < 140) return;
      if (el.classList.contains('grid')) return;
      if (el.querySelector('.grid')) return;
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

  var sysSidebar = null;

  function setupSystem() {
    var fab = document.getElementById('demo-system-fab');
    if (fab) fab.remove();
    var back = document.getElementById('sys-back');
    if (!MOBILE() || !isSystem()) {
      if (sysSidebar) {
        try { sysSidebar.style.removeProperty('display'); } catch (e) { /* ignore */ }
        sysSidebar = null;
      }
      if (back) back.remove();
      return;
    }
    var sb = findSidebar();
    if (!sb) return;
    sysSidebar = sb;
    sb.style.setProperty('display', 'none', 'important');

    var pane = sb.nextElementSibling;
    if (!pane) return;
    var head = pane.firstElementChild;
    var body = pane.children[1];
    if (head) head.classList.add('sys-head');

    var overview = null;
    sb.querySelectorAll('button').forEach(function (b) {
      if (!overview && (b.textContent || '').trim() === '概览') overview = b;
    });
    var onHome = !!(overview && overview.className.indexOf('bg-blue-50') >= 0);
    if (body) {
      body.classList.toggle('sys-cards', !onHome);
      var wrapBox = body.querySelector('div.space-y-4');
      if (wrapBox && wrapBox.firstElementChild) wrapBox.firstElementChild.classList.add('sys-rowhead');
      var wrapBox2 = body.querySelector('div.space-y-6');
      if (wrapBox2 && wrapBox2.firstElementChild) wrapBox2.firstElementChild.classList.add('sys-rowhead2');
    }

    if (onHome) {
      if (back) back.remove();
      return;
    }
    if (!back && head && overview) {
      back = document.createElement('button');
      back.id = 'sys-back';
      back.type = 'button';
      back.className = 'sys-back';
      back.textContent = '\u2190';
      back.setAttribute('aria-label', '返回设置主页');
      back.onclick = function () { overview.click(); };
      head.insertBefore(back, head.firstChild);
    }
  }

  /* 审核页标记：识别右栏（w-[420px]）并给上下两块打上响应式类 */
  function tagReview() {
    if (!MOBILE()) return;
    var chunks = null;
    document.querySelectorAll('div').forEach(function (d) {
      if (!chunks && d.classList && d.classList.contains('w-[420px]')) chunks = d;
    });
    if (!chunks) return;
    var main = chunks.parentElement;
    if (!main) return;
    main.classList.add('rv-main');
    chunks.classList.add('rv-chunks');
    if (chunks.previousElementSibling) chunks.previousElementSibling.classList.add('rv-pdf');
    if (main.parentElement) main.parentElement.classList.add('rv-root');
  }
  /* 底部导航标记：图标列 + 文字标签等分 */
  function tagNav() {
    if (!MOBILE()) return;
    var bar = document.querySelector('aside.fixed');
    if (!bar) return;
    bar.classList.add('demo-nav-bar');
    var nav = bar.querySelector('nav');
    if (nav) nav.classList.add('demo-nav');
    bar.querySelectorAll('nav > a').forEach(function (a) { a.classList.add('demo-nav-item'); });
  }
  /* ===== AI 对话：隐藏会话栏、引用改为底部弹层 ===== */
  function isAiPage() { return (location.hash || '').indexOf('/ai') !== -1; }

  function aiBackdrop() { return document.querySelector('.ai-backdrop'); }

  function openAiDrawer(el) {
    if (!el) return;
    document.querySelectorAll('.ai-convs,.ai-sources').forEach(function (d) {
      if (d !== el) d.classList.remove('open');
    });
    el.classList.add('open');
    var bd = aiBackdrop();
    if (bd) bd.classList.add('open');
  }

  function closeAiDrawers() {
    document.querySelectorAll('.ai-convs.open,.ai-sources.open').forEach(function (d) { d.classList.remove('open'); });
    var bd = aiBackdrop();
    if (bd) bd.classList.remove('open');
  }

  function toggleAiSources(open) {
    var s = document.querySelector('.ai-sources');
    if (!s) return;
    var on = typeof open === 'boolean' ? open : !s.classList.contains('open');
    if (on) openAiDrawer(s); else s.classList.remove('open');
    var bd = aiBackdrop();
    if (bd && s.classList.contains('open')) bd.classList.add('open');
    else if (bd && !document.querySelector('.ai-convs.open')) bd.classList.remove('open');
  }

  function openConvSheet(convs) {
    var items = [];
    var newBtn = null;
    convs.querySelectorAll('button').forEach(function (b) {
      if (!newBtn && (b.textContent || '').trim() === '新建对话') newBtn = b;
    });
    if (newBtn) items.push({ t: '＋ 新建对话', el: newBtn });
    convs.querySelectorAll('div.group').forEach(function (row) {
      var t = (row.textContent || '').replace(/\s+/g, ' ').trim();
      if (t) items.push({ t: t.slice(0, 26), el: row });
    });
    if (items.length) openSheet('历史会话', items);
  }

  function setupAI() {
    if (!MOBILE() || !isAiPage()) return;
    var convs = null;
    document.querySelectorAll('div').forEach(function (d) {
      if (!convs && d.classList && d.classList.contains('lg:w-56')) convs = d;
    });
    if (!convs) return;
    var main = convs.nextElementSibling;
    if (!main) return;
    var chat = main.firstElementChild, sources = main.lastElementChild;
    if (!chat || !sources) return;
    convs.classList.add('ai-convs');
    chat.classList.add('ai-chat');
    sources.classList.add('ai-sources');

    var header = chat.firstElementChild;
    var right = header && header.lastElementChild;
    if (right && !chat.querySelector('.ai-btn')) {
      var label = right.querySelector('span');
      if (label) label.classList.add('ai-ctx-label');
      var bSrc = document.createElement('button');
      bSrc.type = 'button'; bSrc.className = 'ai-btn'; bSrc.textContent = '引用';
      bSrc.onclick = function () { toggleAiSources(); };
      var bConv = document.createElement('button');
      bConv.type = 'button'; bConv.className = 'ai-btn'; bConv.textContent = '会话';
      bConv.onclick = function () { openAiDrawer(convs); };
      right.insertBefore(bSrc, right.firstChild);
      right.insertBefore(bConv, right.firstChild);
    }

    if (!convs.querySelector('.ai-close')) {
      var convHead = convs.firstElementChild;
      if (convHead) {
        convHead.style.position = 'relative';
        var cBtn = document.createElement('button');
        cBtn.type = 'button'; cBtn.className = 'ai-close'; cBtn.textContent = '✕';
        cBtn.onclick = function () { closeAiDrawers(); };
        convHead.appendChild(cBtn);
      }
    }
    if (!sources.querySelector('.ai-close')) {
      var srcHead = sources.firstElementChild;
      if (srcHead) {
        srcHead.style.position = 'relative';
        var sBtn = document.createElement('button');
        sBtn.type = 'button'; sBtn.className = 'ai-close'; sBtn.textContent = '✕';
        sBtn.onclick = function () { closeAiDrawers(); };
        srcHead.appendChild(sBtn);
      }
    }
    if (!convs._wired) {
      convs._wired = true;
      convs.addEventListener('click', function (e) {
        var row = e.target && e.target.closest ? e.target.closest('div.group') : null;
        if (row) setTimeout(closeAiDrawers, 80);
      }, true);
    }
    if (!sources._wired) {
      sources._wired = true;
      var bd = document.createElement('div');
      bd.className = 'ai-backdrop';
      bd.onclick = function () { closeAiDrawers(); };
      document.body.appendChild(bd);
      sources._bd = bd;
      chat.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('button') : null;
        if (btn && (btn.textContent || '').indexOf('查看来源') >= 0) {
          setTimeout(function () { toggleAiSources(true); }, 90);
        }
      }, true);
    }
  }

  /* ===== 报告生成列表 ===== */
  function setupReport() {
    if (!MOBILE()) return;
    var h2 = null;
    document.querySelectorAll('h2').forEach(function (n) {
      if (!h2 && (n.textContent || '').trim() === '报告编撰') h2 = n;
    });
    if (!h2) return;
    var head = h2.parentElement && h2.parentElement.parentElement;
    if (!head) return;
    head.classList.add('rep-head');
    var page = h2.closest('div.h-full') || head.parentElement;
    if (!page) return;
    page.classList.add('rep-page');
    var stats = page.querySelector('div.grid');
    if (stats) stats.classList.add('rep-stats');
    var list = page.querySelector('div.divide-y');
    if (list) {
      Array.prototype.forEach.call(list.children, function (row) { row.classList.add('rep-row'); });
    }
  }

  /* ===== 知识库筛选紧凑化 ===== */
  function setupKB() {
    if (!MOBILE()) return;
    if ((location.hash || '').indexOf('/knowledge') === -1) return;
    document.querySelectorAll('div.flex-wrap').forEach(function (d) {
      if (d.classList.contains('kb-filters')) return;
      var t = d.textContent || '';
      if (t.indexOf('报告类型') !== -1 && t.indexOf('实体类') !== -1) d.classList.add('kb-filters');
    });
  }

  /* ===== PPT 编辑器：工具收进浮层 ===== */
  function pptCloseFloats() {
    document.querySelectorAll('.ppt-page.show-thumbs,.ppt-page.show-props,.ppt-page.show-insert')
      .forEach(function (el) { el.classList.remove('show-thumbs', 'show-props', 'show-insert'); });
    var bd = document.querySelector('.ppt-backdrop');
    if (bd) bd.classList.remove('on');
    document.querySelectorAll('#ppt-toggles button').forEach(function (b) { b.classList.remove('on'); });
  }

  function pptToggle(which, btn) {
    var page = document.querySelector('.ppt-page');
    if (!page) return;
    var wasOn = page.classList.contains('show-' + which);
    pptCloseFloats();
    if (wasOn) return;
    page.classList.add('show-' + which);
    if (btn) btn.classList.add('on');
    var bd = document.querySelector('.ppt-backdrop');
    if (bd) bd.classList.add('on');
  }

  function openPptActions(actions) {
    var items = [];
    actions.querySelectorAll('button').forEach(function (b) {
      var t = (b.textContent || '').replace(/\s+/g, ' ').trim();
      if (t) items.push({ t: t, el: b });
    });
    if (items.length) openSheet('报告操作', items);
  }

  function setupPpt() {
    var toggles = document.getElementById('ppt-toggles');
    var bd = document.querySelector('.ppt-backdrop');
    if (!MOBILE() || (location.hash || '').indexOf('/report/edit') === -1) {
      if (toggles) toggles.remove();
      if (bd) bd.remove();
      return;
    }
    var root = document.querySelector('div.h-full.w-full.flex.flex-col');
    if (!root) return;
    root.classList.add('ppt-page');
    var head = root.firstElementChild;
    if (head) {
      head.classList.add('ppt-head');
      var moreBtn = head.querySelector('.ppt-more');
      if (moreBtn) moreBtn.classList.remove('ppt-actions');
      var actions = head.children[1];
      if (actions && !actions.classList.contains('ppt-more')) actions.classList.add('ppt-actions');
      if (actions && !head.querySelector('.ppt-more')) {
        var more = document.createElement('button');
        more.type = 'button'; more.className = 'ppt-more'; more.textContent = '⋯';
        more.setAttribute('aria-label', '更多操作');
        more.onclick = function () { openPptActions(actions); };
        head.appendChild(more);
      }
    }
    var body = root.children[1];
    if (body) body.classList.add('ppt-body');

    if (!document.querySelector('.ppt-backdrop')) {
      var nb = document.createElement('div');
      nb.className = 'ppt-backdrop';
      nb.onclick = pptCloseFloats;
      document.body.appendChild(nb);
    }
    if (!toggles) {
      toggles = document.createElement('div');
      toggles.id = 'ppt-toggles';
      [['thumbs', '列表'], ['insert', '插入'], ['props', '属性']].forEach(function (p) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = p[1];
        b.onclick = function () { pptToggle(p[0], b); };
        toggles.appendChild(b);
      });
      document.body.appendChild(toggles);
    }
  }

  function tick() { injectCSS(); fixHeights(); labelCells(); setupSystem(); tagReview(); tagNav(); setupAI(); setupReport(); setupKB(); setupPpt(); }
  tick();
  setInterval(tick, 700);
  window.addEventListener('resize', tick);
  window.addEventListener('popstate', function () { closeDialog(); tick(); });
  window.addEventListener('hashchange', function () { closeDialog(); tick(); requestAnimationFrame(tick); });

  /* 页面切换/数据渲染后立刻应用移动端标记，避免先闪一下桌面布局 */
  var pendingTick = false;
  function scheduleTick() {
    if (pendingTick) return;
    pendingTick = true;
    setTimeout(function () { pendingTick = false; tick(); }, 40);
  }
  try {
    new MutationObserver(scheduleTick).observe(document.getElementById('app') || document.body, {
      childList: true,
      subtree: true
    });
  } catch (e) { /* ignore */ }
})();
