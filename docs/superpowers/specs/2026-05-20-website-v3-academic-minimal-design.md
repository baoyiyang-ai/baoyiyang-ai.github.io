# Personal Website v3 — Academic Minimal Redesign Spec

## Overview

Redesign the AI engineer personal website from the current compact-list style to an **Academic Minimal** single-page layout, inspired by matcaviar.github.io's academic profile style. The site becomes a clean, text-flow resume that showcases AI engineering capability for job applications, with a circle avatar photo and school logos for visual richness.

**Key changes from v2:**
1. Visual style: Academic Minimal (serif body, navy accent, generous whitespace)
2. Layout: Single-page resume flow with circle avatar + school logos
3. Content: AI-focused, detailed — highlight Agent/MCP/RAG/Prompt Engineering/Spring AI/LangChain/Context Engineering
4. Privacy: No phone number, no age displayed

---

## Design Decisions (Confirmed)

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Visual style | Academic Minimal | Professional, clean, matches matcaviar.github.io reference |
| Page structure | Single-page scrolling | Simple, HR can scan all info in one view |
| Content depth | AI-focused, detailed | Match JD keywords with enough detail to demonstrate depth |
| Accent color | Navy Blue #2563eb | Classic academic feel, professional but not flashy |
| Photo style | Circle avatar + school logos | Adds visual richness without breaking minimalism |
| Image handling | Placeholder first, replace later | Don't block development progress |

---

## Visual Design System

### Color Palette

| Variable | Value | Purpose |
|----------|-------|---------|
| `--bg` | `#ffffff` | Page background (pure white) |
| `--surface` | `#fafafa` | Card/project background |
| `--border` | `#e5e5e5` | Section dividers |
| `--text` | `#1a1a1a` | Primary text |
| `--text-secondary` | `#555555` | Secondary text |
| `--text-tertiary` | `#888888` | Dates, tertiary info |
| `--accent` | `#2563eb` | Links, section titles, company names |
| `--accent-light` | `#eef2ff` | Tag background |
| `--accent-border` | `#2563eb` | Project card left border |

### Typography

- **Body text**: Georgia, serif, 15px, line-height 1.75
- **UI elements** (nav, tags, dates, links): system-ui, -apple-system, sans-serif
- **Name**: 28px, font-weight 700, letter-spacing -0.5px
- **Section titles**: 14px, font-weight 600, uppercase, letter-spacing 1.5px, accent color
- **Project card title**: 15px, font-weight 600
- **Project card description**: 13px, color #555, line-height 1.6
- **Tags**: 11px, accent-light bg, accent color text, border-radius 3px
- **Experience role**: 15px, font-weight 600
- **Experience company**: 14px, accent color
- **Experience date**: 13px, tertiary color
- **Skill label**: 13px, font-weight 600, secondary color
- **Skill items**: 14px, primary color, separated by middle dot (·)

### Layout

- **Max content width**: 960px, centered (generous width for a spacious, authoritative feel)
- **Section padding**: 48px vertical between sections
- **Section divider**: `<hr>` with 1px solid #e5e5e5
- **Project cards**: padding 16px, background #fafafa, border-radius 6px, left border 3px accent
- **Avatar**: circle, 80px diameter, positioned left of name/title
- **School logos**: 32px height, inline with education text

### Responsive

- **Desktop** (768px+): 960px content, avatar + name side-by-side
- **Tablet** (640-767px): full width minus 40px padding
- **Mobile** (375px): avatar centered above name, reduced padding (24px), smaller font sizes

---

## Page Sections (Top to Bottom)

### 1. Header — Name, Photo, Title, Links

**Layout:**
- Circle avatar photo (80px) on the left
- Name "Baoyi, Yang" (28px bold) on the right of avatar
- Role "AI Engineer" (16px, secondary color) below name
- Contact links row: GitHub | Email | LinkedIn (13px, accent color, underline on hover)

**Avatar:**
- Placeholder: gray circle with initials "BY" or a generic person icon
- Final: user-provided photo, `assets/avatar.jpg` or `assets/avatar.webp`
- CSS: `border-radius: 50%; object-fit: cover; width: 80px; height: 80px;`

**Mobile:** avatar centered above name (not side-by-side), 64px size

### 2. About — Professional Summary

**Content (English):**
> AI Engineer with 6 years of backend experience and deep expertise in LLM application development. From 0-to-1 built an enterprise multi-agent platform using Orchestrator+Pipeline+MCP architecture, serving bank credit analysis with automated report generation. Evaluated Spring AI and LangChain frameworks for agent orchestration. Hands-on experience in Agent orchestration & scheduling, RAG-augmented knowledge bases, Prompt engineering with hallucination control, Context Engineering, and distributed concurrency. Led a 5-person cross-functional team. Currently pursuing MSc in Software Engineering (Part-time) at Guangdong University of Technology.

**Content (Chinese):**
> AI 工程师，6年后端开发经验，深耕大模型应用开发。从 0 到 1 构建了企业级多智能体平台，采用 Orchestrator+Pipeline+MCP 架构，服务于银行信贷分析，实现自动化报告生成。评估 Spring AI 和 LangChain 等编排框架进行技术选型。在 Agent 编排与调度、RAG 知识库增强、Prompt 工程与幻觉治理、Context Engineering、分布式并发控制等领域有深入实战经验。带领 5 人跨部门技术小组。目前在广东工业大学攻读软件工程硕士学位（非全）。

**Style:** 15px Georgia, 1.75 line-height, max-width 960px

### 3. Education — Degree + School Logo + Highlights

**Layout per item:**
- School logo (32px height) inline with degree text
- Degree title (15px bold)
- School name + year (14px secondary, sans-serif)
- Key highlights (14px, sans-serif, italic, below school info)

**Items:**

1. M.Sc. in Software Engineering (Part-time) — Guangdong University of Technology — 2024.09 - Present
   - Logo placeholder: `assets/gdut-logo.png` (32px)
   - Highlights (EN): Applied patent in AI; published paper on knowledge graph + deep learning; integrated ML theory into practice — first introduced OpenAI API for enterprise AI Q&A with context caching & multi-round dialogue design, then orchestrated multi-agent LLM platform for intelligent product upgrade
   - Highlights (ZH): 申请人工智能领域专利一项，撰写知识图谱+深度学习论文一篇；将机器学习与数据挖掘理论结合实践，先引入 OpenAI API 落地企业科创 AI 问答功能，设计上下文缓存与多轮对话机制实现产品 AI 化；后统筹搭建多智能体 LLM Agent 平台实现产品智能化升级

2. B.Sc. in Computer Science & Technology — Guangdong University of Finance — 2016.09 - 2020.07
   - Logo placeholder: `assets/gdfc-logo.png` (32px)
   - Highlights (EN): National Endeavor Scholarship (top 1%), Outstanding Individual (top 2%), Merit Student
   - Highlights (ZH): 国家励志奖学金（校级 top 1%）、优秀先进个人（校级 top 2%）、三好学生

### 4. Experience — AI-focused Timeline

**Layout:** Role + date on one line, company name below (accent color), bullet list of key achievements. Each bullet includes a **bold lead-in** for scanability.

**Item 1 (Primary — AI role):**
- Role: Mid-level R&D Engineer
- Date: 2023.02 - Present
- Company: Zhongzhi Shutong (Beijing) Info Tech (accent color)
- Bullets (EN):
  - **Multi-Agent Platform**: From 0-to-1 led multi-agent platform development, designed task dispatch & unified scheduling architecture for industry, region, and enterprise agents. Led industry agent development with seed data for 4-dim deep analysis (market, supply-chain, technology, policy), solving LLM attribute mismatch, context truncation, and executive info mining challenges. Compresses weeks of manual research into 1-2 hours
  - **Team Leadership**: As project lead, led 5-person tech team, coordinated cross-department resources (frontend, data, business) for project iteration. Responsible for task breakdown, effort estimation, and development planning to drive on-time high-quality delivery
  - **RAG & Prompt Engineering**: Built RAG-based industry chain database retrieval for precise enterprise-industry node matching, optimizing matching flow for higher accuracy. Designed dynamic seed injection in System Prompt, streamlined Prompt focus, and context compression via summarization to reduce LLM attribute mismatch hallucinations
  - **Distributed Concurrency**: Implemented distributed business locks via Redis SETNX with conflict task result reuse, lock renewal guard coroutines for long tasks. Designed BaiduApiKeyPool for per-task independent key pool subsets to eliminate parallel research key contention. Used Redis Lua atomic scripts for execution slot ACQUIRE/RELEASE ensuring atomic allocation across multiple instances
  - **Client Delivery**: On joining, took on data delivery maintenance for the company's first client (Ping An Bank), playing a key role in contract renewal and building client trust. Received special project incentive award
- Bullets (ZH):
  - **多智能体平台**：从 0 到 1 统筹多智能体 Agent 平台搭建，设计并实现产业、区域和企业三类智能体报告的任务分发与一体化调度架构，主导产业 Agent 报告开发，结合种子数据提供市场、供应竞对、技术、政策 4 维深度解析，解决 LLM 属性错配、上下文截断、企业高管信息挖掘等应用难题，将数周人工调研压缩至 1-2 小时
  - **团队管理**：作为项目负责人带领 5 人技术小组，统筹前端、数据、业务等跨部门资源完成项目迭代，承担任务分解、工作量评估及研发计划制定与跟进，推动项目按时高质量交付
  - **RAG 与 Prompt 工程**：基于 RAG 检索产业链数据库实现企业与产业链节点的精准匹配挂链，优化匹配流程提升挂链准确率；设计在 System Prompt 动态植入信息种子、精简 Prompt 聚焦核心问题、总结重点压缩上下文传递，优化 Prompt 减少 LLM 生成报告的属性错配等幻觉问题
  - **分布式并发**：基于 Redis SETNX 实现分布式业务锁及冲突任务结果复用，通过锁续期守护协程防止长任务锁过期；设计 BaiduApiKeyPool 按任务索引分配独立 Key 池子集消除并行研究任务 Key 竞态；基于 Redis Lua 原子脚本实现执行槽位的 ACQUIRE 与 RELEASE，保证多实例并发下槽位分配的原子性
  - **客户交付**：入职即承担公司首位客户平安银行的数据持续交付维护，对我司顺利续约建立客户信任起到关键作用，个人获项目激励特别奖励

**Item 2 (Secondary — Backend role):**
- Role: Backend Developer
- Date: 2020.07 - 2022.06
- Company: WeBank (Shenzhen Qianhai) (accent color)
- Bullets (EN):
  - **Core Deposit System**: Independently developed margin, voucher, accounting modules (online) and reconciliation file module (batch). Adopted table-sharding + daily archiving to reduce per-table data from 5M to 1M rows. Designed batch-jump tool reducing manual ops by 60%. Resolved distributed transaction anomalies, hot-account balance errors, and slow SQL for stable batch processing
  - **Anti-Money-Laundering Tool**: Independently designed tool for desensitized field inspection and remediation in core deposit system for AML compliance. Built inspection tool based on business understanding and collaborated on verification, reducing 50% work hours to meet CBIRC standards and 70% manpower
  - **Ops Tooling**: Independently developed ops inspection and resource release tools during on-call shifts, reducing 20% on-call workload and department spending on disk resources and manpower
- Bullets (ZH):
  - **核心存款系统**：独立负责联机系统保证金、凭证、会计记账模块及批量系统对账文件模块，采用分表存储加日终归档方案解决流水数据存储压力，单表数据量从 500 万降至 100 万级；独立设计并实现跳批工具，简化灰度测试跨月流程，减少人工操作 60%；排查并解决分布式架构下会计流水同步异常、热点账户余额更新异常、总分核对错账等故障，优化慢 SQL 保障日终批跑稳定运行
  - **反洗钱工具**：独立设计工具助力反洗钱项目中对存款核心系统模块脱敏字段排查和修复，基于业务理解独立开发排查工具并配合同事协同验证，缩减 50% 工时达到银监会检验标准，减少 70% 的人力投入
  - **运维工具**：值班期间独立设计开发运维巡检、释放资源工具，减少值班人力 20% 的工作量及部门在磁盘资源和人力投入上的支出

### 5. Projects — Card List with Accent Border

**Layout:** Each project is a card with left accent border (3px), title, description, and tags. Each description includes **bold lead-in** for scanability.

**Project 1: Intelligent Integration Platform (智能一体化平台)**
- Description (EN): **Orchestrator+Pipeline+MCP architecture** driving zindus (industry) and zregion (regional) agents for 4-dim parallel research, deep analysis, industry chain visualization, and automated report generation. Compresses weeks of manual research into 1-2 hours, with structured analysis assets persisted to Alibaba Cloud OSS. Evaluated Spring AI and LangChain as orchestration frameworks before adopting MCP-based architecture for greater extensibility. Implemented unified multi-agent scheduling with data-driven routing via 6 unified mechanisms. Combined with Context Engineering for long-context management. Designed LLM output uncertainty & fault-tolerant retry mechanism. Supports multi-round dialogue, structured output, and human-in-the-loop review.
- Description (ZH): **Orchestrator+Pipeline+MCP 架构**，驱动 zindus 产业和 zregion 区域两个智能体自动完成 4 维并行研究、深度分析、产业链可视化与报告生成，将人工调研数周的工作压缩至 1-2 小时，产出结构化分析资产上传阿里云 OSS 持久化。评估 Spring AI 和 LangChain 等编排框架后采用 MCP 架构以实现更高扩展性。实现多智能体一体化调度与数据驱动路由，通过 6 大一体化机制实现对两种智能体的对称调度。结合 Context Engineering 优化长上下文管理。设计 LLM 输出不确定与容错重试机制。支持多轮对话、结构化输出、人机协同审核。
- Tags: Agent | MCP | Spring AI | LangChain | RAG | Context Eng. | Prompt Eng.

**Project 2: Tech Enterprise Growth & Capability Assessment System (科技企业成长性及科技力评估系统)**
- Description (EN): **Enterprise assessment platform** serving Ping An Bank, CGB, and 4 bank clients for loan approval, marketing segmentation, and tech risk tracking, with both PC and mini-program interfaces. Led enterprise monitoring and AI Q&A module design and development. Designed async batch export via Elasticsearch Scroll API + XXL-Job + Redis for 10K+ records. Solved hot data API latency with cache preheating, L2 cache, and async programming for 30%+ performance improvement. Optimized slow SQL reducing average API latency from 2000ms to under 200ms. Designed API key + token + signature mechanism for interface security.
- Description (ZH): **企业评估平台**，服务平安银行、广发银行等 4 家客户，为银行助贷提供线上准入、营销名单客户分层、科创风险追踪等功能，包含 PC 端和小程序端。主导企业动态监控、企业科创 AI 问答模块方案设计与开发；针对企业高级检索深分页问题，设计基于 Elasticsearch Scroll API + XXL-Job + Redis 实现异步文件批量导出，支持超过 1 万+数量批量导出；通过热点数据预热、二级缓存、异步化编程等方式解决热门数据接口耗时长问题，整体性能提升 30% 以上；慢 SQL 优化将接口平均耗时从 2000ms 降至 200ms 以内；设计 API 密钥+令牌校验+签名机制提升接口安全性。
- Tags: ElasticSearch | AI Q&A | SQL Optim. | XXL-Job

**Project 3: Core Deposit System (存款核心系统)**
- Description (EN): **Bank-wide distributed core system** handling 50M+ daily transactions across account management, accounting, and reconciliation, divided into online, batch, and sub-ledger subsystems. Independently developed margin, voucher, accounting modules (online) and reconciliation file module (batch). Adopted table-sharding + daily archiving to reduce per-table data from 5M to 1M rows. Designed batch-jump tool reducing manual ops by 60% covering 40% team use cases. Resolved distributed transaction anomalies, hot-account balance errors, and slow SQL for stable batch processing.
- Description (ZH): **全行分布式核心系统**，日交易流水超过 5000 万，涵盖账户管理、会计核算等核心业务，分为联机、批量和小总账三个子系统。独立负责联机系统保证金、凭证、会计记账模块及批量系统对账文件模块，采用分表存储加日终归档方案解决流水数据存储压力，单表数据量从 500 万降至 100 万级；独立设计并实现跳批工具，简化灰度测试跨月流程，减少人工操作 60%，覆盖团队 40% 使用场景；排查并解决分布式架构下会计流水同步异常、热点账户余额更新异常、总分核对错账等故障，优化慢 SQL 保障日终批跑稳定运行。
- Tags: Distributed Systems | High Concurrency | SQL Optim.

**Project 4: Batch File Reconciliation System (组合交易批量文件系统)**
- Description (EN): **Distributed transaction reconciliation system** created to decouple reconciliation/accounting file workflows from core banking for performance improvement. Solved multi-sub-account file extraction consistency via local message table + eventual consistency; designed idempotent interfaces with "lock-check-update" pattern for external system duplicate requests; optimized retry strategies to prevent concurrent task starvation; resolved lock contention, record overwrites, and MySQL optimizer errors via pessimistic locks and forced indexes.
- Description (ZH): **分布式对账文件系统**，因对账、记账类文件流程影响存款核心子系统性能而起的新项目。采用本地消息表加最终一致性方案解决多子账户对账文件抽取的分布式事务数据一致性问题；通过采用"一锁二判三更新"方式设计接口幂等，解决外围系统重复请求问题；优化任务重试策略，解决失败任务并发争用重试持续阻塞导致正常任务无法执行的问题；通过悲观锁、强制索引解决并发问题产生的锁争用、覆盖记录、MySQL 执行优化有误导致对账文件请求无法及时响应的问题。
- Tags: Distributed Tx | Idempotent | Concurrency

### 6. Skills — Grouped Text Flow

**Layout:** Category label (13px bold, secondary) + items (14px, separated by ·)

**Groups (EN):**
- **AI / ML**: LLM · Agent Orchestration & Scheduling · RAG · Prompt Engineering · Context Engineering · MCP/A2A · LangChain · Spring AI · LLM Structured Data Fusion
- **Languages**: Python · Java · SQL
- **Frameworks & Tools**: Spring Cloud Alibaba · MyBatis · FastAPI · ElasticSearch · Redis · MySQL · XXL-Job · Docker · Git
- **System Design**: Distributed Systems · High Concurrency · Microservices · JVM Tuning · Design Patterns · Concurrent Programming (AQS/ThreadPool)

**Groups (ZH):**
- **AI / ML**: 大模型 · Agent 编排与调度 · RAG · Prompt 工程 · Context Engineering · MCP/A2A · LangChain · Spring AI · LLM 结构化数据融合渲染
- **编程语言**: Python · Java · SQL
- **框架与工具**: Spring Cloud Alibaba · MyBatis · FastAPI · ElasticSearch · Redis · MySQL · XXL-Job · Docker · Git
- **系统设计**: 分布式系统 · 高并发 · 微服务 · JVM 调优 · 设计模式 · 并发编程（AQS/线程池）

### 7.5. Certificates — Inline Text

**Layout:** Same as Skills — label + items separated by ·

**Items (EN):** CET-6 · Software Designer (Intermediate) · Securities Qualification · Banking Qualification
**Items (ZH):** CET-6 · 软件设计师（软考中级） · 证券从业资格证 · 银行从业资格证

### 7. Footer — Minimal

- Copyright line: © 2026 Baoyi, Yang
- Social icons: GitHub, Email
- One line, centered, muted color

---

## Privacy Rules

| Data | Rule | Implementation |
|------|------|----------------|
| Phone (13229437646) | Never display | Not in HTML at all |
| Age (27岁) | Never display | Not in HTML at all |
| Email (897095558@qq.com) | Obfuscated display | Use `mailto:` link with text "Email", don't show full address in visible text |
| Address | Never display | Not in HTML |
| Work duration (6年) | Don't display | Show date ranges only |

---

## Technical Architecture

### File Structure

```
baoyiyang-ai.github.io/
├── index.html              # Main page — Academic Minimal (inline CSS + JS)
├── resume/
│   └── index.html          # Hidden resume page (preserved from v2)
├── assets/
│   ├── favicon.svg         # Site icon
│   ├── avatar.jpg          # Personal photo (placeholder initially)
│   ├── gdut-logo.png       # Guangdong UT logo (placeholder initially)
│   └── gdfc-logo.png       # Guangdong Finance logo (placeholder initially)
├── .gitignore
├── robots.txt
└── sitemap.xml
```

### Key Technical Decisions

- **Single HTML file**: All CSS and JS inline in `index.html`, zero build tools
- **Fonts**: Georgia (system serif) for body, system-ui for UI elements. No Google Fonts dependency for body text — only Inter for UI if needed
- **i18n**: Detailed implementation below
- **Images**: WebP preferred for avatar, PNG for logos. Placeholder SVGs initially
- **Navigation**: Sticky frosted glass nav (preserved from v2) with section anchor links
- **Back-to-top**: Preserved from v2
- **CSP**: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.googleapis.com https://fonts.gstatic.com; img-src 'self' data:; connect-src 'none'; form-action 'none';`
- **Resume page**: Preserved from v2, no changes needed

### i18n Implementation — Detailed Spec

**Toggle button**: Fixed position, top-right corner. Shows "EN" when in Chinese mode, "中文" when in English mode. Small pill button (accent color border, transparent bg). Persists choice in `localStorage`.

**HTML structure**: Every translatable element has both `data-en` and `data-zh` attributes:

```html
<h2 data-en="About" data-zh="关于">About</h2>
<p data-en="AI Engineer with 6 years..." data-zh="AI 工程师，6年后端...">AI Engineer with 6 years...</p>
```

**JS behavior**:
1. On page load, check `localStorage.getItem('lang')` — default to `'zh'` (Chinese as primary audience)
2. Apply language: iterate all `[data-en][data-zh]` elements, set `textContent` to the matching attribute
3. On toggle click: swap language, update `localStorage`, update button text
4. Section titles use `textContent` swap
5. Links and tags also support `data-en`/`data-zh` for label text

**Toggle button style**:
- Position: fixed, top-right, z-index above nav
- Desktop: `top: 16px; right: 16px`
- Mobile: `top: 12px; right: 12px` (smaller)
- Visual: pill button, 1px accent border, accent text, transparent bg, hover: accent bg + white text
- Font: system-ui, 12px, font-weight 600
- Transition: 150ms ease

**Default language**: Chinese (ZH) — primary audience is Chinese recruiters. User can toggle to EN for international applications.

**What gets translated**: All visible text content — section titles, body text, experience bullets, project descriptions, skill labels, footer. NOT translated: proper names (Baoyi, Yang), company names in English, technology names (Python, Redis, etc.), project names.

### What's Removed from v2

- Card grid layouts (replaced with text-flow + accent-border cards)
- Gradient tags (replaced with flat accent-light tags)
- AI gradient visual identity (replaced with single accent color)
- Emoji icons in compact list (replaced with no icons, pure text)
- Large social link buttons (replaced with inline text links)

### What's Preserved from v2

- All content sections (About, Education, Experience, Projects, Skills)
- Bilingual i18n system (data-zh/data-en)
- Sticky frosted glass navigation
- Back-to-top button
- All security measures (CSP, JSON-LD, no private data)
- Resume hidden page (no changes)
- Resume Skill repo (no changes)

---

## JD Keyword Alignment

Based on the 5 JDs analyzed, the site content explicitly includes these high-frequency keywords:

| JD Keyword | Where It Appears |
|------------|-----------------|
| Agent / Multi-Agent | Experience, Projects, Skills |
| MCP / A2A / FunctionCall | Projects (Multi-Agent Platform), Skills |
| Prompt Engineering | Experience, Projects, Skills |
| RAG | Experience, Projects, Skills |
| LangChain / LangGraph | Projects (Multi-Agent Platform), Skills |
| Spring AI | Projects (Multi-Agent Platform), Skills |
| Context Engineering | About, Projects (Multi-Agent Platform), Skills |
| Python | Skills |
| Distributed Systems | Experience (WeBank), Projects, Skills |
| High Concurrency | Projects, Skills |
| ElasticSearch | Projects, Skills |
| Redis | Skills |
| SQL Optimization | Projects, Skills |
| Docker / Git | Skills |
| XXL-Job | Projects, Skills |
| MyBatis | Skills |
| JVM Tuning | Skills |
| Design Patterns | Skills |
| Concurrent Programming | Skills |

---

## Accessibility Checklist (from ui-ux-pro-max)

- [ ] Color contrast: #1a1a1a on #ffffff = 16.75:1 (passes AAA)
- [ ] Accent contrast: #2563eb on #ffffff = 5.38:1 (passes AA)
- [ ] Tag contrast: #2563eb on #eef2ff = verified
- [ ] Avatar: alt text "Baoyi Yang photo"
- [ ] School logos: alt text with school name
- [ ] Keyboard navigation: all links focusable, visible focus rings
- [ ] Heading hierarchy: h1 (name) → h2 (section titles)
- [ ] No emoji as structural icons (per ui-ux-pro-max rule)
- [ ] Touch targets: links minimum 44px tap area
- [ ] Reduced motion: respect prefers-reduced-motion for any animations