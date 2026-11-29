# 网站实现说明

## 结构

网站使用 Astro 静态生成、UnoCSS、浏览器原生导航和本地 Nunito 字体。依赖版本由包清单和锁文件管理；访客下载静态 HTML、样式、资源及少量导航高亮脚本。

| 位置 | 职责 |
| --- | --- |
| `src/pages/index.astro` | About Me、Education、Research Interests、Publications、Projects，及随滚动更新的导航高亮 |
| `src/pages/404.astro` | 未找到页面及返回首页入口 |
| `src/components/BaseLayout.astro` | 页面框架、元数据、字体预加载和 favicon |
| `src/components/Sidebar.astro` | 头像、姓名、Email/GitHub 图标与栏目导航 |
| `src/components/Education.astro` | 教育时间轴 |
| `src/components/Thumbnail.astro` | 论文与项目的响应式缩略图 |
| `src/assets/images/` | 头像和论文／PPT-Agent 原始图片及无损 WebP 校徽 |
| `src/content/profile.ts` | 个人信息、教育经历、栏目导航、项目与论文资料 |
| `src/styles/global.css` | 全站视觉与响应式规则 |
| `src/pages/[...file].ts` | 根据站点域名生成 robots.txt、发布字体许可证，并将两张 WebP 源图输出到固定的 PNG 图标和分享地址 |

构建仅生成首页和 404 两个 HTML 页面，站点地图仅收录首页。数据仅保留当前英文内容。UnoCSS 按需生成 preflight，保留基础 reset；小体积公共样式在构建时内联到 HTML，避免首次渲染等待额外的样式表请求。字体与图片使用独立缓存资源。数值设计规则统一维护在 [视觉规范](typography.md)。

## 页面与交互

桌面为左侧 sticky 个人资料和导航、右侧原生滚动内容；小屏幕导航在个人信息下方自然换行。导航顺序与正文一致，使用 `#about`、`#education`、`#interests`、`#publications`、`#projects`。404 中的导航链接指向首页对应位置。

Education 使用时间轴布局，桌面按年份、分隔线、南科大校徽、学校及学位专业排列。学校全称 Southern University of Science and Technology 与完整学位专业 Bachelor’s degree in Data Science and Big Data Technology 均直接显示。学位名称始终保持单行，桌面可向右侧留白延伸，窄屏只在学位行内横向滚动；手机将年份独立放在上方。侧栏使用编号导航，当前项高亮。栏目在滚动范围允许时对齐桌面头像上沿或单栏顶部留白；页尾留白与 About Me 上方的布局留白相同。板块保持实际内容高度，接近页尾的锚点遵循浏览器的滚动范围限制。样式及尺寸见 [视觉规范](typography.md)。

论文只展示标题、作者、配图及可用外链；项目展示单张配图、名称、类别和 Code/Demo 链接。所有论文及项目标题均为无链接的蓝黑色文字；ProME 通过 arXiv 按钮访问外部预印本页，项目图片及 Code 按钮指向 GitHub。About Me 中的学校名称为普通正文，不带链接。侧栏导航保持加粗，About Me 正文和研究兴趣使用普通字重。作者名单在自身区域横向滚动。

导航通过浏览器原生 hash 直接定位章节。IntersectionObserver 观察标题是否越过顶部定位线，以及最后一个项目是否到达页尾留白线，仅在越过这些边界时读取位置并更新 aria-current；到达页底时高亮 Projects，离开页底时恢复栏目位置判断。requestAnimationFrame 合并同一帧中的观察回调。ResizeObserver 在布局尺寸改变后更新观察范围，字体就绪、窗口变化和历史页面恢复时也会校准。没有逐帧滚动监听、滚轮接管或持续运行的动画循环。直接链接、键盘操作和浏览器前进后退均保留原生行为。

在支持 overflow-clip-margin 的浏览器中，导航使用布局与绘制包含，将当前项更新的独立绘制范围限制在导航内，不对正文提升图层。裁剪留白覆盖键盘焦点轮廓；不支持时保留普通导航绘制，避免裁掉焦点提示。

首页与 404 之间使用普通文档导航，栏目点击直接定位，不添加平滑跳转、整页淡入淡出或惯性滚动。所有页面固定浅色，仅输出英文，并尊重减少动态效果偏好。禁用 JavaScript 时栏目锚点和外链仍正常工作；导航脚本仅在首页加载，负责当前栏目的视觉提示。404 不加载 JavaScript，导航直接链接到首页对应栏目。

## 字体与资源

字体采用 [Fontsource Nunito](https://fontsource.org/fonts/nunito/use) 的 `@fontsource/nunito` 5.3.0 发布文件：`nunito-latin-400-normal.woff2`、`nunito-latin-700-normal.woff2` 及对应的 Latin Extended 文件。它们均直接保存发行包中的原始字节，不运行字体重写或额外分集处理。许可证来自同一发行包，保存在 `src/assets/fonts/nunito-license.txt`。

页面高优先级预加载实际使用的两档 Latin 字体；Latin Extended 由标准 unicode-range 按需加载，不预加载。字体与样式引用同一构建资源地址，内容哈希保证字体更新时缓存正确失效。保留上游字体原文件及浏览器标准渲染，避免自定义字形提示或改写字体。全站共用 `'Nunito', sans-serif`，保留 `font-display: block` 与 `font-synthesis: none`，不使用系统判断、字体度量校准或浏览器专用字体平滑属性。没有额外字体加载脚本、文字图层提升或透明度动画。404 返回箭头使用现有 SVG 图标。视觉规格与加载体积见 [视觉规范](typography.md)。

| 图片 | 用途 |
| --- | --- |
| `src/assets/images/avatar.webp` | CrystalDavid 的 GitHub 头像原图 |
| `src/assets/images/sustech-emblem.webp` | 南方科技大学官方校徽的无损 WebP，用于教育经历 |
| `src/assets/images/prome-framework.webp` | ProME 两阶段方法框架 |
| `src/assets/images/gra-flow-correction.webp` | GRA-Flow 第 10 页图 2 的修正分解 |
| `src/assets/images/recast-framework.webp` | RECAST 第 3 页图 1 的方法框架 |
| `src/assets/images/ppt-agent-welcome.webp` | PPT-Agent 单张真实欢迎界面 |
| `src/assets/images/evidence-tracker-workflow.webp` | Evidence Tracker 的证据核查与审计流程示意图 |

Evidence Tracker 图示包含失败状态，是流程说明，不是产品截图或实验结果。全部配图完整显示，不叠加标签。论文和两个项目的图片通过 Astro Picture 在构建时生成响应式 AVIF 和 WebP，优先提供 AVIF；浏览器按显示宽度及像素密度选择版本，外框尺寸固定，延迟加载不会改变页面布局。头像使用相同的响应式格式，设置固定尺寸并高优先级加载；头像和缩略图的原始素材保留在源码中。输出宽度与质量参数统一记录在 [视觉规范](typography.md)。闪电图标取自 `src/assets/images/favicon.webp`（32×32），分享卡片取自 `src/assets/images/social.webp`（1200×630）。构建时生成 PNG，页面分别通过 favicon 和 Open Graph 声明引用。无第三方字体 CDN、追踪器、登录或运行时后端。

南科大校徽来自[官网学校标识页](https://www.sustech.edu.cn/zh/school_logo.html)的[原始 PNG](https://www.sustech.edu.cn/uploads/logo1.png)。源码以无损 WebP 保存，解码像素、色彩和比例与来源一致，不重绘或改色；构建通过导入地址直接输出带内容哈希的文件，不再次编码。按布局尺寸等比显示。

本地查看和构建命令见 [README](../README.md)。
