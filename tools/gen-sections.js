#!/usr/bin/env node
'use strict';

/**
 * Renders the org profile README sections as self-contained animated SVGs.
 *
 * The README stays pure Markdown; every section is an SVG image referenced
 * with ![](url). Nothing here names a repository or a technology stack.
 *
 *   node tools/gen-sections.js
 */

const fs = require('fs');
const path = require('path');

const K = require('./lib/svgkit');

const {
  esc, r2, dataUri, kfmt, FONT_PIXEL, FONT_MONO, FONT_BODY,
  rect, poly, line, text, svgDoc, measure, heading, sectionTitle,
  paragraph, chip, chipRow, panel, bar, COMMON_DEFS, backdrop,
} = K;

const REPO = path.resolve(__dirname, '..');
const VIS = path.join(REPO, 'assets', 'vis');
const IMG = path.join(REPO, 'assets', 'image');

const W = 900;
const logo = dataUri(path.join(IMG, 'logo.png'));

const CSS = `
.panel{animation:pnl 3.6s ease-in-out infinite;}
@keyframes pnl{0%,100%{filter:brightness(.82)}50%{filter:brightness(1.18)}}
.chiplist{animation:cp 3.6s ease-in-out infinite;}
@keyframes cp{0%,100%{opacity:.6}50%{opacity:1}}
`;

/* ================================================================ about === */

function aboutSvg() {
  const H = 540;
  const pillars = [
    ['👁 视觉智能', '让机器看懂产品与缺陷：识别外观、尺寸与装配状态，把人工目检的判断标准变成可重复执行的检测能力。'],
    ['🧠 知识工程', '让经验变成可查可用的知识：把分散的报告与文档整理成结构化的知识，使历史问题与对策随时可被找到。'],
    ['🎯 决策辅助', '让判断有据可依：在根因分析、对策选择与报告撰写环节提供建议，并给出可追溯的依据来源。'],
  ];

  let body = COMMON_DEFS + backdrop(W, H);
  body += sectionTitle(W / 2, 52, 'ABOUT US', '苏州矽励科技有限公司 · Silicon Insight Technology');

  const p1 = paragraph(70, 116,
    '苏州矽励科技有限公司（Silicon Insight Technology）是一家面向先进制造业的智能软件公司。我们把计算机视觉与大模型两类能力结合起来，帮助制造企业在质量、工艺与研发环节沉淀知识、提升判断效率。',
    W - 140, { size: 14, fill: '#bcd6fb' });
  body += p1.svg;

  const p2 = paragraph(70, 116 + p1.height + 14,
    '在半导体与电子制造现场，最有价值的信息往往散落在质量报告、邮件、图纸和工程师个人的经验里。我们做的事情，就是把这些经验整理成可检索、可追溯、可复用的组织资产。',
    W - 140, { size: 14, fill: '#bcd6fb' });
  body += p2.svg;

  const cy = 116 + p1.height + 14 + p2.height + 26;
  const cw = 246;
  const gap = 20;
  const x0 = (W - (cw * 3 + gap * 2)) / 2;
  const ch = 172;

  pillars.forEach((p, i) => {
    const x = x0 + i * (cw + gap);
    body += `<g class="panel" style="animation-delay:${(i * 0.45).toFixed(2)}s">`;
    body += panel(x, cy, cw, ch, { fill: 'url(#panelG)', stroke: '#2b4a86', accent: '#5fd3f3' });
    body += text(x + 20, cy + 38, p[0], { size: 14, fill: '#fff', family: FONT_MONO, ls: '1' });
    const pp = paragraph(x + 20, cy + 66, p[1], cw - 40, { size: 12.5, fill: '#a9c7f5' });
    body += pp.svg;
    body += '</g>';
  });

  body += rect(70, cy + ch + 26, W - 140, 2, '#1d3567');
  body += text(W / 2, cy + ch + 54, '面向先进制造业 · 视觉智能 + 大模型应用 · 苏州',
    { size: 13, fill: '#6d8ec2', anchor: 'middle', family: FONT_MONO });

  return svgDoc(W, H, body, CSS);
}

/* ============================================================= products === */

function productsSvg() {
  const H = 452;
  const cw = 386;
  const gap = 24;
  const x0 = (W - (cw * 2 + gap)) / 2;
  const cy = 96;
  const ch = 300;

  const products = [
    {
      tag: '质量 · 知识管理',
      name: '质量知识中枢',
      lead: '把质量报告变成可检索、可追溯的组织知识。',
      items: [
        '历史报告统一接入，按问题、产品与对策归类',
        '一句话提问，直接得到结论与原始依据',
        '用文字或图片找同类问题，跨越年份与文档',
        '按标准结构起草报告初稿',
      ],
      cta: '在线体验',
      soon: false,
    },
    {
      tag: '视觉 · 数据工程',
      name: '视觉标注工坊',
      lead: '面向视觉数据集的生产与训练工作台。',
      items: [
        '模型先给出预标注，人工只做确认与修正',
        '样本、标签与训练记录统一管理，可回溯版本',
        '训练过程与效果直观可见，减少反复试错',
      ],
      cta: '即将开放',
      soon: true,
    },
  ];

  let body = COMMON_DEFS + backdrop(W, H);
  body += sectionTitle(W / 2, 46, 'PRODUCTS', '我们在做的东西');

  products.forEach((p, i) => {
    const x = x0 + i * (cw + gap);
    body += `<g class="panel" style="animation-delay:${(i * 0.5).toFixed(2)}s">`;
    body += panel(x, cy, cw, ch, {
      fill: 'url(#cardG)', stroke: p.soon ? '#2f60c4' : '#3a5b93', dash: p.soon ? 'stroke-dasharray="7 5"' : '',
    });
    const c = chip(x + 22, cy + 20, p.tag, { size: 11 });
    body += c.svg;
    body += heading(x + 22, cy + 66, p.name, { size: 15, fill: '#fff' });
    body += text(x + 22, cy + 92, p.lead, { size: 12.5, fill: '#8fb3e8' });
    let ly = cy + 122;
    p.items.forEach((it) => {
      body += text(x + 22, ly, '▸', { size: 11, fill: '#5fd3f3' });
      const w = paragraph(x + 38, ly, it, cw - 60, { size: 12.5, fill: '#a9c7f5' });
      body += w.svg;
      ly += w.height + 6;
    });
    const ctaY = cy + ch - 44;
    body += rect(x + 22, ctaY, 132, 32, p.soon ? 'rgba(47,96,196,.18)' : '#2f60c4', 'rx="8" stroke="' + (p.soon ? '#2f60c4' : '#0b1b3a') + '" stroke-width="2"');
    body += text(x + 88, ctaY + 21, p.cta, { size: 12, fill: '#eaf7ff', anchor: 'middle', family: FONT_MONO });
    body += '</g>';
  });

  return svgDoc(W, H, body, CSS);
}

/* ========================================================== capabilities === */

function capabilitiesSvg() {
  const caps = [
    ['🖼 图像理解', '识别缺陷、读取图纸与仪表，把只能靠人眼判断的内容变成可计算的信号。'],
    ['🔎 语义检索', '理解问题本身的意思，把散落在不同文档里的同类问题找齐。'],
    ['🕸 关系梳理', '把产品、问题、原因与对策之间的关联整理清楚，可顺着线索向下追查。'],
    ['💬 问答与推理', '在组织自己的资料范围内作答，给出结论的同时标注依据。'],
    ['📄 文档产出', '按标准结构整理已有信息，形成可编辑、可导出的文档初稿。'],
    ['⚙ 系统交付', '从数据接入、权限与审计到长期运维，交付可持续使用的系统。'],
  ];

  const cw = 246;
  const ch = 112;
  const gapX = 20;
  const gapY = 18;
  const H = 96 + ch * 2 + gapY + 60;
  const x0 = (W - (cw * 3 + gapX * 2)) / 2;
  const y0 = 96;

  let body = COMMON_DEFS + backdrop(W, H);
  body += sectionTitle(W / 2, 46, 'CAPABILITY', '我们的能力边界');

  caps.forEach((c, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = x0 + col * (cw + gapX);
    const y = y0 + row * (ch + gapY);
    body += `<g class="panel" style="animation-delay:${(i * 0.22).toFixed(2)}s">`;
    body += panel(x, y, cw, ch, { fill: 'url(#panelG)', stroke: '#24467f' });
    body += text(x + 18, y + 34, c[0], { size: 13.5, fill: '#fff', family: FONT_MONO });
    const p = paragraph(x + 18, y + 58, c[1], cw - 36, { size: 12, fill: '#a9c7f5' });
    body += p.svg;
    body += '</g>';
  });

  return svgDoc(W, H, body, CSS);
}

/* ============================================================== contact === */

function contactSvg() {
  const H = 300;
  let body = COMMON_DEFS + backdrop(W, H);
  body += sectionTitle(W / 2, 46, 'CONTACT', '保持连接');

  const roles = [
    ['🏭 制造现场', '质量、工艺与检测环节的智能化改造'],
    ['🧪 技术合作', '视觉与大模型方向的联合验证与共建'],
    ['🤝 加入我们', '视觉算法、大模型应用与全栈工程'],
  ];
  const cw = 246;
  const gap = 20;
  const x0 = (W - (cw * 3 + gap * 2)) / 2;
  roles.forEach((r, i) => {
    const x = x0 + i * (cw + gap);
    body += `<g class="panel" style="animation-delay:${(i * 0.4).toFixed(2)}s">`;
    body += panel(x, 96, cw, 84, { fill: 'url(#panelG)', stroke: '#2b4a86' });
    body += text(x + 18, 126, r[0], { size: 13.5, fill: '#fff', family: FONT_MONO });
    const p = paragraph(x + 18, 150, r[1], cw - 36, { size: 11.5, fill: '#8fb3e8' });
    body += p.svg;
    body += '</g>';
  });

  const by = 208;
  const btns = ['GitHub', '组织主页', 'Email'];
  let bx = W / 2 - 240;
  btns.forEach((b, i) => {
    body += `<g class="chiplist" style="animation-delay:${(i * 0.3).toFixed(2)}s">`;
    body += rect(bx, by, 140, 34, '#0f1e3c', 'rx="7" stroke="#2f60c4" stroke-width="2"');
    body += text(bx + 70, by + 23, b, { size: 12, fill: '#cfe8ff', anchor: 'middle', family: FONT_MONO });
    body += '</g>';
    bx += 160;
  });

  return svgDoc(W, H, body, CSS);
}

/* ================================================================= main === */

function main() {
  fs.mkdirSync(VIS, { recursive: true });

  const out = {
    'about.svg': aboutSvg(),
    'products.svg': productsSvg(),
    'capabilities.svg': capabilitiesSvg(),
    'contact.svg': contactSvg(),
  };

  for (const [name, content] of Object.entries(out)) {
    fs.writeFileSync(path.join(VIS, name), content, 'utf8');
    console.log(`[sections] ${name}  ${(content.length / 1024).toFixed(1)} KB`);
  }
}

main();
