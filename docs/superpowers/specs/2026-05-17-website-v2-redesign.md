# Personal Website v2 — Redesign Spec

## Overview

Redesign of the AI engineer personal website with three key changes:
1. **Name change**: Baoyiyang → **Baoyi, Yang**
2. **Homepage**: Switch from card-grid portfolio to **one-page resume-style layout** (inspired by matcaviar.github.io), keeping all existing sections but in a compact, text-flow format. Retain AI gradient visual identity.
3. **Resume page**: Redesign from confusing tab-based editor to a **progressive flow**: upload resume → AI parses → generate preview → split-screen JD tuning → export DOCX/PDF. Support uploading any format (Word, PDF) and pasting text.

Security remains a core concern — all previous security measures (CSP, password gate, no private data, no resume links in nav) are preserved.

---

## Change 1: Name Update

All occurrences of "Baoyiyang" (single word) are replaced with **"Baoyi, Yang"** (comma-separated, Western name format). This affects:

- Hero heading: `Hi, I'm Baoyi, Yang.`
- JSON-LD: `name: "Baoyi, Yang"`
- Open Graph / Twitter Card titles
- Footer copyright
- Resume page default data
- resume-skill/data.json example
- Favicon SVG text (keep "B" or change to "BY")

---

## Change 2: Homepage — One-Page Resume-Style Layout

### Design Philosophy

The homepage becomes a **compact, one-page resume** — like matcaviar.github.io's academic profile page. All information is visible on one scroll, no wasted space. But we retain the **AI gradient visual identity** (indigo→cyan gradient, gradient tags, accent color) to maintain the AI engineer branding.

### Layout Structure

**Top Section (Header)**
- Name: **Baoyi, Yang** — large, bold (font-size `clamp(1.5rem, 3vw, 2rem)`)
- Role badge: `// AI Engineer` — small JetBrains Mono tag with AI gradient dot
- Contact icons row: GitHub | LinkedIn | Email — inline, compact, no big buttons
- Language toggle (ZH/EN) — small button in top-right corner

**About (2-3 sentences)**
- One compact paragraph, not three separate blocks
- Emphasize AI work focus
- Bilingual (data-zh/data-en)

**AI Works**
- NOT card grid — switch to **compact list format**
- Each item: emoji icon + title (bold) + one-line description + gradient tags inline
- Example: `🤖 JD Resume Generator — AI-powered JD-targeted resume generator. [Prompt Engineering] [ATS] [Human-in-the-loop]`
- Link to GitHub as inline text, not separate button

**Work Experience**
- Timeline layout (same as current: `140px | 1fr` grid)
- AI-related roles highlighted with accent color
- Compact descriptions (1-2 sentences, not 3)

**Technical Skills**
- NOT card grid — switch to **horizontal tag flow**
- Grouped by category, each category is a line:
  `AI/ML: [LLM] [RAG] [Agent] [Fine-tuning] [Prompt Engineering] [LangChain]`
- AI tags use gradient style, other tags use accent-light style
- shields.io badges removed (too much vertical space for one-page layout)

**Projects**
- NOT card grid — switch to **compact list** (same format as AI Works)
- Each item: title (bold) + one-line description + tags inline + link
- "See all projects" link at bottom

**Contact**
- Remove the FormSubmit form from homepage — it takes too much vertical space for a one-page layout
- Replace with a simple contact line: `Email · GitHub · LinkedIn` with links
- No separate contact page needed — the one-page resume style doesn't need it

**Footer**
- Minimal: copyright + social links, one line

### Typography & Spacing

- Reduce all section padding from `80px` to `48px`
- Reduce heading sizes: section titles from `1.5rem` to `1.25rem`
- Body text stays at `1rem`, line-height 1.6
- Section dividers: thin `<hr>` lines instead of large gaps
- Max content width: `680px` (slightly narrower for resume feel)

### Responsive

- Mobile: same as current — single column, stacked timeline
- Card grids are gone, so no grid collapse needed
- Skills tag flow wraps naturally on mobile

### What's Removed

- Card grid layouts (replaced with text-flow lists)
- shields.io badge images (replaced with text tags)
- Large social link buttons (replaced with compact icon row)
- Hero CTA buttons row (replaced with inline contact links)
- Contact form on homepage (moved to separate page or collapsible)

### What's Preserved

- All content sections (About, AI Works, Experience, Skills, Projects, Contact)
- AI gradient visual identity (gradient tags, accent color, gradient text)
- Bilingual i18n system (data-zh/data-en)
- Sticky frosted glass navigation
- Back-to-top button
- All security measures (CSP, JSON-LD, no private data)

---

## Change 3: Resume Page — Progressive Flow + Split-Screen JD Tuning

### Design Philosophy

The resume page becomes a **progressive, visual workflow** — not a confusing tab-based editor. The user always sees their resume, and actions are clear step-by-step.

### Page States

**State 1: Locked (Decoy 404)**
- Same as current: 404-like page with disguised password input
- SHA-256 hash comparison (with JS fallback for file:// protocol)
- No change to this part

**State 2: Upload / Input**
- After unlocking, user sees a clean upload interface:
  - **File upload area**: drag-and-drop zone for Word (.docx) / PDF files
  - **Text paste area**: textarea for pasting resume content (alternative)
  - **Language selector**: Chinese / English
  - **API key input**: same as current (sessionStorage only)
  - **"Parse Resume" button**: sends file/text to Claude API for parsing
- No tabs, no complex UI — just one clear action: "put your resume in"

**State 3: Preview (after parsing)**
- Left side (60% width): **Resume preview** — rendered from parsed data
  - All content areas `contenteditable`
  - Professional resume layout (single column, clean typography)
  - Name, summary, experience, projects, skills, education sections
- Right side (40% width): **JD Tuning panel**
  - JD text input
  - Language selector
  - "Tune for JD" button
  - "Undo tuning" button (restores previous version)
- Bottom bar: **Export buttons**
  - "Export PDF" → `window.print()` with print CSS
  - "Export DOCX" → client-side generation using docx.js library
  - "Reset" → restore AI-generated original

### File Parsing Flow

**Upload Word (.docx):**
1. User drops/selects .docx file
2. JS reads file as ArrayBuffer using FileReader
3. Use mammoth.js (client-side) to extract raw text from .docx
4. Send extracted text to Claude API with parsing prompt
5. Claude returns structured JSON (same schema as current)
6. Render JSON as resume preview

**Upload PDF:**
1. User drops/selects PDF file
2. JS reads file as ArrayBuffer
3. Use pdf.js (client-side) to extract raw text from PDF
4. Send extracted text to Claude API with parsing prompt
5. Claude returns structured JSON
6. Render as resume preview

**Paste text:**
1. User pastes resume text into textarea
2. Send text directly to Claude API with parsing prompt
3. Same flow as above

### Parsing Prompt (new, for file/text input)

```
You are an expert resume parser. Given raw text extracted from a resume document (which may be messy, have formatting artifacts, or be in Chinese/English), produce a clean, structured JSON representation.

INPUT: Raw text from a resume document, and a target language ("zh" or "en").

PROCESS:
1. Identify and extract: name, role/title, contact info (only public: email, GitHub, LinkedIn — ignore phone/address if present)
2. Parse work experience entries: title, company, period, description/bullets
3. Parse projects: name, description, tech tags
4. Parse skills: group by category
5. Parse education: degree, school, year
6. If the text is messy (formatting artifacts, headers repeated), clean it up intelligently

OUTPUT FORMAT:
{
  "name": "string",
  "role": "string",
  "summary": "string (generate a 2-3 sentence professional summary from the content)",
  "experience": [{ "title": "string", "company": "string", "period": "string", "bullets": ["string"] }],
  "projects": [{ "name": "string", "description": "string", "tags": ["string"] }],
  "skills": { "category_name": ["skill1", "skill2"] },
  "education": [{ "degree": "string", "school": "string", "year": "string" }]
}

Respond ONLY with the JSON object, no markdown fences, no commentary.
```

### JD Tuning Prompt (same as current, preserved)

The existing SYSTEM_PROMPT for JD-targeted resume tailoring is preserved unchanged. It takes the parsed resume JSON + JD text and produces a tuned version.

### DOCX Export

Use the **docx** npm package (docx.js) loaded via CDN or bundled inline:
- Generate a Word document with proper formatting:
  - Title: name + role, bold, large font
  - Sections with headings (Summary, Experience, Projects, Skills, Education)
  - Bullet points for experience entries
  - Clean typography (Calibri/Arial font family)
- Download as `resume-{lang}.docx`

Since this is a single HTML file with no build tools, we'll load docx.js from a CDN:
`https://unpkg.com/docx@latest/build/index.umd.js`

### PDF Export

Same as current: `window.print()` with `@media print` CSS that:
- Hides all UI elements (upload area, JD panel, export buttons)
- Shows only the resume preview
- Sets A4 page size, proper margins
- Clean black text, no gradients in print mode

### Version History (Undo Tuning)

- Before each JD tuning, save current resume JSON to a `versions[]` array
- "Undo tuning" pops the last version and re-renders
- "Reset" restores the very first parsed version
- Max 10 versions stored (prevent memory issues)

### Security (preserved from current)

- CSP: `connect-src https://api.anthropic.com` (allows Claude API calls)
- CSP: `form-action 'none'` (no form submissions)
- `meta name="robots" content="noindex, nofollow"`
- Password gate with SHA-256 + JS fallback
- API key in sessionStorage only
- No private data in parsed output (parser prompt explicitly excludes phone/address)
- No link from main site to /resume/

---

## Architecture Changes

### File Structure (updated)

```
baoyiyang-personal-website/
├── index.html              # Main page — one-page resume style (inline CSS + JS)
├── resume/
│   ├── index.html          # Hidden resume page — progressive flow + split-screen
│   └── data.json           # Personal data (gitignored, optional — user can upload instead)
├── assets/
│   └── favicon.svg         # Site icon
├── .gitignore
├── robots.txt
└── sitemap.xml
```

### New Dependencies (resume page only, loaded from CDN)

- **mammoth.js**: Extract text from .docx files — `https://unpkg.com/mammoth@latest/mammoth.browser.min.js`
- **pdf.js**: Extract text from PDF files — `https://unpkg.com/pdfjs-dist@latest/build/pdf.min.js` + worker
- **docx.js**: Generate DOCX files — `https://unpkg.com/docx@latest/build/index.umd.js`

These are loaded only on the resume page (not the main site), and only when the user needs them. The main site remains zero-dependency.

### CSP Update (resume page)

The resume page CSP needs to allow these CDN scripts:
```
default-src 'self'; script-src 'self' 'unsafe-inline' https://unpkg.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.googleapis.com https://fonts.gstatic.com; img-src 'self' data:; connect-src https://api.anthropic.com; form-action 'none';
```

Added: `script-src` includes `https://unpkg.com` for CDN libraries, `img-src` includes `data:` for pdf.js worker.

---

## Resume Skill Repo (unchanged)

The `resume-skill/` open-source repo remains as-is. It's a separate repo with its own generate.js, templates, and skill.md. The website's resume page and the skill repo share the same JD tuning prompt, but the parsing prompt is new and only exists in the website's resume page.

No changes needed to the skill repo for this redesign.