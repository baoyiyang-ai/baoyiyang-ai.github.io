# AI Programmer Personal Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a clean, bright, bilingual personal website for an AI engineer, deployed on GitHub Pages, with a hidden AI-powered resume generator page and a separate open-source Claude Code Skill.

**Architecture:** Single `index.html` with inline CSS/JS for the public site. A password-protected `resume/index.html` for the resume editor. A separate `resume-skill/` repo for the open-source Claude Code Skill. All share the same core resume generation logic and prompt engineering.

**Tech Stack:** HTML5, CSS3 (custom properties, grid, clamp), vanilla JavaScript, Google Fonts (Inter, JetBrains Mono), FormSubmit for contact, Anthropic SDK for AI resume generation.

---

## Module 1: Main Website (`index.html`)

### Task 1: Project scaffold and base HTML structure

**Files:**
- Create: `index.html`
- Create: `assets/favicon.svg`
- Create: `.gitignore`
- Create: `robots.txt`
- Create: `sitemap.xml`

- [ ] **Step 1: Create `.gitignore`**

```
resume/data.json
resume/output/
resume/node_modules/
resume/.env
.superpowers/
```

- [ ] **Step 2: Create `robots.txt`**

```
User-agent: *
Allow: /
Disallow: /resume/

Sitemap: https://baoyiyang.dev/sitemap.xml
```

- [ ] **Step 3: Create `sitemap.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://baoyiyang.dev/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

- [ ] **Step 4: Create `assets/favicon.svg`**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#4f46e5"/>
  <text x="16" y="23" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">B</text>
</svg>
```

- [ ] **Step 5: Create `index.html` with base structure**

Create the HTML file with:
- `<!DOCTYPE html>`, lang="zh", charset UTF-8, viewport meta
- CSP meta tag: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.googleapis.com https://fonts.gstatic.com; img-src 'self' https://img.shields.io data:; connect-src 'none'; form-action https://formsubmit.co/;`
- Open Graph tags (title, description, url, image) with placeholder public info
- Twitter Card meta
- JSON-LD Person schema with name, public URLs, job title only
- Google Fonts link for Inter and JetBrains Mono
- Favicon link to `assets/favicon.svg`
- Empty `<style>` block (will fill in Task 2)
- Empty `<body>` with placeholder nav, sections, footer (will fill in Tasks 3-8)
- Empty `<script>` block (will fill in Task 9)

- [ ] **Step 6: Commit scaffold**

```bash
git add .gitignore robots.txt sitemap.xml assets/favicon.svg index.html
git commit -m "feat: scaffold project with base HTML, meta, and security headers"
```

---

### Task 2: CSS design system and layout

**Files:**
- Modify: `index.html` (the `<style>` block)

- [ ] **Step 1: Write CSS custom properties and reset**

Add to the `<style>` block:

```css
:root {
  --bg: #fafafa;
  --surface: #ffffff;
  --border: #e5e7eb;
  --text: #1a1a2e;
  --muted: #6b7280;
  --accent: #4f46e5;
  --accent-light: #eef2ff;
  --ai-gradient: linear-gradient(135deg, #4f46e5, #06b6d4);
  --radius: 12px;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Inter', sans-serif;
  line-height: 1.7;
  overflow-x: hidden;
}

a { color: inherit; text-decoration: none; }
```

- [ ] **Step 2: Write navigation styles**

```css
nav {
  position: sticky; top: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 40px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
.nav-logo {
  font-family: 'JetBrains Mono', monospace;
  font-size: 1rem; font-weight: 500; color: var(--accent);
}
.nav-links { display: flex; gap: 28px; }
.nav-links a {
  font-size: 0.875rem; color: var(--muted);
  transition: color 0.2s;
}
.nav-links a:hover { color: var(--text); }
.lang-toggle {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem; padding: 4px 12px;
  border: 1px solid var(--border); border-radius: 6px;
  background: transparent; color: var(--muted); cursor: pointer;
  transition: all 0.2s;
}
.lang-toggle:hover { color: var(--text); border-color: var(--accent); }
```

- [ ] **Step 3: Write section and typography styles**

```css
section { padding: 80px 40px; max-width: 720px; margin: 0 auto; }

.section-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem; color: var(--accent);
  text-transform: uppercase; letter-spacing: 2px;
  margin-bottom: 12px;
}
.section-title {
  font-size: 1.5rem; font-weight: 600;
  letter-spacing: -0.5px; margin-bottom: 40px;
}

.hero-tag {
  display: inline-block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem; color: #06b6d4;
  background: rgba(6, 182, 212, 0.08);
  border: 1px solid rgba(6, 182, 212, 0.2);
  border-radius: 20px; padding: 5px 14px;
  margin-bottom: 24px;
}

#hero h1 {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700; letter-spacing: -1.5px;
  line-height: 1.1; margin-bottom: 20px;
}
#hero h1 .gradient-text {
  background: var(--ai-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-sub {
  font-size: 1.1rem; color: var(--muted);
  max-width: 560px; margin-bottom: 36px; line-height: 1.7;
}
```

- [ ] **Step 4: Write button styles**

```css
.btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 24px; border-radius: var(--radius);
  font-size: 0.9rem; font-weight: 600;
  transition: all 0.2s; cursor: pointer; border: none;
}
.btn-primary { background: var(--accent); color: #fff; }
.btn-primary:hover { background: #4338ca; transform: translateY(-2px); }
.btn-ghost {
  background: transparent; color: var(--muted);
  border: 1px solid var(--border);
}
.btn-ghost:hover { color: var(--text); border-color: rgba(255,255,255,0.25); transform: translateY(-2px); }
.hero-cta { display: flex; gap: 12px; flex-wrap: wrap; }
```

- [ ] **Step 5: Write divider, timeline, card, tag styles**

```css
.section-divider {
  border: none; height: 1px;
  background: var(--border);
  max-width: 720px; margin: 0 auto;
}

.timeline { display: flex; flex-direction: column; gap: 32px; }
.timeline-item {
  display: grid; grid-template-columns: 140px 1fr;
  gap: 24px; align-items: start;
}
.timeline-date {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem; color: var(--muted);
  padding-top: 4px;
}
.timeline-content h3 { font-size: 1rem; font-weight: 700; margin-bottom: 4px; }
.timeline-content .company { font-size: 0.85rem; color: var(--accent); margin-bottom: 8px; }
.timeline-content p { font-size: 0.9rem; color: var(--muted); line-height: 1.7; }

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
  display: flex; flex-direction: column;
  transition: border-color 0.2s, transform 0.2s;
}
.card:hover { border-color: rgba(79,70,229,0.4); transform: translateY(-3px); }
.card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 10px; }
.card p { font-size: 0.875rem; color: var(--muted); line-height: 1.6; flex: 1; margin-bottom: 16px; }

.tag {
  display: inline-block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem; padding: 3px 10px;
  border-radius: 20px; margin: 2px;
  background: var(--accent-light);
  color: var(--accent); border: 1px solid rgba(79,70,229,0.2);
}
.tag-ai {
  background: var(--ai-gradient);
  color: #fff; border: none;
}
.tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px; }

.skill-card-header {
  display: flex; align-items: center; gap: 12px; margin-bottom: 16px;
}
.skill-icon {
  width: 36px; height: 36px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem;
}
```

- [ ] **Step 6: Write AI works card glow effect**

```css
.card-ai {
  border: 1px solid transparent;
  background-image: linear-gradient(var(--surface), var(--surface)),
                     var(--ai-gradient);
  background-origin: border-box;
  background-clip: padding-box, border-box;
}
.card-ai:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 20px rgba(79,70,229,0.15);
}
```

- [ ] **Step 7: Write contact form and footer styles**

```css
.contact-links { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 40px; }

.contact-form {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 32px; max-width: 540px;
}
.form-group { margin-bottom: 20px; }
.form-group label {
  display: block; font-size: 0.8rem; font-weight: 600;
  color: var(--muted); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;
}
.form-group input,
.form-group textarea {
  width: 100%; padding: 12px 16px;
  background: rgba(0,0,0,0.03);
  border: 1px solid var(--border);
  border-radius: 8px; color: var(--text);
  font-family: 'Inter', sans-serif; font-size: 0.9rem;
  transition: border-color 0.2s; outline: none;
  resize: vertical;
}
.form-group input:focus,
.form-group textarea:focus { border-color: var(--accent); }
.field-error { font-size: 0.78rem; color: #f87171; margin-top: 5px; display: none; }
.field-error.visible { display: block; }
.form-success {
  background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3);
  border-radius: 8px; padding: 14px 18px;
  font-size: 0.9rem; color: #86efac;
  margin-bottom: 20px; display: none;
}
.form-success.visible { display: block; }

footer {
  text-align: center; padding: 32px 40px;
  border-top: 1px solid var(--border);
  font-size: 0.85rem; color: var(--muted);
}
.footer-links { display: flex; gap: 20px; justify-content: center; margin-bottom: 12px; flex-wrap: wrap; }
.footer-links a { transition: color 0.2s; }
.footer-links a:hover { color: var(--text); }
```

- [ ] **Step 8: Write responsive styles**

```css
@media (max-width: 640px) {
  nav { padding: 14px 20px; }
  .nav-links { gap: 16px; }
  section { padding: 60px 20px; }
  .timeline-item { grid-template-columns: 1fr; gap: 4px; }
  footer { padding: 24px 20px; }
}
```

- [ ] **Step 9: Commit CSS design system**

```bash
git add index.html
git commit -m "feat: add CSS design system with bright theme, AI gradient, and responsive layout"
```

---

### Task 3: Navigation and Hero section

**Files:**
- Modify: `index.html` (the `<body>` content)

- [ ] **Step 1: Write navigation HTML**

Add inside `<body>`:

```html
<nav>
  <a href="/" class="nav-logo">baoyiyang.dev</a>
  <div class="nav-links">
    <a href="#about" data-zh="关于" data-en="About">关于</a>
    <a href="#ai-works" data-zh="AI 作品" data-en="AI Works">AI 作品</a>
    <a href="#experience" data-zh="经历" data-en="Experience">经历</a>
    <a href="#skills" data-zh="技能" data-en="Skills">技能</a>
    <a href="#projects" data-zh="项目" data-en="Projects">项目</a>
    <a href="#contact" data-zh="联系" data-en="Contact">联系</a>
    <button class="lang-toggle" id="langToggle" onclick="toggleLang()">EN</button>
  </div>
</nav>
```

- [ ] **Step 2: Write Hero section HTML**

```html
<section id="hero">
  <span class="hero-tag">// AI Engineer</span>
  <h1 data-zh="你好，我是包一阳。&lt;span class='gradient-text'&gt;AI 工程师&lt;/span&gt; &amp; 开发者。" data-en="Hi, I'm Baoyiyang.&lt;br&gt;&lt;span class='gradient-text'&gt;AI Engineer&lt;/span&gt; &amp; Developer.">你好，我是包一阳。<br><span class="gradient-text">AI 工程师</span> & 开发者。</h1>
  <p class="hero-sub" data-zh="专注于构建 AI 驱动的产品与工具。擅长 LLM 应用、RAG 系统、AI Agent 开发，致力于让 AI 技术真正落地解决实际问题。" data-en="Focused on building AI-powered products and tools. Specializing in LLM applications, RAG systems, and AI Agent development — making AI technology solve real-world problems.">专注于构建 AI 驱动的产品与工具。擅长 LLM 应用、RAG 系统、AI Agent 开发，致力于让 AI 技术真正落地解决实际问题。</p>
  <div class="hero-cta">
    <a href="#projects" class="btn btn-primary" data-zh="查看作品" data-en="View My Work">查看作品</a>
    <a href="https://github.com/YOUR-GITHUB" target="_blank" class="btn btn-ghost">GitHub</a>
    <a href="https://linkedin.com/in/YOUR-LINKEDIN" target="_blank" class="btn btn-ghost">LinkedIn</a>
  </div>
</section>
<hr class="section-divider" />
```

Note: For the hero h1, the i18n switch needs special handling because it contains HTML tags. The JS will use `innerHTML` only for this specific element, with a hardcoded safe mapping.

- [ ] **Step 3: Commit navigation and hero**

```bash
git add index.html
git commit -m "feat: add navigation bar and hero section with AI engineer identity"
```

---

### Task 4: AI Works Showcase section

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Write AI Works section HTML**

Add after the hero divider:

```html
<section id="ai-works">
  <p class="section-label">// ai works</p>
  <h2 class="section-title" data-zh="AI 作品展示" data-en="AI Works Showcase">AI 作品展示</h2>
  <div class="card-grid">

    <div class="card card-ai">
      <span class="tag tag-ai">🤖 Agent</span>
      <h3 data-zh="JD 智能简历生成器" data-en="JD-Targeted Resume Generator">JD 智能简历生成器</h3>
      <p data-zh="输入原始简历 + JD，AI 分析关键词并生成命中 ATS 系统和 HR 注意点的定制简历。支持中英文，浏览器内编辑后导出 PDF。" data-en="Input raw resume + JD, AI analyzes keywords and generates tailored resumes that pass ATS screening and catch HR attention. Supports zh/en, edit in browser then export PDF.">输入原始简历 + JD，AI 分析关键词并生成命中 ATS 系统和 HR 注意点的定制简历。支持中英文，浏览器内编辑后导出 PDF。</p>
      <div class="tags">
        <span class="tag tag-ai">Prompt Engineering</span>
        <span class="tag tag-ai">ATS Optimization</span>
        <span class="tag tag-ai">Human-in-the-loop</span>
      </div>
    </div>

    <div class="card card-ai">
      <span class="tag tag-ai">🔍 RAG</span>
      <h3 data-zh="AI 作品占位 2" data-en="AI Work Placeholder 2">AI 作品占位 2</h3>
      <p data-zh="第二个 AI 作品的描述。说明它做了什么、使用了什么 AI 技术。" data-en="Description of the second AI work. What it does and what AI tech it uses.">第二个 AI 作品的描述。说明它做了什么、使用了什么 AI 技术。</p>
      <div class="tags">
        <span class="tag tag-ai">RAG</span>
        <span class="tag tag-ai">Vector DB</span>
      </div>
    </div>

    <div class="card card-ai">
      <span class="tag tag-ai">🧠 Model</span>
      <h3 data-zh="AI 作品占位 3" data-en="AI Work Placeholder 3">AI 作品占位 3</h3>
      <p data-zh="第三个 AI 作品的描述。" data-en="Description of the third AI work.">第三个 AI 作品的描述。</p>
      <div class="tags">
        <span class="tag tag-ai">Fine-tuning</span>
        <span class="tag tag-ai">LLM</span>
      </div>
    </div>

  </div>
</section>
<hr class="section-divider" />
```

- [ ] **Step 2: Commit AI Works section**

```bash
git add index.html
git commit -m "feat: add AI Works showcase section with gradient cards"
```

---

### Task 5: Work Experience section

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Write Work Experience section HTML**

```html
<section id="experience">
  <p class="section-label">// history</p>
  <h2 class="section-title" data-zh="工作经历" data-en="Work Experience">工作经历</h2>
  <div class="timeline">

    <div class="timeline-item">
      <div class="timeline-date">2024 — Present</div>
      <div class="timeline-content">
        <h3 data-zh="AI 工程师" data-en="AI Engineer">AI 工程师</h3>
        <p class="company" data-zh="某公司 · 全职" data-en="Company Name · Full-time">某公司 · 全职</p>
        <p data-zh="负责 LLM 应用开发与部署，构建 RAG 知识库系统，设计 AI Agent 工作流，提升团队 AI 工程化能力。" data-en="Responsible for LLM application development and deployment, building RAG knowledge base systems, designing AI Agent workflows, and improving team AI engineering capabilities.">负责 LLM 应用开发与部署，构建 RAG 知识库系统，设计 AI Agent 工作流，提升团队 AI 工程化能力。</p>
      </div>
    </div>

    <div class="timeline-item">
      <div class="timeline-date">2022 — 2024</div>
      <div class="timeline-content">
        <h3 data-zh="软件开发工程师" data-en="Software Engineer">软件开发工程师</h3>
        <p class="company" data-zh="前公司 · 全职" data-en="Previous Company · Full-time">前公司 · 全职</p>
        <p data-zh="负责后端服务开发与优化，参与 AI 模型集成项目，将机器学习能力嵌入产品管线。" data-en="Responsible for backend service development and optimization, participated in AI model integration projects, embedding ML capabilities into product pipelines.">负责后端服务开发与优化，参与 AI 模型集成项目，将机器学习能力嵌入产品管线。</p>
      </div>
    </div>

  </div>
</section>
<hr class="section-divider" />
```

- [ ] **Step 2: Commit Work Experience section**

```bash
git add index.html
git commit -m "feat: add work experience timeline section"
```

---

### Task 6: Technical Skills section

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Write Skills section HTML**

```html
<section id="skills">
  <p class="section-label">// expertise</p>
  <h2 class="section-title" data-zh="技术技能" data-en="Skills &amp; Tools">技术技能</h2>
  <div class="card-grid">

    <div class="card">
      <div class="skill-card-header">
        <div class="skill-icon" style="background: rgba(79,70,229,0.15); color: #4f46e5;">🧠</div>
        <h3 data-zh="AI / 机器学习" data-en="AI / ML">AI / 机器学习</h3>
      </div>
      <div class="tags">
        <span class="tag tag-ai">LLM</span>
        <span class="tag tag-ai">RAG</span>
        <span class="tag tag-ai">Agent</span>
        <span class="tag tag-ai">Fine-tuning</span>
        <span class="tag tag-ai">Prompt Engineering</span>
        <span class="tag tag-ai">LangChain</span>
      </div>
    </div>

    <div class="card">
      <div class="skill-card-header">
        <div class="skill-icon" style="background: rgba(34,211,238,0.15); color: #22d3ee;">⚙️</div>
        <h3 data-zh="编程语言" data-en="Programming Languages">编程语言</h3>
      </div>
      <div class="tags">
        <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
        <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
        <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
      </div>
    </div>

    <div class="card">
      <div class="skill-card-header">
        <div class="skill-icon" style="background: rgba(168,85,247,0.15); color: #a855f7;">🔧</div>
        <h3 data-zh="框架与工具" data-en="Frameworks &amp; Tools">框架与工具</h3>
      </div>
      <div class="tags">
        <img src="https://img.shields.io/badge/PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white" alt="PyTorch" />
        <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
        <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker" />
      </div>
    </div>

  </div>
</section>
<hr class="section-divider" />
```

- [ ] **Step 2: Commit Skills section**

```bash
git add index.html
git commit -m "feat: add technical skills section with AI-first card layout"
```

---

### Task 7: Projects section

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Write Projects section HTML**

```html
<section id="projects">
  <p class="section-label">// work</p>
  <h2 class="section-title" data-zh="项目" data-en="Projects">项目</h2>
  <div class="card-grid">

    <div class="card">
      <h3 data-zh="项目名称 1" data-en="Project Name 1">项目名称 1</h3>
      <p data-zh="项目描述。使用了什么技术，解决了什么问题。" data-en="Project description. What tech was used, what problem was solved.">项目描述。使用了什么技术，解决了什么问题。</p>
      <a href="https://github.com/YOUR-USERNAME/repo" target="_blank" class="project-link" data-zh="查看 GitHub →" data-en="View on GitHub →">查看 GitHub →</a>
    </div>

    <div class="card">
      <h3 data-zh="项目名称 2" data-en="Project Name 2">项目名称 2</h3>
      <p data-zh="另一个项目描述。" data-en="Another project description.">另一个项目描述。</p>
      <a href="https://github.com/YOUR-USERNAME/repo-2" target="_blank" class="project-link" data-zh="查看 GitHub →" data-en="View on GitHub →">查看 GitHub →</a>
    </div>

    <div class="card">
      <h3 data-zh="项目名称 3" data-en="Project Name 3">项目名称 3</h3>
      <p data-zh="第三个项目描述。" data-en="Third project description.">第三个项目描述。</p>
      <a href="https://github.com/YOUR-USERNAME/repo-3" target="_blank" class="project-link" data-zh="查看 GitHub →" data-en="View on GitHub →">查看 GitHub →</a>
    </div>

  </div>
</section>
<hr class="section-divider" />
```

Add `.project-link` style:

```css
.project-link {
  font-size: 0.8rem; font-weight: 600; color: var(--accent);
  display: inline-flex; align-items: center; gap: 6px;
}
.project-link:hover { color: #06b6d4; }
```

- [ ] **Step 2: Commit Projects section**

```bash
git add index.html
git commit -m "feat: add projects section with card grid"
```

---

### Task 8: Contact form and Footer

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Write Contact section HTML**

```html
<section id="contact">
  <p class="section-label">// get in touch</p>
  <h2 class="section-title" data-zh="联系我" data-en="Contact">联系我</h2>
  <div class="contact-links">
    <a href="mailto:YOUR-EMAIL@example.com" class="btn btn-ghost" data-zh="✉ 邮件" data-en="✉ Email">✉ 邮件</a>
    <a href="https://linkedin.com/in/YOUR-LINKEDIN" target="_blank" class="btn btn-ghost">LinkedIn</a>
    <a href="https://github.com/YOUR-GITHUB" target="_blank" class="btn btn-ghost">GitHub</a>
  </div>
  <div class="contact-form">
    <div class="form-success" id="formSuccess" data-zh="消息已发送！我会尽快回复。" data-en="Message sent! I'll get back to you soon.">消息已发送！我会尽快回复。</div>
    <form action="https://formsubmit.co/YOUR-EMAIL@example.com" method="POST" novalidate id="contactForm">
      <input type="hidden" name="_subject" value="New message from portfolio" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_next" value="https://baoyiyang.dev/?sent=1" />
      <input type="text" name="_honey" style="display:none" />
      <div class="form-group">
        <label for="name" data-zh="姓名" data-en="Name">姓名</label>
        <input type="text" id="name" name="name" data-zh-placeholder="你的名字" data-en-placeholder="Your name" placeholder="你的名字" />
        <p class="field-error" id="nameError" data-zh="请输入姓名。" data-en="Please enter your name.">请输入姓名。</p>
      </div>
      <div class="form-group">
        <label for="email" data-zh="邮箱" data-en="Email">邮箱</label>
        <input type="email" id="email" name="email" data-zh-placeholder="your@email.com" data-en-placeholder="your@email.com" placeholder="your@email.com" />
        <p class="field-error" id="emailError" data-zh="请输入有效的邮箱地址。" data-en="Please enter a valid email.">请输入有效的邮箱地址。</p>
      </div>
      <div class="form-group">
        <label for="message" data-zh="消息" data-en="Message">消息</label>
        <textarea id="message" name="message" rows="5" data-zh-placeholder="你的消息..." data-en-placeholder="Your message..." placeholder="你的消息..."></textarea>
        <p class="field-error" id="messageError" data-zh="请输入消息。" data-en="Please enter a message.">请输入消息。</p>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center;" data-zh="发送消息" data-en="Send Message">发送消息</button>
    </form>
  </div>
</section>
```

- [ ] **Step 2: Write Footer HTML**

```html
<footer>
  <div class="footer-links">
    <a href="https://github.com/YOUR-GITHUB" target="_blank">GitHub</a>
    <a href="https://linkedin.com/in/YOUR-LINKEDIN" target="_blank">LinkedIn</a>
  </div>
  <p data-zh="由包一阳构建 · &lt;a href='https://github.com/YOUR-GITHUB/baoyiyang-personal-website' target='_blank' style='color:var(--accent);'&gt;查看源码&lt;/a&gt;" data-en="Built by Baoyiyang · &lt;a href='https://github.com/YOUR-GITHUB/baoyiyang-personal-website' target='_blank' style='color:var(--accent);'&gt;View source&lt;/a&gt;">由包一阳构建 · <a href="https://github.com/YOUR-GITHUB/baoyiyang-personal-website" target="_blank" style="color:var(--accent);">查看源码</a></p>
</footer>
```

- [ ] **Step 3: Commit Contact and Footer**

```bash
git add index.html
git commit -m "feat: add contact form with FormSubmit and footer"
```

---

### Task 9: Bilingual i18n and interactivity JavaScript

**Files:**
- Modify: `index.html` (the `<script>` block)

- [ ] **Step 1: Write i18n switch logic**

```javascript
let currentLang = localStorage.getItem('lang') ||
  (navigator.language.startsWith('zh') ? 'zh' : 'en');

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang === 'zh' ? 'zh' : 'en';

  document.querySelectorAll('[data-zh]').forEach(el => {
    const val = el.getAttribute(`data-${lang}`);
    if (!val) return;

    // Special elements that need innerHTML (hero h1, footer)
    if (el.id === 'heroTitle' || el.tagName === 'FOOTER' && el.querySelector('p')) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-zh-placeholder]').forEach(el => {
    el.placeholder = el.getAttribute(`data-${lang}-placeholder`) || '';
  });

  // Update toggle button text
  const toggle = document.getElementById('langToggle');
  if (toggle) toggle.textContent = lang === 'zh' ? 'EN' : '中';
}

function toggleLang() {
  applyLang(currentLang === 'zh' ? 'en' : 'zh');
}

// Apply on load
applyLang(currentLang);
```

- [ ] **Step 2: Write contact form validation**

```javascript
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function(e) {
    let valid = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setError = (field, errorId, show) => {
      document.getElementById(errorId).classList.toggle('visible', show);
      field.style.borderColor = show ? '#f87171' : '';
      if (show) valid = false;
    };

    setError(name, 'nameError', !name.value.trim());
    setError(email, 'emailError', !emailRe.test(email.value.trim()));
    setError(message, 'messageError', !message.value.trim());

    if (!valid) e.preventDefault();
  });
}

// Show success banner if redirected back with ?sent=1
if (window.location.search.includes('sent=1')) {
  const banner = document.getElementById('formSuccess');
  if (banner) {
    banner.classList.add('visible');
    window.scrollTo({ top: document.getElementById('contact').offsetTop - 80, behavior: 'smooth' });
  }
}
```

- [ ] **Step 3: Write back-to-top button logic**

Add a back-to-top button in HTML before `</body>`:

```html
<button id="back-to-top" title="Back to top" aria-label="Back to top">↑</button>
```

Add CSS:

```css
#back-to-top {
  position: fixed; bottom: 28px; right: 24px;
  width: 42px; height: 42px; border-radius: 50%;
  background: var(--accent); color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; cursor: pointer; border: none;
  opacity: 0; pointer-events: none;
  transition: opacity 0.3s, transform 0.2s; z-index: 200;
}
#back-to-top.visible { opacity: 1; pointer-events: auto; }
#back-to-top:hover { transform: translateY(-3px); }
```

Add JS:

```javascript
const btt = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  btt.classList.toggle('visible', window.scrollY > 300);
});
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
```

- [ ] **Step 4: Mark hero h1 with id for i18n special handling**

Update the hero h1 to have `id="heroTitle"`:

```html
<h1 id="heroTitle" data-zh="你好，我是包一阳。<br><span class='gradient-text'>AI 工程师</span> & 开发者。" data-en="Hi, I'm Baoyiyang.<br><span class='gradient-text'>AI Engineer</span> & Developer.">你好，我是包一阳。<br><span class="gradient-text">AI 工程师</span> & 开发者。</h1>
```

- [ ] **Step 5: Commit JavaScript and interactivity**

```bash
git add index.html
git commit -m "feat: add bilingual i18n, form validation, and back-to-top"
```

---

### Task 10: Visual review and polish

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Open `index.html` in browser and verify all sections render correctly**

Check:
- Navigation sticky and frosted glass effect works
- Hero gradient text renders
- AI Works cards have gradient border
- Timeline layout correct on desktop and mobile
- Skill cards render with shields.io badges
- Contact form validates and submits
- Language toggle switches all text
- Back-to-top button appears on scroll
- Responsive layout at 640px and below

- [ ] **Step 2: Fix any visual issues found**

Common fixes:
- Adjust spacing/padding
- Fix gradient text rendering in different browsers
- Ensure shields.io badges load
- Verify mobile nav doesn't overflow

- [ ] **Step 3: Commit polish**

```bash
git add index.html
git commit -m "fix: visual polish and responsive adjustments"
```

---

## Module 2: Resume Hidden Page (`resume/index.html`)

### Task 11: Resume page scaffold with password protection

**Files:**
- Create: `resume/index.html`

- [ ] **Step 1: Create `resume/index.html` with password gate**

The page has two states:
1. **Locked state**: Shows a 404-like page with a subtle password input
2. **Unlocked state**: Shows the resume editor UI

```html
<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>404 - Page Not Found</title>
  <style>
    /* Decoy 404 styles */
    body { background: #fafafa; color: #1a1a2e; font-family: 'Inter', sans-serif;
           display: flex; flex-direction: column; align-items: center; justify-content: center;
           min-height: 100vh; text-align: center; padding: 32px; }
    .code { font-family: 'JetBrains Mono', monospace; font-size: clamp(5rem, 20vw, 9rem);
            font-weight: 800; letter-spacing: -4px; line-height: 1;
            background: linear-gradient(135deg, #4f46e5, #06b6d4);
            -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
            margin-bottom: 16px; }
    .title { font-size: 1.5rem; font-weight: 700; margin-bottom: 12px; }
    .subtitle { color: #6b7280; font-size: 1rem; max-width: 380px; line-height: 1.7; margin-bottom: 36px; }
    .gate-input { border: 1px solid #e5e7eb; border-radius: 8px; padding: 10px 16px;
                  font-size: 0.9rem; width: 200px; text-align: center; outline: none;
                  background: #fff; color: #1a1a2e; transition: border-color 0.2s; }
    .gate-input:focus { border-color: #4f46e5; }
    .gate-input::placeholder { color: #9ca3af; }
    /* Hidden editor styles */
    #editor { display: none; }
    #editor.active { display: block; }
    /* ... editor styles continue in Task 12 ... */
  </style>
</head>
<body>
  <!-- Decoy 404 -->
  <div id="gate">
    <p class="code">404</p>
    <h1 class="title">Page not found</h1>
    <p class="subtitle">The page you are looking for does not exist or has been moved.</p>
    <input class="gate-input" type="password" id="gateInput" placeholder="..." autofocus />
  </div>

  <!-- Real editor (hidden until unlocked) -->
  <div id="editor">
    <!-- Filled in Task 12 -->
  </div>

  <script>
    // SHA-256 hash of the password (change this to your own hash)
    const PASSWORD_HASH = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'; // placeholder: empty string hash

    async function sha256(message) {
      const msgBuffer = new TextEncoder().encode(message);
      const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    document.getElementById('gateInput').addEventListener('keydown', async (e) => {
      if (e.key === 'Enter') {
        const hash = await sha256(e.target.value);
        if (hash === PASSWORD_HASH) {
          document.getElementById('gate').style.display = 'none';
          document.getElementById('editor').classList.add('active');
        } else {
          e.target.value = '';
          e.target.placeholder = 'not found';
        }
      }
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Commit resume page scaffold**

```bash
mkdir -p resume
git add resume/index.html
git commit -m "feat: add password-protected resume page with decoy 404"
```

---

### Task 12: Resume editor UI

**Files:**
- Modify: `resume/index.html`

- [ ] **Step 1: Add editor tab navigation and styles**

Inside `#editor`, add a tab-based UI:

```html
<div id="editor">
  <nav class="editor-nav">
    <button class="tab active" data-tab="data" onclick="switchTab('data')">Data</button>
    <button class="tab" data-tab="jd" onclick="switchTab('jd')">JD Input</button>
    <button class="tab" data-tab="preview" onclick="switchTab('preview')">Preview</button>
  </nav>

  <div id="tab-data" class="tab-content active">
    <!-- Data editor form -->
  </div>
  <div id="tab-jd" class="tab-content">
    <!-- JD input -->
  </div>
  <div id="tab-preview" class="tab-content">
    <!-- Resume preview -->
  </div>
</div>
```

Add editor CSS:

```css
.editor-nav { display: flex; gap: 8px; padding: 16px 24px; border-bottom: 1px solid #e5e7eb; background: #fff; }
.tab { padding: 8px 20px; border: 1px solid #e5e7eb; border-radius: 8px; background: transparent;
       color: #6b7280; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.tab.active { background: #4f46e5; color: #fff; border-color: #4f46e5; }
.tab-content { display: none; padding: 24px; }
.tab-content.active { display: block; }
```

Add tab switch JS:

```javascript
function switchTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === `tab-${name}`));
}
```

- [ ] **Step 2: Build Data Editor tab**

The data editor provides form fields matching `data.json` structure. For brevity, use a `<textarea>` with the JSON content that the user can edit directly:

```html
<div id="tab-data" class="tab-content active">
  <h3 style="margin-bottom:12px;">Personal Data (JSON)</h3>
  <p style="color:#6b7280;font-size:0.85rem;margin-bottom:16px;">Edit your personal data below. This matches the data.json structure.</p>
  <textarea id="dataEditor" style="width:100%;min-height:400px;font-family:'JetBrains Mono',monospace;font-size:0.8rem;padding:16px;border:1px solid #e5e7eb;border-radius:8px;background:#fafafa;color:#1a1a2e;resize:vertical;outline:none;" spellcheck="false"></textarea>
  <button class="btn btn-primary" style="margin-top:12px;" onclick="saveData()">Save Data</button>
</div>
```

- [ ] **Step 3: Build JD Input tab**

```html
<div id="tab-jd" class="tab-content">
  <h3 style="margin-bottom:12px;">Job Description</h3>
  <p style="color:#6b7280;font-size:0.85rem;margin-bottom:16px;">Paste the target JD below, then click Generate.</p>
  <textarea id="jdInput" style="width:100%;min-height:300px;font-family:'Inter',sans-serif;font-size:0.9rem;padding:16px;border:1px solid #e5e7eb;border-radius:8px;background:#fafafa;color:#1a1a2e;resize:vertical;outline:none;" placeholder="Paste JD here..."></textarea>
  <div style="display:flex;gap:12px;margin-top:16px;align-items:center;">
    <select id="langSelect" style="padding:8px 12px;border:1px solid #e5e7eb;border-radius:8px;font-size:0.85rem;">
      <option value="zh">中文</option>
      <option value="en">English</option>
    </select>
    <button class="btn btn-primary" onclick="generateResume()">Generate Resume</button>
  </div>
  <div id="apiSection" style="margin-top:20px;">
    <label style="font-size:0.8rem;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Claude API Key (session only)</label>
    <input id="apiKeyInput" type="password" style="width:100%;padding:10px 14px;border:1px solid #e5e7eb;border-radius:8px;font-size:0.85rem;margin-top:6px;outline:none;" placeholder="sk-ant-..." />
    <p style="font-size:0.75rem;color:#9ca3af;margin-top:4px;">Key stored in sessionStorage only, never saved to disk.</p>
  </div>
</div>
```

- [ ] **Step 4: Build Preview tab**

```html
<div id="tab-preview" class="tab-content">
  <div id="resumePreview" style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:40px;min-height:600px;">
    <p style="color:#6b7280;text-align:center;padding-top:200px;">Generated resume will appear here.</p>
  </div>
  <div style="display:flex;gap:12px;margin-top:16px;">
    <button class="btn btn-primary" onclick="exportPDF()">Export PDF</button>
    <button class="btn btn-ghost" onclick="resetResume()">Reset</button>
  </div>
</div>
```

- [ ] **Step 5: Commit editor UI**

```bash
git add resume/index.html
git commit -m "feat: add resume editor with data, JD, and preview tabs"
```

---

### Task 13: AI resume generation logic (browser version)

**Files:**
- Modify: `resume/index.html`

- [ ] **Step 1: Write the core generation JavaScript**

This is the core AI logic — the system prompt is the key IP. Add inside the `<script>` block:

```javascript
const SYSTEM_PROMPT = `You are an expert resume writer who understands both ATS (Applicant Tracking System) algorithms and human hiring psychology.

TASK: Given a person's complete career data and a target job description, produce a tailored resume that maximizes the chance of passing ATS screening AND catching a hiring manager's attention.

INPUT FORMAT:
- personalData: JSON object with name, role, bio, work experience (with detailed descriptions), projects, AI works, skills, and sociallinks
- jobDescription: raw text of the target job posting
- language: "zh" or "en"

PROCESS:
1. ANALYZE the JD to extract: required skills, preferred skills, company culture signals, seniority level, domain focus, key responsibilities
2. MATCH JD requirements against personal data to identify relevant experience, projects, and skills
3. GENERATE tailored resume content:
   - Professional Summary: 2-3 sentences aligned with JD keywords and company needs
   - Experience: Rewrite bullets using STAR format (Situation, Task, Action, Result) with quantified impact. Select and emphasize experiences most relevant to JD. Reorder within each role if needed.
   - Projects: Select 2-4 projects most relevant to JD requirements. Emphasize outcomes and JD-relevant technologies.
   - Skills: Order by JD relevance. Group into categories matching JD terminology.

ATS OPTIMIZATION RULES:
- Include exact JD keywords naturally in context (not keyword stuffing)
- Use standard section headers: "Professional Summary", "Work Experience", "Projects", "Education", "Skills"
- No tables, no graphics, no columns in content
- Use action verbs: Led, Built, Designed, Implemented, Optimized, Reduced, Increased, Delivered
- Quantify impact wherever possible: "reduced latency by 40%", "increased throughput 3x"

CONSTRAINTS:
- NEVER fabricate experience, skills, or achievements not present in the input data
- Keep all factual claims accurate to the source data
- Optimize for keyword matching while maintaining human readability
- If the person lacks a JD requirement, do not fake it — instead emphasize adjacent strengths

OUTPUT FORMAT:
Return a JSON object with these exact keys:
{
  "summary": "string",
  "experience": [
    {
      "title": "string",
      "company": "string",
      "period": "string",
      "bullets": ["string", "string", ...]
    }
  ],
  "projects": [
    {
      "name": "string",
      "description": "string",
      "tags": ["string", ...]
    }
  ],
  "skills": {
    "category_name": ["skill1", "skill2", ...]
  },
  "education": [
    {
      "degree": "string",
      "school": "string",
      "year": "string"
    }
  ]
}

Respond ONLY with the JSON object, no markdown fences, no commentary.`;

let originalResumeData = null;

async function generateResume() {
  const apiKey = document.getElementById('apiKeyInput').value || sessionStorage.getItem('claude_api_key');
  if (!apiKey) { alert('Please enter your Claude API key.'); return; }
  sessionStorage.setItem('claude_api_key', apiKey);

  const jd = document.getElementById('jdInput').value.trim();
  if (!jd) { alert('Please paste a JD.'); return; }

  const lang = document.getElementById('langSelect').value;
  let personalData;
  try {
    personalData = JSON.parse(document.getElementById('dataEditor').value);
  } catch (e) { alert('Invalid JSON in data editor.'); return; }

  const userMessage = JSON.stringify({ personalData, jobDescription: jd, language: lang });

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userMessage }]
      })
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`API error ${response.status}: ${err}`);
    }

    const data = await response.json();
    const content = data.content[0].text;
    // Strip markdown fences if present
    const jsonStr = content.replace(/^```json?\n?/, '').replace(/\n?```$/, '').trim();
    const resumeData = JSON.parse(jsonStr);
    originalResumeData = JSON.parse(jsonStr); // save for reset

    renderResume(resumeData, lang);
    switchTab('preview');
  } catch (err) {
    alert('Generation failed: ' + err.message);
  }
}
```

- [ ] **Step 2: Write resume rendering function**

```javascript
function renderResume(data, lang) {
  const isZh = lang === 'zh';
  const sectionHeader = (text) => `<h2 style="font-size:1.1rem;font-weight:700;border-bottom:2px solid #4f46e5;padding-bottom:4px;margin:24px 0 12px;">${text}</h2>`;

  let html = '';
  // Name and summary
  html += `<h1 contenteditable="true" style="font-size:1.5rem;font-weight:800;margin-bottom:4px;">${data.summary ? data.summary.split('.')[0] + '.' : ''}</h1>`;
  if (data.summary) {
    html += `<p contenteditable="true" style="color:#4b5563;line-height:1.7;margin-bottom:16px;">${data.summary}</p>`;
  }

  // Experience
  if (data.experience?.length) {
    html += sectionHeader(isZh ? '工作经历' : 'Work Experience');
    data.experience.forEach(exp => {
      html += `<div style="margin-bottom:16px;">`;
      html += `<div style="display:flex;justify-content:space-between;align-items:baseline;">`;
      html += `<h3 contenteditable="true" style="font-size:0.95rem;font-weight:700;">${exp.title}</h3>`;
      html += `<span style="font-size:0.75rem;color:#6b7280;">${exp.period}</span>`;
      html += `</div>`;
      html += `<p contenteditable="true" style="font-size:0.8rem;color:#4f46e5;margin-bottom:8px;">${exp.company}</p>`;
      exp.bullets.forEach(b => {
        html += `<p contenteditable="true" style="font-size:0.85rem;color:#374151;line-height:1.6;margin-left:16px;margin-bottom:4px;">• ${b}</p>`;
      });
      html += `</div>`;
    });
  }

  // Projects
  if (data.projects?.length) {
    html += sectionHeader(isZh ? '项目' : 'Projects');
    data.projects.forEach(proj => {
      html += `<div style="margin-bottom:12px;">`;
      html += `<h3 contenteditable="true" style="font-size:0.95rem;font-weight:700;">${proj.name}</h3>`;
      html += `<p contenteditable="true" style="font-size:0.85rem;color:#374151;line-height:1.6;">${proj.description}</p>`;
      if (proj.tags?.length) {
        html += `<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;">`;
        proj.tags.forEach(t => {
          html += `<span style="font-size:0.65rem;padding:2px 8px;border-radius:12px;background:#eef2ff;color:#4f46e5;">${t}</span>`;
        });
        html += `</div>`;
      }
      html += `</div>`;
    });
  }

  // Skills
  if (data.skills && Object.keys(data.skills).length) {
    html += sectionHeader(isZh ? '技能' : 'Skills');
    Object.entries(data.skills).forEach(([cat, items]) => {
      html += `<p style="font-size:0.8rem;margin-bottom:4px;"><strong>${cat}:</strong> <span contenteditable="true">${items.join(', ')}</span></p>`;
    });
  }

  // Education
  if (data.education?.length) {
    html += sectionHeader(isZh ? '教育' : 'Education');
    data.education.forEach(edu => {
      html += `<p contenteditable="true" style="font-size:0.85rem;margin-bottom:4px;">${edu.degree} — ${edu.school} (${edu.year})</p>`;
    });
  }

  document.getElementById('resumePreview').innerHTML = html;
}
```

- [ ] **Step 3: Write export and reset functions**

```javascript
function exportPDF() {
  window.print();
}

function resetResume() {
  if (originalResumeData) {
    const lang = document.getElementById('langSelect').value;
    renderResume(originalResumeData, lang);
  }
}
```

Add print CSS:

```css
@media print {
  .editor-nav, #gate, #tab-data, #tab-jd, .btn { display: none !important; }
  #editor { display: block !important; }
  #tab-preview { display: block !important; }
  #resumePreview { border: none !important; padding: 0 !important; }
  body { background: #fff; }
  @page { size: A4; margin: 20mm 18mm; }
}
```

- [ ] **Step 4: Write data save/load functions**

```javascript
function saveData() {
  try {
    JSON.parse(document.getElementById('dataEditor').value);
    localStorage.setItem('resume_data', document.getElementById('dataEditor').value);
    alert('Data saved to localStorage.');
  } catch (e) {
    alert('Invalid JSON. Fix errors before saving.');
  }
}

// Load data on page unlock
function loadData() {
  const saved = localStorage.getItem('resume_data');
  if (saved) {
    document.getElementById('dataEditor').value = saved;
  } else {
    // Load default template
    document.getElementById('dataEditor').value = JSON.stringify({
      name: "Your Name",
      role: "AI Engineer",
      location: "City",
      bio: { zh: "简介", en: "Bio" },
      experience: [],
      projects: [],
      aiWorks: [],
      skills: {},
      social: {}
    }, null, 2);
  }
}
```

Call `loadData()` after successful password entry.

- [ ] **Step 5: Commit resume generation logic**

```bash
git add resume/index.html
git commit -m "feat: add AI resume generation with prompt engineering and PDF export"
```

---

## Module 3: Resume Skill (`resume-skill/` repo)

### Task 14: Skill repo scaffold

**Files:**
- Create: `resume-skill/skill.md`
- Create: `resume-skill/generate.js`
- Create: `resume-skill/templates/zh.html`
- Create: `resume-skill/templates/en.html`
- Create: `resume-skill/data.json`
- Create: `resume-skill/package.json`
- Create: `resume-skill/.env.example`
- Create: `resume-skill/README.md`
- Create: `resume-skill/.gitignore`

- [ ] **Step 1: Create `resume-skill/.gitignore`**

```
node_modules/
.env
output/
```

- [ ] **Step 2: Create `resume-skill/package.json`**

```json
{
  "name": "resume-skill",
  "version": "1.0.0",
  "description": "Claude Code Skill: AI-powered JD-targeted resume generator",
  "main": "generate.js",
  "dependencies": {
    "@anthropic-ai/sdk": "latest"
  }
}
```

- [ ] **Step 3: Create `resume-skill/.env.example`**

```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

- [ ] **Step 4: Create `resume-skill/data.json` (example template)**

```json
{
  "name": "Your Name",
  "role": "AI Engineer",
  "location": "City, Country",
  "bio": {
    "zh": "你的简介",
    "en": "Your bio"
  },
  "experience": [
    {
      "title": "Job Title",
      "company": "Company Name",
      "period": "2024 — Present",
      "descriptions": {
        "zh": ["职责描述1", "职责描述2"],
        "en": ["Responsibility 1", "Responsibility 2"]
      }
    }
  ],
  "projects": [
    {
      "name": "Project Name",
      "descriptions": {
        "zh": "项目描述",
        "en": "Project description"
      },
      "tags": ["Python", "LLM"],
      "link": "https://github.com/user/repo"
    }
  ],
  "aiWorks": [
    {
      "name": "AI Work Name",
      "descriptions": {
        "zh": "AI作品描述",
        "en": "AI work description"
      },
      "tags": ["RAG", "Agent"],
      "link": "https://github.com/user/ai-repo"
    }
  ],
  "skills": {
    "AI / ML": ["LLM", "RAG", "Agent", "Fine-tuning", "Prompt Engineering"],
    "Programming": ["Python", "JavaScript"],
    "Frameworks": ["PyTorch", "LangChain"]
  },
  "education": [
    {
      "degree": "B.S. Computer Science",
      "school": "University Name",
      "year": "2020"
    }
  ],
  "social": {
    "github": "https://github.com/your-username",
    "linkedin": "https://linkedin.com/in/your-handle"
  }
}
```

- [ ] **Step 5: Commit scaffold**

```bash
git add -A
git commit -m "feat: scaffold resume-skill repo with package.json and example data"
```

---

### Task 15: Skill definition (`skill.md`)

**Files:**
- Create: `resume-skill/skill.md`

- [ ] **Step 1: Write the skill definition**

```markdown
---
name: resume-generate
description: AI-powered JD-targeted resume generator. Takes personal data + a job description, uses Claude to produce a tailored resume optimized for ATS screening and hiring manager attention. Outputs an editable HTML file opened in the browser.
trigger: When the user asks to generate a resume, tailor a resume for a job, or uses /resume-generate
---

# Resume Generator Skill

## Instructions

1. Read the user's personal data from `data.json` in the current directory (or a path they specify)
2. Read the job description (JD) — either from a file path provided via `--jd` flag, or from the user's message
3. Determine the target language: `--lang zh` (default) or `--lang en`
4. Call the Claude API using the system prompt defined in `generate.js`
5. Parse the structured JSON response
6. Render the resume into the appropriate HTML template (`templates/zh.html` or `templates/en.html`)
7. Write the output to `output/resume-{lang}.html`
8. Open the file in the user's default browser for editing and PDF export

## Usage

```
/resume-generate --jd path/to/jd.txt --lang zh
/resume-generate --jd "paste JD text here" --lang en
/resume-generate --lang zh  (generates without JD tailoring)
```

## Key Files

- `generate.js` — Core generation logic and system prompt
- `templates/zh.html` — Chinese resume template
- `templates/en.html` — English resume template
- `data.json` — User's personal data (edit this with your own info)

## Requirements

- Node.js 18+
- Anthropic API key in `.env` file
```

- [ ] **Step 2: Commit skill definition**

```bash
git add skill.md
git commit -m "feat: add Claude Code Skill definition for resume generator"
```

---

### Task 16: Core generation logic (`generate.js`)

**Files:**
- Create: `resume-skill/generate.js`

- [ ] **Step 1: Write `generate.js`**

```javascript
#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const Anthropic = require('@anthropic-ai/sdk');

const SYSTEM_PROMPT = `You are an expert resume writer who understands both ATS (Applicant Tracking System) algorithms and human hiring psychology.

TASK: Given a person's complete career data and a target job description, produce a tailored resume that maximizes the chance of passing ATS screening AND catching a hiring manager's attention.

INPUT FORMAT:
- personalData: JSON object with name, role, bio, work experience (with detailed descriptions), projects, AI works, skills, and social links
- jobDescription: raw text of the target job posting (may be empty if no JD provided)
- language: "zh" or "en"

PROCESS:
1. ANALYZE the JD to extract: required skills, preferred skills, company culture signals, seniority level, domain focus, key responsibilities
2. MATCH JD requirements against personal data to identify relevant experience, projects, and skills
3. GENERATE tailored resume content:
   - Professional Summary: 2-3 sentences aligned with JD keywords and company needs
   - Experience: Rewrite bullets using STAR format (Situation, Task, Action, Result) with quantified impact. Select and emphasize experiences most relevant to JD. Reorder within each role if needed.
   - Projects: Select 2-4 projects most relevant to JD requirements. Emphasize outcomes and JD-relevant technologies.
   - Skills: Order by JD relevance. Group into categories matching JD terminology.

ATS OPTIMIZATION RULES:
- Include exact JD keywords naturally in context (not keyword stuffing)
- Use standard section headers: "Professional Summary", "Work Experience", "Projects", "Education", "Skills"
- No tables, no graphics, no columns in content
- Use action verbs: Led, Built, Designed, Implemented, Optimized, Reduced, Increased, Delivered
- Quantify impact wherever possible: "reduced latency by 40%", "increased throughput 3x"

CONSTRAINTS:
- NEVER fabricate experience, skills, or achievements not present in the input data
- Keep all factual claims accurate to the source data
- Optimize for keyword matching while maintaining human readability
- If the person lacks a JD requirement, do not fake it — instead emphasize adjacent strengths
- If no JD is provided, generate a strong general-purpose resume from the data

OUTPUT FORMAT:
Return a JSON object with these exact keys:
{
  "summary": "string",
  "experience": [
    {
      "title": "string",
      "company": "string",
      "period": "string",
      "bullets": ["string", "string", ...]
    }
  ],
  "projects": [
    {
      "name": "string",
      "description": "string",
      "tags": ["string", ...]
    }
  ],
  "skills": {
    "category_name": ["skill1", "skill2", ...]
  },
  "education": [
    {
      "degree": "string",
      "school": "string",
      "year": "string"
    }
  ]
}

Respond ONLY with the JSON object, no markdown fences, no commentary.`;

async function main() {
  const args = process.argv.slice(2);
  let jdPath = '';
  let jdText = '';
  let lang = 'zh';
  let dataPath = path.join(__dirname, 'data.json');

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--jd' && args[i + 1]) { jdPath = args[++i]; }
    if (args[i] === '--lang' && args[i + 1]) { lang = args[++i]; }
    if (args[i] === '--data' && args[i + 1]) { dataPath = args[++i]; }
  }

  // Load personal data
  const personalData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

  // Load JD if provided
  if (jdPath) {
    if (fs.existsSync(jdPath)) {
      jdText = fs.readFileSync(jdPath, 'utf-8');
    } else {
      jdText = jdPath; // treat as inline text
    }
  }

  // Load API key
  require('dotenv').config({ path: path.join(__dirname, '.env') });
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error('Error: ANTHROPIC_API_KEY not set. Create a .env file with your key.');
    process.exit(1);
  }

  const client = new Anthropic({ apiKey });

  const userMessage = JSON.stringify({ personalData, jobDescription: jdText, language: lang });

  console.log('Generating resume with Claude...');
  const message = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: userMessage }]
  });

  const content = message.content[0].text;
  const jsonStr = content.replace(/^```json?\n?/, '').replace(/\n?```$/, '').trim();
  const resumeData = JSON.parse(jsonStr);

  // Load template
  const templatePath = path.join(__dirname, 'templates', `${lang}.html`);
  let template = fs.readFileSync(templatePath, 'utf-8');

  // Inject resume data into template
  const injected = template.replace('__RESUME_DATA__', JSON.stringify(resumeData));

  // Write output
  const outputDir = path.join(__dirname, 'output');
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, `resume-${lang}.html`);
  fs.writeFileSync(outputPath, injected);

  console.log(`Resume generated: ${outputPath}`);

  // Try to open in browser
  const { exec } = require('child_process');
  const cmd = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  exec(`${cmd} "${outputPath}"`);
}

main().catch(err => { console.error('Error:', err.message); process.exit(1); });
```

- [ ] **Step 2: Commit generate.js**

```bash
git add generate.js
git commit -m "feat: add core resume generation logic with system prompt"
```

---

### Task 17: Resume templates

**Files:**
- Create: `resume-skill/templates/zh.html`
- Create: `resume-skill/templates/en.html`

- [ ] **Step 1: Write Chinese resume template**

```html
<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>简历</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', 'PingFang SC', 'Microsoft YaHei', sans-serif;
           color: #1a1a2e; line-height: 1.6; padding: 40px; max-width: 800px; margin: 0 auto; }
    h1 { font-size: 1.5rem; font-weight: 800; margin-bottom: 4px; }
    h2 { font-size: 1.1rem; font-weight: 700; border-bottom: 2px solid #4f46e5;
         padding-bottom: 4px; margin: 24px 0 12px; }
    h3 { font-size: 0.95rem; font-weight: 700; }
    .period { font-size: 0.75rem; color: #6b7280; float: right; }
    .company { font-size: 0.8rem; color: #4f46e5; margin-bottom: 8px; }
    .bullet { font-size: 0.85rem; color: #374151; line-height: 1.6; margin-left: 16px; margin-bottom: 4px; }
    .summary { color: #4b5563; line-height: 1.7; margin-bottom: 16px; }
    .tag { display: inline-block; font-size: 0.65rem; padding: 2px 8px; border-radius: 12px;
           background: #eef2ff; color: #4f46e5; margin: 2px; }
    .skill-line { font-size: 0.8rem; margin-bottom: 4px; }
    .skill-line strong { margin-right: 4px; }
    .toolbar { position: fixed; top: 20px; right: 20px; display: flex; gap: 8px; z-index: 100; }
    .toolbar button { padding: 8px 16px; border-radius: 8px; border: 1px solid #e5e7eb;
                      background: #fff; color: #374151; font-size: 0.8rem; font-weight: 600;
                      cursor: pointer; transition: all 0.2s; }
    .toolbar button:hover { background: #4f46e5; color: #fff; }
    [contenteditable]:hover { outline: 1px dashed #4f46e5; outline-offset: 2px; }
    [contenteditable]:focus { outline: 2px solid #4f46e5; outline-offset: 2px; }
    @media print {
      .toolbar { display: none !important; }
      body { padding: 0; }
      @page { size: A4; margin: 20mm 18mm; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button onclick="window.print()">导出 PDF</button>
    <button onclick="resetResume()">重置</button>
  </div>
  <div id="resume-content"></div>
  <script>
    const RESUME_DATA = __RESUME_DATA__;
    let originalData = JSON.parse(JSON.stringify(RESUME_DATA));

    function render(data) {
      let html = '';
      html += `<h1 contenteditable="true">${data.name || '姓名'}</h1>`;
      if (data.summary) html += `<p class="summary" contenteditable="true">${data.summary}</p>`;

      if (data.experience?.length) {
        html += `<h2>工作经历</h2>`;
        data.experience.forEach(exp => {
          html += `<div style="margin-bottom:16px;">`;
          html += `<div style="display:flex;justify-content:space-between;align-items:baseline;">`;
          html += `<h3 contenteditable="true">${exp.title}</h3>`;
          html += `<span class="period">${exp.period}</span>`;
          html += `</div>`;
          html += `<p class="company" contenteditable="true">${exp.company}</p>`;
          (exp.bullets || []).forEach(b => {
            html += `<p class="bullet" contenteditable="true">• ${b}</p>`;
          });
          html += `</div>`;
        });
      }

      if (data.projects?.length) {
        html += `<h2>项目</h2>`;
        data.projects.forEach(proj => {
          html += `<div style="margin-bottom:12px;">`;
          html += `<h3 contenteditable="true">${proj.name}</h3>`;
          html += `<p class="bullet" contenteditable="true">${proj.description}</p>`;
          if (proj.tags?.length) {
            html += `<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;">`;
            proj.tags.forEach(t => html += `<span class="tag">${t}</span>`);
            html += `</div>`;
          }
          html += `</div>`;
        });
      }

      if (data.skills && Object.keys(data.skills).length) {
        html += `<h2>技能</h2>`;
        Object.entries(data.skills).forEach(([cat, items]) => {
          html += `<p class="skill-line"><strong>${cat}:</strong> <span contenteditable="true">${items.join('、')}</span></p>`;
        });
      }

      if (data.education?.length) {
        html += `<h2>教育</h2>`;
        data.education.forEach(edu => {
          html += `<p class="bullet" contenteditable="true">${edu.degree} — ${edu.school} (${edu.year})</p>`;
        });
      }

      document.getElementById('resume-content').innerHTML = html;
    }

    function resetResume() { render(originalData); }

    render(RESUME_DATA);
  </script>
</body>
</html>
```

- [ ] **Step 2: Write English resume template**

Same structure as Chinese template, with these differences:
- `<html lang="en">`
- Section headers: "Work Experience", "Projects", "Skills", "Education"
- Button text: "Export PDF", "Reset"
- Skill separator: `, ` instead of `、`
- Font stack: `'Inter', sans-serif` (no Chinese fonts)

- [ ] **Step 3: Commit templates**

```bash
git add templates/
git commit -m "feat: add Chinese and English resume templates with print CSS"
```

---

### Task 18: Skill README

**Files:**
- Create: `resume-skill/README.md`

- [ ] **Step 1: Write README with usage instructions, installation, data format, and screenshots placeholder**

Include:
- What this Skill does
- Installation instructions for Claude Code
- `data.json` format explanation
- Usage examples with flags
- How to customize the system prompt
- Security notes about API keys

- [ ] **Step 2: Commit README**

```bash
git add README.md
git commit -m "docs: add README with installation and usage instructions"
```

---

## Module 4: Integration and Final Review

### Task 19: Link resume generator to AI Works section

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Update the JD Resume Generator card in AI Works to link to the Skill repo**

Change the placeholder card to include a real GitHub link (user will set the actual URL):

```html
<a href="https://github.com/YOUR-GITHUB/resume-skill" target="_blank" class="project-link" data-zh="查看 GitHub →" data-en="View on GitHub →">查看 GitHub →</a>
```

- [ ] **Step 2: Commit the link**

```bash
git add index.html
git commit -m "feat: link AI Works resume generator card to Skill repo"
```

---

### Task 20: Final cross-browser and responsive review

**Files:**
- Modify: `index.html`
- Modify: `resume/index.html`

- [ ] **Step 1: Test main site in Chrome, Firefox, Safari (or available browsers)**

Verify:
- CSP doesn't block Google Fonts
- shields.io badges render
- Gradient text works across browsers
- FormSubmit form submits correctly
- i18n toggle works and persists
- Mobile layout at 320px, 375px, 640px widths

- [ ] **Step 2: Test resume page**

Verify:
- Password gate shows 404 decoy
- Correct password unlocks editor
- Data editor loads/saves from localStorage
- JD input and language select work
- Generate button calls Claude API and renders result
- Preview shows contenteditable resume
- Export PDF triggers clean print
- Reset restores AI-generated original

- [ ] **Step 3: Fix any issues and commit**

```bash
git add -A
git commit -m "fix: cross-browser and responsive fixes"
```

---

### Task 21: Final commit and deployment verification

- [ ] **Step 1: Push to GitHub and verify GitHub Pages deployment**

```bash
git push origin main
```

- [ ] **Step 2: Verify live site at the GitHub Pages URL**

Check all sections render, i18n works, contact form works, and `/resume/` shows 404 decoy.

- [ ] **Step 3: Mark project complete**

---

## Spec Coverage Checklist

| Spec Section | Task |
|---|---|
| File structure | Task 1 |
| CSP security | Task 1 (meta tag), Task 2 (CSS) |
| Visual design system | Task 2 |
| Navigation | Task 3 |
| Hero / AI Engineer identity | Task 3 |
| AI Works showcase | Task 4 |
| Work Experience | Task 5 |
| Technical Skills | Task 6 |
| Projects | Task 7 |
| Contact form | Task 8 |
| Footer | Task 8 |
| Bilingual i18n | Task 9 |
| Back-to-top | Task 9 |
| Resume page password | Task 11 |
| Resume editor UI | Task 12 |
| AI generation logic | Task 13 |
| System prompt | Task 13, Task 16 |
| Skill repo scaffold | Task 14 |
| Skill definition | Task 15 |
| generate.js | Task 16 |
| Resume templates | Task 17 |
| Skill README | Task 18 |
| AI Works link | Task 19 |
| SEO & Meta | Task 1 |
| Responsive design | Task 2, Task 20 |
| robots.txt | Task 1 |
| sitemap.xml | Task 1 |