# AI Programmer Personal Website Design Spec

## Overview

A clean, bright, comfortable, and elegant personal website for an AI engineer. Inspired by leerob.com's minimal text-flow style, mixed with card-grid layouts for projects and skills (inspired by Heartfolio). The site showcases project experience, skills, and AI works, with a private resume export tool (not exposed to visitors). Security is a core concern — the site must resist personal info leakage, content hijacking, visitor-targeted attacks, and resume tool exposure.

## Architecture

### File Structure

```
baoyiyang-personal-website/
├── index.html              # Main page (inline CSS + JS, all data and interaction logic)
├── resume/
│   ├── index.html          # Hidden resume page (password-protected, not in nav/sitemap)
│   └── data.json           # Personal data for resume generation (gitignored)
├── assets/
│   └── favicon.svg         # Site icon
├── .gitignore               # Exclude resume/data.json
├── robots.txt               # Disallow /resume/ path
└── sitemap.xml              # Only index.html entry
```

**Separate repo (Claude Code Skill — open source, published to GitHub):**
```
resume-skill/
├── skill.md                 # Skill definition (trigger, instructions, prompt template)
├── generate.js              # Core generation logic (reads JSON + JD → Claude API → HTML)
├── templates/
│   ├── zh.html              # Chinese resume template (contenteditable + print CSS)
│   └── en.html              # English resume template
├── data.json                # Example data structure (template, not real data)
├── package.json             # Dependencies: @anthropic-ai/sdk
├── .env.example             # API key template (no real key)
└── README.md                # Skill documentation, usage instructions
```

### Key Decisions

- **Single HTML file** for the main site — zero build tools, deploy directly to GitHub Pages
- **Resume page is a hidden page within the site** — `resume/index.html` is password-protected, accessible only via a secret URL + password. Not linked from navigation, not in sitemap, disallowed in robots.txt
- **Resume Skill is a separate open-source repo** — the core generation logic is packaged as a Claude Code Skill and published to GitHub. This is the AI work that appears in the AI Works showcase section. The Skill repo contains the code + templates + documentation, but NOT the user's real personal data
- **Dual entry points**: the website hidden page and the Claude Code Skill share the same core generation logic. The Skill repo is the canonical source; the website's resume page calls the same logic via a bundled JS module
- **Data source**: `resume/data.json` (gitignored, contains real personal data) is used by both the website resume page and the Skill. The website's main `index.html` has its display data inline
- **No external CSS/JS files** on the main site — everything inline in `index.html`
- **Content management**: local editing of `index.html` + `resume/data.json`, then git push to update

## Security Design

### Threat Model & Countermeasures

**1. Personal Information Leakage**

- **Never put sensitive data in HTML**: phone numbers, home address, private email — only show public-facing email (e.g. via FormSubmit or a redirect), GitHub profile link, LinkedIn link
- **Email obfuscation**: use FormSubmit contact form (no email visible in source) instead of `mailto:` with real email. The form action URL uses a FormSubmit alias, not the raw email address
- **JSON-LD structured data**: only include public information (name, public URLs, job title). No phone, no address, no private email
- **Open Graph / social preview images**: avoid photos that reveal location or personal details

**2. Website Content Hijacking / Tampering**

- **Static site = no server-side attack surface**: GitHub Pages serves static HTML only. No database, no API, no server-side code. Attackers cannot inject server-side content
- **Content Security Policy (CSP)**: add `<meta>` CSP header to prevent inline script injection by third parties:
  ```html
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.googleapis.com https://fonts.gstatic.com; img-src 'self' https://img.shields.io data:; connect-src 'none'; form-action https://formsubmit.co/;">
  ```
  - `connect-src 'none'` — prevents any outbound network requests from JS (no data exfiltration)
  - `img-src` — only allows images from shields.io and inline data URIs
  - `form-action https://formsubmit.co/` — allows contact form submission to FormSubmit only
- **Subresource Integrity (SRI)**: if any external resource is used (Google Fonts CSS), no SRI needed since fonts are loaded via `<link>` with explicit `font-src` in CSP
- **GitHub Pages HTTPS**: enforced by GitHub, prevents MITM attacks on content delivery
- **No third-party scripts**: no analytics, no tracking, no ad scripts. The Google Analytics block from Heartfolio is removed entirely

**3. Visitor Security (XSS, Phishing)**

- **No user input stored on site**: the contact form submits to FormSubmit (external service), no data is stored or reflected on the page
- **No dynamic content rendering**: all content is static HTML. No `innerHTML` assignment from user input. The i18n switch uses `textContent` not `innerHTML` for data attributes (prevents XSS via crafted translations)
- **CSP prevents XSS**: even if an attacker somehow injects a script tag, CSP `script-src 'self' 'unsafe-inline'` only allows scripts from the same origin and inline scripts that were already in the original HTML
- **FormSubmit honeypot**: the `_honey` hidden field catches bot submissions
- **No external JS dependencies**: no jQuery, no React, no third-party JS libraries that could have vulnerabilities

**4. Resume Tool Exposure Prevention**

- **Resume page is password-protected**: `resume/index.html` requires a password to access. The password is checked client-side via a hash comparison (SHA-256 of password stored in JS, not the plaintext). Wrong password shows a 404-like page to avoid revealing the page exists
- **No link from main site**: `index.html` contains zero links to `/resume/`. No nav item, no hidden comments, no sitemap entry
- **robots.txt disallows /resume/**: crawlers won't index it
- **No API keys in website**: Claude API calls from the resume page are proxied — the page sends requests to a serverless function (or the user runs the Skill locally). The website itself never contains API keys
- **Skill repo has no real data**: `resume-skill/` repo on GitHub contains example/template data only, never the user's real personal information
- **CSP restricts form-action**: prevents the resume page from submitting data to unintended endpoints

### Content Management (Owner Only)

**Workflow**: edit `index.html` and `resume/data.json` locally → git push → GitHub Pages auto-deploys

- **Resume page access**: owner navigates to the secret URL + enters password. This unlocks the resume editor UI where they can:
  - Edit personal data (name, bio, experience, projects, AI works)
  - Paste a JD and generate a tailored resume
  - Preview and edit the generated resume in-browser
  - Export to PDF via `window.print()`
- **GitHub account security**: rely on GitHub's authentication (2FA recommended) as the access control mechanism for site content changes
- **Resume data management**: `resume/data.json` is edited locally or through the hidden page's editor. Changes to resume data don't affect the main website display (they're separate files)

## Visual Design System

### Color Palette (Bright Theme)

| Variable | Value | Purpose |
|----------|-------|---------|
| `--bg` | `#fafafa` | Page background (soft white) |
| `--surface` | `#ffffff` | Card/container background |
| `--border` | `#e5e7eb` | Dividers, card borders |
| `--text` | `#1a1a2e` | Primary text (deep indigo-black) |
| `--muted` | `#6b7280` | Secondary text |
| `--accent` | `#4f46e5` | Primary accent (indigo) |
| `--accent-light` | `#eef2ff` | Accent light background (tags, labels) |
| `--ai-gradient` | `linear-gradient(135deg, #4f46e5, #06b6d4)` | AI-themed gradient (indigo → cyan) |
| `--radius` | `12px` | Border radius |

### Typography

- **Body**: Inter (Google Fonts), weight 400/600/700/800
- **Code/Labels**: JetBrains Mono (Google Fonts), weight 400/500
- **Hero title**: `clamp(2rem, 5vw, 3.5rem)`, font-weight 700
- **Section titles**: `1.5rem`, font-weight 600
- **Body text**: `1rem`, line-height 1.7
- **Labels/small**: `0.875rem`

### Layout

- **Max content width**: `720px` (reading-focused, like leerob.com)
- **Hero area**: can extend to `960px`
- **Card grid**: `grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))`
- **Responsive breakpoint**: `@media (max-width: 640px)` — single column, reduced padding

## Page Sections

### 1. Hero / About Me — AI Engineer Identity

- **AI-themed hero tag**: a badge above the heading like `// AI Engineer` with cyan accent color and gradient background, immediately establishing identity
- **Large heading**: name + gradient-highlighted role text. Example:
  ```
  Hi, I'm Baoyiyang.
  AI Engineer & Developer.
  ```
  The "AI Engineer" text uses `--ai-gradient` (indigo → cyan) via `background-clip: text`
- **2-3 paragraphs**: introduction emphasizing AI work — what AI projects you build, what models/agents you work with, your AI philosophy
- **Social link buttons**: GitHub, LinkedIn, Email — with AI-themed styling
- **Language toggle** in navigation bar

### 2. AI Works Showcase (NEW — dedicated section)

- **Positioned after Hero, before Work Experience** — this is the signature section that sets the site apart
- **Card grid layout** with larger cards than the Projects section
- Each AI work card includes:
  - Title (e.g. "AI Code Review Agent", "RAG Knowledge Base")
  - Description: what it does, what AI tech it uses
  - AI tech tags: distinct visual style — gradient background (`--ai-gradient`) tags instead of plain accent tags
  - Demo link or GitHub link
  - Optional: a small icon or emoji representing the AI type (🤖 Agent, 🧠 Model, 🔍 RAG, etc.)
- **Visual distinction**: AI works cards have a subtle gradient border or glow effect to differentiate from regular project cards
- **Section label**: `// ai works` in JetBrains Mono, accent color

### 3. Work Experience

- Timeline layout (date | title + company | 2-3 sentence description)
- Most recent first
- Text-flow style, not card-based
- Grid: `grid-template-columns: 140px 1fr` on desktop, single column on mobile
- AI-related roles and achievements are highlighted with accent color

### 4. Technical Skills

- Category card grid. AI/ML is the first and most prominent category:
  - **AI / ML** (larger card or first position): LLMs, RAG, Agents, Fine-tuning, Prompt Engineering, etc.
  - **Programming Languages**: Python, JavaScript, etc.
  - **Frameworks & Tools**: PyTorch, LangChain, Next.js, etc.
- AI skill badges use the gradient tag style (matching AI Works section)
- Other badges use plain accent-light style

### 5. Projects

- Card grid: title + description + tech tags + link
- Hover effect: border color shift to accent, `translateY(-3px)` lift
- AI projects are visually distinguished with gradient tags
- "See all projects" button at bottom

### 6. Navigation

- Sticky top nav: name/logo + section anchor links + language toggle
- Nav links: About | AI Works | Experience | Skills | Projects | Contact
- Light frosted glass effect: `background: rgba(255,255,255,0.85)` + `backdrop-filter: blur(12px)`
- Logo uses JetBrains Mono, accent color

### 7. Footer

- Simple: social links + copyright
- Center-aligned, muted text color

## Bilingual (i18n) Mechanism

### Implementation

- Each translatable element has `data-zh` and `data-en` attributes
- Default language: Chinese (or auto-detect from browser `navigator.language`)
- Language toggle button in nav bar (ZH / EN)
- JS switches by iterating all `[data-zh]` elements and replacing `textContent` (not `innerHTML` — security measure to prevent XSS via crafted attribute values)

### Example

```html
<h1 data-zh="你好，我是杨宝怡" data-en="Hi, I'm Baoyiyang">你好，我是杨宝怡</h1>
```

### Behavior

- Language preference saved to `localStorage`, auto-applied on next visit
- URL stays the same (single page, no `/en/` path)
- shields.io badges and tech tags don't need translation

## Resume Export Tool — AI-Powered JD-Targeted Resume Generator

### Overview

A dual-entry AI resume generator that takes personal data + a job description and produces a tailored resume optimized to pass AI screening systems and catch HR/hiring manager attention. This is the core AI work that showcases the owner's AI engineering capability.

**Two entry points:**
1. **Website hidden page** (`/resume/`) — password-protected, browser-based UI for the owner
2. **Claude Code Skill** (`resume-skill/` repo) — open-source, installable skill for Claude Code

Both share the same core generation logic and prompt engineering. The Skill repo is the canonical source; the website embeds a bundled version.

### Why This Is an AI Work Showcase Piece

This tool demonstrates:
- **Prompt engineering**: The system prompt that instructs Claude to analyze JD requirements and tailor resume content is the core IP. It must produce resumes that hit ATS keywords, emphasize relevant experience, and use action-impact language
- **AI workflow design**: Input (raw data + JD) → AI processing (structured prompt + few-shot examples) → Output (editable HTML resume) is a complete AI pipeline
- **UX for AI tools**: The in-browser editing experience after AI generation shows how to design human-in-the-loop AI workflows

### Data Source

`resume/data.json` (gitignored, contains real personal data):
- Name, role, location, bio (zh/en)
- Work experience entries with detailed descriptions (zh/en)
- Projects list with tech stacks and impact (zh/en)
- AI works list (zh/en)
- Skills categories and items
- Social links

The Skill repo includes `data.json` as a template/example only.

### Core Generation Logic (shared by both entry points)

**Input**: `data.json` + JD text + target language (zh/en)

**AI Processing**:
1. Parse JD to extract: required skills, preferred skills, company culture signals, seniority level, domain focus
2. Match JD requirements against personal data to find relevant experience and projects
3. Generate tailored resume content with:
   - Professional summary aligned to JD keywords
   - Experience bullets using STAR format with quantified impact
   - Project selection emphasizing JD-relevant tech and outcomes
   - Skills section ordered by JD relevance
4. Apply ATS optimization: keyword density, standard section headers, no tables/graphics in content

**System Prompt Strategy** (the core IP):
- Role: "You are an expert resume writer who understands both ATS systems and human hiring psychology"
- Input format: structured JSON with personal data + raw JD text
- Output format: structured JSON with resume sections (summary, experience, projects, education, skills)
- Constraints: never fabricate experience, keep factual accuracy, optimize for keyword matching while maintaining readability
- Few-shot examples: 2-3 examples of before/after resume tailoring

**Output**: Structured JSON → rendered into HTML template → editable in browser → exportable as PDF

### Entry Point 1: Website Hidden Page (`/resume/`)

**Access**: Navigate to `/resume/` → enter password → unlock resume editor UI

**Password Protection**:
- Client-side SHA-256 hash comparison (password hash stored in JS, not plaintext)
- Wrong password shows a decoy 404 page (no hint that a resume page exists)
- Password can be changed by editing the hash in the HTML source

**Resume Editor UI** (after unlocking):
- **Data Editor tab**: Edit personal data fields (syncs with `data.json` structure)
- **JD Input tab**: Paste JD text, select target language (zh/en)
- **Generate button**: Sends data + JD to Claude API → generates tailored resume
- **Preview tab**: Shows generated resume with contenteditable blocks
- **Export button**: Triggers `window.print()` for PDF export

**API Key Handling**:
- The hidden page prompts the user to enter their Claude API key on first use
- API key stored in `sessionStorage` (cleared when browser closes, never persisted to disk)
- Alternatively, the user can use the Claude Code Skill locally (no API key in browser)

### Entry Point 2: Claude Code Skill (`resume-skill/` repo)

**Installation**: Add to Claude Code's skill directory or install via plugin

**Usage**: `/resume-generate --jd "path/to/jd.txt" --lang zh`

**Skill Definition** (`skill.md`):
- Trigger: When user asks to generate a resume, or uses `/resume-generate`
- Instructions: Read `data.json`, read JD, call Claude API with the system prompt, render output into HTML template, open in browser for editing
- Output: Opens generated HTML file in default browser

**Open Source**:
- Published on GitHub as a standalone repo
- Contains: skill.md, generate.js, templates/, data.json (example), README.md
- Does NOT contain: real personal data, API keys
- Users fork/clone and provide their own `data.json` and API key

### Resume Templates

`templates/zh.html` and `templates/en.html` — shared between both entry points:
- Professional resume layout (single column, clean typography)
- `contenteditable` on all content areas
- Floating edit toolbar with export/reset buttons
- `@media print` styles for clean PDF output (hide toolbar, set margins, A4 size)
- ATS-friendly: no tables, no graphics in content area, standard section headers

### Dependencies

```json
{
  "dependencies": {
    "@anthropic-ai/sdk": "latest"
  }
}
```

Only the Anthropic SDK. PDF export uses browser's built-in print.

### Security

- **Website resume page**: password-protected, no API keys in source, sessionStorage for temporary key storage
- **Skill repo**: no real data, no API keys, `.env.example` template only
- **`resume/data.json`**: gitignored from website repo, never pushed publicly
- **CSP on resume page**: restricts `connect-src` to `api.anthropic.com` only (for Claude API calls)
- **No server-side storage**: all data stays client-side or local

## SEO & Meta

- Open Graph tags (title, description, image, url) — only public information
- Twitter Card meta — only public information
- JSON-LD structured data (Person schema) — name, public URLs, job title only. No phone, address, or private email
- `robots.txt` — allow `/`, disallow `/resume/` (safety net)
- `sitemap.xml` — single URL entry (index.html only)
- `<meta name="viewport">` — mobile responsive
- Content Security Policy via `<meta>` tag

## Responsive Design

- Desktop: full layout, grid columns, timeline grid
- Mobile (`max-width: 640px`): single column, reduced padding, stacked timeline
- Navigation collapses to simpler layout on mobile
- Card grids auto-fill to single column
- AI Works cards stack vertically on mobile