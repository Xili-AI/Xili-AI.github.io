/* ==========================================================================
   矽励知识库管理系统 · 在线演示 API mock
   真实前端（Vue 3 + Naive UI）原样运行，这里用固定数据顶替后端。
   - 拦截所有 /api/* 的 fetch，返回固定 JSON
   - AI 问答 / 报告生成返回伪造的 SSE 流
   - 预置登录态，免登录直接进入
   ========================================================================== */
(function () {
  'use strict';

  var API = '/api';

  /* ------------------------------------------------ 登录态 ------------------------------------------------ */

  var PERMS = [
    'kb:search', 'ai:chat',
    'report:view', 'report:create', 'report:edit', 'report:delete',
    'doc:view', 'doc:chunk_edit', 'doc:delete', 'doc:upload',
    'sys:user_manage', 'sys:dept_manage', 'sys:template_manage',
    'sys:record_view', 'sys:task_manage', 'sys:config',
  ];

  var USER = {
    id: 1,
    username: 'demo',
    real_name: '演示用户',
    email: 'demo@example.com',
    is_super_admin: true,
    status: 'active',
    department_id: 1,
    department_name: '质量部',
    role_id: 1,
    role_name: '系统管理员',
    permissions: PERMS,
  };

  try {
    if (!localStorage.getItem('token')) localStorage.setItem('token', 'demo-token');
    if (!localStorage.getItem('user')) localStorage.setItem('user', JSON.stringify(USER));
  } catch (e) { /* ignore */ }

  /* ------------------------------------------------ 固定数据 ------------------------------------------------ */

  var DOCS = [
    { doc_id: 'd1', doc_name: '示例机型 焊点虚焊 8D报告', doc_type: '8D报告', file_name: 'sample_8d.pdf', status: 'chunked', created_at: '2026-08-14 10:22', chunk_count: 42, entities_extracted: true },
    { doc_id: 'd2', doc_name: '示例机型 连接器来料共面度分析', doc_type: '8D报告', file_name: 'incoming_check.pdf', status: 'chunked', created_at: '2026-08-02 09:10', chunk_count: 26, entities_extracted: true },
    { doc_id: 'd3', doc_name: '回流焊温区偏移导致虚焊 客诉分析', doc_type: '客诉分析报告', file_name: 'reflow_analysis.pdf', status: 'chunked', created_at: '2026-07-19 16:40', chunk_count: 31, entities_extracted: true },
    { doc_id: 'd4', doc_name: '产线 A 炉温曲线月度点检记录', doc_type: '点检记录', file_name: 'oven_check.pdf', status: 'chunked', created_at: '2026-07-31 18:05', chunk_count: 12, entities_extracted: false },
  ];

  function chunkOf(doc, i, type, text) {
    return {
      chunk_id: doc.doc_id + '-c' + i,
      doc_id: doc.doc_id,
      doc_title: doc.doc_name,
      doc_type: doc.doc_type,
      chunk_type: type || 'TEXT',
      content: text,
      title: doc.doc_name,
      page_idx: i,
      tags: ['虚焊', '连接器', '回流焊'],
      product: '示例机型',
      failure_mode: '虚焊',
      date: doc.created_at.slice(0, 10),
    };
  }

  var SEARCH_POOL = [
    chunkOf(DOCS[0], 3, 'TEXT', 'D2 问题描述：8 月第 2 周整机测试出现间歇性通讯中断，定位到连接器附近焊点存在虚焊，不良率 1.8%，涉及批次 批次 A 与 批次 B。'),
    chunkOf(DOCS[0], 7, 'TEXT', 'D4 根本原因：回流焊峰值温度实测 231℃，低于工艺窗口 235–245℃；叠加连接器引脚共面度超差，冷却阶段引脚被拉离焊盘形成微裂纹。'),
    chunkOf(DOCS[0], 9, 'TABLE', '<table><thead><tr><th>批次</th><th>投入</th><th>不良</th><th>不良率</th></tr></thead><tbody><tr><td>批次 A</td><td>1200</td><td>22</td><td>1.83%</td></tr><tr><td>批次 B</td><td>800</td><td>14</td><td>1.75%</td></tr></tbody></table>'),
    chunkOf(DOCS[0], 11, 'IMAGE', 'solder'),
    chunkOf(DOCS[1], 4, 'TEXT', '来料抽检 20 件，4 件引脚平面度超过 0.1mm 上限。供应商确认模具磨损，已提交改善报告并更换模具。'),
    chunkOf(DOCS[1], 6, 'IMAGE', 'connector'),
    chunkOf(DOCS[2], 2, 'TEXT', '客户反馈整机偶发通讯中断。排查发现回流焊二号温区加热棒老化，实际温度比设定值低 8℃，导致焊膏未完全熔融。'),
    chunkOf(DOCS[2], 5, 'TEXT', '临时对策：更换加热棒并重新校准炉温曲线；对在制品增加 100% 外观复检；库存批次抽样推拉力测试提高到 5%。'),
    chunkOf(DOCS[3], 1, 'TEXT', '产线 A 7 月炉温曲线点检结果：峰值温度 241–243℃，液相以上时间 62–68s，均在工艺窗口内。'),
    chunkOf(DOCS[0], 15, 'TEXT', 'D5 永久对策：回流炉温区纳入月度点检；下轮钢网开版调整开孔尺寸；连接器来料增加共面度抽检项。'),
  ];

  var IMAGE_POOL = [
    { key: 'solder', caption: '连接器焊点虚焊特写', doc: DOCS[0], page: 3 },
    { key: 'connector', caption: '引脚弯曲变形', doc: DOCS[1], page: 2 },
    { key: 'crack', caption: '焊点冷却微裂纹', doc: DOCS[0], page: 4 },
    { key: 'scratch', caption: '外壳表面划痕', doc: DOCS[2], page: 2 },
    { key: 'contamination', caption: '焊盘表面异物', doc: DOCS[2], page: 3 },
    { key: 'dimension', caption: '共面度超差', doc: DOCS[1], page: 5 },
  ];

  var REPORT_CLASSES = [
    { id: 'c1', name: '8D 质量报告', emoji: '📋', description: '质量问题 8D 分析报告', is_active: true },
    { id: 'c2', name: '客诉分析报告', emoji: '📣', description: '客户投诉分析', is_active: true },
  ];

    var GEN_FIELDS = [
    { code: 'product', entity_class: 'product', name: '产品型号', label: '产品型号', type: 'text', required: true, placeholder: '如 示例机型' },
    { code: 'batch', entity_class: 'batch', name: '批次号', label: '批次号', type: 'text', required: false, placeholder: '如 批次 A' },
    { code: 'occur_date', entity_class: 'occur_date', name: '发生日期', label: '发生日期', type: 'date', required: false, placeholder: '' },
    { code: 'qty', entity_class: 'qty', name: '不良数量', label: '不良数量', type: 'text', required: false, placeholder: '如 36' },
    { code: 'line', entity_class: 'line', name: '生产线', label: '生产线', type: 'select', required: false, placeholder: '' },
    { code: 'desc', entity_class: 'desc', name: '问题描述', label: '问题描述', type: 'textarea', required: true, placeholder: '简述问题现象与影响范围' },
  ];

  var SECTIONS = [
    { id: 's1', report_class_id: 'c1', parent_id: null, sort_order: 1, level: 1, title: 'D1 团队', keywords: ['团队', '成员'] },
    { id: 's2', report_class_id: 'c1', parent_id: null, sort_order: 2, level: 1, title: 'D2 问题描述', keywords: ['问题', '不良现象'] },
    { id: 's2a', report_class_id: 'c1', parent_id: 's2', sort_order: 1, level: 2, title: '不良现象', keywords: ['现象', '不良率'], entity_classes: ['焊接缺陷'] },
    { id: 's2b', report_class_id: 'c1', parent_id: 's2', sort_order: 2, level: 2, title: '影响范围', keywords: ['批次', '数量'], entity_classes: ['来料问题'] },
    { id: 's3', report_class_id: 'c1', parent_id: null, sort_order: 3, level: 1, title: 'D3 临时对策', keywords: ['临时', '围堵'] },
    { id: 's4', report_class_id: 'c1', parent_id: null, sort_order: 4, level: 1, title: 'D4 根本原因', keywords: ['原因', '分析'] },
    { id: 's4a', report_class_id: 'c1', parent_id: 's4', sort_order: 1, level: 2, title: '失效分析', keywords: ['失效', '断口'], entity_classes: ['焊接缺陷'] },
    { id: 's5', report_class_id: 'c1', parent_id: null, sort_order: 5, level: 1, title: 'D5 永久对策', keywords: ['对策', '改善'] },
    { id: 's6', report_class_id: 'c1', parent_id: null, sort_order: 6, level: 1, title: 'D6 实施验证', keywords: ['验证', '效果'] },
    { id: 's7', report_class_id: 'c1', parent_id: null, sort_order: 7, level: 1, title: 'D7 预防再发', keywords: ['预防', '标准化'] },
    { id: 's8', report_class_id: 'c1', parent_id: null, sort_order: 8, level: 1, title: 'D8 总结', keywords: ['总结', '结案'] },
  ];

  var DRAFT_SUMMARY = [
    '# 示例机型 控制器 连接器虚焊 8D 报告',
    '',
    '## D2 问题描述',
    '8 月第 2 周整机测试中出现间歇性通讯中断，定位到连接器附近焊点存在虚焊，不良率 1.8%，涉及批次 批次 A、批次 B。',
    '',
    '## D4 根本原因',
    '回流焊峰值温度实测 231℃，低于工艺窗口 235–245℃；叠加连接器引脚共面度超差，冷却阶段引脚被拉离焊盘，形成微裂纹。',
    '',
    '## D5 永久对策',
    '1. 回流炉温区重新校准并纳入月度点检；',
    '2. 下轮钢网开版调整开孔尺寸；',
    '3. 连接器来料增加共面度抽检项。',
  ].join('\n');

  var drafts = [
    makeDraft('r1', '示例机型 焊点虚焊 8D报告', 'ready', '演示用户', '2026-08-14 11:02', 100),
    makeDraft('r2', '产线 A 炉温偏移 客诉分析', 'ready', '演示用户', '2026-07-19 17:20', 100),
  ];

  function makeDraft(id, title, status, creator, createdAt, progress) {
    return {
      id: id,
      title: title,
      report_class_id: 'c1',
      /* 模板绑定：编辑器靠它判断是否有内容可载入 */
      template_id: 't1',
      report_template_id: 't1',
      template_name: '8D 标准模板',
      template_bound: true,
      /* 关键：有这个字段才会优先加载 PPTist JSON，否则会回落到解析 PPTX */
      output_pptx_path: 'storage/report_outputs/' + id + '/report.pptx',
      status: status,
      creator_name: creator,
      created_at: createdAt,
      updated_at: createdAt,
      progress: progress == null ? 0 : progress,
      basic_info: {
        product: '示例机型',
        batch: '批次 A',
        qty: '36',
        line: '产线 A',
        desc: '连接器附近焊点虚焊，整机偶发通讯中断',
      },
      _t0: Date.now(),
    };
  }

  /** 生成中的草稿按时间推进进度，列表每 800ms 拉一次即可看到流水线动起来 */
  function progressOf(d) {
    if (d.status !== 'generating') return d.progress;
    var p = Math.min(100, Math.round((Date.now() - d._t0) / 40));
    d.progress = p;
    if (p >= 100) { d.status = 'ready'; }
    return d.progress;
  }

  var conversations = [
    { id: 'cv1', title: '连接器虚焊的常见根因', created_at: '2026-08-14 11:10', updated_at: '2026-08-14 11:12' },
    { id: 'cv2', title: '回流焊温度曲线怎么验证', created_at: '2026-08-02 09:30', updated_at: '2026-08-02 09:35' },
  ];

  var messages = {
    cv1: [
      { id: 'm1', role: 'user', content: '连接器虚焊通常有哪些根因？' },
      { id: 'm2', role: 'assistant', content: '从知识库中的同类报告看，连接器虚焊的原因集中在三个方向：\n\n1. 焊膏量不足或印刷偏移，焊盘与引脚之间没有形成足够的焊料。\n2. 回流曲线峰值温度偏低或预热时间不足，焊膏未完全熔融。\n3. 连接器本体受热变形，引脚在冷却阶段被拉离焊盘，形成微裂纹。\n\n其中 9 份报告都出现了「峰值温度低于 235℃」这一共同特征，建议优先核查温度曲线。', sources: sourcesFor(0) },
    ],
    cv2: [],
  };

  function sourcesFor(i) {
    return [
      {
        ref: 'Ref-1',
        kind: 'chunk',
        title: '示例产品 A 焊点脱焊 8D报告',
        doc_name: '示例产品 A 焊点脱焊 8D报告',
        doc_type: '8D报告',
        doc_page: 12,
        first_section: 'D4-root-cause',
        second_section: 'Reject Sample Analysis / 失效样品分析',
        content: '样品开封后照片如下：连接器附近焊点存在明显虚焊，焊料未完全润湿焊盘，断面可见微裂纹。',
        document_id: DOCS[0].doc_id,
      },
      {
        ref: 'Ref-2',
        kind: 'chunk',
        title: '示例产品 B 引脚变形分析.pdf',
        doc_name: '示例产品 B 引脚变形分析.pdf',
        doc_type: '8D报告',
        doc_page: 18,
        first_section: 'D4-root-cause',
        second_section: 'Bond 参数排查',
        content: '针对二焊点 Bond 参数设定错误的假设进行验证，结论为「不可能」，需排查耗材、设备状态与操作规范。',
        document_id: DOCS[1].doc_id,
      },
      {
        ref: 'Ref-3',
        kind: 'chunk',
        title: '示例产品 C 打线异常 8D报告.pdf',
        doc_name: '示例产品 C 打线异常 8D报告.pdf',
        doc_type: '8D报告',
        doc_page: 22,
        first_section: 'D5-permanent-action',
        second_section: '流程优化',
        content: '更新《压焊焊线更换作业指导书》（SOP-DEMO-06）：更换焊线或耗材后，必须先在铝板上切线，再打线。',
        document_id: DOCS[2].doc_id,
      },
      {
        ref: 'Ref-4',
        kind: 'chunk',
        title: '示例产品 D 表面异物 8D报告.pdf',
        doc_name: '示例产品 D 表面异物 8D报告.pdf',
        doc_type: '8D报告',
        doc_page: 2,
        first_section: 'D2-problem-description',
        second_section: '不良现象',
        content: '散热片表面附着异物，影响焊接结合强度，需确认异物来源与清洁流程。',
        document_id: DOCS[3].doc_id,
      },
      {
        ref: 'Ref-Graph-R1',
        kind: 'relation',
        title: '示例客户 -> 投诉 -> 焊点脱焊',
        source_entity_name: '示例客户',
        relation_type: '投诉',
        target_entity_name: '焊点脱焊',
        content: '示例客户 -> 投诉 -> 焊点脱焊',
      },
      {
        ref: 'Ref-Graph-R2',
        kind: 'relation',
        title: '示例客户 -> 投诉 -> 铝线脱焊',
        source_entity_name: '示例客户',
        relation_type: '投诉',
        target_entity_name: '铝线脱焊',
        content: '示例客户 -> 投诉 -> 铝线脱焊',
      },
      {
        ref: 'Ref-Graph-R3',
        kind: 'relation',
        title: '更换焊线 -> 切线 -> 打线',
        source_entity_name: '更换焊线',
        relation_type: '切线',
        target_entity_name: '打线',
        content: '更换焊线 -> 切线 -> 打线',
      },
      {
        ref: 'Ref-Graph-E1',
        kind: 'entity',
        title: '钢网背面污染',
        entity_type: '疑似原因',
        content: '在根因分析（D4）阶段，曾将「钢网背面污染」列为模拟验证的可能原因之一，提示异物或污染可能是导致焊接不良的潜在因素。',
      },
    ];
  }

  /* ------------------------------------------------ 工具 ------------------------------------------------ */

  function ok(data) {
    return new Response(JSON.stringify({ code: 200, message: 'ok', data: data }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  function list(data) {
    return ok(data);
  }

  function page(items) {
    return ok({ items: items, total: items.length, page: 1, page_size: 20 });
  }

  function sse(events) {
    var enc = new TextEncoder();
    var body = new ReadableStream({
      start: function (controller) {
        var i = 0;
        function push() {
          if (i >= events.length) { controller.close(); return; }
          var ev = events[i++];
          controller.enqueue(enc.encode('data: ' + JSON.stringify(ev) + '\n\n'));
          setTimeout(push, ev._delay || 18);
        }
        setTimeout(push, 260);
      },
    });
    return new Response(body, {
      status: 200,
      headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
    });
  }

  var HL_SECTIONS = [
    { page: 1, title: 'D2 问题描述' },
    { page: 2, title: 'D3 临时对策' },
    { page: 3, title: 'D4 根本原因' },
    { page: 4, title: 'D5 永久对策' },
    { page: 5, title: 'D6 实施验证' },
    { page: 6, title: 'D7 预防再发' },
  ];

  /* 用户勾选的 Highlights 数组；没勾选就走默认章节 */
  function pickHighlights(wanted) {
    if (!wanted || !wanted.length) return HL_SECTIONS;
    var picked = HL_SECTIONS.filter(function (s) {
      return wanted.some(function (w) {
        var t = String(w);
        return t.indexOf(s.title) !== -1 || s.title.indexOf(t) !== -1;
      });
    });
    return picked.length ? picked : HL_SECTIONS;
  }

  function searchResults(q, type, wanted) {
    var kw = (q || '').toLowerCase();
    // 普通检索只查文本/表格；图片只能通过「以文搜图 / 以图搜图」命中
    var pool = SEARCH_POOL.filter(function (c) {
      return c.chunk_type !== 'IMAGE';
    });
    if (kw) {
      var hit = pool.filter(function (c) {
        var hay = (type === 'doc_name' ? c.doc_title : c.doc_title + ' ' + c.content + ' ' + (c.tags || []).join(' ')).toLowerCase();
        return hay.indexOf(kw) !== -1;
      });
      pool = hit.length ? hit : pool;
    }

    var hl = pickHighlights(wanted);

    return pool.map(function (c, i) {
      var first = hl[i % hl.length];
      return Object.assign({}, c, {
        score: Math.max(62, 96 - i * 5),
        type: 'chunk',
        highlight: first.title,
        highlight_page: first.page,
        // 横向手风琴：每个章节一折
        highlights: hl.map(function (s) {
          return {
            doc_page: s.page,
            second_section: s.title,
            first_section: s.title,
            content: c.content,
          };
        }),
      });
    });
  }

  /* ---------- 图片：由 mock 直接生成 SVG，避免裂图 ---------- */
  function imageSvg(kind) {
    var b = '';
    switch (kind) {
      case 'connector':
        b += '<rect width="400" height="300" fill="#1a1f28"/>' +
             '<rect x="92" y="68" width="216" height="88" rx="8" fill="#3a4150"/>' +
             '<rect x="104" y="80" width="192" height="20" rx="4" fill="#2a303c"/>' +
             '<g transform="rotate(18 210 216)"><rect x="202" y="156" width="10" height="60" rx="2" fill="#ffb020"/></g>' +
             '<circle cx="210" cy="208" r="32" fill="none" stroke="#ff4d4f" stroke-width="4" stroke-dasharray="10 8"/>';
        break;
      case 'scratch':
        b += '<defs><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4a5361"/><stop offset="100%" stop-color="#272d37"/></linearGradient></defs>' +
             '<rect width="400" height="300" fill="url(#m)"/>' +
             '<g stroke="rgba(255,255,255,.06)"><line x1="0" y1="300" x2="60" y2="0"/><line x1="40" y1="300" x2="100" y2="0"/><line x1="80" y1="300" x2="140" y2="0"/></g>' +
             '<line x1="116" y1="232" x2="276" y2="80" stroke="rgba(255,255,255,.7)" stroke-width="3"/>' +
             '<circle cx="196" cy="156" r="52" fill="none" stroke="#ff4d4f" stroke-width="4" stroke-dasharray="10 8"/>';
        break;
      case 'contamination':
        b += '<rect width="400" height="300" fill="#1e262f"/><rect x="60" y="80" width="280" height="140" rx="6" fill="#2b3542"/>';
        for (var d = 0; d < 40; d += 1) {
          b += '<circle cx="' + (72 + (d * 37) % 256) + '" cy="' + (92 + (d * 23) % 116) + '" r="' + (2 + (d % 3)) + '" fill="rgba(220,230,240,.5)"/>';
        }
        b += '<circle cx="224" cy="148" r="44" fill="none" stroke="#ff4d4f" stroke-width="4" stroke-dasharray="10 8"/>';
        break;
      case 'dimension':
        b += '<rect width="400" height="300" fill="#1b2230"/><rect x="96" y="80" width="208" height="124" rx="6" fill="#38414f"/>' +
             '<rect x="172" y="80" width="52" height="40" fill="#1b2230"/>' +
             '<line x1="80" y1="236" x2="320" y2="236" stroke="#8f98a8" stroke-dasharray="8 6"/>' +
             '<text x="200" y="268" fill="#8f98a8" font-size="20" font-family="monospace" text-anchor="middle">+/- 0.05</text>' +
             '<circle cx="224" cy="100" r="40" fill="none" stroke="#ff4d4f" stroke-width="4" stroke-dasharray="10 8"/>';
        break;
      case 'crack':
        b += '<rect width="400" height="300" fill="#262d38"/><rect x="68" y="68" width="264" height="164" rx="8" fill="#333b48"/>' +
             '<polyline points="124,88 152,132 132,160 168,192 148,224 192,140 172,104 208,88" fill="none" stroke="#ff5a5a" stroke-width="4"/>' +
             '<circle cx="168" cy="156" r="60" fill="none" stroke="#ff4d4f" stroke-width="4" stroke-dasharray="10 8"/>';
        break;
      default: /* solder */
        b += '<rect width="400" height="300" fill="#0d1b16"/>';
        for (var g = 1; g < 8; g += 1) b += '<line x1="' + g * 50 + '" y1="0" x2="' + g * 50 + '" y2="300" stroke="rgba(95,211,243,.08)"/>';
        for (var g2 = 1; g2 < 6; g2 += 1) b += '<line x1="0" y1="' + g2 * 50 + '" x2="400" y2="' + g2 * 50 + '" stroke="rgba(95,211,243,.08)"/>';
        for (var r0 = 0; r0 < 3; r0 += 1) {
          for (var c0 = 0; c0 < 5; c0 += 1) {
            b += '<rect x="' + (48 + c0 * 68) + '" y="' + (60 + r0 * 68) + '" width="36" height="24" rx="2" fill="#c9a227"/>';
          }
        }
        b += '<circle cx="218" cy="128" r="14" fill="#1a2a20"/><circle cx="218" cy="128" r="7" fill="#4a5a52"/>' +
             '<circle cx="218" cy="128" r="30" fill="none" stroke="#ff4d4f" stroke-width="4" stroke-dasharray="10 8"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' + b + '</svg>';
  }

  function svgResponse(kind) {
    return new Response(imageSvg(kind), {
      status: 200,
      headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'no-store' },
    });
  }

  /* ---------- 自造 PDF（ASCII，PDF.js 可直接渲染） ---------- */
  function pdfResponse() {
    var NL = String.fromCharCode(10);
    var lines = [
      '0.12 0.22 0.42 rg 0 742 595 100 re f',
      '1 1 1 rg',
      'BT /F1 22 Tf 40 800 Td (SAMPLE 8D QUALITY REPORT) Tj ET',
      'BT /F1 11 Tf 40 775 Td (Demo data only - no client information) Tj ET',
      '0 0 0 rg',
      '0.85 0.89 0.95 rg 40 300 515 12 re f',
      '0 0 0 rg',
      'BT /F1 20 Tf 60 780 Td (Sample 8D Quality Report) Tj ET',
      'BT /F1 12 Tf 60 740 Td (Document : Sample Product A - Solder Joint Defect) Tj ET',
      'BT /F1 12 Tf 60 718 Td (Batch    : Batch A / Batch B) Tj ET',
      'BT /F1 12 Tf 60 696 Td (Page 12  : D4 Root Cause Analysis) Tj ET',
      '',
      'BT /F1 14 Tf 60 650 Td (D2 Problem Description) Tj ET',
      'BT /F1 11 Tf 60 628 Td (Intermittent communication failure in final assembly test.) Tj ET',
      'BT /F1 11 Tf 60 610 Td (Defect rate 1.8 percent, two batches affected.) Tj ET',
      '',
      'BT /F1 14 Tf 60 570 Td (D4 Root Cause) Tj ET',
      'BT /F1 11 Tf 60 548 Td (Reflow peak temperature 231 C, below the 235-245 C window.) Tj ET',
      'BT /F1 11 Tf 60 530 Td (Connector pin coplanarity was also out of tolerance.) Tj ET',
      '',
      'BT /F1 14 Tf 60 490 Td (D5 Permanent Action) Tj ET',
      'BT /F1 11 Tf 60 468 Td (1. Recalibrate the reflow zones and add a monthly check.) Tj ET',
      'BT /F1 11 Tf 60 450 Td (2. Adjust the stencil aperture in the next revision.) Tj ET',
      'BT /F1 11 Tf 60 432 Td (3. Add a coplanarity sampling item to incoming inspection.) Tj ET',
      '',
      'BT /F1 14 Tf 60 392 Td (D6 Verification) Tj ET',
      'BT /F1 11 Tf 60 370 Td (Three consecutive batches showed zero solder defects.) Tj ET',
    ];
    var content = lines.join(NL);
    var objects = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
      '<< /Length ' + content.length + ' >>' + NL + 'stream' + NL + content + NL + 'endstream',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    ];
    var out = '%PDF-1.4' + NL;
    var offsets = [];
    for (var i = 0; i < objects.length; i += 1) {
      offsets.push(out.length);
      out += (i + 1) + ' 0 obj' + NL + objects[i] + NL + 'endobj' + NL;
    }
    var xref = out.length;
    out += 'xref' + NL + '0 ' + (objects.length + 1) + NL + '0000000000 65535 f ' + NL;
    offsets.forEach(function (o) {
      out += ('0000000000' + o).slice(-10) + ' 00000 n ' + NL;
    });
    out += 'trailer' + NL + '<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>' + NL + 'startxref' + NL + xref + NL + '%%EOF';
    return new Response(new Blob([out], { type: 'application/pdf' }), {
      status: 200,
      headers: { 'Content-Type': 'application/pdf' },
    });
  }

  /* ------------------------------------------------ 路由 ------------------------------------------------ */

  var handler = function (path, method, url, init) {
    var q = url.searchParams;
    var body = {};
    try { body = init && init.body ? JSON.parse(init.body) : {}; } catch (e) { body = {}; }

    /* --- 健康检查 / 系统信息 --- */
    if (path === '/system/health') {
      return ok({
        llm: { status: 'ok', message: '已连接' },
        neo4j: { status: 'ok', message: '已连接' },
        mineru: { status: 'ok', message: '已连接' },
        qdrant: { status: 'ok', message: '已连接' },
      });
    }
    if (path === '/health') return ok({ status: 'ok' });
    if (path === '/system/debug-mode') return ok({ developer_mode: false, warning: '' });
    if (path === '/system/info') {
      return ok({
        version: '1.0.0-demo',
        env: 'demo',
        started_at: '2026-08-14 08:00',
        total_documents: DOCS.length,
        archived_documents: DOCS.filter(function (d) { return d.status === 'chunked'; }).length,
        chunked_documents: 1,
        parsed_documents: 4,
        total_chunks: 111,
        text_chunks: 86,
        image_chunks: 15,
        table_chunks: 10,
        doc_types: [
          { name: '8D报告', value: 2 },
          { name: '客诉分析报告', value: 1 },
          { name: '点检记录', value: 1 },
        ],
        recent_docs: DOCS.map(function (d) {
          return {
            id: d.doc_id,
            doc_id: d.doc_id,
            title: d.doc_name,
            doc_name: d.doc_name,
            uploader: '演示用户',
            created_at: d.created_at,
            status: d.status,
          };
        }),
      });
    }
    if (path === '/system/storage-anomaly') return ok({ total: 0, counts: {}, recent: [] });

    /* --- 认证 --- */
    if (path === '/auth/login') return ok({ token: 'demo-token', user: USER });
    if (path === '/auth/profile') return ok(USER);
    if (path === '/auth/change-password' || path === '/system/users/me/password') return ok(null);

    /* --- 任务 --- */
    if (path === '/tasks') return list([]);

    /* --- 文档 --- */
    if (path === '/documents/types') return list(['8D报告', '客诉分析报告', '点检记录']);
    if (path === '/documents' && method === 'GET') return page(DOCS);
    if (path === '/documents/upload') return ok({ doc_id: 'd' + (DOCS.length + 1), status: 'parsing' });
    var docMatch = path.match(/^\/documents\/([^/]+)(\/.*)?$/);
    if (docMatch) {
      var doc = DOCS.filter(function (d) { return d.doc_id === docMatch[1]; })[0] || DOCS[0];
      var sub = docMatch[2] || '';
      if (sub === '/chunks') {
        // 审核页使用 chunk_content / doc_page / 一二级章节 / caption 字段
        var reviewItems = SEARCH_POOL.filter(function (c) { return c.doc_id === doc.doc_id; }).map(function (c, idx) {
          return {
            chunk_id: c.chunk_id,
            doc_id: c.doc_id,
            chunk_type: c.chunk_type,
            chunk_content: c.content,
            doc_page: idx,
            first_section: c.doc_type === '8D报告' ? 'D2-problem-description' : '',
            second_section: c.chunk_type === 'IMAGE' ? '图示' : '问题描述',
            caption: c.chunk_type === 'IMAGE' ? '连接器焊点虚焊特写' : '',
            image_path: c.chunk_type === 'IMAGE' ? c.content : '',
            tags: c.tags,
            is_hidden: false,
          };
        });
        return page(reviewItems);
      }
      if (sub === '/knowledge-graph') {
        var did = doc.doc_id;
        var nodes = [
          { id: did + '-n1', label: doc.doc_name.slice(0, 18), type: '文档', first_section: 'D1', attributes: { 类型: doc.doc_type } },
          { id: did + '-n2', label: '示例客户', type: '实体', attributes: { 实体类: '客户' } },
          { id: did + '-n3', label: '焊点脱焊', type: '失效类型', first_section: 'D2', attributes: { 失效模式: '脱焊' } },
          { id: did + '-n4', label: '回流焊峰值温度偏低', type: '根本原因', first_section: 'D4', attributes: { 实测: '231C', 要求: '235-245C' } },
          { id: did + '-n5', label: '连接器共面度超差', type: '根本原因', first_section: 'D4', attributes: { 超差比例: '4/20' } },
          { id: did + '-n6', label: '炉温区重新校准', type: '对策', first_section: 'D5', attributes: { 频次: '月度点检' } },
          { id: did + '-n7', label: '来料共面度抽检', type: '对策', first_section: 'D5', attributes: { 比例: '5%' } },
          { id: did + '-n8', label: '不良率 1.8%', type: '指标', first_section: 'D2', attributes: { 批次: '批次 A / 批次 B' } },
        ];
        var links = [
          { source: did + '-n2', target: did + '-n1', relation: '投诉' },
          { source: did + '-n1', target: did + '-n3', relation: '发生' },
          { source: did + '-n4', target: did + '-n3', relation: '导致' },
          { source: did + '-n5', target: did + '-n3', relation: '导致' },
          { source: did + '-n6', target: did + '-n4', relation: '对策' },
          { source: did + '-n7', target: did + '-n5', relation: '对策' },
          { source: did + '-n3', target: did + '-n8', relation: '影响' },
        ];
        return ok({ nodes: nodes, links: links });
      }
      if (sub === '/cache-file') return pdfResponse();
      if (sub === '/cache-file') return pdfResponse();
      if (sub === '/status') return ok({ status: doc.status, progress: 100 });
      if (sub === '/parse-logs' || sub === '/error-log') return list([]);
      if (sub === '/extract-entities-status') return ok({ running: false, done: doc.entities_extracted });
      if (!sub) return ok(doc);
      return ok(null);
    }

    /* --- 知识库检索 --- */
    if (path === '/knowledge/stats') {
      return ok({ documents: DOCS.length, chunks: 111, images: 24, entities: 86, relations: 132 });
    }
    if (path === '/knowledge/search') {
      var bq = (body && body.query) || q.get('q') || q.get('query') || '';
      var btype = (body && body.search_type) || q.get('type');
      var bf = (body && body.filters) || {};
      return list(searchResults(bq, btype, bf.highlights));
    }
    if (path === '/image' || path === '/image/cache') {
      return svgResponse(q.get('path') || q.get('img_path') || 'solder');
    }
    if (path === '/knowledge/image-search') return list(imageResults(0));
    if (path === '/knowledge/text-image-search') return list(imageResults(1));

    /* --- AI --- */
    if (path === '/ai/conversations' && method === 'GET') return list(conversations);
    if (path === '/ai/conversations' && method === 'POST') {
      var cv = { id: 'cv' + (conversations.length + 1), title: body.title || '新对话', created_at: '2026-08-14 12:00', updated_at: '2026-08-14 12:00' };
      conversations.unshift(cv);
      return ok(cv);
    }
    var cvMatch = path.match(/^\/ai\/conversations\/([^/]+)(\/messages)?$/);
    if (cvMatch) {
      if (method === 'DELETE') {
        conversations = conversations.filter(function (c) { return c.id !== cvMatch[1]; });
        return ok(null);
      }
      if (cvMatch[2] === '/messages') return list(messages[cvMatch[1]] || []);
      return ok(conversations.filter(function (c) { return c.id === cvMatch[1]; })[0] || conversations[0]);
    }
    if (path === '/ai/chat/stream') {
      // 与真实后端一样：把这一轮问答落库，否则前端流式结束后重新拉取列表会把消息清空
      var cid = body.conversation_id || body.conversationId;
      var qtext = body.query || body.question || body.message || '';
      var ans = answerFor(qtext);
      if (cid) {
        if (!messages[cid]) messages[cid] = [];
        messages[cid].push({
          id: 'u' + Date.now(),
          role: 'user',
          content: qtext,
          created_at: new Date().toISOString(),
        });
        messages[cid].push({
          id: 'a' + Date.now(),
          role: 'assistant',
          content: ans,
          reasoning: '先检索与问题相关的历史报告，再比对工艺参数与来料记录。',
          sources: sourcesFor(0),
          created_at: new Date().toISOString(),
        });
        var cv = conversations.filter(function (x) { return x.id === cid; })[0];
        if (cv && cv.title === '新对话') cv.title = qtext.slice(0, 18);
      }
      return chatStream(qtext);
    }
    if (path === '/ai/chat') return ok({ content: answerFor(body.question || ''), sources: sourcesFor(0) });
    if (path === '/ai/chat-records') {
      return page([
        { id: 1, conversation_id: 'cv1', user_id: 1, username: 'demo', real_name: '演示用户', userName: '演示用户', role: 'user', question: '虚焊的常见根本原因有哪些？', answer: '常见原因包括回流焊峰值温度偏低、连接器引脚共面度超差、焊膏活性不足以及钢网开孔尺寸不合适。', created_at: '2026-08-14 10:31:02' },
        { id: 2, conversation_id: 'cv1', user_id: 1, username: 'demo', real_name: '演示用户', userName: '演示用户', role: 'assistant', question: '炉温曲线应该怎么调整？', answer: '建议将峰值温度控制在 235–245℃，液相以上时间 60–90s，并对二号温区做重新校准后复测。', created_at: '2026-08-14 10:32:40' },
        { id: 3, conversation_id: 'cv2', user_id: 2, username: 'qa01', real_name: '质量工程师', userName: '质量工程师', role: 'user', question: '批次 A 和批次 B 的不良率差多少？', answer: '批次 A 不良率 1.83%，批次 B 为 1.75%，差异在抽样波动范围内。', created_at: '2026-08-13 15:02:11' },
      ]);
    }
    if (path === '/ai/recommend-actions' || path === '/ai/root-cause') return list([]);

    /* --- 报告 --- */
    if (path === '/system/report-classes') return list(REPORT_CLASSES);
    var clsMatch = path.match(/^\/system\/report-classes\/([^/]+)\/(sections|generation-fields)$/);
    if (clsMatch) return list(clsMatch[2] === 'sections' ? SECTIONS : GEN_FIELDS);
    if (path.indexOf('/system/sections/entity-classes') === 0) return list(['焊接缺陷', '来料问题', '设备异常']);
    if (path.indexOf('/system/sections/highlights') === 0) {
      return list([
        { id: 'h1', title: 'D2 问题描述' },
        { id: 'h2', title: 'D3 临时对策' },
        { id: 'h3', title: 'D4 根本原因' },
        { id: 'h4', title: 'D5 永久对策' },
        { id: 'h5', title: 'D6 实施验证' },
        { id: 'h6', title: 'D7 预防再发' },
      ]);
    }
    if (path === '/report-templates') {
      return list([
        { id: 't1', name: '8D 标准模板', report_class_id: 'c1', is_active: true, slide_count: 4, file_name: 'template_8d.pptx' },
      ]);
    }
    if (/^\/report-templates\/[^/]+\/file$/.test(path)) return pdfResponse();
    if (path === '/report-drafts' && method === 'GET') {
      var cls = q.get('report_class_id') || q.get('class_id');
      var rows = drafts.filter(function (d) { return !cls || d.report_class_id === cls; });
      rows.forEach(progressOf);
      return list(rows);
    }
    if (path === '/report-drafts' && method === 'POST') {
      var nd = makeDraft(
        'r' + (drafts.length + 1),
        body.title || '新建报告',
        'generating',
        '演示用户',
        '2026-08-14 12:30',
        0
      );
      nd.report_class_id = body.report_class_id || 'c1';
      nd.basic_info = body.basic_info || body.fields || {};
      drafts.unshift(nd);
      return ok({ id: nd.id, draft: nd });
    }
    var dMatch = path.match(/^\/report-drafts\/([^/]+)(\/.*)?$/);
    if (dMatch) {
      var dr = drafts.filter(function (d) { return d.id === dMatch[1]; })[0] || drafts[0];
      var dsub = dMatch[2] || '';
      if (dsub === '/summary') return ok({ summary: DRAFT_SUMMARY });
      if (dsub === '/generate') {
        dr.status = 'ready';
        dr.progress = 100;
        return ok({ ok: true, id: dr.id });
      }
      if (dsub === '/generation-log') return list([]);
      if (dsub === '/generation-explanation') return ok({ explanation: '' });
      if (dsub === '/similar-docs') return list([]);
      if (dsub === '/image-candidates') return list([]);
      if (dsub === '/enterprise-resources') return list([]);
      if (dsub === '/pptist-json') return ok(pptistDoc(dr));
      if (method === 'DELETE') {
        drafts = drafts.filter(function (d) { return d.id !== dMatch[1]; });
        return ok(null);
      }
      if (method === 'PUT') { Object.assign(dr, body); return ok(dr); }
      progressOf(dr);
      return ok(dr);
    }

    /* --- 系统管理 --- */
    if (path === '/system/users') return list([USER, { id: 2, username: 'qa01', real_name: '质量工程师', is_super_admin: false, status: 'active', department_name: '质量部', role_name: '质量工程师' }]);
    if (path === '/system/roles') return list([{ id: 1, name: '系统管理员', description: '全部权限', permission_count: PERMS.length }, { id: 2, name: '质量工程师', description: '检索与报告', permission_count: 6 }]);
    if (path === '/system/permissions') return list(PERMS.map(function (p, i) { return { id: i + 1, code: p, name: p }; }));
    if (path === '/system/departments') return list([{ id: 1, name: '质量部', parent_id: null }, { id: 2, name: '工艺部', parent_id: null }]);
    if (path === '/system/logs') return list([
      { id: 1, user_id: 1, username: 'demo', real_name: '演示用户', action: 'login', target_type: '', target_id: '', detail: '登录系统', created_at: '2026-08-14 09:12:03' },
      { id: 2, user_id: 1, username: 'demo', real_name: '演示用户', action: 'upload', target_type: 'document', target_id: 'd1', detail: '上传文档：示例机型 焊点虚焊 8D报告', created_at: '2026-08-14 10:22:41' },
      { id: 3, user_id: 1, username: 'demo', real_name: '演示用户', action: 'search', target_type: '', target_id: '', detail: '知识库检索：虚焊', created_at: '2026-08-14 10:31:18' },
      { id: 4, user_id: 1, username: 'demo', real_name: '演示用户', action: 'generate', target_type: 'report_draft', target_id: 'r1', detail: '生成 8D 报告：示例机型 焊点虚焊 8D报告', created_at: '2026-08-14 11:02:37' },
      { id: 5, user_id: 2, username: 'qa01', real_name: '质量工程师', action: 'delete', target_type: 'conversation', target_id: 'cv3', detail: '删除历史对话', created_at: '2026-08-13 16:45:09' },
    ]);
    if (path === '/system/doc-chat-records') {
      return page([
        { id: 1, doc_id: 'd1', doc_name: '示例机型 焊点虚焊 8D报告', user_id: 1, username: 'demo', real_name: '演示用户', question: '这份报告的 D4 根本原因是什么？', answer: '回流焊峰值温度实测 231℃，低于 235–245℃ 工艺窗口，叠加连接器引脚共面度超差，冷却阶段形成微裂纹。', created_at: '2026-08-14 10:40:12' },
        { id: 2, doc_id: 'd1', doc_name: '示例机型 焊点虚焊 8D报告', user_id: 1, username: 'demo', real_name: '演示用户', question: 'D5 有哪些永久对策？', answer: '回流炉温区重新校准并纳入月度点检；下轮钢网开版调整开孔尺寸；连接器来料增加共面度抽检项。', created_at: '2026-08-14 10:41:55' },
        { id: 3, doc_id: 'd3', doc_name: '回流焊温区偏移导致虚焊 客诉分析', user_id: 2, username: 'qa01', real_name: '质量工程师', question: '临时对策包含哪些内容？', answer: '更换加热棒并重新校准炉温曲线；在制品增加 100% 外观复检；库存批次抽样推拉力测试提高到 5%。', created_at: '2026-08-13 16:20:30' },
      ]);
    }
    if (path === '/system/dictionaries') return list([]);
    if (path === '/system/settings') return list([
      { id: 'mineru_api_url', group: 'mineru', key: 'api_url', label: 'MinerU API 地址', value: 'http://mineru.local:8080/api/v1/extract', type: 'text', description: '文档解析服务接口地址', updated_at: '2026-08-01', editable: true },
      { id: 'mineru_timeout', group: 'mineru', key: 'timeout', label: '解析超时时间(秒)', value: '300', type: 'number', description: '单文档解析最大等待时间', updated_at: '2026-08-01', editable: true },
      { id: 'vlm_api_url', group: 'mineru_vlm', key: 'api_url', label: 'MinerU-VLM 地址', value: 'http://mineru-vlm.local:8000/v1', type: 'text', description: '增强解析服务地址', updated_at: '2026-08-01', editable: true },
      { id: 'qdrant_url', group: 'qdrant', key: 'url', label: 'Qdrant 服务地址', value: 'http://qdrant.local:6333', type: 'text', description: '向量数据库连接地址', updated_at: '2026-08-01', editable: true },
      { id: 'qdrant_collection', group: 'qdrant', key: 'collection', label: '默认 Collection', value: 'knowledge_base', type: 'text', description: '向量存储默认集合名称', updated_at: '2026-08-01', editable: true },
      { id: 'ai_provider', group: 'ai_provider', key: 'provider', label: 'AI 提供商', value: 'openai', type: 'select', options: ['openai', 'azure', 'qwen', 'zhipu', 'custom'], description: '大模型服务提供商', updated_at: '2026-08-01', editable: true },
      { id: 'ai_api_key', group: 'ai_provider', key: 'api_key', label: 'API Key', value: '已配置', type: 'password', description: '大模型 API 密钥', updated_at: '2026-08-01', editable: true, sensitive: true },
      { id: 'ai_model', group: 'ai_provider', key: 'model', label: '模型名称', value: 'gpt-4o', type: 'text', description: '默认使用的模型 ID', updated_at: '2026-08-01', editable: true },
      { id: 'neo4j_url', group: 'neo4j', key: 'uri', label: 'Neo4j 地址', value: 'bolt://neo4j.local:7687', type: 'text', description: '图数据库连接地址', updated_at: '2026-08-01', editable: true },
      { id: 'rag_top_k', group: 'rag', key: 'top_k', label: '检索返回条数', value: '8', type: 'integer', description: '向量检索默认返回的 chunk 数', updated_at: '2026-08-01', editable: true },
      { id: 'server_port', group: 'server', key: 'port', label: '服务端口', value: '5000', type: 'number', description: '后端服务监听端口', updated_at: '2026-08-01', editable: false },
    ]);
    if (path === '/system/settings/env-content') return ok({ content: '# demo env\nFLASK_PORT=5000\n' });
    if (path === '/dev-logs/' || path.indexOf('/dev-logs/') === 0) return list([]);

    /* --- 兜底：任何未覆盖的接口都返回空数组，避免页面报错 --- */
    if (method === 'GET') return list([]);
    return ok(null);
  };

  function pptistDoc(d) {
    var seq = 0;
    function tid() { seq += 1; return 'el' + d.id + seq; }

    function txt(left, top, width, height, html, size, bold, color) {
      return {
        id: tid(),
        top: top, left: left, width: width, height: height, rotate: 0,
        type: 'text',
        content: '<p style="text-align: left;"><span style="color: ' + color + ';font-size: ' + size + 'px;font-family: 微软雅黑;' +
          (bold ? 'font-weight: bold;' : '') + '">' + html + '</span></p>',
        outline: { color: '#000000', style: 'solid', width: 0 },
        fill: '',
        vertical: false,
        lineHeight: 1,
        defaultColor: 'rgb(51, 51, 51)',
        defaultFontName: '',
      };
    }

    var slides = [
      {
        id: 'slide-' + d.id + '-1',
        remark: '',
        background: { type: 'solid', color: '#1D3F8F' },
        elements: [
          txt(80, 200, 840, 70, '示例机型 焊点虚焊 8D 报告', 40, true, '#FFFFFF'),
          txt(80, 280, 840, 36, 'Sample Product A - Solder Joint Defect', 18, false, '#BFD4FF'),
          txt(80, 440, 840, 28, '演示数据 · 不含任何客户信息', 14, false, '#8FA9E0'),
        ],
      },
      {
        id: 'slide-' + d.id + '-2',
        remark: '',
        background: { type: 'solid', color: '#FFFFFF' },
        elements: [
          txt(60, 48, 880, 44, 'D2 问题描述', 28, true, '#1D3F8F'),
          txt(60, 110, 880, 60, '8 月第 2 周整机测试出现间歇性通讯中断，定位到连接器附近焊点虚焊。', 16, false, '#333333'),
          txt(60, 172, 880, 60, '不良率 1.8%，涉及批次 A 与批次 B；不良集中在连接器四角。', 16, false, '#333333'),
          txt(60, 250, 880, 60, '外观复检可稳定识别，推拉力测试值偏低。', 16, false, '#333333'),
        ],
      },
      {
        id: 'slide-' + d.id + '-3',
        remark: '',
        background: { type: 'solid', color: '#FFFFFF' },
        elements: [
          txt(60, 48, 880, 44, 'D4 根本原因', 28, true, '#1D3F8F'),
          txt(60, 110, 880, 44, '1. 回流焊峰值温度偏低：实测 231℃，工艺窗口 235–245℃', 16, false, '#333333'),
          txt(60, 160, 880, 44, '2. 连接器引脚共面度超差：抽检 20 件中 4 件超标', 16, false, '#333333'),
          txt(60, 210, 880, 44, '3. 冷却阶段引脚被拉离焊盘，形成微裂纹', 16, false, '#333333'),
          txt(60, 300, 880, 44, '两项因素叠加，导致焊点未完全润湿。', 16, true, '#B45309'),
        ],
      },
      {
        id: 'slide-' + d.id + '-4',
        remark: '',
        background: { type: 'solid', color: '#FFFFFF' },
        elements: [
          txt(60, 48, 880, 44, 'D5 永久对策', 28, true, '#1D3F8F'),
          txt(60, 110, 880, 44, '1. 回流炉温区重新校准，纳入月度点检', 16, false, '#333333'),
          txt(60, 160, 880, 44, '2. 下轮钢网开版调整开孔尺寸', 16, false, '#333333'),
          txt(60, 210, 880, 44, '3. 连接器来料增加共面度抽检项', 16, false, '#333333'),
          txt(60, 300, 880, 44, '连续跟踪 3 个批次，虚焊不良率降至 0。', 16, true, '#15803D'),
        ],
      },
    ];

    return {
      title: d.title || '示例 8D 报告',
      width: 1000,
      height: 562.5,
      theme: {
        shadow: { h: 3, v: 3, blur: 2, color: '#808080' },
        outline: { color: '#525252', style: 'solid', width: 2 },
        fontName: '',
        fontColor: 'rgb(51, 51, 51)',
        backgroundColor: '#FFFFFF',
        themeColors: ['#1D3F8F', '#3B82F6', '#B45309', '#15803D', '#333333', '#8FA9E0'],
      },
      slides: slides,
      export_meta: {},
      json_format: 'pptist',
      report_fill: {},
    };
  }

  function draftRow(d) {
    return {
      id: d.id,
      title: d.title,
      created_at: d.created_at,
      updated_at: d.updated_at,
      author: d.author,
      status: d.status,
      report_class_id: d.report_class_id,
      pipeline: d.pipeline,
      raw: { status: d.status === 'ready' ? 'ready' : (d.status === 'failed' ? 'failed' : 'generating') },
      fields: d.fields || {},
    };
  }

  function imageResults(seed) {
    var off = seed * 2;
    return IMAGE_POOL.map(function (im, i) {
      var k = (i + off) % IMAGE_POOL.length;
      var x = IMAGE_POOL[k];
      return {
        chunk_id: 'img-' + k,
        doc_id: x.doc.doc_id,
        doc_title: x.doc.doc_name,
        doc_type: x.doc.doc_type,
        type: 'image',
        chunk_type: 'IMAGE',
        content: x.key,
        img_path: x.key,
        page_idx: x.page,
        score: Math.max(60, 95 - i * 6),
        tags: [x.caption],
        date: x.doc.created_at.slice(0, 10),
      };
    });
  }

  function answerFor(q) {
    return [
      '客户投诉涉及焊点脱焊失效，从知识库中可归纳为以下几条线索。',
      '',
      '**关联失效类型**：该现象直接对应并涉及「焊点脱焊」这一失效类型 [Ref-Graph-R1]。',
      '',
      '**参数排查结论**：在针对类似问题的排查中（如 示例产品 B 引脚变形案例），曾对「二焊点 Bond 参数设定错误」进行了分析，结论为「不可能」[Ref-2]。这表明在特定案例中，脱焊并非由 Bond 参数设定错误直接导致，需排查其他因素（如耗材、设备状态或操作规范）。',
      '',
      '### 潜在原因与预防方向',
      '',
      '**流程优化**：更新了《压焊焊线更换作业指导书》（SOP-DEMO-06），规定在更换焊线或耗材后，必须先在铝板上进行切线操作，然后再进行打线 [Ref-Graph-R3]。此举在防止因耗材更换不当导致的焊接异常。',
      '',
      '**规范升级**：在 示例产品特殊管控规范（SPEC-DEMO-04）中增加了针对「压焊长线尾」的管控措施 [Ref-Graph-R4]。',
      '',
      '**模拟验证方向**：在根因分析（D4）阶段，曾将「钢网背面污染」列为模拟验证的可能原因之一 [Ref-Graph-E1]。',
      '',
      '### 总结',
      '',
      '目前资料确认了示例客户在芯片打线异常场景下存在明确的焊点脱焊事实。排查排除了 Bond 参数设定的直接错误，并指向了耗材更换流程、长线尾管控以及钢网污染等潜在风险点作为预防和改进方向。',
      '',
      '### References',
      '',
      '[Ref-Graph-R1] 示例客户 -> 投诉 -> 焊点脱焊',
      '',
      '[Ref-Graph-R2] 示例客户 -> 投诉 -> 铝线脱焊',
      '',
      '[Ref-1] 示例产品 A 焊点脱焊 8D报告',
      '',
      '[Ref-2] 示例产品 B 引脚变形分析.pdf',
      '',
      '[Ref-3] 示例产品 C 打线异常 8D报告.pdf',
    ].join('\n');
  }

  function chatStream(q) {
    var answer = answerFor(q);
    var events = [
      { event: 'retrieval', data: { query: q, hl_keywords: ['虚焊', '回流焊'], ll_keywords: ['峰值温度', '共面度'] } },
      { event: 'thinking', data: '先检索与问题相关的历史报告，再比对工艺参数与来料记录。' },
      { event: 'sources', data: sourcesFor(0) },
    ];
    answer.split('').forEach(function (ch) {
      events.push({ event: 'token', data: ch, _delay: 12 });
    });
    return sse(events);
  }

  /* ------------------------------------------------ 拦截 ------------------------------------------------ */

  var origFetch = window.fetch ? window.fetch.bind(window) : null;

  window.fetch = function (input, init) {
    var urlStr = typeof input === 'string' ? input : (input && input.url) || '';
    var url;
    try { url = new URL(urlStr, window.location.href); } catch (e) { url = null; }

    if (!url) return origFetch ? origFetch(input, init) : Promise.reject(new Error('no fetch'));

    var p0 = url.pathname;
    if (p0.indexOf('/uploads/') === 0 || p0.indexOf('/storage/') === 0) {
      if (/\.(png|jpe?g|webp|gif|bmp)$/i.test(p0)) return Promise.resolve(svgResponse('solder'));
      return Promise.resolve(pdfResponse());
    }

    if (p0.indexOf(API + '/') !== 0) {
      return origFetch ? origFetch(input, init) : Promise.reject(new Error('no fetch'));
    }

    var path = url.pathname.slice(API.length);
    var method = ((init && init.method) || 'GET').toUpperCase();

    try {
      return Promise.resolve(handler(path, method, url, init));
    } catch (err) {
      console.error('[mock] handler error for', path, err);
      return Promise.resolve(ok(null));
    }
  };

  /* 可选诊断：地址加 ?diag=1 时把脚本错误显示在页面上 */
  if (location.search.indexOf('diag=1') !== -1) {
    var box = document.createElement('pre');
    box.style.cssText = 'position:fixed;left:0;right:0;bottom:0;max-height:40vh;overflow:auto;background:#111;color:#0f0;font:11px monospace;padding:8px;z-index:99999;margin:0;white-space:pre-wrap';
    box.textContent = '[diag] ready\n';
    function log() {
      box.textContent += Array.prototype.join.call(arguments, ' ') + '\n';
      box.scrollTop = box.scrollHeight;
    }
    window.addEventListener('error', function (e) { log('ERROR:', e.message, '@', (e.filename || '') + ':' + e.lineno); });
    window.addEventListener('unhandledrejection', function (e) { log('REJECT:', (e.reason && (e.reason.stack || e.reason.message)) || e.reason); });
    var ce = console.error;
    console.error = function () { log('CONSOLE.ERROR:', Array.prototype.join.call(arguments, ' ')); ce.apply(console, arguments); };
    document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(box); });
  }
})();
