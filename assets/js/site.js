/* XILI-AI site - renders live org data into the hero badges and the team chart.
 *
 * Only member-level aggregates are rendered here: no repository names, no
 * repository counts and no language breakdown leave the data pipeline.
 */
(function () {
  'use strict';

  var DATA_URL = 'assets/stats/snapshot.json';

  var kfmt = function (n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
    return String(n);
  };

  var el = function (tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  /* ------------------------------------------------------------- badges --- */

  function renderBadges(data) {
    var box = document.getElementById('hero-badges');
    if (!box) return;
    var org = data.org || {};
    var members = (data.contributors || []).length;
    var since = org.createdAt ? new Date(org.createdAt).getFullYear() : '';

    var frag = document.createDocumentFragment();
    if (org.followers) frag.appendChild(el('span', 'xl-badge', '👥 ' + org.followers + ' 关注'));
    if (members) frag.appendChild(el('span', 'xl-badge', '⚡ ' + members + ' 名成员'));
    if (since) frag.appendChild(el('span', 'xl-badge', '📅 始于 ' + since));
    box.insertBefore(frag, box.firstChild);
  }

  /* -------------------------------------------------------- 3D bar chart --- */

  function renderChart(data) {
    var box = document.getElementById('contrib-chart');
    if (!box) return;
    var rows = (data.contributors || []).slice().sort(function (a, b) { return b.commits - a.commits; });
    if (!rows.length) { box.appendChild(el('p', 'xl-empty', '暂无成员数据')); return; }

    var max = Math.max.apply(null, rows.map(function (r) { return r.commits; }).concat([1]));
    var totalCommits = rows.reduce(function (s, r) { return s + r.commits; }, 0);

    var chart = el('div', 'xl-chart');
    var head = el('div', 'xl-chart-head');
    head.innerHTML =
      '<span class="xl-chart-title">COMMITS BY MEMBER</span>' +
      '<span class="xl-chart-sub">' + rows.length + ' 名成员 · ' + kfmt(totalCommits) + ' 次提交</span>';
    chart.appendChild(head);

    var scene = el('div', 'xl-chart-scene');
    scene.appendChild(el('div', 'xl-chart-floor'));
    rows.forEach(function (r) {
      var h = r.commits > 0 ? Math.max(7, Math.round((r.commits / max) * 100)) : 3;
      var bar = el('div', 'xl-bar' + (r.commits > 0 ? '' : ' xl-bar-zero'));
      bar.style.setProperty('--h', h + '%');
      bar.innerHTML =
        '<span class="xl-bar-value">' + kfmt(r.commits) + '</span>' +
        '<div class="xl-bar-front"></div>' +
        '<div class="xl-bar-cap"></div>' +
        '<div class="xl-bar-side"></div>';
      scene.appendChild(bar);
    });
    chart.appendChild(scene);

    var labels = el('div', 'xl-chart-labels');
    rows.forEach(function (r) {
      var label = el('div', 'xl-label');
      label.title = r.login + ' · ' + r.commits + ' commits';
      label.innerHTML =
        '<img class="xl-label-ava" src="' + esc(r.avatar) + '" alt="" loading="lazy" />' +
        '<span class="xl-label-name">' + esc(r.login) + '</span>' +
        '<b class="xl-label-num">' + kfmt(r.commits) + '</b>';
      labels.appendChild(label);
    });
    chart.appendChild(labels);

    box.appendChild(chart);
  }

  /* ---------------------------------------------------------------- boot --- */

  function render(data) {
    renderBadges(data);
    renderChart(data);
  }

  function fallback(err) {
    var box = document.getElementById('contrib-chart');
    if (box) box.textContent = '数据暂不可用';
    if (window.console) console.warn('[xili] data unavailable:', err && err.message);
  }

  fetch(DATA_URL, { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(render)
    .catch(fallback);
})();

/* ------------------------------------------------------------ mobile nav --- */
(function () {
  'use strict';

  var burger = document.getElementById('site-burger');
  var links = document.getElementById('site-links');
  if (!burger || !links) return;

  function setOpen(open) {
    links.classList.toggle('is-open', open);
    burger.classList.toggle('is-active', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  }

  burger.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!links.classList.contains('is-open'));
  });

  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('click', function (e) {
    if (!links.classList.contains('is-open')) return;
    if (links.contains(e.target) || burger.contains(e.target)) return;
    setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });

  var mq = window.matchMedia('(min-width: 901px)');
  var onChange = function (e) { if (e.matches) setOpen(false); };
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else if (mq.addListener) mq.addListener(onChange);
})();
