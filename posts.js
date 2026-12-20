/* =========================================================
 * 文章数据：想发新文章，就在 POSTS 数组最前面照格式加一个对象。
 * id 唯一（英文/数字）；date 用 YYYY-MM-DD；body 里可直接写 HTML。
 * ========================================================= */
window.POSTS = [
  {
    id: "hello-neo-blog",
    title: "你好，这是我的新博客",
    category: "随笔",
    tags: ["博客", "开始"],
    date: "2026-12-20",
    excerpt: "折腾过几个小网页之后，我终于有了一个完全属于自己的小站。这里会记录学习、项目和一些碎碎念。",
    body: `
      <p>这是我的新博客，部署在 GitHub Pages 上，<strong>不需要自己的服务器，也不用花一分钱</strong>。</p>
      <h2>为什么又做了一个站</h2>
      <p>之前我做过个人主页、旅行记忆相册，也试过把喜欢的音乐放进网页里。东西越攒越多，就想要一个能安静写点文字、把项目都归拢到一起的地方，于是有了这个博客。</p>
      <blockquote>慢慢写，慢慢攒，比一开始就追求完美更重要。</blockquote>
      <h2>这里会放些什么</h2>
      <ul>
        <li>专业学习上的记录，比如 BIM、智能建造和一些软件操作；</li>
        <li>做网页、小工具时踩过的坑和解决办法；</li>
        <li>项目作品和一些生活碎片。</li>
      </ul>
      <p>如果你也在学相关的东西，欢迎通过“关于”页的联系方式找我交流。</p>
    `
  },
  {
    id: "deploy-to-github-pages",
    title: "零成本把静态网页部署到 GitHub Pages",
    category: "教程",
    tags: ["GitHub", "Pages", "部署"],
    date: "2026-12-18",
    excerpt: "只要你的项目是纯 HTML/CSS/JS，就能免费放到 GitHub Pages。本文记录建仓库、推代码、开启 Pages 的完整流程。",
    body: `
      <p>GitHub Pages 可以免费托管静态网站，适合个人主页、博客和作品展示。下面是我自己走通的流程。</p>
      <h2>1. 新建仓库</h2>
      <p>在 GitHub 上新建一个公开仓库，例如 <code>my-blog</code>。如果希望地址是 <code>用户名.github.io</code>，仓库名要正好是 <code>用户名.github.io</code>；普通项目仓库的地址则是 <code>用户名.github.io/仓库名/</code>。</p>
      <h2>2. 推送代码</h2>
      <p>把 <code>index.html</code> 放在仓库根目录，然后提交推送：</p>
      <pre><code>git init
git add .
git commit -m "deploy blog"
git branch -M main
git remote add origin https://github.com/用户名/仓库名.git
git push -u origin main</code></pre>
      <h2>3. 开启 Pages</h2>
      <p>进入仓库的 <strong>Settings → Pages</strong>，把 Source 设为 <em>Deploy from a branch</em>，分支选择 <code>main</code>、目录选择 <code>/(root)</code>，保存。等待一两分钟，页面顶部会出现访问地址。</p>
      <blockquote>如果打开是 404，先确认 index.html 是否在所选分支的根目录，再等一会儿或强制刷新缓存。</blockquote>
      <h2>4. 更新内容</h2>
      <p>以后每次修改并 <code>git push</code>，Pages 会自动重新发布。这个博客本身就是用这种方式上线的。</p>
    `
  },
  {
    id: "bim-learning-notes",
    title: "我的 BIM 与智能建造学习路线记录",
    category: "学习",
    tags: ["BIM", "智能建造", "笔记"],
    date: "2026-12-10",
    excerpt: "从识图、Revit 建模，到施工模拟和二次开发，把零散的学习内容整理成一条相对清晰的路线。",
    body: `
      <p>作为相关专业的学生，我把目前接触到的内容简单梳理一下，方便后面查漏补缺。</p>
      <h2>基础能力</h2>
      <ul>
        <li><strong>工程识图与构造</strong>：看懂平立剖、节点详图，了解常见构造做法；</li>
        <li><strong>建模软件</strong>：Revit 的建筑、结构、机电建模，族的制作与参数化；</li>
        <li><strong>工程量与出图</strong>：明细表、图纸集、标注与打印导出。</li>
      </ul>
      <h2>进阶方向</h2>
      <ul>
        <li>Navisworks 碰撞检查与施工模拟；</li>
        <li>进度、成本与模型关联（4D / 5D）；</li>
        <li>Dynamo 可视化编程，以及用 Python / 前端做小工具和展示页面。</li>
      </ul>
      <blockquote>软件只是工具，真正难的是理解工程本身；技术要为现场问题服务。</blockquote>
      <p>后续我会把具体的操作笔记和遇到的报错单独整理成文章。</p>
    `
  },
  {
    id: "my-little-projects",
    title: "我做过的几个小网页",
    category: "项目",
    tags: ["前端", "作品", "GitHub"],
    date: "2026-12-05",
    excerpt: "从个人主页到 Three.js 相册，再到带背景音乐的小站，记录我边学边做的几个练手项目。",
    body: `
      <p>比起只看教程，动手做出能打开的东西更有成就感。这是我最近完成的几个小项目。</p>
      <h2>个人主页</h2>
      <p>包含相册、快捷访问、合作伙伴等板块，并加入了可手动开关的背景音乐，部署在 GitHub Pages 上。</p>
      <h2>旅行记忆树</h2>
      <p>基于 Three.js 的相册项目，把照片放到一棵可交互的记忆树上，从别人的开源项目迁移并部署到了自己的仓库。</p>
      <h2>这个博客</h2>
      <p>纯 HTML/CSS/JavaScript 实现，无需后端和数据库，支持搜索、分类、归档与文章阅读，加载快也方便维护。</p>
      <p>它们的共同点是：<strong>都能免费部署、都在我的 GitHub 仓库里、都还会继续改</strong>。</p>
    `
  }
];
