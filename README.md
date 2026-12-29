> 2026-12-30 · [雅歌网页字体 YAGE-WEB-FONT-001](AGENTS.md) · 交接必读。新增文字使用分包字库，中文中的英文和数字按 Source Sans 3 独立取字重。详见[共享规范](https://github.com/Sophie-su-81/SKILL-ai-ecosystem/blob/main/knowledge/YAGE-WEB-FONT-001.md)。本次仅同步文档和审核要求。

## 2026-12-24 · CIS 1.5 §7.6 分享图整改

正式 Worker `1be1039b-d76b-404b-b4b5-b2593ecdeedf`，保留整个原静态资产包，仅更新首页分享元数据，音乐文件未改动。

通用横图恢复已确认 V3 原件，方图按规范网址一次分配固定值；未经创始人确认的自制专图不作为链接卡片。保留正文、功能、数据库和 API。通用横图 https://home.dailylight.space/media/share-v3.jpg。
- https://journal.dailylight.space/ → https://home.dailylight.space/media/wechat-B-clay.png

网页自带 OG 与 image_src 可供平台读取，不宣称微信真机显示验收。后续发版保持已确认分配，专题专图须预览确认。

## 2026-12-24 · 分享预览

正式站 journal.dailylight.space 目前直接发布单篇故事作为根入口（不是目录页）。2026-12-24 的 Worker 版本 `6755fa2a-78c3-4518-b311-c9fd42320d6c` 复用完整原资产包、仅首页注入分享元数据并提供两张新图，原音频与目录、脚本、字体资产不重新上传或修改。上一版本 `b9477cf8-dc31-4111-9d39-aa5103d9d990`。以后重新打包时，保留现有入口和所有资产，把源 HTML 的分享元数据及两张 JPG 放到网站根路径；不得只上传 HTML 或丢失音频。

仅新增 HTML 静态 Open Graph、Twitter Card 和 image_src 元数据；新增同源 1200×630 JPEG 与 600×600 方形 JPEG。正文、功能、数据库和 API 不变。发布后检查 HTML 原始响应和两个图片地址；如需撤销，反向提交本次变更，不强推。

# 雅歌 · 创作手记

[第 01 篇 · 千年一瞬 × 一眼万年](stories/001/index.html)

静态网站。根目录 index.html 是手记目录，单篇入口为 stories/001/index.html。保留目录层级即可放在站点根目录或任意子路径，无需构建。可用 python3 -m http.server 8000 在仓库根目录预览。未配置域名及自动部署。

- assets/ 包含原版纵向标识、字体、播放器与样式。中文为 Noto Serif CJK SC 本篇字集，英文为 Source Sans 3 Italic。新增文字时请扩充子集，字体许可见 OFL.txt。
- alley.webp 为 AI 创作的双联画。两首 MP3 仅改文件名。qian.mp3 是《千年一瞬》，yi.mp3 是《一眼万年》。版权归各自权利人所有。
- 歌词按钮的 data-i 为曲序（从 0 开始），data-t 是从原录音起算的秒数。点击从该处继续播放，切换时自动暂停上一首。托管应支持 audio/mpeg 和 HTTP Range 请求，便于移动端跳转。
- 新篇目录为 `stories/NNN/index.html`，复用 `assets/`，在目录页增加链接。详见下方固定命名规则。

## 2026-12-21 · 第 01 篇修订

- 正式分支 `main`，测试分支 `feature/journal-01-dialogue`，回滚基线 `rollback/2026-12-21-before-dialogue`（b8b624a）。由测试分支提交 PR。需要撤回时，从最新 main 新建修复分支，反向提交此次合并并走 PR，不强推。
- 目录和单篇左上角纵标按本期指定由 150px 缩至 45px，仅本期例外，不变更 CIS。单篇页脚 mineral.png 来自 Dailylight 仓库 color-studio 分支 public/index.html 的「矿物艺术」透明字标导出，3840 × 1431，色值 #83A9C1、#85B39C、#D07868。
- 增补引言、矮墙段落与八行后记对照。引言的两句为创作独白，未写入歌曲。更新本地字集与资源版本。两首原始音频未改动。
- 旧播放器设置 currentTime 后直接播放，服务器忽略 Range 时可能从零开始。新版等待元数据，静音校验落点，失败时从同源读取完整 MP3，以本页内存 Blob URL 再次定位。首次备用加载可能多下载一首原曲，离开页面后释放。建议托管继续支持 206、audio/mpeg；若设置 CSP，允许 media-src 'self' blob: 和 connect-src 'self'。无新外部依赖。
- 验收用 Chromium 本地文件和不支持 Range 的 HTTP 静态服务。逐点验证 7 组对照与尾句共 15 个入口，检查落点误差小于 1 秒且只有一轨播放。快速从 05:05 切到 01:20，暂停后拖动、关闭。检查 320/390/768/1440px 宽度。上线后另验目标域名的缓存和真机播放。

## 2026-12-29 · 创作手记 02《原来我们彼此需要》

- 新篇 `stories/002/index.html`，预定正式地址 `https://journal.dailylight.space/stories/002`。根目录恢复为手记目录（第 02 篇在前，第 01 篇在后）。
- 本篇来自创始人对北辰青年六年、YESGO 九期、上海封城时伙伴线上陪伴、六城院长及广州总部相聚的回忆。六点光为抽象原创插画，不是真实活动照片。
- 本篇试听为创始人于 2026-12-30 确认的《原来我们彼此需要 YESGO纪念版.wav》直转 320 kbps MP3（`stories/002/audio/bici-yesgo.mp3`，4 分 20 秒、10.4 MB）；不额外调音、调速或混音。保留手动播放、原生音频进度控件。
- 新篇单独 CSS、Noto Serif CJK SC 中文字符子集（WOFF，许可见 assets/OFL.txt），保留第 01 篇正文字体、播放器、原图和原音频，不合并历史 PR #2。页脚仍使用原矿物艺术 PNG。分享图沿用原站已确认通用模板。
- 发布准备：`python3 scripts/build_release.py /tmp/journal-release-02`。输出保留旧根目录音频和插画路径作为兼容文件；目录根页和两个独立手记目录均包含完整本地资源。旧正式站曾直接送出 01 故事，故上线前必须核对现有 Worker 资产、部署版本和回滚点，使用已有 Worker 更新静态资产而不是创建另一服务。请勿仅上传 HTML；不修改 DNS、其他 Worker 或数据。发布后核验根目录、两篇深链接、音频 Range、手机阅读和原站缓存。
- GitHub 提交不等于 Cloudflare 正式域名已更新；实际通过 API 发布并通过 HTTP 验证后才标记上线。

## 创作手记 02 · 影像评审版

- 根据创始人 2026-12-30（上海时间）的反馈，将抽象占位图替换为五幅符合 CIS V1.5 §5.1–5.3 的 AI 诗意艺术影像，正文 **逐字保留**，01 篇不变。影像均为 AI 艺术意象，非历史现场；按创始人确认移除各图下可见图注，保留替代文字和影像来源记录。
- 封面、深夜、封城窗灯、六城茶桌、未来一起唱歌为独立图位；两档 WebP/响应式、正文懒加载。原抽象 SVG 保留不再引用，旧版可回滚。生成指令见 stories/002/images/README.md。

## 固定网址命名规则（2026-12-30 创始人确认）

- 正式独立网址：`https://journal.dailylight.space/stories/NNN`，只使用三位十进制数字，从 001 开始，按新增顺序递增，不含歌名、拼音、日期或其他 slug；已分配编号永不因标题修订而改变，也不重用。
- 001：千年一瞬 × 一眼万年；002：原来我们彼此需要；下一篇是 003，以此类推。
- 源文件：`stories/NNN/index.html`；该篇独立音频与图片放在同目录下的 `audio/` 与 `images/`（既有 001 封面保留在原层级）。目录页链接、canonical 和 og:url 一律指向无尾斜杠的 `/stories/NNN`。因为无尾斜杠 URL 会改变相对路径解析， HTML 的跨页链接和媒体、CSS、JS 资源均使用从根路径开始的 URL。
- 发布时 Worker 静态资产配置 `html_handling: drop-trailing-slash`，以无尾斜杠地址为正式入口；旧命名 `001-yiyan-wannian`、`002-bici-xuyao` 只保留向数字网址的 301 兼容跳转（`_redirects`），以及旧 HTML 的资源路径兼容；原来的站点根目录音频和封面亦保留。新篇不要再建立歌名 slug。
- 每次发版验证目录根页、数字独立网址、旧网址跳转、音频 Range、图像、canonical/og:url，并确认未修改过往正文及原始音频。正式链接必须在实际 Cloudflare 部署成功并 HTTP 验收后才宣称生效。

- Cloudflare 正式 Worker：`journal-dailylight`，现有路由 `journal.dailylight.space/*`。使用仓库 `worker.mjs` 与构建产物完整静态资产；旧入口定向跳转，旧资源继续可访问。部署前取当前版本作为回滚点，禁止变更 DNS 或其他 Worker。

### 2026-12-30 发布验收

- 正式 Worker v7 `530ca6a1-0370-4278-b905-834df3402c9a` 已于上海时间 00:52 发布，100% 流量；回滚版本 `0cc07369-253e-419c-b3fd-d6700733a077`。代码 PR #7 / main `33c86f98108d5634cbaeec31c9c51ec77e5ff225`。
- 根目录、`/stories/001`、`/stories/002` 均 HTTP 200；两条历史独立入口 301 至数字网址，尾斜杠 307 至无尾斜杠。所有新配图及共用资产均返回 200 并逐字节匹配；新版音频完整 GET 与已确认的原转码 Git blob 一致。当前测试通道 Range 请求返回完整 200，未确认 206；保留 001 播放器已有完整音频 fallback，真机拖动待检查。
- 图片生成记录 Markdown 仅供仓库协作，不作为正式公开网页。Cloudflare API 按既有 Worker 发布，凭据不写入源码。

## 2026-12-30 · 页眉与创作手记 02 编辑修订

- 目录、001、002 页眉统一使用已确认雅歌中英文横版墨黑 SVG，宽 240px（CIS 最小尺寸）；原 001 正文与媒体不改。
- 创始人订正 YESGO 行动数量为九期，目录、正文、分享及描述元数据全部同步。02 正文仅重点句加粗，保留阅读节奏；按创始人示例使用「我们终将活成自己想要的模样」。正文既有图、音频、网址、配色及结构不变。

- 正式 Worker v8 `2b17b13c-ba6d-4fe8-9b64-ffdbc0de5ccd` 已 100% 发布，回滚到 v7 `530ca6a1-0370-4278-b905-834df3402c9a`；PR #8 / main `66f6eb51e64f5d42333b4ae1dc241500750214e9`。正式根目录及 001/002 页眉、两篇正文核验匹配，02 共有 9 个 strong，九期同步、旧八期为零。新 SVG、CSS、普通与 Bold WOFF、02 MP3 和封面 HTTP 200 且字节校验一致。终端 Chromium 缺底层可执行文件，未做真机布局截图验收。

- 创始人于 2026-12-30 01:12 确认创作手记页眉横版 Logo 缩至原 60%，即 144px 宽，保持原比例。此为创作手记专项例外，不自动修改 CIS 通用最小尺寸或其他网站。
- 正式 Worker v9 `7d689701-a232-4769-a5ea-d755067ca597` 100% 发布；回滚 v8 `2b17b13c-ba6d-4fe8-9b64-ffdbc0de5ccd`。根目录及两篇返回 200，新 HTML 声明宽144/高21，CSS v4 确认宽144px 和 flex-basis144px；未改其他站点。
