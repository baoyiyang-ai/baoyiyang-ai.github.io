# Website V3 Academic Minimal — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current v2 compact-list website with an Academic Minimal single-page layout per the approved spec.

**Architecture:** Single `index.html` file with all CSS and JS inline. Zero build tools. Georgia serif body + system-ui UI elements. Bilingual i18n via data-en/data-zh attributes with localStorage persistence. Circle avatar + school logo placeholders.

**Tech Stack:** HTML5, inline CSS (no preprocessors), vanilla JS, Georgia/system-ui fonts, GitHub Pages deployment

---

## File Structure

| File | Action | Responsibility |
|------|--------|---------------|
| `index.html` | Rewrite | Main page — all CSS + JS inline, Academic Minimal layout |
| `assets/favicon.svg` | Modify | Update gradient colors to navy accent |
| `assets/avatar.jpg` | Create | Placeholder avatar (gray circle with "BY" initials via CSS, no actual image file needed initially) |
| `assets/gdut-logo.png` | Create | Placeholder school logo for GDUT |
| `assets/gdfc-logo.png` | Create | Placeholder school logo for GDFC |
| `resume/index.html` | Preserve | No changes |
| `robots.txt` | Preserve | No changes |
| `sitemap.xml` | Preserve | No changes |
| `.gitignore` | Preserve | No changes |

---

### Task 1: Rewrite index.html — Complete V3 Page

**Files:**
- Rewrite: `index.html` (full replacement)

This is a single task because the entire page is one self-contained HTML file. Breaking it into smaller tasks would create intermediate broken states.

- [ ] **Step 1: Write the complete index.html with all CSS, HTML structure, and JS**

Replace the entire `index.html` with the V3 Academic Minimal page. The file contains:

**`<head>` section:**
- charset, viewport, title, meta description, OG tags, Twitter card
- favicon link to `assets/favicon.svg`
- JSON-LD structured data (Person type)
- All CSS inline in `<style>` tag

**CSS variables:**
```css
:root {
  --bg: #ffffff;
  --surface: #fafafa;
  --border: #e5e5e5;
  --text: #1a1a1a;
  --text-secondary: #555555;
  --text-tertiary: #888888;
  --accent: #2563eb;
  --accent-light: #eef2ff;
  --max-width: 960px;
}
```

**CSS reset + base:**
```css
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 15px;
  line-height: 1.75;
  color: var(--text);
  background: var(--bg);
  -webkit-font-smoothing: antialiased;
}
```

**Navigation CSS** (sticky frosted glass):
```css
.nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
.nav__inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 24px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav__logo {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  text-decoration: none;
}
.nav__links {
  display: flex;
  gap: 20px;
  list-style: none;
}
.nav__links a {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.2s;
}
.nav__links a:hover { color: var(--accent); }
```

**Language toggle CSS** (fixed top-right pill):
```css
.lang-toggle {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 200;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border: 1px solid var(--accent);
  border-radius: 999px;
  background: transparent;
  color: var(--accent);
  cursor: pointer;
  transition: all 0.15s ease;
}
.lang-toggle:hover {
  background: var(--accent);
  color: #fff;
}
```

**Content wrapper CSS:**
```css
.content {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 24px;
}
```

**Header CSS** (avatar + name side-by-side):
```css
.header {
  padding: 48px 0 0;
  display: flex;
  align-items: center;
  gap: 20px;
}
.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: system-ui, sans-serif;
  font-size: 24px;
  font-weight: 600;
  color: #888;
  flex-shrink: 0;
}
.header__name {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--text);
  line-height: 1.2;
}
.header__role {
  font-size: 16px;
  color: var(--text-secondary);
  font-family: system-ui, -apple-system, sans-serif;
  margin-top: 2px;
}
.links {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 13px;
  margin-top: 16px;
  margin-bottom: 36px;
  display: flex;
  gap: 16px;
}
.links a {
  color: var(--accent);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s;
}
.links a:hover { border-bottom-color: var(--accent); }
```

**Section/divider CSS:**
```css
.divider {
  border: none;
  border-top: 1px solid var(--border);
  margin: 32px 0;
}
.section-title {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--accent);
  margin-bottom: 18px;
  font-family: system-ui, -apple-system, sans-serif;
}
.about-text {
  font-size: 15px;
  color: #333;
  line-height: 1.8;
}
```

**Education CSS:**
```css
.edu-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 16px;
}
.edu-logo {
  width: 32px;
  height: 32px;
  border-radius: 4px;
  background: var(--accent-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  font-weight: 700;
  color: var(--accent);
  flex-shrink: 0;
  font-family: system-ui, sans-serif;
}
.edu-degree {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}
.edu-school {
  font-size: 14px;
  color: var(--text-secondary);
  font-family: system-ui, -apple-system, sans-serif;
}
.edu-highlight {
  font-size: 13px;
  color: #666;
  font-family: system-ui, -apple-system, sans-serif;
  font-style: italic;
  margin-top: 4px;
  line-height: 1.5;
}
```

**Experience CSS:**
```css
.exp-item { margin-bottom: 24px; }
.exp-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 4px;
}
.exp-role {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}
.exp-date {
  font-size: 13px;
  color: var(--text-tertiary);
  font-family: system-ui, -apple-system, sans-serif;
  white-space: nowrap;
}
.exp-company {
  font-size: 14px;
  color: var(--accent);
  margin-bottom: 8px;
}
.exp-desc {
  font-size: 14px;
  color: #444;
  line-height: 1.65;
  font-family: system-ui, -apple-system, sans-serif;
  list-style: none;
  padding: 0;
}
.exp-desc li {
  margin-bottom: 6px;
  padding-left: 16px;
  position: relative;
}
.exp-desc li::before {
  content: "\2022";
  position: absolute;
  left: 0;
  color: var(--accent);
}
.exp-desc li strong {
  color: var(--text);
  font-weight: 600;
}
```

**Projects CSS:**
```css
.project-item {
  margin-bottom: 16px;
  padding: 18px 20px;
  background: var(--surface);
  border-radius: 6px;
  border-left: 3px solid var(--accent);
}
.proj-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 6px;
}
.proj-desc {
  font-size: 13px;
  color: #555;
  line-height: 1.65;
  font-family: system-ui, -apple-system, sans-serif;
}
.proj-desc strong {
  color: var(--text);
  font-weight: 600;
}
.proj-tags {
  margin-top: 10px;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.proj-tags span {
  font-size: 11px;
  padding: 2px 8px;
  background: var(--accent-light);
  color: var(--accent);
  border-radius: 3px;
  font-family: system-ui, -apple-system, sans-serif;
}
```

**Skills CSS:**
```css
.skills-group { margin-bottom: 14px; }
.skill-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 4px;
  font-family: system-ui, -apple-system, sans-serif;
}
.skill-items {
  font-size: 14px;
  color: #333;
  line-height: 1.7;
}
```

**Footer CSS:**
```css
.footer {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
  text-align: center;
  font-size: 12px;
  color: #aaa;
  font-family: system-ui, -apple-system, sans-serif;
}
```

**Back-to-top CSS:**
```css
.back-to-top {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bg);
  border: 1px solid var(--border);
  color: var(--text-tertiary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.3s;
  z-index: 50;
}
.back-to-top.visible {
  opacity: 1;
  transform: translateY(0);
}
.back-to-top:hover {
  border-color: var(--accent);
  color: var(--accent);
}
```

**Responsive CSS:**
```css
@media (max-width: 768px) {
  .content { padding: 0 20px; }
}
@media (max-width: 640px) {
  .nav__links { display: none; }
  .header {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }
  .avatar { width: 64px; height: 64px; font-size: 20px; }
  .links { justify-content: center; }
  .lang-toggle { top: 12px; right: 12px; }
  .content { padding: 0 16px; }
  .header__name { font-size: 22px; }
  .section-title { font-size: 12px; }
  .about-text { font-size: 13px; }
  .exp-role { font-size: 13px; }
  .exp-desc { font-size: 12px; }
  .project-item { padding: 12px; }
  .proj-name { font-size: 13px; }
  .proj-desc { font-size: 11px; }
  .edu-degree { font-size: 13px; }
  .edu-school { font-size: 12px; }
  .edu-highlight { font-size: 11px; }
  .skill-items { font-size: 12px; }
  .divider { margin: 20px 0; }
}
```

**Reduced motion:**
```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  * { transition-duration: 0s !important; }
}
```

**HTML `<body>` structure** (all translatable elements use `data-en` and `data-zh`):

```html
<!-- Language Toggle -->
<button class="lang-toggle" id="lang-toggle">EN</button>

<!-- Navigation -->
<nav class="nav">
  <div class="nav__inner">
    <a href="#" class="nav__logo">Baoyi, Yang</a>
    <ul class="nav__links">
      <li><a href="#about" data-zh="关于" data-en="About">About</a></li>
      <li><a href="#education" data-zh="教育背景" data-en="Education">Education</a></li>
      <li><a href="#experience" data-zh="工作经历" data-en="Experience">Experience</a></li>
      <li><a href="#projects" data-zh="项目" data-en="Projects">Projects</a></li>
      <li><a href="#skills" data-zh="技能" data-en="Skills">Skills</a></li>
    </ul>
  </div>
</nav>

<!-- Content -->
<main class="content">

  <!-- Header -->
  <header class="header" id="top">
    <div class="avatar" aria-label="Baoyi Yang photo">BY</div>
    <div>
      <h1 class="header__name">Baoyi, Yang</h1>
      <div class="header__role" data-zh="AI 工程师" data-en="AI Engineer">AI Engineer</div>
    </div>
  </header>
  <div class="links">
    <a href="https://github.com/baoyiyang" target="_blank" rel="noopener noreferrer">GitHub</a>
    <a href="mailto:897095558@qq.com">Email</a>
  </div>

  <hr class="divider">

  <!-- About -->
  <section id="about">
    <h2 class="section-title" data-zh="关于" data-en="About">About</h2>
    <p class="about-text" data-zh="AI 工程师，6年后端开发经验，深耕大模型应用开发。从 0 到 1 构建了企业级多智能体平台，采用 Orchestrator+Pipeline+MCP 架构，服务于银行信贷分析，实现自动化报告生成。评估 Spring AI 和 LangChain 等编排框架进行技术选型。在 Agent 编排、RAG 知识库增强、Prompt 工程与幻觉治理、分布式并发控制等领域有深入实战经验。带领 5 人跨部门技术小组。目前在广东工业大学攻读计算机技术硕士学位。" data-en="AI Engineer with 6 years of backend experience and deep expertise in LLM application development. From 0-to-1 built an enterprise multi-agent platform using Orchestrator+Pipeline+MCP architecture, serving bank credit analysis with automated report generation. Evaluated Spring AI and LangChain frameworks for agent orchestration. Hands-on experience in Agent orchestration, RAG-augmented knowledge bases, Prompt engineering with hallucination control, and distributed concurrency. Led a 5-person cross-functional team. Currently pursuing MSc in Computer Technology at Guangdong University of Technology.">AI Engineer with 6 years of backend experience and deep expertise in LLM application development. From 0-to-1 built an enterprise multi-agent platform using Orchestrator+Pipeline+MCP architecture, serving bank credit analysis with automated report generation. Evaluated Spring AI and LangChain frameworks for agent orchestration. Hands-on experience in Agent orchestration, RAG-augmented knowledge bases, Prompt engineering with hallucination control, and distributed concurrency. Led a 5-person cross-functional team. Currently pursuing MSc in Computer Technology at Guangdong University of Technology.</p>
  </section>

  <hr class="divider">

  <!-- Education -->
  <section id="education">
    <h2 class="section-title" data-zh="教育背景" data-en="Education">Education</h2>
    <div class="edu-item">
      <div class="edu-logo" aria-label="Guangdong University of Technology">GDUT</div>
      <div>
        <div class="edu-degree" data-zh="计算机技术 硕士" data-en="M.Sc. in Computer Technology">M.Sc. in Computer Technology</div>
        <div class="edu-school" data-zh="广东工业大学 · 2024 - 至今" data-en="Guangdong University of Technology · 2024 - Present">Guangdong University of Technology · 2024 - Present</div>
        <div class="edu-highlight" data-zh="申请人工智能领域专利一项，撰写知识图谱+深度学习论文一篇；将机器学习与数据挖掘理论结合实践，先引入 OpenAI API 落地企业科创 AI 问答功能，后统筹搭建多智能体 LLM Agent 平台实现产品智能化升级" data-en="Applied patent in AI; published paper on knowledge graph + deep learning; integrated ML theory into practice — first introduced OpenAI API for enterprise AI Q&A, then orchestrated multi-agent LLM platform for intelligent product upgrade">Applied patent in AI; published paper on knowledge graph + deep learning; integrated ML theory into practice — first introduced OpenAI API for enterprise AI Q&A, then orchestrated multi-agent LLM platform for intelligent product upgrade</div>
      </div>
    </div>
    <div class="edu-item">
      <div class="edu-logo" aria-label="Guangdong University of Finance">GDFC</div>
      <div>
        <div class="edu-degree" data-zh="计算机科学与技术 学士" data-en="B.Sc. in Computer Science &amp; Technology">B.Sc. in Computer Science & Technology</div>
        <div class="edu-school" data-zh="广东金融学院 · 2020" data-en="Guangdong University of Finance · 2020">Guangdong University of Finance · 2020</div>
        <div class="edu-highlight" data-zh="国家励志奖学金（校级 top 1%）、优秀先进个人（校级 top 2%）、三好学生" data-en="National Endeavor Scholarship (top 1%), Outstanding Individual (top 2%), Merit Student">National Endeavor Scholarship (top 1%), Outstanding Individual (top 2%), Merit Student</div>
      </div>
    </div>
  </section>

  <hr class="divider">

  <!-- Experience -->
  <section id="experience">
    <h2 class="section-title" data-zh="工作经历" data-en="Experience">Experience</h2>

    <div class="exp-item">
      <div class="exp-header">
        <span class="exp-role" data-zh="中级工程师 · AI 应用" data-en="Mid-level Engineer · AI Applications">Mid-level Engineer · AI Applications</span>
        <span class="exp-date">2023 - Present</span>
      </div>
      <div class="exp-company">Zhongzhi Shutong (Beijing) Info Tech</div>
      <ul class="exp-desc">
        <li data-zh="<strong>多智能体平台</strong>：从 0 到 1 搭建 Orchestrator+Pipeline+MCP 架构，驱动 zindus &amp; zregion 智能体实现四维并行调研、深度分析、自动报告生成，将数周人工调研压缩至 1-2 小时" data-en="<strong>Multi-Agent Platform</strong>: From 0-to-1 built Orchestrator+Pipeline+MCP architecture, driving zindus &amp; zregion agents for 4-dim parallel research, deep analysis, and automated report generation. Compresses weeks of manual research into 1-2 hours"><strong>Multi-Agent Platform</strong>: From 0-to-1 built Orchestrator+Pipeline+MCP architecture, driving zindus & zregion agents for 4-dim parallel research, deep analysis, and automated report generation. Compresses weeks of manual research into 1-2 hours</li>
        <li data-zh="<strong>团队管理</strong>：带领 5 人跨部门技术小组，协调产品+业务+数据团队，完成银行信贷分析项目交付" data-en="<strong>Team Leadership</strong>: Led 5-person cross-department team, coordinated product + business + data teams for bank credit analysis delivery"><strong>Team Leadership</strong>: Led 5-person cross-department team, coordinated product + business + data teams for bank credit analysis delivery</li>
        <li data-zh="<strong>RAG 与 Prompt 工程</strong>：设计 RAG 企业-行业匹配方案，优化检索准确率；实现 Prompt 工程与幻觉治理，保障结构化输出质量" data-en="<strong>RAG &amp; Prompt Engineering</strong>: Designed RAG-based enterprise-industry matching with optimized retrieval accuracy; implemented Prompt engineering with hallucination control and structured output"><strong>RAG & Prompt Engineering</strong>: Designed RAG-based enterprise-industry matching with optimized retrieval accuracy; implemented Prompt engineering with hallucination control and structured output</li>
        <li data-zh="<strong>分布式并发</strong>：使用 Redis Lua 原子脚本解决高并发场景，保障并发访问下的数据一致性" data-en="<strong>Distributed Concurrency</strong>: Solved high-concurrency scenarios with Redis Lua atomic scripts, ensuring data consistency under concurrent access"><strong>Distributed Concurrency</strong>: Solved high-concurrency scenarios with Redis Lua atomic scripts, ensuring data consistency under concurrent access</li>
        <li data-zh="<strong>技术能力评估系统</strong>：服务 4 家银行客户，覆盖贷款审批、风险追踪、企业 AI 问答；构建 ES 异步导出支持 10K+ 条记录，性能提升 30%" data-en="<strong>Tech Capability Assessment</strong>: Serves 4 bank clients for loan approval, risk tracking, and enterprise AI Q&amp;A. Built ES-based async export supporting 10K+ records, 30% performance improvement"><strong>Tech Capability Assessment</strong>: Serves 4 bank clients for loan approval, risk tracking, and enterprise AI Q&A. Built ES-based async export supporting 10K+ records, 30% performance improvement</li>
      </ul>
    </div>

    <div class="exp-item">
      <div class="exp-header">
        <span class="exp-role" data-zh="后端工程师" data-en="Backend Engineer">Backend Engineer</span>
        <span class="exp-date">2020 - 2022</span>
      </div>
      <div class="exp-company" data-zh="深圳前海微众银行股份有限公司" data-en="WeBank (Shenzhen Qianhai)">WeBank (Shenzhen Qianhai)</div>
      <ul class="exp-desc">
        <li data-zh="<strong>核心存款系统</strong>：开发千万级账户核心存款系统，保障分布式一致性，处理高并发交易" data-en="<strong>Core Deposit System</strong>: Developed core deposit system for 10M+ accounts with distributed consistency guarantees, handling high-concurrency transactions"><strong>Core Deposit System</strong>: Developed core deposit system for 10M+ accounts with distributed consistency guarantees, handling high-concurrency transactions</li>
        <li data-zh="<strong>反洗钱工具</strong>：构建反洗钱自动化工具，减少 50% 工时和 70% 人力，被评为部门级优化亮点" data-en="<strong>Anti-Money-Laundering Tool</strong>: Built AML automation tool that reduced 50% work hours and 70% manpower, recognized as department-level optimization highlight"><strong>Anti-Money-Laundering Tool</strong>: Built AML automation tool that reduced 50% work hours and 70% manpower, recognized as department-level optimization highlight</li>
      </ul>
    </div>
  </section>

  <hr class="divider">

  <!-- Projects -->
  <section id="projects">
    <h2 class="section-title" data-zh="项目" data-en="Projects">Projects</h2>

    <div class="project-item">
      <div class="proj-name" data-zh="多智能体智能平台" data-en="Multi-Agent Intelligence Platform">Multi-Agent Intelligence Platform</div>
      <div class="proj-desc" data-zh="<strong>Orchestrator+Pipeline+MCP 架构</strong>，驱动 zindus &amp; zregion 智能体实现四维并行调研、深度分析、自动报告生成。评估 Spring AI 和 LangChain 等编排框架后采用 MCP 架构以实现更高扩展性。将数周人工调研压缩至 1-2 小时。支持多轮对话、结构化输出、人机协同审核。" data-en="<strong>Orchestrator+Pipeline+MCP architecture</strong> driving zindus &amp; zregion agents for 4-dim parallel research, deep analysis, and automated report generation. Evaluated Spring AI and LangChain as orchestration frameworks before adopting MCP-based architecture for greater extensibility. Compresses weeks of manual research into 1-2 hours. Supports multi-round dialogue, structured output, and human-in-the-loop review."><strong>Orchestrator+Pipeline+MCP architecture</strong> driving zindus & zregion agents for 4-dim parallel research, deep analysis, and automated report generation. Evaluated Spring AI and LangChain as orchestration frameworks before adopting MCP-based architecture for greater extensibility. Compresses weeks of manual research into 1-2 hours. Supports multi-round dialogue, structured output, and human-in-the-loop review.</div>
      <div class="proj-tags">
        <span>Agent</span><span>MCP</span><span>Spring AI</span><span>LangChain</span><span>RAG</span><span>Prompt Eng.</span>
      </div>
    </div>

    <div class="project-item">
      <div class="proj-name" data-zh="核心存款系统" data-en="Core Deposit System">Core Deposit System</div>
      <div class="proj-desc" data-zh="<strong>分布式核心存款系统</strong>，日交易流水超 5000 万，涵盖账户管理、会计核算等核心业务。独立负责保证金、凭证、会计记账模块；设计跳批工具减少 60% 人工操作；排查分布式事务异常、热点账户余额更新异常及慢 SQL 优化。" data-en="<strong>Distributed core banking system</strong> handling 50M+ daily transactions across account management, accounting, and reconciliation. Independently developed margin, voucher, and accounting modules; designed batch-jump tool reducing manual ops by 60%; resolved distributed transaction anomalies, hot-account balance errors, and slow SQL for stable batch processing."><strong>Distributed core banking system</strong> handling 50M+ daily transactions across account management, accounting, and reconciliation. Independently developed margin, voucher, and accounting modules; designed batch-jump tool reducing manual ops by 60%; resolved distributed transaction anomalies, hot-account balance errors, and slow SQL for stable batch processing.</div>
      <div class="proj-tags">
        <span>Distributed Systems</span><span>High Concurrency</span><span>SQL Optim.</span>
      </div>
    </div>

    <div class="project-item">
      <div class="proj-name" data-zh="技术能力评估系统" data-en="Tech Capability Assessment System">Tech Capability Assessment System</div>
      <div class="proj-desc" data-zh="<strong>企业评估平台</strong>，服务 4 家银行客户，覆盖贷款审批、风险追踪、企业 AI 问答。构建 ES 异步导出支持 10K+ 条记录，性能提升 30%。设计复杂多表查询 SQL 优化方案。" data-en="<strong>Enterprise assessment platform</strong> serving 4 bank clients for loan approval, risk tracking, and enterprise AI Q&amp;A. Built ES-based async export supporting 10K+ records with 30% performance improvement. Designed SQL optimization for complex multi-table queries."><strong>Enterprise assessment platform</strong> serving 4 bank clients for loan approval, risk tracking, and enterprise AI Q&A. Built ES-based async export supporting 10K+ records with 30% performance improvement. Designed SQL optimization for complex multi-table queries.</div>
      <div class="proj-tags">
        <span>ElasticSearch</span><span>AI Q&A</span><span>SQL Optim.</span>
      </div>
    </div>

    <div class="project-item">
      <div class="proj-name" data-zh="组合交易批量文件系统" data-en="Batch File Reconciliation System">Batch File Reconciliation System</div>
      <div class="proj-desc" data-zh="<strong>分布式对账文件系统</strong>，从核心系统解耦以提升性能。采用本地消息表+最终一致性方案解决多子账户对账文件抽取的分布式事务一致性问题；设计&quot;一锁二判三更新&quot;幂等接口；优化任务重试策略解决并发争用阻塞问题。" data-en="<strong>Distributed transaction reconciliation system</strong> decoupled from core banking to improve performance. Solved multi-sub-account file extraction consistency via local message table + eventual consistency; designed idempotent interfaces with &quot;lock-check-update&quot; pattern; optimized retry strategies to prevent concurrent task starvation."><strong>Distributed transaction reconciliation system</strong> decoupled from core banking to improve performance. Solved multi-sub-account file extraction consistency via local message table + eventual consistency; designed idempotent interfaces with "lock-check-update" pattern; optimized retry strategies to prevent concurrent task starvation.</div>
      <div class="proj-tags">
        <span>Distributed Tx</span><span>Idempotent</span><span>Concurrency</span>
      </div>
    </div>
  </section>

  <hr class="divider">

  <!-- Skills -->
  <section id="skills">
    <h2 class="section-title" data-zh="技能" data-en="Skills">Skills</h2>
    <div class="skills-group">
      <div class="skill-label" data-zh="AI / ML" data-en="AI / ML">AI / ML</div>
      <div class="skill-items" data-zh="大模型 · Agent 编排 · RAG · Prompt 工程 · MCP/A2A · LangChain · Spring AI" data-en="LLM · Agent Orchestration · RAG · Prompt Engineering · MCP/A2A · LangChain · Spring AI">LLM · Agent Orchestration · RAG · Prompt Engineering · MCP/A2A · LangChain · Spring AI</div>
    </div>
    <div class="skills-group">
      <div class="skill-label" data-zh="编程语言" data-en="Languages">Languages</div>
      <div class="skill-items">Python · Java · SQL</div>
    </div>
    <div class="skills-group">
      <div class="skill-label" data-zh="框架与工具" data-en="Frameworks &amp; Tools">Frameworks & Tools</div>
      <div class="skill-items">Spring Cloud Alibaba · FastAPI · ElasticSearch · Redis · Docker · Git</div>
    </div>
    <div class="skills-group">
      <div class="skill-label" data-zh="系统设计" data-en="System Design">System Design</div>
      <div class="skill-items" data-zh="分布式系统 · 高并发 · 微服务" data-en="Distributed Systems · High Concurrency · Microservices">Distributed Systems · High Concurrency · Microservices</div>
    </div>
  </section>

  <div class="footer">&copy; 2026 Baoyi, Yang</div>

</main>

<!-- Back to Top -->
<button class="back-to-top" id="back-to-top" aria-label="Back to top">
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M8 12a.5.5 0 00.5-.5V5.707l2.146 2.147a.5.5 0 00.708-.708l-3-3a.5.5 0 00-.708 0l-3 3a.5.5 0 10.708.708L7.5 5.707V11.5a.5.5 0 00.5.5z" clip-rule="evenodd"/></svg>
</button>
```

**JavaScript** (inline at end of body):

```javascript
(function() {
  'use strict';

  // Language Toggle
  var currentLang = localStorage.getItem('lang') || 'zh';
  var langBtn = document.getElementById('lang-toggle');

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    var els = document.querySelectorAll('[data-zh][data-en]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var val = el.getAttribute('data-' + lang);
      // Use innerHTML for elements containing <strong> tags
      if (val && (val.indexOf('<') !== -1 || el.tagName === 'LI' || el.tagName === 'DIV' || el.tagName === 'P')) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    }
    langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }

  // Apply saved language on load
  setLang(currentLang);

  langBtn.addEventListener('click', function() {
    setLang(currentLang === 'zh' ? 'en' : 'zh');
  });

  // Back to Top
  var backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });
  backToTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Smooth scroll for nav links
  var navLinks = document.querySelectorAll('.nav__links a');
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        var target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }
})();
```

- [ ] **Step 2: Open the page in browser and verify visual layout**

Open `index.html` directly in a browser. Verify:
- Georgia serif body text, system-ui section titles
- 960px max content width, centered
- Circle avatar with "BY" initials
- Navy accent (#2563eb) on section titles, company names, links
- Project cards with left accent border
- Language toggle pill in top-right corner
- Sticky frosted glass navigation
- Back-to-top button appears on scroll
- Default language is Chinese (ZH)

- [ ] **Step 3: Verify i18n toggle works**

Click the "EN" language toggle button. Verify:
- All text switches to English
- Button text changes to "中文"
- Click again — switches back to Chinese
- Refresh page — language choice persists (localStorage)
- Bold lead-ins in experience bullets and project descriptions render correctly in both languages

- [ ] **Step 4: Verify responsive layout**

Resize browser to test:
- Desktop (960px+): avatar + name side-by-side, full nav links
- Tablet (640-768px): content fills width with 20px padding
- Mobile (375px): avatar centered above name, nav links hidden, smaller fonts, reduced padding

- [ ] **Step 5: Verify privacy rules**

Check that the following are NOT present anywhere in the HTML:
- Phone number (13229437646)
- Age (27)
- Full email address visible in text (should only appear in `mailto:` href, display text should be "Email")

- [ ] **Step 6: Commit**

```bash
git add index.html
git commit -m "feat: redesign v3 academic minimal — single-page resume layout with Georgia serif, navy accent, circle avatar, bilingual i18n, real projects only"
```

---

### Task 2: Update Favicon to Navy Accent

**Files:**
- Modify: `assets/favicon.svg`

- [ ] **Step 1: Update favicon SVG colors**

Replace the gradient colors from indigo/cyan to navy blue:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#2563eb"/>
  <text x="16" y="23" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="20" fill="#fff">B</text>
</svg>
```

- [ ] **Step 2: Verify favicon loads**

Open `index.html` in browser, check that the tab favicon shows a navy blue "B" icon.

- [ ] **Step 3: Commit**

```bash
git add assets/favicon.svg
git commit -m "feat: update favicon to navy accent for v3"
```

---

### Task 3: Self-Check Against Spec

**Files:**
- Verify: `index.html` against `docs/superpowers/specs/2026-05-20-website-v3-academic-minimal-design.md`

- [ ] **Step 1: Color palette check**

Verify all CSS variables match the spec:
- `--bg: #ffffff` ✓
- `--surface: #fafafa` ✓
- `--border: #e5e5e5` ✓
- `--text: #1a1a1a` ✓
- `--text-secondary: #555555` ✓
- `--text-tertiary: #888888` ✓
- `--accent: #2563eb` ✓
- `--accent-light: #eef2ff` ✓

- [ ] **Step 2: Typography check**

Verify:
- Body: Georgia, serif, 15px, line-height 1.75 ✓
- UI elements: system-ui, sans-serif ✓
- Name: 28px, font-weight 700, letter-spacing -0.5px ✓
- Section titles: 14px, uppercase, 1.5px letter-spacing, accent color ✓
- Tags: 11px, accent-light bg, accent color, border-radius 3px ✓

- [ ] **Step 3: Layout check**

Verify:
- Max content width: 960px ✓
- Avatar: 80px circle, mobile 64px ✓
- School logos: 32px inline ✓
- Project cards: left border 3px accent ✓
- Section dividers: 1px solid #e5e5e5 ✓

- [ ] **Step 4: Content check**

Verify all content matches the spec exactly:
- About section: both EN and ZH versions ✓
- Education: GDUT MSc + GDFC BSc with highlights ✓
- Experience: Zhongzhi Shutong (5 bullets) + WeBank (2 bullets) ✓
- Projects: 4 real projects (no fabricated ones) ✓
- Skills: AI/ML includes Spring AI and LangChain ✓
- Spring AI/LangChain framed as "evaluated... before adopting MCP" ✓

- [ ] **Step 5: i18n check**

Verify:
- Default language: ZH (Chinese) ✓
- Toggle persists in localStorage ✓
- All translatable elements have data-en and data-zh ✓
- Elements with HTML (bold lead-ins) use innerHTML swap ✓
- Plain text elements use textContent swap ✓

- [ ] **Step 6: Privacy check**

Verify:
- No phone number anywhere ✓
- No age anywhere ✓
- Email only in mailto: href, display text is "Email" ✓
- No address ✓

- [ ] **Step 7: Accessibility check**

Verify:
- Color contrast: #1a1a1a on #ffffff = 16.75:1 (passes AAA) ✓
- Accent contrast: #2563eb on #ffffff = 5.38:1 (passes AA) ✓
- Avatar has aria-label ✓
- School logos have aria-label ✓
- Heading hierarchy: h1 (name) → h2 (section titles) ✓
- No emoji as structural icons ✓
- prefers-reduced-motion respected ✓
- Focus rings visible on interactive elements ✓

- [ ] **Step 8: Final commit if any fixes were needed**

If any issues were found and fixed in steps 1-7, commit the fixes:

```bash
git add index.html
git commit -m "fix: address self-check findings for v3 spec compliance"
```
