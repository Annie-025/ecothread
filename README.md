# 绿迹 · EcoThread

服装消费 ESG 决策辅助系统 —— 单页交互原型。

**在线预览：https://annie-025.github.io/ecothread/**

## 运行

直接用浏览器打开 `index.html`，零后端、零构建步骤。

```bash
open index.html
```

## 结构

| 文件 | 内容 |
|------|------|
| `index.html` | 最终产物（单文件，CSS 与 JS 已内联，仅 React 走 CDN） |
| `data.js` | 模拟数据库：4 品牌 / 4 SKU / 竞品 / 舆情 |
| `ui.jsx` | 设计系统：配色、字体、原子组件、溢价算法 |
| `home.jsx` | 顶栏 + 首页（品牌主张 / 信息源收敛 / 设计依据 / 证据分级） |
| `browse.jsx` | 商品详情：图集、ESG 看板、规格、证据速览 |
| `drawer.jsx` | 核查抽屉：证据溯源 / 舆情漂绿 / 同类对比 + 原文浮窗 |
| `app.jsx` | 根组件与路由 |
| `build.sh` | 拼装 `index.html`（构建期预编译 JSX 与 Tailwind） |
| `tailwind.config.js` | Tailwind 扫描配置 |
| `assets/` | logo + 4 张 AI 生成商品图 |

改完 `*.jsx` 后执行 `bash build.sh` 重新生成 `index.html`。
构建依赖 `npx esbuild` 与 `npx tailwindcss`，首次运行会自动下载；产物不依赖构建环境。

## 视觉系统

配色取自品牌 mark 的绿→青→蓝渐变：

| Token | 值 | 用途 |
|-------|-----|------|
| Ink | `#0D1B16` | 标题 |
| Pine | `#173D33` | 主色 / CTA |
| Teal | `#2C7E78` | 强调数字 |
| Paper | `#F2F3EA` | 背景（氛围光基底） |
| Clay | `#B4622C` | 预警 |
| Rust | `#A33A32` | 风险 |

字体：标题 `Instrument Serif` + `Songti SC`，正文 `Instrument Sans` + `PingFang SC`。

### 表面语言

全站只有一种表面：**圆角磨砂玻璃**（`.glass` / 22px 圆角 / `backdrop-blur 26px` / 白色渐变 + 内高光 + 双层投影）。
主卡片再加 `.glass-hero`（更强投影）与 `.glass-accent`（顶部品牌色描边）建立层级。

玻璃需要有东西可折射，所以 `body::before` 铺了一层固定的氛围光（四组径向渐变：苔绿 / 松青 / 陶土 / 深青）。
**注意**：`body` 必须保持 `background: transparent`，否则会盖住 `z-index:-1` 的氛围层。

## 功能

- 首页：主张「削减决策的认知成本」、信息源收敛示意、阻力→界面映射、证据分级
- 商品详情：图集（左侧切换轴 + 交叉淡入）+ 绿迹 ESG 信息卡（评级 + 三维度 + 溢价 + 结论）
- 证据溯源：单品级 / 品牌级 / 无披露三级标注，页码级溯源，原文摘录
- 舆情追踪：情绪分布、争议时间轴、处置状态、众包纠偏
- 同类择优：5–20% 溢价阈值评估器、横向对比、筛选
- 人群视角：C1–C4 切换，结论与信息权重随之变化

## 验收

已通过 Chromium 全流程测试：商品切换、人群切换、证据浮窗、对比筛选；
390 / 768 / 1440 三个断点均无横向溢出与控制台报错。

## 声明

品牌、商品、舆情均为脱敏虚构原型，仅用于演示。
