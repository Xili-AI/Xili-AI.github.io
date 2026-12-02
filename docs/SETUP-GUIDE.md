# XILI-AI 官网与组织主页 · 维护指南

> 苏州矽励科技有限公司的两个 GitHub 仓库：
> `Xili-AI/.github`（组织主页）+ `Xili-AI/Xili-AI.github.io`（官网 / GitHub Pages）。
> 本文件在 **官网仓库**里。

---

## 0. 目录

1. [两个仓库的分工](#1-两个仓库的分工)
2. [本地环境](#2-本地环境)
3. [官网结构](#3-官网结构)
4. [产品演示（Demo）](#4-产品演示demo)
5. [组织主页结构](#5-组织主页结构)
6. [数据管线与脱敏](#6-数据管线与脱敏)
7. [自动化与 Secrets](#7-自动化与-secrets)
8. [样式速查](#8-样式速查)
9. [排错](#9-排错)

---

## 1. 两个仓库的分工

GitHub 的 markdown 净化器在 **所有** markdown 渲染场景里都会剥掉样式块、行内样式、
class 属性、内联 SVG、iframe 和 data URI 图片。这是安全策略，不是写法问题。

所以分工固定下来：

| 仓库 | 用途 | 能做什么 |
| --- | --- | --- |
| `Xili-AI/.github` | 组织主页 | 纯 Markdown：标题、表格、图片、链接 |
| `Xili-AI/Xili-AI.github.io` | 官网（GitHub Pages） | 完整 HTML + CSS + JS |

组织主页**只有 `profile/README.md` 一个文件**，内容全部是引用官网 SVG 的 markdown 图片。

### 1.1 一条硬规则：不暴露仓库与技术栈

官网、组织主页和公开数据快照里**不出现**：任何仓库名（公开或私有）、仓库数量、
技术栈名称。对外只谈能力与产品。

这条规则由三处共同保证：

1. 页面文案里不写；
2. `assets/stats/snapshot.json` 只保留组织级与成员级聚合（见 [6.2](#62-快照脱敏)）；
3. `tools/gen-stats.js` 只注入「成员贡献」一个区块，不生成任何仓库表。

---

## 2. 本地环境

两个仓库放在同一个目录下：

```
<工作目录>/
├── .github/                 ← 组织主页仓库
│   └── profile/README.md    ← 唯一的文件
└── Xili-AI.github.io/       ← 官网仓库
    ├── index.html           官网首页
    ├── rag.html             产品页 + 在线 Demo
    ├── assets/
    │   ├── css/{site.css,rag.css}
    │   ├── js/{site.js,rag-demo.js}
    │   ├── image/{logo.png,3D.png}
    │   ├── font/*.woff2
    │   ├── stats/snapshot.json
    │   └── vis/*.svg        生成的 SVG 分区图
    ├── tools/{gen-stats.js,gen-visuals.js,gen-sections.js,preview.js,check-visuals.js,lib/*}
    ├── docs/SETUP-GUIDE.md
    └── .github/workflows/update-stats.yml
```

```bash
cd Xili-AI.github.io
npm install
npm run preview          # 预览组织主页 README -> preview.html（离线可用）
npm run build            # 离线重绘数据 + SVG + 预览
npm run check            # 检查生成的 SVG 是否溢出画布
```

`preview.js` 通过 `PROFILE_REPO` 环境变量找组织主页仓库，默认 `../.github`。

---

## 3. 官网结构

### 3.1 首页（`index.html`）

| 区块 | id | 内容 |
| --- | --- | --- |
| 导航 | `.site-nav` | 吸顶；≤900px 收进汉堡抽屉 |
| Hero | — | 浮动机器人、自研 CSS 打字机、动态徽章（关注 / 成员 / 起始年份） |
| 关于 | `#about` | 终端窗口、公司介绍正文（两段）、三个方向卡 |
| 产品 | `#products` | 两张产品卡：矽励知识库管理系统（→ `rag.html`）、视觉标注工坊（即将开放） |
| 能力 | `#capability` | 3D CPU 芯片 + 六张能力卡（只讲能力，不列技术） |
| 团队 | `#contributors` | 成员提交 3D 柱状图（JS 渲染） |
| 联系 | `#contact` | 三类合作方向 + 链接 |

### 3.2 产品页（`rag.html`）

上半部分是营销内容（沿用赛博像素风）：产品定位、解决什么问题、能做什么、四步流程。
下半部分是 **在线 Demo**（独立的浅色企业级界面风格，与营销页解耦）。

### 3.3 3D 是怎么做的

**3D CPU 芯片**（`.xl-chip-stage`）

```
.xl-chip-stage   perspective:1200px
  .xl-cpu-tilt     rotateX(34deg) rotateZ(-14deg) + preserve-3d
    .xl-cpu-top      translateZ(26px)                  → 封装顶面
    .xl-cpu-front    translateZ(26px) rotateX(-90deg)  → 前侧壁
    .xl-cpu-right    translateZ(26px) rotateY(90deg)   → 右侧壁
```

要点：

1. **侧壁枢轴在棱上**：`transform-origin` 把侧壁钉在顶面棱上再转 90°，芯片才有厚度。
2. **不要用 `filter` 做明暗**：`filter` 会拍平 3D 上下文。顶面用普通叠加层的 `opacity` 动画。
3. **装饰层禁用 `filter:blur` / `mask-image` / `mix-blend-mode` / `backdrop-filter`**：
   这几种写法在部分 Android GPU 上会让合成层失败，表现为整页白屏。一律用渐变代替。
4. **明暗脉冲周期统一 3.6s**：芯片、辉光、电流粒子共用，亮的一刻电流正好峰值。

**3D 柱状图**与**3D 翻转卡**同理，靠 `perspective` + `preserve-3d` + `backface-visibility`。

---

## 4. 产品演示（Demo）

`rag.html` 的 `#demo` 区域是**纯前端**的演示系统：

- 不请求任何后端，不读取任何真实数据；
- 所有问答、检索结果、报告内容都是写死的示例数据（`assets/js/rag-demo.js`）；
- 图片是代码生成的 SVG 示意图，不是真实照片；
- 只有四个模块：智能问答 / 以文搜图 / 以图搜图 / 报告生成。

交互约定：

| 模块 | 交互 |
| --- | --- |
| 智能问答 | 点击预设问题标签 → 填入输入框 → 点「发送」→ 逐字输出预设回答 + 依据 |
| 以文搜图 | 点击预设查询标签 → 填入输入框 → 点「搜索」→ 固定结果 |
| 以图搜图 | 点击预设样图 → 直接展示固定结果 |
| 报告生成 | 点「生成」→ 按 8D 结构逐段填充 → 点「导出」只做按钮反馈 |

> **不要在 Demo 的控件周围写说明文字。** 界面本身要能说明用途：
> 用标签、占位符、图标和结果状态表达，而不是在旁边加一段"本模块支持…"。

要改示例数据，只动 `assets/js/rag-demo.js` 顶部的 `QA` / `T2I` / `I2I` / `REPORT` 四个常量。

---

## 5. 组织主页结构

仓库 `Xili-AI/.github` 只有 `profile/README.md`，内容是七张 SVG：

| 顺序 | 图片 | 内容 |
| --- | --- | --- |
| 1 | `hero.svg` | 字标 + 打字机 + 关注/成员/起始年份 |
| 2 | `about.svg` | 公司介绍 + 三个方向 |
| 3 | `products.svg` | 两个产品（不写仓库名） |
| 4 | `cpu.svg` | 品牌芯片图 |
| 5 | `capabilities.svg` | 六项能力（不列技术栈） |
| 6 | `contributors.svg` | 成员提交柱状图 |
| 7 | `contact.svg` | 联系与招聘 |

图片走 raw 地址，push 即生效，不用等 Pages 构建：

```markdown
![关于](https://raw.githubusercontent.com/Xili-AI/Xili-AI.github.io/main/assets/vis/about.svg)
```

`tools/gen-stats.js` 会给这些地址自动加 `?v=<时间戳>` 破缓存。

---

## 6. 数据管线与脱敏

```
GitHub REST API
      │  GET /orgs/Xili-AI
      │  GET /orgs/Xili-AI/repos?type=all
      │  GET /orgs/Xili-AI/members
      │  GET /repos/Xili-AI/<repo>/stats/contributors
      ▼
tools/gen-stats.js
      │  只保留成员级聚合 -> assets/stats/snapshot.json  （官网读取）
      │  只注入成员贡献表 -> 组织主页 README
      ▼
tools/gen-visuals.js    -> hero.svg / cpu.svg / contributors.svg
tools/gen-sections.js   -> about.svg / products.svg / capabilities.svg / contact.svg
```

### 6.1 为什么仓库数据会被读到但不写出来

统计时确实会读仓库列表与每个仓库的贡献者数据（否则算不出成员提交数），
但这些信息**只存在于内存**，写盘时被丢弃。`collect()` 的返回值是内部结构，
`gen-stats.js` 在写快照前显式挑字段。

### 6.2 快照脱敏

`assets/stats/snapshot.json` 只允许包含：

```json
{
  "generatedAt": "...",
  "org": { "login": "...", "followers": 3, "createdAt": "..." },
  "contributors": [{ "login": "...", "avatar": "...", "commits": 96 }]
}
```

**不允许**出现 `repos`、`languages`、仓库名、仓库数量。
提交前可以这样自检：

```bash
grep -Ei "repos|languages" assets/stats/snapshot.json   # 应该没有输出
```

### 6.3 组织主页注入

`tools/gen-stats.js` 用**标题**定位，不用任何标记语法：

```js
const SECTIONS = { contributors: '### 成员贡献' };
```

组件规则：替换范围 = 标题行之后到下一个标题（或 `---`）之前。
标题不存在时跳过，不报错（主页现在是纯图片，本来就没有这些标题）。

### 6.4 命令

```bash
npm run stats          # 直读 GitHub API（需要 GITHUB_TOKEN）
npm run stats:offline  # 用快照重绘，不联网
npm run stats:dry      # 只打印，不写文件
npm run visuals        # 重绘 hero / cpu / contributors
npm run sections       # 重绘 about / products / capabilities / contact
```

---

## 7. 自动化与 Secrets

工作流：`.github/workflows/update-stats.yml`，每天 **03:17 UTC** 跑一次，也可手动触发。

| Secret | 权限 | 用途 |
| --- | --- | --- |
| `STATS_TOKEN` | Fine-grained PAT，Resource owner = `Xili-AI`，Repository access = All repositories，Permissions: Contents(Read) + Metadata(Read) + Members(Read) | 读成员与提交数据 |
| `PROFILE_TOKEN` | 同上 + `Contents: **Write**` | 把成员贡献表推回 `Xili-AI/.github` |

工作流步骤：

1. 克隆 `Xili-AI/.github` 到临时目录
2. `node tools/gen-stats.js` —— 抓数据、写脱敏快照、注入主页
3. `node tools/gen-visuals.js` + `node tools/gen-sections.js` —— 重绘全部 SVG
4. 推送组织主页的 `profile/README.md`
5. 推送官网的 `assets/stats/snapshot.json` 与 `assets/vis/*.svg`

> 用 `STATS_TOKEN` 而不是内置的 `GITHUB_TOKEN`：内置 token 只能访问当前仓库，
> 拿不到私有仓库的数据，也列不出组织成员。

---

## 8. 样式速查

`assets/css/site.css` 顶部变量：

| 变量 | 当前值 | 用途 |
| --- | --- | --- |
| `--xl-blue` | `#3a6ed8` | 主蓝 |
| `--xl-cyan` | `#5fd3f3` | 青色高光 |
| `--xl-deep` | `#0b1b3a` | 深蓝描边 |
| `--xl-ink` | `#060b18` | 近黑投影 |
| `--xl-violet` | `#7c5cff` | 紫色渐变端 |
| `--xl-pix` | `Press Start 2P` | 像素字体 |
| `--xl-mono` | `VT323` | 终端 / 徽章 / 数字 |
| `--xl-body` | `Noto Sans SC` | 中文正文 |

常用类名：

| 类名 | 作用 |
| --- | --- |
| `.site-nav` `.site-hero` `.site-section` `.site-foot` | 页面骨架 |
| `.xl-head` `.xl-sub` `.xl-divider` | 像素标题 / 副标题 / 分隔线 |
| `.xl-prose` | 正文段落块 |
| `.xl-products` `.xl-product` `.xl-product-tag` `.xl-product-cta` | 产品卡 |
| `.xl-grid` `.xl-mini` | 通用卡片 |
| `.xl-term` `.xl-caret` | 终端窗口 |
| `.xl-chip-stage` `.xl-cpu-*` | 3D CPU 芯片 |
| `.xl-chart` `.xl-bar` `.xl-chart-floor` | 3D 柱状图 |
| `.demo-shell` `.demo-app` `.demo-nav` | Demo 外壳与侧栏（`rag.css`） |
| `.demo-chat` `.bubble` `.sources` | 问答界面 |
| `.demo-results` `.res-card` `.thumb` | 检索结果 |
| `.demo-report` `.demo-outline` | 报告界面 |

### 8.1 响应式

断点：`900px` / `640px` / `380px`。

> **`@media` 规则必须放在样式表末尾。** 组件规则写在后面会覆盖同优先级的媒体查询
> （旧的移动端规则曾经因此完全没生效）。

---

## 9. 排错

### 9.1 首页/官网打不开或 404

- 仓库名必须是 `Xili-AI.github.io`（和 org 名完全一致）
- Settings → Pages → Source 选 **Deploy from a branch** → `main` → `/ (root)`
- 仓库必须 public；仓库根目录要有 `.nojekyll`
- Pages 构建有队列，改动后可能等几分钟

### 9.2 手机显示空白或错位

- 装饰层不要引入 `filter:blur` / `mask-image` / `mix-blend-mode` / `backdrop-filter`
- 用 iframe（媒体查询按 iframe 尺寸算）＋本地静态服务器验证真机宽度：
  `docScrollW` 必须等于 viewport
- 手机上可能是缓存了旧的 CSS，清一次该站点数据

### 9.3 组织主页图片不更新

主页图片走 `raw.githubusercontent.com`，正常是 push 即生效。
如果还是旧的：检查地址里的 `?v=` 是否变了；raw 有约 5 分钟 CDN 缓存。

### 9.4 生成的 SVG 溢出画布

```bash
npm run check
```

会列出每个 SVG 里超出画布的图元与底部留白，按提示调整高度或坐标。

### 9.5 快照里出现了仓库信息

说明 `gen-stats.js` 的脱敏逻辑被改坏了。恢复方式：写快照前只挑
`generatedAt / org.{login,followers,createdAt} / contributors[{login,avatar,commits}]`。
