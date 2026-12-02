[![XILI-AI](assets/image/logo.png)](https://xili-ai.github.io/)

# XILI-AI.github.io

**XILI-AI 官网** —— 苏州矽励科技有限公司（Silicon Insight Technology）

**[访问官网 →](https://xili-ai.github.io/)**

---

本仓库是 **GitHub Pages 站点源码**，同时也是 **组织主页数据与工具** 的所在地。

GitHub 的 markdown 净化器不允许在 README 里写样式块、行内样式、class 属性、内联 SVG 和 iframe，
所以组织主页（`Xili-AI/.github`）只能用纯 Markdown；**所有视觉效果与动效都放在这里**。

## 站点结构

| 路径 | 说明 |
| --- | --- |
| `index.html` | 官网首页：Hero、公司介绍、产品、能力、团队成员、联系 |
| `rag.html` | 产品页：矽励知识库管理系统的介绍 + 纯前端在线 Demo |
| `assets/css/site.css` | 官网样式（赛博像素风） |
| `assets/css/rag.css` | 产品页与 Demo 样式（Demo 为独立的企业级界面风格） |
| `assets/js/site.js` | 渲染 Hero 徽章与成员柱状图 |
| `assets/js/rag-demo.js` | Demo 的全部行为与示例数据 |
| `assets/vis/*.svg` | 组织主页用的 7 张 SVG 分区图（生成物） |
| `assets/stats/snapshot.json` | 脱敏后的组织数据快照（只含成员级聚合） |
| `tools/gen-stats.js` | 读 GitHub API，写脱敏快照并注入组织主页 |
| `tools/gen-visuals.js` | 生成 hero / cpu / contributors 三张 SVG |
| `tools/gen-sections.js` | 生成 about / products / capabilities / contact 四张 SVG |
| `tools/check-visuals.js` | 检查生成的 SVG 是否溢出画布 |
| `tools/preview.js` | 本地预览组织主页 README（离线可用） |
| `docs/SETUP-GUIDE.md` | 部署与维护指南 |

## 两个仓库的分工

| 仓库 | 用途 | 技术自由度 |
| --- | --- | --- |
| `Xili-AI/.github` | GitHub **组织主页** | 纯 Markdown —— 样式块、行内样式、class、内联 SVG、iframe 全部被净化器剥除 |
| `Xili-AI/Xili-AI.github.io` | **官网**（GitHub Pages） | 完整 HTML + CSS + JS |

## 关于内容

- 站点与组织主页**不出现任何仓库名、仓库数量或技术栈名称**。
- 数据快照只保留组织级与成员级聚合，仓库信息只在统计时于内存中存在，不落盘。
- `rag.html` 的在线 Demo 是**纯前端**演示，所有内容为写死的示例数据，不连接任何后端。

## 本地预览

```bash
npm install
npm run preview     # 预览组织主页 README -> preview.html
npm run build       # 离线重绘数据 + SVG + 预览
npm run check       # 检查 SVG 是否溢出画布
```

## 刷新数据

```bash
npm run stats          # 直读 GitHub API（需要 GITHUB_TOKEN）
npm run stats:offline  # 用快照重绘，不联网
```

> GitHub Actions 工作流（`.github/workflows/update-stats.yml`）每天 03:17 UTC 自动执行一次。

完整说明见 [`docs/SETUP-GUIDE.md`](docs/SETUP-GUIDE.md)。
