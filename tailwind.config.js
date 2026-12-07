/** Tailwind 构建配置：content 只扫描源码，避免把生成的 index.html 再扫一遍 */
module.exports = {
  content: ['./data.js', './ui.jsx', './quiz.jsx', './home.jsx', './browse.jsx', './drawer.jsx', './app.jsx'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Instrument Serif"', '"Songti SC"', '"Noto Serif SC"', 'serif'],
        ui: ['"Instrument Sans"', '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
