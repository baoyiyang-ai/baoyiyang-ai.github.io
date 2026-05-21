# English-Only + HR-Optimized Content Redesign

## Overview

Two changes applied together to `index.html`:
1. **Remove all Chinese content and i18n system** — the site becomes English-only
2. **Apply HR-perspective content optimization** — every section rewritten for HR scanability with bold keywords + quantified results

## Change 1: Remove i18n System

### What's Removed
- All `data-zh` attributes from every HTML element
- All `data-en` attributes from every HTML element (text becomes direct content)
- The language toggle button (fixed-position "EN/中文" pill)
- All JS language toggle logic: `applyLang()`, `toggleLang()`, `localStorage` language persistence, the toggle event listener
- The `#lang-toggle` CSS styles

### What Stays
- All section structure, CSS, navigation, back-to-top, frosted glass nav
- All English text content (rewritten per Change 2)

### HTML Pattern Change

Before:
```html
<h2 class="section-title" data-zh="关于" data-en="About">About</h2>
```

After:
```html
<h2 class="section-title">About</h2>
```

Before:
```html
<li data-zh="<strong>多智能体平台</strong>：..." data-en="<strong>Multi-Agent Platform</strong>: ..."><strong>Multi-Agent Platform</strong>: ...</li>
```

After:
```html
<li><strong>Multi-Agent Platform</strong>: ...</li>
```

## Change 2: HR-Optimized English Content

### About Section

> AI Engineer with 6 years of backend experience. From 0-to-1 built an enterprise multi-agent platform with **Orchestrator+Pipeline+MCP architecture**, compressing weeks of research into **1-2 hours**. Evaluated Spring AI / LangChain, adopted MCP for greater extensibility. Deep expertise in **Agent orchestration & scheduling, RAG, Prompt engineering, Context Engineering**. Led 5-person team delivering for 4 bank clients. MSc in Software Engineering (Part-time) at GDUT.

### Experience — Zhongzhi Shutong (2023.02 - Present)

Role: Mid-level R&D Engineer

1. **Multi-Agent Platform**: From 0-to-1 led multi-agent platform development, designed task dispatch & unified scheduling architecture for industry, region, and enterprise agents. Led industry agent with seed data for 4-dim deep analysis (market, supply-chain, technology, policy), solving LLM attribute mismatch, context truncation, and executive info mining challenges. **Compresses weeks of manual research into 1-2 hours**

2. **Team Leadership**: As project lead, led **5-person tech team**, coordinated cross-department resources (frontend, data, business) for project iteration. Responsible for task breakdown, effort estimation, and development planning to drive on-time high-quality delivery

3. **RAG & Prompt Engineering**: Built RAG-based industry chain database retrieval for precise enterprise-industry node matching, **optimizing matching accuracy**. Designed dynamic seed injection in System Prompt, streamlined Prompt focus, and context compression via summarization to **reduce LLM attribute mismatch hallucinations**

4. **Distributed Concurrency**: Implemented distributed business locks via Redis SETNX with conflict task result reuse, lock renewal guard coroutines for long tasks. Designed BaiduApiKeyPool for per-task independent key pool subsets to **eliminate parallel research key contention**. Used Redis Lua atomic scripts for execution slot ACQUIRE/RELEASE ensuring **atomic allocation across multiple instances**

5. **Client Delivery**: On joining, took on data delivery maintenance for the company's first client (Ping An Bank), playing a **key role in contract renewal** and building client trust. Received special project incentive award

### Experience — WeBank (2020.07 - 2022.06)

Role: Backend Developer

1. **Core Deposit System**: Independently developed margin, voucher, accounting modules (online) and reconciliation file module (batch). Adopted table-sharding + daily archiving to **reduce per-table data from 5M to 1M rows**. Designed batch-jump tool **reducing manual ops by 60%**. Resolved distributed transaction anomalies, hot-account balance errors, and slow SQL for stable batch processing

2. **Anti-Money-Laundering Tool**: Independently designed tool for desensitized field inspection and remediation in core deposit system for AML compliance, **reducing 50% work hours** to meet CBIRC standards and **70% manpower**

3. **Ops Tooling**: Independently developed ops inspection and resource release tools during on-call shifts, **reducing 20% on-call workload** and department spending on disk resources and manpower

### Projects

**Project 1: Intelligent Integration Platform**

> **Orchestrator+Pipeline+MCP architecture** driving industry/regional agents for 4-dim research and automated reporting, **compressing weeks of research into 1-2 hours**. Evaluated Spring AI / LangChain, adopted MCP for greater extensibility. Implemented 6 unified scheduling mechanisms + Context Engineering for long-context management — adding new agents requires only mapping config. Designed LLM output fault-tolerant retry with multi-strategy parsing.

Tags: Agent | MCP | Spring AI | LangChain | RAG | Context Eng. | Prompt Eng.

**Project 2: Tech Enterprise Growth & Capability Assessment System**

> **Enterprise assessment platform** serving Ping An Bank and **4 bank clients** for loan approval, marketing segmentation, and AI Q&A. Designed ES Scroll+XXL-Job+Redis async export for **10K+ batch export**; cache preheating + async for **30%+ performance gain**; slow SQL optimization from **2000ms to under 200ms**.

Tags: ElasticSearch | AI Q&A | SQL Optim. | XXL-Job

**Project 3: Core Deposit System**

> **Bank-wide distributed core system** with **50M+ daily transactions** across online/batch/sub-ledger subsystems. Independently developed core modules; table-sharding **reduced per-table data from 5M to 1M rows**; batch-jump tool **reduced manual ops by 60%**; resolved distributed transaction anomalies and slow SQL for stable batch processing.

Tags: Distributed Systems | High Concurrency | SQL Optim.

**Project 4: Batch File Reconciliation System**

> **Distributed reconciliation system** decoupled from core banking for performance. Solved multi-sub-account consistency via local message table + eventual consistency; designed "lock-check-update" idempotent interfaces; resolved lock contention and MySQL optimizer errors via pessimistic locks + forced indexes.

Tags: Distributed Tx | Idempotent | Concurrency

### Skills

- **AI / ML**: LLM · Agent Orchestration & Scheduling · RAG · Prompt Engineering · Context Engineering · MCP/A2A · FunctionCall · LangChain · Spring AI · LLM Structured Data Fusion
- **Languages**: Python · Java · SQL
- **Frameworks & Tools**: Spring Cloud Alibaba · MyBatis · FastAPI · ElasticSearch · Redis · MySQL · XXL-Job · Docker · Git
- **System Design**: Distributed Systems · High Concurrency · Microservices · JVM Tuning · Design Patterns · Concurrent Programming (AQS/ThreadPool)

### Education (with certificates merged inline)

**M.Sc. in Software Engineering (Part-time)** — Guangdong University of Technology — 2024.09 - Present
- Applied patent in AI; published paper on knowledge graph + deep learning; integrated ML theory into practice — first introduced OpenAI API for enterprise AI Q&A with context caching & multi-round dialogue design, then orchestrated multi-agent LLM platform for intelligent product upgrade
- **CET-6 · Software Designer (Intermediate)**

**B.Sc. in Computer Science & Technology** — Guangdong University of Finance — 2016.09 - 2020.07
- National Endeavor Scholarship (top 1%), Outstanding Individual (top 2%), Merit Student
- **Securities Qualification · Banking Qualification**

### Certificates Section — REMOVED

The standalone Certificates section is removed. Certificate data is merged into Education as shown above.

### Navigation Update

Remove the "Certificates" nav link since the section no longer exists. Nav items: About | Education | Experience | Projects | Skills

## Files Modified

- `index.html` — all changes in this single file

## Privacy Rules (Unchanged)

- No phone number, no age, no address
- Email obfuscated as "Email" link text
