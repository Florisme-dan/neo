/* =========================================================
 * 站点配置：所有个人信息、社交链接、快捷导航都在这里改。
 * 改完保存，重新推送到 GitHub 即可生效。
 * ========================================================= */
window.SITE_CONFIG = {
  // 站名与作者
  siteName: "小老头的博客",
  brandSub: "Florisme-dan",
  author: "小老头",
  authorEn: "Florisme-dan",
  avatarText: "小",
  heroHello: "HELLO, WORLD",
  heroTitlePre: "你好，我是",
  heroTitleHighlight: "小老头",
  heroTitlePost: "，一名爱折腾的学生。",
  bio: "这里记录我在土木工程 / 智能建造学习、编程、网页与小项目上的尝试。慢慢写，慢慢攒，欢迎一起交流。",

  // 统计数字（可自行修改；不想显示可设为 0 或在 index.html 删除对应节点）
  stats: [
    { value: "3+", label: "个小项目" },
    { value: "持续", label: "更新中" },
    { value: "∞", label: "好奇心" }
  ],

  // 联系方式
  email: "571588639@qq.com",
  qq: "571588639",
  github: "https://github.com/Florisme-dan",
  gitee: "", // 例如 https://gitee.com/yourname ，留空则不显示

  // 关于页
  about: {
    location: "中国 · 郑州",
    role: "土木工程 / 智能建造相关专业在读",
    interests: "BIM、前端网页、Python 小工具、部署与自动化",
    skills: ["HTML / CSS / JavaScript", "Python", "BIM / Revit 基础", "Git / GitHub Pages", "Three.js 入门", "持续学习中"]
  },

  // 快捷导航 / 友链（icon 用一个 emoji 或文字即可）
  links: [
    { name: "我的主页", desc: "xiaolaotou 个人站点", url: "https://florisme-dan.github.io/xiaolaotou/", icon: "🏠" },
    { name: "旅行记忆树", desc: "Three.js 相册项目", url: "https://florisme-dan.github.io/trave/", icon: "🌳" },
    { name: "旅行故事", desc: "旅途记录页面", url: "https://ei289v0a.html2web.com", icon: "✈️" },
    { name: "背景音乐", desc: "我收藏的一首歌", url: "http://jishiben.site/?s=1008611/O27f8gMw:raw", icon: "🎵" },
    { name: "GitHub", desc: "Florisme-dan 的仓库", url: "https://github.com/Florisme-dan", icon: "🐙" },
    { name: "QQ 联系", desc: "571588639", url: "tencent://message/?uin=571588639&Site=&Menu=yes", icon: "💬" }
  ],

  footer: "© 2026 小老头 · 由 GitHub Pages 驱动",

  // 每页文章数
  pageSize: 20
};
