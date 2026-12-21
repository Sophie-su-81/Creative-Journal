# 雅歌 · 创作手记

[第 01 篇 · 千年一瞬 × 一眼万年](stories/001-yiyan-wannian/index.html)

静态网站。根目录 index.html 是手记目录，单篇入口为 stories/001-yiyan-wannian/index.html。保留目录层级即可放在站点根目录或任意子路径，无需构建。可用 python3 -m http.server 8000 在仓库根目录预览。未配置域名及自动部署。

- assets/ 包含原版纵向标识、字体、播放器与样式。中文为 Noto Serif CJK SC 本篇字集，英文为 Source Sans 3 Italic。新增文字时请扩充子集，字体许可见 OFL.txt。
- alley.webp 为 AI 创作的双联画。两首 MP3 仅改文件名。qian.mp3 是《千年一瞬》，yi.mp3 是《一眼万年》。版权归各自权利人所有。
- 歌词按钮的 data-i 为曲序（从 0 开始），data-t 是从原录音起算的秒数。点击从该处继续播放，切换时自动暂停上一首。托管应支持 audio/mpeg 和 HTTP Range 请求，便于移动端跳转。
- 新篇另建 stories/编号-短名/，复用 assets/，在目录页增加链接。
