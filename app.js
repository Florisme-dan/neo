/* =========================================================
 * 极简哈希路由 + 渲染逻辑（无需构建、无外部依赖）
 * ========================================================= */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var POSTS = (window.POSTS || []).slice().sort(function (a, b) {
    return String(b.date).localeCompare(String(a.date));
  });

  var app = document.getElementById("app");
  var state = { keyword: "", category: "全部" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function stripHtml(html) {
    var d = document.createElement("div");
    d.innerHTML = String(html || "");
    return (d.textContent || "").replace(/\s+/g, " ");
  }
  function categories() {
    var set = {};
    POSTS.forEach(function (p) { if (p.category) set[p.category] = true; });
    return ["全部"].concat(Object.keys(set));
  }
  function filteredPosts() {
    var kw = state.keyword.trim().toLowerCase();
    return POSTS.filter(function (p) {
      var matchCat = state.category === "全部" || p.category === state.category;
      if (!matchCat) return false;
      if (!kw) return true;
      var hay = [p.title, p.category, (p.tags || []).join(" "), p.excerpt, stripHtml(p.body)].join(" ").toLowerCase();
      return hay.indexOf(kw) !== -1;
    });
  }

  /* ---------------- 首页 ---------------- */
  function statMarkup() {
    return (CFG.stats || []).map(function (s) {
      return '<div class="stat"><strong>' + esc(s.value) + '</strong><span>' + esc(s.label) + "</span></div>";
    }).join("");
  }
  function cardMarkup(p) {
    var tags = (p.tags || []).map(function (t) { return '<span class="tag"># ' + esc(t) + "</span>"; }).join("");
    return (
      '<article class="post-card glass fade-up" data-post="' + esc(p.id) + '" role="button" tabindex="0" aria-label="阅读 ' + esc(p.title) + '">' +
        '<div class="post-meta"><span class="tag-cat">' + esc(p.category) + "</span><time>" + esc(p.date) + "</time></div>" +
        '<h3>' + esc(p.title) + "</h3>" +
        '<p class="excerpt">' + esc(p.excerpt) + "</p>" +
        '<div class="post-tags">' + tags + "</div>" +
        '<span class="read-more">阅读全文 →</span>' +
      "</article>"
    );
  }
  function gridMarkup(list) {
    if (!list.length) {
      return '<div class="empty"><span class="emoji">🔍</span><p>没有找到匹配的文章，换个关键词或分类试试。</p></div>';
    }
    return '<div class="post-grid">' + list.map(cardMarkup).join("") + "</div>";
  }
  function updateGrid() {
    var grid = document.getElementById("postGrid");
    var count = document.getElementById("resultCount");
    if (!grid) return;
    var list = filteredPosts();
    grid.innerHTML = gridMarkup(list);
    if (count) count.textContent = "共 " + list.length + " 篇";
    bindCardEvents(grid);
  }
  function bindCardEvents(container) {
    container.querySelectorAll("[data-post]").forEach(function (el) {
      var go = function () { location.hash = "#/post/" + el.getAttribute("data-post"); };
      el.addEventListener("click", go);
      el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
  }

  function renderHome() {
    var chips = categories().map(function (c) {
      return '<button class="chip' + (c === state.category ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("");

    app.innerHTML =
      '<section class="hero"><div class="hero-card glass fade-up">' +
        '<p class="hello">' + esc(CFG.heroHello || "HELLO") + "</p>" +
        '<h1>' + esc(CFG.heroTitlePre || "") + '<span class="grad">' + esc(CFG.heroTitleHighlight || CFG.author || "") + "</span>" + esc(CFG.heroTitlePost || "") + "</h1>" +
        '<p class="bio">' + esc(CFG.bio || "") + "</p>" +
        '<div class="hero-actions">' +
          '<a class="btn btn-primary" href="#/archive">开始阅读</a>' +
          '<a class="btn btn-ghost" href="#/about">关于我</a>' +
        "</div>" +
        '<div class="hero-stats">' + statMarkup() + "</div>" +
      "</div></section>" +
      '<div class="controls">' +
        '<label class="search-box">' +
          '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5" stroke-linecap="round"></path></svg>' +
          '<input id="searchInput" type="search" placeholder="搜索文章标题、标签或内容…" autocomplete="off" aria-label="搜索文章" value="' + esc(state.keyword) + '">' +
          '<button class="search-clear' + (state.keyword ? " show" : "") + '" id="searchClear" type="button" aria-label="清空">×</button>' +
        "</label>" +
        '<div class="chips" id="chipRow">' + chips + "</div>" +
      "</div>" +
      '<div class="section-head"><h2>最新文章</h2><span id="resultCount"></span></div>' +
      '<div id="postGrid"></div>';

    updateGrid();

    var input = document.getElementById("searchInput");
    var clearBtn = document.getElementById("searchClear");
    input.addEventListener("input", function () {
      state.keyword = input.value;
      clearBtn.classList.toggle("show", !!state.keyword);
      updateGrid();
    });
    clearBtn.addEventListener("click", function () {
      state.keyword = ""; input.value = ""; clearBtn.classList.remove("show"); updateGrid(); input.focus();
    });
    document.getElementById("chipRow").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.category = btn.getAttribute("data-cat");
      document.querySelectorAll("#chipRow .chip").forEach(function (c) {
        c.classList.toggle("active", c.getAttribute("data-cat") === state.category);
      });
      updateGrid();
    });
  }

  /* ---------------- 归档 ---------------- */
  function renderArchive() {
    var items = POSTS.map(function (p) {
      return (
        '<article class="tl-item glass" data-post="' + esc(p.id) + '" role="button" tabindex="0">' +
          '<div class="tl-date">' + esc(p.date) + " · " + esc(p.category) + "</div>" +
          "<h3>" + esc(p.title) + "</h3>" +
          "<p>" + esc(p.excerpt) + "</p>" +
        "</article>"
      );
    }).join("");
    app.innerHTML =
      '<section class="archive fade-up">' +
        '<h1 class="page-title">归档</h1>' +
        '<p class="page-sub">按时间排列的全部文章，共 ' + POSTS.length + " 篇。</p>" +
        '<div class="timeline">' + items + "</div>" +
      "</section>";
    bindCardEvents(app);
  }

  /* ---------------- 导航 ---------------- */
  function renderLinks() {
    var cards = (CFG.links || []).map(function (l) {
      return (
        '<a class="link-card glass" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="link-ico">' + esc(l.icon || "🔗") + "</span>" +
          '<span><h3>' + esc(l.name) + '</h3><p>' + esc(l.desc || l.url) + "</p></span>" +
          '<span class="arrow">→</span>' +
        "</a>"
      );
    }).join("");
    app.innerHTML =
      '<section class="links-page fade-up">' +
        '<h1 class="page-title">快捷导航</h1>' +
        '<p class="page-sub">我常用的站点、作品和联系方式。</p>' +
        '<div class="link-grid">' + cards + "</div>" +
      "</section>";
  }

  /* ---------------- 关于 ---------------- */
  function renderAbout() {
    var a = CFG.about || {};
    var skills = (a.skills || []).map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
    var infos = [
      { k: "位置", v: a.location },
      { k: "身份", v: a.role },
      { k: "方向", v: a.interests },
      { k: "邮箱", v: CFG.email },
      { k: "QQ", v: CFG.qq },
      { k: "GitHub", v: CFG.github }
    ].filter(function (x) { return x.v; }).map(function (x) {
      return '<div class="info-item"><span class="k">' + esc(x.k) + '</span><span class="v">' + esc(x.v) + "</span></div>";
    }).join("");

    app.innerHTML =
      '<section class="about-page fade-up">' +
        '<h1 class="page-title">关于我</h1>' +
        '<div class="about-card glass">' +
          '<div class="about-head">' +
            '<div class="avatar">' + esc(CFG.avatarText || "我") + "</div>" +
            "<div><h2>" + esc(CFG.author || "") + "（" + esc(CFG.authorEn || "") + "）</h2><p>" + esc(a.role || "") + "</p></div>" +
          "</div>" +
          '<p style="margin:0;color:var(--muted)">' + esc(CFG.bio || "") + "</p>" +
          '<div class="about-grid">' + infos + "</div>" +
          '<div><span class="k" style="display:block;font-size:12px;color:var(--faint);margin-bottom:10px">正在学习 / 使用</span><div class="skill-tags">' + skills + "</div></div>" +
          '<div class="hero-actions" style="margin-top:4px">' +
            (CFG.email ? '<a class="btn btn-primary" href="mailto:' + esc(CFG.email) + '">发邮件给我</a>' : "") +
            (CFG.github ? '<a class="btn btn-ghost" href="' + esc(CFG.github) + '" target="_blank" rel="noopener">GitHub</a>' : "") +
            (CFG.qq ? '<a class="btn btn-ghost" href="tencent://message/?uin=' + esc(CFG.qq) + '">QQ 联系</a>' : "") +
          "</div>" +
        "</div>" +
      "</section>";
  }

  /* ---------------- 文章详情 ---------------- */
  function renderPost(id) {
    var idx = POSTS.findIndex(function (p) { return String(p.id) === String(id); });
    if (idx === -1) {
      app.innerHTML = '<div class="empty" style="margin:60px 0"><span class="emoji">😵</span><p>文章不存在或已被移动。</p><a class="btn btn-primary" href="#/" style="margin-top:14px">返回首页</a></div>';
      return;
    }
    var p = POSTS[idx];
    var newer = POSTS[idx - 1];
    var older = POSTS[idx + 1];
    var tags = (p.tags || []).map(function (t) { return '<span class="tag"># ' + esc(t) + "</span>"; }).join("");

    app.innerHTML =
      '<article class="reader fade-up">' +
        '<button class="back-link" id="backBtn" type="button">← 返回列表</button>' +
        '<div class="article glass">' +
          '<div class="post-meta"><span class="tag-cat">' + esc(p.category) + "</span><time>" + esc(p.date) + "</time>" + tags + "</div>" +
          '<h1 class="title">' + esc(p.title) + "</h1>" +
          '<div class="prose">' + p.body + "</div>" +
          '<div class="article-foot">' +
            (older ? '<a class="btn btn-ghost" href="#/post/' + esc(older.id) + '">← 上一篇</a>' : "<span></span>") +
            (newer ? '<a class="btn btn-ghost" href="#/post/' + esc(newer.id) + '">下一篇 →</a>' : "<span></span>") +
          "</div>" +
        "</div>" +
      "</article>";
    document.getElementById("backBtn").addEventListener("click", function () { location.hash = "#/"; });
  }

  /* ---------------- 路由 ---------------- */
  function setActiveNav(name) {
    document.querySelectorAll("#mainNav a").forEach(function (a) {
      var r = a.getAttribute("data-route");
      var on = (name === "post" && r === "/") || r === "/" + name || (name === "home" && r === "/");
      a.classList.toggle("active", on);
    });
  }
  function route() {
    var hash = location.hash.replace(/^#/, "") || "/";
    var parts = hash.split("/").filter(Boolean); // e.g. ["post","id"]
    var name = parts[0] || "home";
    window.scrollTo({ top: 0 });

    if (name === "home") { setActiveNav("home"); renderHome(); document.title = CFG.siteName || "首页"; }
    else if (name === "archive") { setActiveNav("archive"); renderArchive(); document.title = "归档 · " + (CFG.siteName || ""); }
    else if (name === "links") { setActiveNav("links"); renderLinks(); document.title = "导航 · " + (CFG.siteName || ""); }
    else if (name === "about") { setActiveNav("about"); renderAbout(); document.title = "关于 · " + (CFG.siteName || ""); }
    else if (name === "post" && parts[1]) { setActiveNav("post"); renderPost(decodeURIComponent(parts[1])); document.title = "文章 · " + (CFG.siteName || ""); }
    else { location.hash = "#/"; }
  }

  /* ---------------- 应用全局配置 ---------------- */
  function applyConfig() {
    if (CFG.siteName) {
      document.title = CFG.siteName;
      var bn = document.getElementById("brandName"); if (bn) bn.textContent = CFG.siteName;
    }
    if (CFG.brandSub) { var bs = document.getElementById("brandSub"); if (bs) bs.textContent = CFG.brandSub; }
    if (CFG.avatarText) { var bm = document.getElementById("brandMark"); if (bm) bm.textContent = CFG.avatarText; }
    if (CFG.footer) { var ft = document.getElementById("footerText"); if (ft) ft.textContent = CFG.footer; }
    if (CFG.github) { var gh = document.getElementById("ghLink"); if (gh) gh.href = CFG.github; }
  }

  window.addEventListener("hashchange", route);
  applyConfig();
  route();
})();
