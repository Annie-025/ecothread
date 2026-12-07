#!/bin/bash
# 拼装单文件 index.html
# JSX 与 Tailwind 均在构建期预编译，运行时不依赖 Babel / Tailwind CDN
set -e
cd "$(dirname "$0")" || exit 1

TMP=.build
mkdir -p "$TMP"

# 1) 拼接源码
cat data.js ui.jsx quiz.jsx home.jsx browse.jsx drawer.jsx app.jsx > "$TMP/bundle.jsx"

# 2) JSX -> JS
npx --yes esbuild@0.23.0 "$TMP/bundle.jsx" \
  --loader:.jsx=jsx --target=es2019 --charset=utf8 \
  --outfile="$TMP/bundle.js" --log-level=warning

# 3) Tailwind 按源码扫描生成 CSS
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > "$TMP/tw.css"
npx --yes tailwindcss@3.4.5 -c tailwind.config.js -i "$TMP/tw.css" -o "$TMP/tailwind.css" --minify

# 4) 组装
{
cat <<'HEAD'
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>绿迹 EcoThread · 服装消费 ESG 决策辅助</title>
<meta name="description" content="把品牌的 ESG 承诺拆成可核查的单品证据：认证编号、报告页码、争议处置状态。" />
<link rel="icon" href="assets/logo.png" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
<link rel="preconnect" href="https://unpkg.com" crossorigin />
<script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<style>
HEAD
cat "$TMP/tailwind.css"
cat <<'CSS'
html { background: #F2F3EA; }
body { background: transparent; }
body { font-family: "Instrument Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.font-display { font-family: "Instrument Serif", "Songti SC", "Noto Serif SC", serif; font-feature-settings: "lnum" 1; }
.font-ui { font-family: "Instrument Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif; }
::selection { background: #173D33; color: #F7F7F3; }

/* ---------- 氛围光：磨砂玻璃需要有东西可折射 ---------- */
body::before {
  content: ''; position: fixed; inset: 0; z-index: -1; pointer-events: none;
  background:
    radial-gradient(44% 38% at 68% 10%, rgba(150, 188, 104, 0.60), transparent 68%),
    radial-gradient(36% 32% at 20% 34%, rgba(38, 132, 120, 0.44), transparent 68%),
    radial-gradient(40% 34% at 88% 58%, rgba(206, 172, 110, 0.50), transparent 70%),
    radial-gradient(34% 30% at 38% 86%, rgba(70, 146, 124, 0.36), transparent 70%),
    radial-gradient(30% 26% at 98% 96%, rgba(28, 112, 106, 0.34), transparent 72%),
    #F2F3EA;
}
@media (max-width: 767px) {
  body::before { background:
    radial-gradient(70% 30% at 20% 4%, rgba(150, 188, 104, 0.55), transparent 70%),
    radial-gradient(64% 28% at 92% 22%, rgba(38, 132, 120, 0.42), transparent 70%),
    radial-gradient(72% 30% at 60% 94%, rgba(206, 172, 110, 0.46), transparent 72%),
    #F2F3EA; }
}

/* ---------- 玻璃卡片：全站唯一表面语言 ---------- */
.glass {
  position: relative;
  border-radius: 22px;
  background: linear-gradient(163deg, rgba(255,255,255,0.64) 0%, rgba(255,255,255,0.36) 56%, rgba(255,255,255,0.48) 100%);
  -webkit-backdrop-filter: blur(26px) saturate(1.55);
  backdrop-filter: blur(26px) saturate(1.55);
  border: 1px solid rgba(255,255,255,0.78);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.92),
    inset 0 -1px 0 rgba(255,255,255,0.35),
    0 1px 2px rgba(13,27,22,0.05),
    0 22px 48px -28px rgba(13,27,22,0.30);
}
.glass-sm { border-radius: 16px; }
/* 弹窗需要更高不透明度，保证选项文字对比度 */
.glass-modal { background: linear-gradient(163deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.80) 100%); }
/* 主卡片：更强投影 + 顶部品牌色描边，用来建立层级 */
.glass-hero {
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.95),
    inset 0 -1px 0 rgba(255,255,255,0.35),
    0 1px 2px rgba(13,27,22,0.05),
    0 32px 64px -32px rgba(13,27,22,0.42);
}
.glass-accent::before {
  content: ''; position: absolute; left: 0; right: 0; top: 0; height: 2px;
  background: linear-gradient(90deg, rgba(23,61,51,0.62) 0%, rgba(78,139,123,0.42) 42%, rgba(78,139,123,0) 88%);
}
.glass-flat { backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2); }
/* 玻璃内部的次级面：不再叠加模糊，只做半透明提亮 */
.glass-in {
  background: rgba(255,255,255,0.58);
  border: 1px solid rgba(255,255,255,0.70);
  border-radius: 14px;
}
.glass-in-soft {
  background: rgba(247,247,243,0.55);
  border: 1px solid rgba(227,229,219,0.70);
  border-radius: 14px;
}

/* ---------- 商品图切换 ---------- */
.stage-img {
  transition: opacity .60s cubic-bezier(.16,1,.3,1), transform 1.1s cubic-bezier(.16,1,.3,1);
  will-change: opacity, transform;
}
.thumb-img { transition: transform .55s cubic-bezier(.16,1,.3,1); }
.thumb-btn { transition: opacity .32s ease, transform .32s cubic-bezier(.16,1,.3,1); }
.thumb-btn:active { transform: scale(.94); }
.thumb-ring { transition: opacity .32s ease; }
.thumb-mark { transition: transform .34s cubic-bezier(.16,1,.3,1), opacity .34s ease; }

/* 首屏 / 卡片入场 */
@keyframes riseIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.rise { animation: riseIn .62s cubic-bezier(.16,1,.3,1) both; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
CSS
printf '</style>\n</head>\n<body>\n<div id="root"></div>\n<script>\n'
cat "$TMP/bundle.js"
printf '</script>\n</body>\n</html>\n'
} > index.html

echo "built: $(wc -c < index.html) bytes"
