(function () {
  const I18N = {
    zh: {
      nav_features: "核心能力",
      nav_workflow: "创作流程",
      nav_showcase: "线上演示",
      nav_pricing: "定价方案",
      nav_roadmap: "产品路线",
      nav_launch: "打开写作原型 →",
      hero_pill: "面向长篇连载网文的 AI 创作工作台 · 早期内测",
      hero_title: "写 50 万字长篇小说，设定与伏笔永不崩坏。",
      hero_sub: "妙笔生花（MiaoBi AI）将结构化故事圣经、章节细纲引擎与长上下文 AI 写作结合，帮助独立作者高效连载、保持剧情连贯，并一键面向海外中英文发布。",
      cta_try: "体验网页写作原型",
      cta_reader: "查看线上连载示范站",
      feat_heading: "专为长篇连载打造的 AI 创作架构",
      feat_sub: "普通聊天窗口写三章就忘设定。妙笔生花用软件工程的方式管理长篇小说的世界观与人物记忆。",
      f1_title: "结构化故事圣经",
      f1_desc: "跨数百章自动追踪人物状态、世界观铁律、时间线与未回收伏笔。",
      f2_title: "细纲到正文协同写作",
      f2_desc: "将大纲拆解为高节奏场景细纲与正文草稿，同时保留作者独特的叙事风格。",
      f3_title: "自动化连贯性质检",
      f3_desc: "AI 质检智能体对照核心事实层逐章核验，发布前拦截战力崩盘与时间线冲突。",
      f4_title: "跨语种出海本地化",
      f4_desc: "内置专有名词术语表锁定，支持简繁体切换与地道英文网文风翻译。",
      f5_title: "移动端写作与本地备份",
      f5_desc: "随时随地手机/电脑码字，本地草稿持久化与 JSON 一键备份。",
      f6_title: "一键发布 SEO 独立阅读站",
      f6_desc: "直接导出带 Sitemap、JSON-LD 与 RSS 的静态小说站，免费部署到 Cloudflare 边缘网络。",
      wf_heading: "四层 AI 创作流水线",
      wf_sub: "专为长上下文大模型推理与自动化质检智能体设计。",
      s1_title: "题材与节奏校准",
      s1_desc: "开书前拆解黄金三章钩子、爽点节奏与读者留存曲线。",
      s2_title: "核心事实层锁定",
      s2_desc: "将人物卡、规则铁律与伏笔台账沉淀为机器可读的上下文底座。",
      s3_title: "上下文感知续写",
      s3_desc: "每次生成只精准注入相关设定、前情提要与当前活跃伏笔。",
      s4_title: "边缘发布与全球分发",
      s4_desc: "生成定制封面、编译 SEO 静态页面，一键发布至国际个人阅读站。",
      sc_heading: "已上线的产品原型与真实作品",
      sc_sub: "我们正在用妙笔生花工作流真实创作并连载原创长篇小说。",
      pr_heading: "创作者定价规划",
      pr_sub: "早期内测阶段免费开放；2027 年公测后将提供透明的创作者与工作室订阅方案。",
      rm_heading: "2027 产品路线图",
      rm_sub: "从独立创作者工作流演进为云原生 AI 小说创作平台。",
      ct_heading: "由独立开发者打造，欢迎早期测试与合作",
      ct_sub: "如果你对早期内测、API 合作或使用妙笔生花连载长篇感兴趣，欢迎直接邮件联系。"
    }
  };

  let current = "en";
  const originals = {};

  document.addEventListener("DOMContentLoaded", () => {
    // Interactive Inspector Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "tab-" + target));
      });
    });

    const toggle = document.getElementById("lang-toggle");
    if (!toggle) return;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      originals[el.getAttribute("data-i18n")] = el.textContent;
    });

    toggle.addEventListener("click", () => {
      current = current === "en" ? "zh" : "en";
      toggle.textContent = current === "en" ? "中文" : "EN";
      document.documentElement.lang = current === "en" ? "en" : "zh-CN";
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        el.textContent = current === "zh" ? (I18N.zh[key] || originals[key]) : originals[key];
      });
    });
  });
})();
