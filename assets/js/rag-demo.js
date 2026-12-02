/* ==========================================================================
   质量知识中枢 —— 纯前端演示
   所有数据均为写死的示例数据，不请求任何后端，也不包含任何真实业务信息。
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------ thumbnails --- */

  function rect(x, y, w, h, fill, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" ' + (extra || '') + '/>';
  }
  function circ(cx, cy, r, fill, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" ' + (extra || '') + '/>';
  }
  function ln(x1, y1, x2, y2, stroke, w, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + (w || 1) + '" ' + (extra || '') + '/>';
  }
  function marker(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#ff4d4f" stroke-width="2" stroke-dasharray="5 4"/>';
  }

  function thumb(kind) {
    var b = '';
    switch (kind) {
      case 'solder':
        b += rect(0, 0, 200, 150, '#0d1b16');
        for (var i = 1; i < 8; i += 1) b += ln(i * 25, 0, i * 25, 150, 'rgba(95,211,243,.06)', 1);
        for (var j = 1; j < 6; j += 1) b += ln(0, j * 25, 200, j * 25, 'rgba(95,211,243,.06)', 1);
        for (var r0 = 0; r0 < 3; r0 += 1) {
          for (var c0 = 0; c0 < 5; c0 += 1) {
            b += rect(24 + c0 * 34, 30 + r0 * 34, 18, 12, '#c9a227', 'rx="1"');
          }
        }
        b += circ(109, 64, 7, '#1a2a20');
        b += circ(109, 64, 3.4, '#4a5a52');
        b += marker(109, 64, 15);
        break;
      case 'connector':
        b += rect(0, 0, 200, 150, '#1a1f28');
        b += rect(46, 34, 108, 44, '#3a4150', 'rx="4"');
        b += rect(52, 40, 96, 10, '#2a303c', 'rx="2"');
        for (var p = 0; p < 8; p += 1) {
          b += rect(56 + p * 11, 78, 5, 30, '#8f98a8', 'rx="1"');
        }
        b += '<g transform="rotate(18 105 108)">' + rect(101, 78, 5, 30, '#ffb020', 'rx="1"') + '</g>';
        b += marker(105, 104, 16);
        break;
      case 'scratch':
        b += '<defs><linearGradient id="mt' + kind + '" x1="0" y1="0" x2="1" y2="1">' +
             '<stop offset="0%" stop-color="#4a5361"/><stop offset="100%" stop-color="#272d37"/></linearGradient></defs>';
        b += rect(0, 0, 200, 150, 'url(#mt' + kind + ')');
        for (var s = 0; s < 18; s += 1) {
          b += ln(s * 14 - 20, 150, s * 14 + 30, 0, 'rgba(255,255,255,.05)', 1);
        }
        b += ln(58, 116, 138, 40, 'rgba(255,255,255,.65)', 1.6);
        b += marker(98, 78, 26);
        break;
      case 'contamination':
        b += rect(0, 0, 200, 150, '#1e262f');
        b += rect(30, 40, 140, 70, '#2b3542', 'rx="3"');
        for (var d = 0; d < 26; d += 1) {
          var dx = 36 + (d * 37) % 128;
          var dy = 46 + (d * 23) % 58;
          b += circ(dx, dy, 1.4 + (d % 3) * 0.5, 'rgba(220,230,240,.5)');
        }
        b += marker(112, 74, 22);
        break;
      case 'dimension':
        b += rect(0, 0, 200, 150, '#1b2230');
        b += rect(48, 40, 104, 62, '#38414f', 'rx="3"');
        b += rect(86, 40, 26, 20, '#1b2230');
        b += ln(40, 118, 160, 118, '#8f98a8', 1, 'stroke-dasharray="4 3"');
        b += ln(40, 113, 40, 123, '#8f98a8', 1);
        b += ln(160, 113, 160, 123, '#8f98a8', 1);
        b += '<text x="100" y="134" fill="#8f98a8" font-size="9" font-family="monospace" text-anchor="middle">± 0.05</text>';
        b += marker(112, 50, 20);
        break;
      case 'crack':
        b += rect(0, 0, 200, 150, '#262d38');
        b += rect(34, 34, 132, 82, '#333b48', 'rx="4"');
        b += '<polyline points="62,44 76,66 66,80 84,96 74,112 96,70 86,52 104,44" fill="none" stroke="#ff5a5a" stroke-width="2"/>';
        b += marker(84, 78, 30);
        break;
      default:
        b += rect(0, 0, 200, 150, '#1b2230');
    }
    return '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">' + b + '</svg>';
  }

  /* ------------------------------------------------------------ mock data --- */

  var QA = [
    {
      q: '连接器虚焊通常有哪些根因？',
      a: '从知识库中 12 份同类报告看，连接器虚焊的原因集中在三个方向：\n\n1. 焊膏量不足或印刷偏移，焊盘与引脚之间没有形成足够的焊料。\n2. 回流曲线峰值温度偏低或预热时间不足，焊膏未完全熔融。\n3. 连接器本体受热变形，引脚在冷却阶段被拉离焊盘，形成微裂纹。\n\n其中 9 份报告都出现了「峰值温度低于 235℃」这一共同特征，建议优先核查温度曲线。',
      s: ['8D-2026-0312', '8D-2025-0198', '8D-2025-0141'],
    },
    {
      q: '上次类似问题用了什么临时对策？',
      a: '最近一次同类问题的临时对策有三条：\n\n1. 在制品增加 100% 外观复检，重点检查连接器四角焊点。\n2. 回流焊峰值温度上调 5℃，预热区时间延长 10 秒。\n3. 已入库批次抽样做推拉力测试，抽检比例由 2% 提高到 5%。\n\n永久对策是在下一轮钢网开版时调整开孔尺寸。',
      s: ['8D-2026-0312'],
    },
    {
      q: '怎么验证回流焊温度曲线是否异常？',
      a: '报告里给出的验证方式是三点法：\n\n1. 用炉温测试仪在板面选取三个位置（连接器附近、板中心、板边）实测曲线。\n2. 与工艺窗口对比，重点看峰值温度、液相以上时间和升温斜率。\n3. 连续测三块板，若峰值温度波动超过 ±5℃，判定为炉温不稳定。\n\n历史报告中有一份完整的实测数据表，可以直接作为对照基准。',
      s: ['8D-2025-0198'],
    },
    {
      q: '这类问题的复发率高吗？',
      a: '在已收录的报告里，同一位置附近的虚焊问题出现过 4 次，分布在 3 个不同批次。\n\n其中 2 次发生在更换焊膏供应商之后，1 次发生在回流炉保养周期延长之后。\n\n从时间分布看，问题与来料变更和设备保养节点高度相关，建议把这两类变更纳入统一的变更管理。',
      s: ['8D-2026-0312', '8D-2025-0141', '8D-2024-0087'],
    },
    {
      q: '帮我做一次根因分析',
      a: '基于历史案例，建议按下面的顺序排查：\n\n【人】作业手法是否统一，近期有无新员工顶岗。\n【机】回流炉温区是否偏移，保养是否超期。\n【料】焊膏批次与回温时间是否合规，连接器来料是否变形。\n【法】钢网开孔、印刷参数、贴装压力是否发生过变更。\n【环】车间温湿度是否在控制范围内。\n\n建议的优先顺序是：温度曲线 → 焊膏批次 → 连接器来料尺寸。这三项在历史案例中的命中率最高。',
      s: ['8D-2026-0312', '8D-2025-0198', '8D-2025-0141'],
    },
    {
      q: '有没有和供应商来料相关的记录？',
      a: '有 3 份报告涉及供应商来料问题，集中在连接器引脚共面度超差。\n\n其中一份记录了来料抽检 20 件、4 件平面度超标的完整数据，并要求供应商提交改善报告。\n\n另外两份提到同一供应商的包装方式导致引脚在运输途中受压变形，后续改为分格托盘后问题减少。',
      s: ['8D-2025-0198', '8D-2024-0087'],
    },
  ];

  var T2I = [
    {
      q: '焊点虚焊',
      r: [
        { k: 'solder', t: '连接器焊点虚焊特写', m: '8D-2026-0312 · D3', s: '0.94' },
        { k: 'connector', t: '引脚未完全润湿', m: '8D-2025-0198 · D4', s: '0.89' },
        { k: 'crack', t: '焊点冷却微裂纹', m: '8D-2025-0141 · D4', s: '0.83' },
      ],
    },
    {
      q: '连接器变形',
      r: [
        { k: 'connector', t: '引脚弯曲变形', m: '8D-2025-0198 · D2', s: '0.92' },
        { k: 'dimension', t: '共面度超差', m: '8D-2024-0087 · D2', s: '0.86' },
      ],
    },
    {
      q: '表面划痕',
      r: [
        { k: 'scratch', t: '外壳表面划痕', m: '8D-2025-0141 · D2', s: '0.91' },
        { k: 'scratch', t: '镀层擦伤', m: '8D-2024-0087 · D2', s: '0.78' },
      ],
    },
    {
      q: '异物污染',
      r: [
        { k: 'contamination', t: '焊盘表面异物', m: '8D-2026-0312 · D2', s: '0.90' },
        { k: 'contamination', t: '助焊剂残留', m: '8D-2025-0198 · D3', s: '0.81' },
      ],
    },
  ];

  var I2I = [
    {
      k: 'solder',
      t: '焊点异常',
      r: [
        { k: 'solder', t: '连接器焊点虚焊', m: '8D-2026-0312 · D3', s: '0.95' },
        { k: 'crack', t: '焊点冷却微裂纹', m: '8D-2025-0141 · D4', s: '0.88' },
        { k: 'connector', t: '引脚未完全润湿', m: '8D-2025-0198 · D4', s: '0.82' },
      ],
    },
    {
      k: 'connector',
      t: '引脚变形',
      r: [
        { k: 'connector', t: '引脚弯曲变形', m: '8D-2025-0198 · D2', s: '0.93' },
        { k: 'dimension', t: '共面度超差', m: '8D-2024-0087 · D2', s: '0.85' },
      ],
    },
    {
      k: 'scratch',
      t: '表面划伤',
      r: [
        { k: 'scratch', t: '外壳表面划痕', m: '8D-2025-0141 · D2', s: '0.91' },
        { k: 'contamination', t: '表面残留异物', m: '8D-2026-0312 · D2', s: '0.77' },
      ],
    },
  ];

  var REPORT = {
    code: '8D-2026-0312',
    title: 'AX-2200 控制器连接器虚焊',
    sections: [
      { no: 'D1', name: '团队', body: '质量工程师、工艺工程师、设备工程师、供应商质量工程师共同参与。' },
      { no: 'D2', name: '问题描述', body: '8 月第 2 周，整机测试中出现间歇性通讯中断。定位到连接器 J2 附近焊点存在虚焊，不良率 1.8%，涉及两个批次。' },
      { no: 'D3', name: '临时对策', body: '在制品 100% 外观复检；回流峰值温度上调 5℃、预热延长 10 秒；库存批次抽样推拉力测试提高到 5%。' },
      { no: 'D4', name: '根本原因', body: '回流焊峰值温度偏低（实测 231℃，工艺要求 235–245℃），叠加连接器引脚共面度超差，冷却阶段引脚被拉离焊盘形成微裂纹。' },
      { no: 'D5', name: '永久对策', body: '回流炉温区重新校准并纳入月度点检；下轮钢网开版调整开孔尺寸；连接器来料增加共面度抽检项。' },
      { no: 'D6', name: '实施验证', body: '连续跟踪 3 个批次，虚焊不良率降至 0；炉温峰值波动收敛到 ±3℃ 以内。' },
      { no: 'D7', name: '预防再发', body: '把温度曲线与来料共面度纳入变更管理清单；更新作业指导书；新增新人上岗前的案例学习环节。' },
      { no: 'D8', name: '总结', body: '本次问题的关键不是单点失效，而是设备参数漂移与来料波动的叠加。后续将这两类变更纳入统一监控。' },
    ],
  };

  /* ------------------------------------------------------------------ chat --- */

  var chatLog = $('#chat-log');
  var chatInput = $('#chat-input');
  var chatSend = $('#chat-send');
  var chatSuggest = $('#chat-suggest');
  var busy = false;

  function scrollChat() { chatLog.scrollTop = chatLog.scrollHeight; }

  function addUser(text) {
    var wrap = document.createElement('div');
    wrap.className = 'msg user';
    wrap.innerHTML = '<div class="msg-ava">我</div><div class="bubble"></div>';
    wrap.querySelector('.bubble').textContent = text;
    chatLog.appendChild(wrap);
    scrollChat();
  }

  function addAi() {
    var wrap = document.createElement('div');
    wrap.className = 'msg ai';
    wrap.innerHTML = '<div class="msg-ava">AI</div><div class="bubble"><div class="answer" style="white-space:pre-wrap"></div></div>';
    chatLog.appendChild(wrap);
    scrollChat();
    return wrap;
  }

  function typeText(node, str, done) {
    var i = 0;
    var step = Math.max(1, Math.round(str.length / 110));
    var timer = setInterval(function () {
      i += step;
      node.textContent = str.slice(0, i);
      scrollChat();
      if (i >= str.length) {
        clearInterval(timer);
        node.textContent = str;
        if (done) done();
      }
    }, 16);
  }

  function addSources(bubble, list) {
    var box = document.createElement('div');
    box.className = 'sources';
    var html = '<div class="sources-title">依据</div>';
    list.forEach(function (id) {
      html += '<span class="src">' + id + '</span>';
    });
    box.innerHTML = html;
    bubble.appendChild(box);
    scrollChat();
  }

  function ask(question) {
    if (busy || !question) return;
    var entry = null;
    for (var i = 0; i < QA.length; i += 1) {
      if (QA[i].q === question) { entry = QA[i]; break; }
    }
    if (!entry) entry = QA[0];

    busy = true;
    chatSend.disabled = true;
    chatInput.value = '';

    addUser(question);
    var ai = addAi();
    var bubble = ai.querySelector('.bubble');
    var answer = ai.querySelector('.answer');

    setTimeout(function () {
      typeText(answer, entry.a, function () {
        addSources(bubble, entry.s);
        busy = false;
        chatSend.disabled = false;
        chatInput.focus();
      });
    }, 420);
  }

  QA.forEach(function (item) {
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = item.q;
    chip.addEventListener('click', function () {
      chatInput.value = item.q;
      chatInput.focus();
    });
    chatSuggest.appendChild(chip);
  });

  chatSend.addEventListener('click', function () { ask(chatInput.value.trim()); });
  chatInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); ask(chatInput.value.trim()); }
  });
  $('#chat-reset').addEventListener('click', function () {
    chatLog.innerHTML = '';
    busy = false;
    chatSend.disabled = false;
  });

  /* ------------------------------------------------------------ text search --- */

  var t2iInput = $('#t2i-input');
  var t2iResults = $('#t2i-results');

  function renderResults(host, rows) {
    host.innerHTML = '';
    rows.forEach(function (row) {
      var card = document.createElement('div');
      card.className = 'res-card';
      card.innerHTML =
        '<div class="thumb">' + thumb(row.k) + '</div>' +
        '<div class="res-meta">' +
          '<div class="res-name">' + row.t + '</div>' +
          '<div class="res-sub"><span>' + row.m + '</span><span class="res-score">' + row.s + '</span></div>' +
        '</div>';
      host.appendChild(card);
    });
  }

  function searchText(query) {
    var entry = null;
    for (var i = 0; i < T2I.length; i += 1) {
      if (T2I[i].q === query) { entry = T2I[i]; break; }
    }
    renderResults(t2iResults, (entry || T2I[0]).r);
  }

  T2I.forEach(function (item) {
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = item.q;
    chip.addEventListener('click', function () {
      t2iInput.value = item.q;
      t2iInput.focus();
    });
    $('#t2i-suggest').appendChild(chip);
  });

  $('#t2i-send').addEventListener('click', function () { searchText(t2iInput.value.trim()); });
  t2iInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); searchText(t2iInput.value.trim()); }
  });

  /* ----------------------------------------------------------- image search --- */

  var i2iPicker = $('#i2i-picker');
  var i2iResults = $('#i2i-results');

  I2I.forEach(function (item, idx) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pick' + (idx === 0 ? ' is-active' : '');
    btn.innerHTML = '<div class="thumb">' + thumb(item.k) + '</div><div class="pick-label">' + item.t + '</div>';
    btn.addEventListener('click', function () {
      $$('.pick', i2iPicker).forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      renderResults(i2iResults, item.r);
    });
    i2iPicker.appendChild(btn);
  });
  renderResults(i2iResults, I2I[0].r);

  /* ----------------------------------------------------------------- report --- */

  var outline = $('#rep-outline');
  var repBody = $('#rep-body');
  var repGenerate = $('#rep-generate');
  var repExport = $('#rep-export');
  var reportTimer = null;

  function buildOutline() {
    outline.innerHTML = '';
    REPORT.sections.forEach(function (s, i) {
      var li = document.createElement('li');
      li.dataset.idx = String(i);
      li.innerHTML = '<span class="no">' + s.no + '</span><span>' + s.name + '</span>';
      li.addEventListener('click', function () {
        var target = $('#rep-sec-' + i);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      outline.appendChild(li);
    });
  }

  function resetReport() {
    if (reportTimer) { clearInterval(reportTimer); reportTimer = null; }
    repBody.innerHTML = '';
    REPORT.sections.forEach(function (s, i) {
      var sec = document.createElement('section');
      sec.className = 'rep-section';
      sec.id = 'rep-sec-' + i;
      sec.innerHTML = '<h3><span class="no">' + s.no + '</span>' + s.name + '</h3><p class="rep-placeholder">—</p>';
      repBody.appendChild(sec);
    });
    $$('#rep-outline li').forEach(function (li) { li.classList.remove('is-done', 'is-active'); });
  }

  function generateReport() {
    resetReport();
    var i = 0;
    repGenerate.disabled = true;

    reportTimer = setInterval(function () {
      if (i >= REPORT.sections.length) {
        clearInterval(reportTimer);
        reportTimer = null;
        repGenerate.disabled = false;
        repExport.disabled = false;
        return;
      }
      var s = REPORT.sections[i];
      var sec = $('#rep-sec-' + i);
      var li = outline.children[i];
      if (sec) {
        sec.querySelector('.rep-placeholder').outerHTML = '<p>' + s.body + '</p>';
      }
      $$('#rep-outline li').forEach(function (n) { n.classList.remove('is-active'); });
      if (li) { li.classList.add('is-done', 'is-active'); }
      i += 1;
    }, 260);
  }

  buildOutline();
  resetReport();

  repGenerate.addEventListener('click', generateReport);
  repExport.disabled = true;
  repExport.addEventListener('click', function () {
    if (repExport.disabled) return;
    var label = repExport.textContent;
    repExport.textContent = '已导出';
    repExport.disabled = true;
    setTimeout(function () {
      repExport.textContent = label;
      repExport.disabled = false;
    }, 1600);
  });

  /* ---------------------------------------------------------------- switcher --- */

  $('#demo-nav').addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-view]');
    if (!btn) return;
    var view = btn.getAttribute('data-view');
    $$('#demo-nav button').forEach(function (b) {
      b.classList.toggle('is-active', b === btn);
    });
    $$('.demo-view').forEach(function (v) {
      v.classList.toggle('is-active', v.getAttribute('data-view') === view);
    });
  });
})();
