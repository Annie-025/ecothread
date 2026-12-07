#!/bin/bash
# 拼装单文件 index.html（JSX 由 Babel standalone 在浏览器端转译）
cd "$(dirname "$0")" || exit 1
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
<script src="https://cdn.tailwindcss.com/3.4.5"></script>
<script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js"></script>
<script>
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        display: ['"Instrument Serif"', '"Songti SC"', '"Noto Serif SC"', 'serif'],
        ui: ['"Instrument Sans"', '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'system-ui', 'sans-serif']
      }
    }
  }
};
</script>
<style>
  body { font-family: "Instrument Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif; }
  .font-display { font-family: "Instrument Serif", "Songti SC", "Noto Serif SC", serif; font-feature-settings: "lnum" 1; }
  .font-ui { font-family: "Instrument Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif; }
</style>
</head>
<body class="bg-[#F7F7F3]">
<div id="root"></div>
<script type="text/babel" data-presets="react">
HEAD
cat data.js
echo
cat ui.jsx
echo
cat home.jsx
echo
cat browse.jsx
echo
cat drawer.jsx
echo
cat app.jsx
printf '</script>\n</body>\n</html>\n'
} > index.html
echo "built: $(wc -c < index.html) bytes"
