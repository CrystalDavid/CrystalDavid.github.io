# David 的个人主页

展示我的教育经历、研究兴趣、论文和项目。网站使用 Astro 构建，发布在 [crystaldavid.github.io](https://crystaldavid.github.io/)。

## 本地运行

推荐 Node.js 24，最低版本为 22.22。在项目根目录运行：

```sh
npm ci
npm run dev
```

打开 [本地首页](http://127.0.0.1:4321/)。发布前运行 `npm run check` 和 `npm run build`，用 `npm run preview` 预览生产版本。

## 维护约定

更新介绍、教育经历、论文或项目时，编辑 [profile.ts](src/data/profile.ts)。网站正文、图片替代文本和无障碍标签统一使用英文。

- [实现与内容来源](docs/implementation.md)记录页面结构、图片用途、论文署名和公开范围。
- [视觉规范](docs/design.md)记录字体、颜色、间距及桌面和手机布局。
- [部署与验证](https://github.com/CrystalDavid/CrystalDavid.github.io/blob/main/docs/deployment.md)说明 GitHub Pages 的构建、测试和发布流程。
