---
name: resume-generate
description: AI-powered JD-targeted resume generator. Takes personal data + a job description, uses Claude to produce a tailored resume optimized for ATS screening and hiring manager attention. Outputs an editable HTML file opened in the browser.
trigger: When the user asks to generate a resume, tailor a resume for a job, or uses /resume-generate
---

# Resume Generator Skill

## Instructions

1. Read the user's personal data from `data.json` in the current directory (or a path they specify via `--data` flag)
2. Read the job description (JD) — either from a file path provided via `--jd` flag, or from the user's message
3. Determine the target language: `--lang zh` (default) or `--lang en`
4. Run `node generate.js --jd <path-or-text> --lang <zh|en> --data <path>`
5. The script will:
   - Call Claude API with the system prompt
   - Parse the structured JSON response
   - Render the resume into the appropriate HTML template
   - Write output to `output/resume-{lang}.html`
   - Open the file in the user's default browser
6. The opened HTML file supports:
   - In-browser editing (contenteditable)
   - PDF export via browser print (Ctrl+P / Cmd+P)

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
