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
  const H = 452;
  const dirs = [
    ['👁 视觉智能', '图像 / 视频理解、目标检测与分割、OCR、视觉大模型微调与评测，服务真实场景下的感知与标注需求。'],
    ['🧠 大模型应用', '以 RAG 为核心的知识库工程、实体与关系抽取、智能体编排、模型微调与推理加速，把模型能力转化为业务生产力。'],
    ['⚙ 工程交付', '数据治理、标注流水线、服务端架构与可观测性，交付稳定、可维护、可扩展的端到端系统。'],
  ];

  let body = COMMON_DEFS + backdrop(W, H);
  body += sectionTitle(W / 2, 52, 'ABOUT US');

  // intro paragraph
  const intro = paragraph(70, 108,
    '我们把计算机视觉的前沿能力与大语言模型的推理能力相结合，用工程化方法把它们沉淀为可交付、可落地的产品系统。',
    W - 140, { size: 14.5, fill: '#bcd6fb' });
  body += intro.svg;

  // three direction cards
  const cw = 240;
  const gap = 22;
  const x0 = (W - (cw * 3 + gap * 2)) / 2;
  const cy = 168;
  const ch = 210;

  dirs.forEach((d, i) => {
    const x = x0 + i * (cw + gap);
    const delay = (i * 0.45).toFixed(2);
    body += `<g class="panel" style="animation-delay:${delay}s">`;
    body += panel(x, cy, cw, ch, { fill: 'url(#panelG)', stroke: '#2b4a86', accent: '#5fd3f3' });
    body += text(x + 22, cy + 40, d[0], { size: 15, fill: '#fff', family: FONT_MONO, ls: '1' });
    const p = paragraph(x + 22, cy + 74, d[1], cw - 44, { size: 13, fill: '#a9c7f5' });
    body += p.svg;
    body += '</g>';
  });

  body += rect(70, cy + ch + 30, W - 140, 2, '#1d3567');
  body += text(W / 2, cy + ch + 58, '核心能力：LLM · 知识图谱 · 向量检索 · 计算机视觉 · 标注流水线',
    { size: 14, fill: '#6d8ec2', anchor: 'middle', family: FONT_MONO });

  return svgDoc(W, H, body, CSS);
}

/* ============================================================= products === */

function productsSvg() {
  const H = 452;
  const cw = 386;
  const gap = 24;
  const cy = 96;
  const ch = 300;

  const products = [
    {
      tag: '矽励系列 · 知识管理',
      name: '矽励知识库管理系统',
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
  ];

  // centre however many products exist (more will be added later)
  const totalW = products.length * cw + (products.length - 1) * gap;
  const x0 = (W - totalW) / 2;

  let body = COMMON_DEFS + backdrop(W, H);
  body += sectionTitle(W / 2, 46, 'PRODUCTS');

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

/* ============================================================== contact === */

function contactSvg() {
  const H = 210;
  let body = COMMON_DEFS + backdrop(W, H);
  body += sectionTitle(W / 2, 46, 'CONTACT');

  const btns = ['GitHub', '组织主页'];
  const bw = 140;
  const gap = 20;
  const total = btns.length * bw + (btns.length - 1) * gap;
  let bx = (W - total) / 2;
  const by = 100;

  btns.forEach((b, i) => {
    body += `<g class="chiplist" style="animation-delay:${(i * 0.3).toFixed(2)}s">`;
    body += rect(bx, by, bw, 34, '#0f1e3c', 'rx="7" stroke="#2f60c4" stroke-width="2"');
    body += text(bx + bw / 2, by + 23, b, { size: 12, fill: '#cfe8ff', anchor: 'middle', family: FONT_MONO });
    body += '</g>';
    bx += bw + gap;
  });

  return svgDoc(W, H, body, CSS);
}

/* ================================================================= main === */

function main() {
  fs.mkdirSync(VIS, { recursive: true });

  const out = {
    'about.svg': aboutSvg(),
    'products.svg': productsSvg(),
    'contact.svg': contactSvg(),
  };

  for (const [name, content] of Object.entries(out)) {
    fs.writeFileSync(path.join(VIS, name), content, 'utf8');
    console.log(`[sections] ${name}  ${(content.length / 1024).toFixed(1)} KB`);
  }
}

main();
