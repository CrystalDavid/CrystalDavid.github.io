# David 的个人网站源码

本目录保留个人主页源码、图片、字体与设计规范，供后续查看和修改。

网站使用 Astro、UnoCSS、浏览器原生导航和本地 Nunito 字体。页面为英文，白色背景、蓝黑文字和蓝色交互文字；桌面左侧为 sticky 个人信息与栏目导航，右侧原生滚动，小屏幕使用单栏和换行导航。

## 文件结构

| 位置 | 用途 |
| --- | --- |
| `src/pages/` | 网页路由、首页栏目和导航交互 |
| `src/ui/` | 页面布局、侧栏与响应式缩略图组件 |
| `src/ui/global.css` | 全局样式与响应式布局 |
| `tests/` | 构建后由 `npm test` 执行的网站回归测试 |
| `src/data/profile.ts` | 首页介绍、研究兴趣、教育经历、项目与论文 |
| `src/ui/icons/` | 邮件、GitHub 和站点图标 |
| `src/ui/fonts/` | Nunito 字体与原版许可证 |
| `src/data/images/` | 头像、校徽、论文与项目配图 |
| `docs/` | 视觉规范、实现说明和研究资料来源 |
| `package.json`、`package-lock.json` | 项目命令与锁定的依赖版本 |
| `configs/` | 构建、样式和类型检查配置 |

## 修改位置

- 个人资料、研究兴趣、教育经历、项目和论文：`src/data/profile.ts`
- 首页栏目布局、教育时间轴与导航高亮：`src/pages/index.astro`
- 侧栏和栏目导航：`src/ui/Layout.astro`；邮件与 GitHub 图标：`src/ui/icons/email.webp`、`src/ui/icons/github.webp`
- 头像与校徽：`src/data/images/avatar.webp`、`src/data/images/sustech-emblem.webp`
- 论文及项目配图：`src/data/images/`（含 Evidence Tracker 流程图）
- 字体、颜色、间距及响应式布局：`src/ui/global.css`
- 页面元数据、图标和字体预加载：`src/ui/Layout.astro`

首页依次展示 About Me、Education、Research Interests、Publications 和 Projects。构建生成首页及对应的站点地图。论文保留标题、作者、配图及已有 arXiv 外链，项目提供 Code/Demo。修改研究内容前，核对来源、署名及公开范围。

图片源文件统一使用 WebP，闪电图标只维护一张。头像、论文与项目配图由 Astro 在构建时生成响应式 AVIF 和 WebP，浏览器按显示尺寸选择合适的图片，并优先加载 AVIF。校徽使用保留原始像素的无损 WebP。Nunito 使用未经改写的上游固定字重文件，字体与构建图片通过内容哈希地址引用。

## 本地查看

建议使用 Node.js 24，最低要求为 Node.js 22.22。在本目录运行：

```powershell
npm ci
npm run dev
```

默认地址为 `http://127.0.0.1:4321/`。

检查类型、生成静态页面并预览：

```powershell
npm run check
npm run build
npm test
npm run preview
```

通过终端显示的 HTTP 地址预览页面，不要直接双击生成的 HTML。

发布流程见仓库中的[部署与验证](https://github.com/CrystalDavid/CrystalDavid.github.io/blob/main/docs/deployment.md)。

## 说明与规范

- [视觉规范](docs/design.md)：字体、颜色、字号、行高与间距的唯一规范。
- [实现说明](docs/implementation.md)：代码结构、页面行为、字体加载及图片用途。

## 维护约定

本目录保存可重新构建的当前网站源码。编辑前核对已有修改，按用途查阅上面的视觉规范和实现说明。正文、元数据、替代文本与无障碍标签统一使用英文。更新论文和项目时保留来源、署名、结论和已知限制。

界面修改后核对桌面与手机布局、浅色和深色浏览器偏好下的浅色页面、图片、键盘导航与横向溢出；关闭 JavaScript 后仍可阅读和跳转。视觉数值同步到视觉规范与全局 CSS。代码或配置变更后运行类型检查和构建；构建后运行 `npm test` 验证首页与资源。仅修改文档时核对事实和本地链接。