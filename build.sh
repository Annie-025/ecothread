#!/bin/bash
# 拼装单文件 index.html
# JSX 与 Tailwind 均在构建期预编译，运行时不依赖 Babel / Tailwind CDN
set -e
cd "$(dirname "$0")" || exit 1

TMP=.build
mkdir -p "$TMP"

# 1) 拼接源码
cat data.js ui.jsx home.jsx browse.jsx drawer.jsx app.jsx > "$TMP/bundle.jsx"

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
html, body { background: #F7F7F3; }
body { font-family: "Instrument Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.font-display { font-family: "Instrument Serif", "Songti SC", "Noto Serif SC", serif; font-feature-settings: "lnum" 1; }
.font-ui { font-family: "Instrument Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif; }
::selection { background: #173D33; color: #F7F7F3; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
CSS
printf '</style>\n</head>\n<body>\n<div id="root"></div>\n<script>\n'
cat "$TMP/bundle.js"
printf '</script>\n</body>\n</html>\n'
} > index.html

echo "built: $(wc -c < index.html) bytes"
