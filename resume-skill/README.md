# resume-skill

AI-powered JD-targeted resume generator — a [Claude Code Skill](https://docs.anthropic.com/en/docs/claude-code) that uses Claude to produce tailored resumes optimized for ATS screening and hiring manager attention.

## Features

- **JD-Targeted Tailoring** — Paste a job description and get a resume optimized for that specific role
- **ATS Optimization** — Exact keyword matching, standard section headers, action verbs, quantified impact
- **Bilingual** — Generate resumes in Chinese (`zh`) or English (`en`)
- **In-Browser Editing** — Output HTML files support `contenteditable` for quick tweaks
- **PDF Export** — Print directly to PDF from the browser (Ctrl+P / Cmd+P)
- **No Fabrication** — The AI never invents experience or skills not present in your source data

## Installation

### As a Claude Code Skill

1. Clone this repo into your project or a dedicated skills directory:

```bash
git clone https://github.com/your-username/resume-skill.git
```

2. Install dependencies:

```bash
cd resume-skill
npm install
```

3. Copy `.env.example` to `.env` and add your Anthropic API key:

```bash
cp .env.example .env
# Edit .env and replace sk-ant-your-key-here with your actual key
```

4. Edit `data.json` with your personal career data.

5. Use the skill from Claude Code:

```
/resume-generate --jd path/to/jd.txt --lang zh
```

### Standalone CLI

You can also run the generator directly without Claude Code:

```bash
node generate.js --jd path/to/jd.txt --lang en
```

## Usage

### With a Job Description File

```bash
node generate.js --jd ./job-posting.txt --lang zh
```

### With Inline JD Text

```bash
node generate.js --jd "Senior AI Engineer at TechCorp. Requirements: LLM, RAG, Python..." --lang en
```

### Without JD (General Resume)

```bash
node generate.js --lang zh
```

### Custom Data File

```bash
node generate.js --jd ./jd.txt --lang en --data ./my-data.json
```

### CLI Flags

| Flag     | Description                                      | Default        |
| -------- | ------------------------------------------------ | -------------- |
| `--jd`   | Path to JD text file or inline JD text            | (none)         |
| `--lang` | Resume language: `zh` or `en`                     | `zh`           |
| `--data` | Path to personal data JSON file                   | `./data.json`  |

## data.json Format

Edit `data.json` with your own career information. The file supports bilingual fields:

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

## Customizing the System Prompt

The AI system prompt is defined in `generate.js` as the `SYSTEM_PROMPT` constant. You can modify it to:

- Adjust the resume writing style (e.g., more concise, more narrative)
- Add industry-specific ATS rules
- Change the output format (e.g., add a certifications section)
- Emphasize different optimization strategies

The prompt is also used by the browser-based resume editor, so changes here will only affect the CLI/skill version.

## Output

Generated resumes are saved to `output/resume-{lang}.html` and automatically opened in your default browser. The HTML files are fully standalone — no dependencies, no server required.

Features of the output HTML:

- **Editable** — Click any text to edit it directly in the browser
- **Print-ready** — Use Ctrl+P / Cmd+P to export as PDF with clean formatting
- **Reset button** — Revert to the AI-generated original after manual edits
- **ATS-friendly** — No tables, graphics, or columns in the content area

## Requirements

- Node.js 18+
- Anthropic API key (Claude Sonnet access)

## Security Notes

- Your API key is stored in the `.env` file, which is listed in `.gitignore` and will never be committed
- The `.env.example` file contains only a placeholder — never put your real key there
- API calls go directly to `api.anthropic.com` — no intermediary servers
- Generated resumes are saved locally to the `output/` directory (also gitignored)

## License

MIT
