'use strict';

/**
 * Renders the one block that is injected into the org profile README.
 *
 * Only member-level aggregates are emitted: no repository names, no
 * repository counts, no language breakdown.
 */

const esc = (s) =>
  String(s == null ? '' : s)
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, ' ');

/**
 * Where the animated SVG assets are published. Read straight from the
 * repository through raw.githubusercontent.com so a push is visible
 * immediately, without waiting for a Pages build.
 */
const VIS_BASE = process.env.XILI_VIS_BASE
  || 'https://raw.githubusercontent.com/Xili-AI/Xili-AI.github.io/main/assets/vis';

const kfmt = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
};

function renderContributors(data) {
  const rows = data.contributors || [];
  if (!rows.length) return '_暂无成员数据_';

  const totalCommits = rows.reduce((s, r) => s + r.commits, 0);

  return [
    '| 成员 | 提交 |',
    '| --- | ---: |',
    ...rows.map((r) => `| **${esc(r.login)}** | ${kfmt(r.commits)} |`),
    '',
    `合计 **${kfmt(totalCommits)}** 次提交。`,
    '',
    `![成员贡献 3D 柱状图](${VIS_BASE}/contributors.svg)`,
    '',
    '> 数据由 `Xili-AI/Xili-AI.github.io` 仓库的 `tools/gen-stats.js` 直读 GitHub REST API 生成。',
  ].join('\n');
}

module.exports = { renderContributors, esc };
