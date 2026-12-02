/* 演示增强：
 * 1) 知识库「以图搜图」注入「示例图片」按钮 —— 生成一张示意图并自动触发上传+搜索
 * 2) 图片结果依赖 mock 的 /api/image 返回 SVG，避免裂图
 */
(function () {
  'use strict';

  function isKb() { return (location.hash || '').indexOf('/knowledge') !== -1; }

  /* 画一张 400x300 的示意「缺陷照片」 */
  function makeSampleFile() {
    var cv = document.createElement('canvas');
    cv.width = 400; cv.height = 300;
    var g = cv.getContext('2d');

    g.fillStyle = '#0d1b16';
    g.fillRect(0, 0, 400, 300);
    g.strokeStyle = 'rgba(95,211,243,.10)';
    for (var i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 50, 0); g.lineTo(i * 50, 300); g.stroke(); }
    for (var j = 0; j < 6; j++) { g.beginPath(); g.moveTo(0, j * 50); g.lineTo(400, j * 50); g.stroke(); }

    g.fillStyle = '#c9a227';
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 5; c++) g.fillRect(48 + c * 68, 60 + r * 68, 36, 24);
    }

    g.fillStyle = '#1a2a20'; g.beginPath(); g.arc(218, 128, 14, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#4a5a52'; g.beginPath(); g.arc(218, 128, 7, 0, Math.PI * 2); g.fill();

    g.strokeStyle = '#ff4d4f'; g.lineWidth = 4; g.setLineDash([10, 8]);
    g.beginPath(); g.arc(218, 128, 30, 0, Math.PI * 2); g.stroke();

    g.fillStyle = 'rgba(255,255,255,.85)';
    g.font = '16px monospace';
    g.fillText('SAMPLE - solder joint', 16, 284);

    var bytes = atob(cv.toDataURL('image/png').split(',')[1]);
    var arr = new Uint8Array(bytes.length);
    for (var k = 0; k < bytes.length; k++) arr[k] = bytes.charCodeAt(k);
    return new File([arr], 'sample-defect.png', { type: 'image/png' });
  }

  function build() {
    if (!isKb()) return;

    var input = document.querySelector('input[type=file]');
    if (!input) return;

    var host = input.closest('div');
    if (!host || document.getElementById('demo-sample-img')) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'demo-sample-img';
    btn.textContent = '使用示例图片';
    btn.style.cssText =
      'margin-top:12px;padding:8px 16px;border-radius:8px;border:1px solid #bfdbfe;' +
      'background:#eff6ff;color:#1d4ed8;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;';
    btn.onmouseenter = function () { btn.style.background = '#dbeafe'; };
    btn.onmouseleave = function () { btn.style.background = '#eff6ff'; };

    btn.onclick = function () {
      try {
        var dt = new DataTransfer();
        dt.items.add(makeSampleFile());
        input.files = dt.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));

        /* 等预览出现后自动点「开始搜索」 */
        setTimeout(function () {
          var btns = document.querySelectorAll('button');
          for (var i = 0; i < btns.length; i++) {
            if (btns[i].textContent.indexOf('开始搜索') !== -1) { btns[i].click(); return; }
          }
        }, 500);
      } catch (e) { console.warn('[demo] sample image failed', e); }
    };

    host.appendChild(btn);
  }

  setInterval(build, 700);
})();
