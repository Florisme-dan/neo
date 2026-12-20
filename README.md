# 小老头的博客（neo）

一个**零构建、零后端、零依赖**的纯静态博客，可直接部署到 GitHub Pages。
毛玻璃深色风格，支持文章搜索、分类筛选、归档时间线、快捷导航和关于页，适配手机端。

## 本地预览

直接双击 `index.html` 也能打开；或在本目录启动一个静态服务器：

```bash
python -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 如何修改

- **个人信息 / 社交链接 / 快捷导航**：编辑 `config.js`，字段都有中文注释。
- **新增文章**：打开 `posts.js`，在 `POSTS` 数组最前面复制一段文章对象，改 `id / title / category / tags / date / excerpt / body`。
  - `body` 里直接写 HTML（`<h2>`、`<p>`、`<ul>`、`<code>`、`<blockquote>` 等）。
- **样式颜色**：编辑 `styles.css` 顶部 `:root` 里的 CSS 变量。

## 部署到 GitHub Pages

1. 把本目录全部文件推送到 `https://github.com/Florisme-dan/neo.git` 的 `main` 分支根目录。
2. 打开仓库 **Settings → Pages**：
   - Source 选择 **Deploy from a branch**；
   - Branch 选择 `main`、目录选择 `/ (root)`，保存。
3. 等待 1–2 分钟，访问：<https://florisme-dan.github.io/neo/>

> 若显示 404：确认 `index.html` 已在 `main` 根目录，并强制刷新（Ctrl+F5）。

## 技术说明

- 原生 HTML/CSS/JavaScript，哈希路由（`#/post/...`），放在项目子路径下也能正常运行。
- 不依赖任何 CDN、字体或外部图片，避免加载失败；头像/标识使用文字与渐变。
- 文章内容为站点自有示例文案，可自由替换。
