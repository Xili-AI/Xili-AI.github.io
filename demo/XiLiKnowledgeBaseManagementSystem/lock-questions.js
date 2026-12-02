/* 演示用：把 AI 问答的输入锁成固定问题。
 * 真实应用用 Vue 控制 textarea，这里通过 DOM 注入问题标签，
 * 点击标签 → 写入 model → 触发 Enter → 发送；输入框设为只读。 */
(function () {
  'use strict';

  var PRESETS = [
    '客户投诉焊点脱焊，可能的原因有哪些？',
    '连接器虚焊通常有哪些根因？',
    '上次类似问题用了什么临时对策？',
    '怎么验证回流焊温度曲线是否异常？',
    '这类问题的复发率高吗？',
  ];

  function isAiPage() {
    return (location.hash || '').indexOf('/ai') !== -1;
  }

  function build() {
    if (!isAiPage()) return;

    var ta = document.querySelector('textarea');
    if (!ta) return;

    /* 只读：禁止自由输入（Vue 重渲染可能重置，所以每次都强制） */
    ta.readOnly = true;
    ta.style.cursor = 'pointer';
    ta.placeholder = '请选择下方问题';

    /* 双保险：直接拦截输入事件与可打印按键 */
    if (!ta.dataset.guarded) {
      ta.dataset.guarded = '1';
      ta.addEventListener('beforeinput', function (e) { e.preventDefault(); });
      ta.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') return;                 /* 允许发送 */
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key && e.key.length === 1) e.preventDefault();
      });
      ta.addEventListener('paste', function (e) { e.preventDefault(); });
    }

    var existing = document.getElementById('demo-presets');
    if (existing && existing.isConnected) return;

    var chips = document.createElement('div');
    chips.id = 'demo-presets';
    chips.style.cssText =
      'display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 10px;';

    PRESETS.forEach(function (q) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = q;
      b.style.cssText =
        'padding:6px 12px;border-radius:999px;border:1px solid #bfdbfe;' +
        'background:#eff6ff;color:#1d4ed8;font-size:12.5px;line-height:1.4;' +
        'cursor:pointer;font-family:inherit;transition:background .15s,border-color .15s;';
      b.onmouseenter = function () { b.style.background = '#dbeafe'; b.style.borderColor = '#60a5fa'; };
      b.onmouseleave = function () { b.style.background = '#eff6ff'; b.style.borderColor = '#bfdbfe'; };
      b.onclick = function () {
        ta.readOnly = false;
        ta.value = q;
        ta.dispatchEvent(new Event('input', { bubbles: true }));
        ta.readOnly = true;
        ta.dispatchEvent(new KeyboardEvent('keydown', {
          key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true,
        }));
      };
      chips.appendChild(b);
    });

    /* 插到输入行上方：textarea → .n-input → flex 行 → 容器 */
    var nInput = ta.closest('.n-input') || ta;
    var row = nInput.parentElement;
    var container = row && row.parentElement;
    if (!container) return;
    container.insertBefore(chips, row);
  }

  setInterval(build, 700);
})();
