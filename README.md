# 图片优化 · journal · 2026-12-24

目录与第一篇使用 assets/web-26/ 网页图。保留原始 PNG、双联画和 MP3。标识按 3–4 倍显示尺寸提供透明 WebP，页脚延迟加载，封面从 1254px 缩至 900px。线上根路径与仓库目录结构不同，发布单篇到根目录时需同时复制 assets/web-26/ 并沿用相对路径调整。

- 功能分支 `feature/journal-webp-20261224`，回滚点 [rollback/2026-12-24-before-journal-webp](https://github.com/Sophie-su-81/Creative-Journal/tree/rollback/2026-12-24-before-journal-webp)（20c28a5fb55665826b27ad2081b6385cd07e20ef）。原文件保留在原路径，WebP 独立命名。回滚请反向提交本次改动并核验图片、缓存和分享，不强推。

---

# 雅歌 · 创作手记

[第 01 篇 · 千年一瞬 × 一眼万年](stories/001-yiyan-wannian/index.html)

静态网站。根目录 index.html 是手记目录，单篇入口为 stories/001-yiyan-wannian/index.html。保留目录层级即可放在站点根目录或任意子路径，无需构建。可用 python3 -m http.server 8000 在仓库根目录预览。未配置域名及自动部署。

- assets/ 包含原版纵向标识、字体、播放器与样式。中文为 Noto Serif CJK SC 本篇字集，英文为 Source Sans 3 Italic。新增文字时请扩充子集，字体许可见 OFL.txt。
- alley.webp 为 AI 创作的双联画。两首 MP3 仅改文件名。qian.mp3 是《千年一瞬》，yi.mp3 是《一眼万年》。版权归各自权利人所有。
- 歌词按钮的 data-i 为曲序（从 0 开始），data-t 是从原录音起算的秒数。点击从该处继续播放，切换时自动暂停上一首。托管应支持 audio/mpeg 和 HTTP Range 请求，便于移动端跳转。
- 新篇另建 stories/编号-短名/，复用 assets/，在目录页增加链接。

## 2026-12-21 · 第 01 篇修订

- 正式分支 `main`，测试分支 `feature/journal-01-dialogue`，回滚基线 `rollback/2026-12-21-before-dialogue`（b8b624a）。由测试分支提交 PR。需要撤回时，从最新 main 新建修复分支，反向提交此次合并并走 PR，不强推。
- 目录和单篇左上角纵标按本期指定由 150px 缩至 45px，仅本期例外，不变更 CIS。单篇页脚 mineral.png 来自 Dailylight 仓库 color-studio 分支 public/index.html 的「矿物艺术」透明字标导出，3840 × 1431，色值 #83A9C1、#85B39C、#D07868。
- 增补引言、矮墙段落与八行后记对照。引言的两句为创作独白，未写入歌曲。更新本地字集与资源版本。两首原始音频未改动。
- 旧播放器设置 currentTime 后直接播放，服务器忽略 Range 时可能从零开始。新版等待元数据，静音校验落点，失败时从同源读取完整 MP3，以本页内存 Blob URL 再次定位。首次备用加载可能多下载一首原曲，离开页面后释放。建议托管继续支持 206、audio/mpeg；若设置 CSP，允许 media-src 'self' blob: 和 connect-src 'self'。无新外部依赖。
- 验收用 Chromium 本地文件和不支持 Range 的 HTTP 静态服务。逐点验证 7 组对照与尾句共 15 个入口，检查落点误差小于 1 秒且只有一轨播放。快速从 05:05 切到 01:20，暂停后拖动、关闭。检查 320/390/768/1440px 宽度。上线后另验目标域名的缓存和真机播放。
