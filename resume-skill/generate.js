#!/usr/bin/env node

/**
 * Resume Generator — AI-powered JD-targeted resume generator
 *
 * Usage:
 *   node generate.js --jd <path-or-text> --lang <zh|en> --data <path>
 *
 * Flags:
 *   --jd    Path to a JD text file, or inline JD text
 *   --lang  Resume language: "zh" (default) or "en"
 *   --data  Path to personal data JSON file (default: ./data.json)
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// ---------------------------------------------------------------------------
// Load .env manually (no dotenv dependency at runtime if missing)
// ---------------------------------------------------------------------------
function loadEnv() {
  const envPath = path.resolve(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf-8');
    for (const line of content.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIndex = trimmed.indexOf('=');
      if (eqIndex === -1) continue;
      const key = trimmed.slice(0, eqIndex).trim();
      const val = trimmed.slice(eqIndex + 1).trim();
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}
loadEnv();

// ---------------------------------------------------------------------------
// CLI argument parsing
// ---------------------------------------------------------------------------
function parseArgs(argv) {
  const args = { jd: '', lang: 'zh', data: path.resolve(__dirname, 'data.json') };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--jd' && argv[i + 1]) {
      args.jd = argv[++i];
    } else if (argv[i] === '--lang' && argv[i + 1]) {
      args.lang = argv[++i];
    } else if (argv[i] === '--data' && argv[i + 1]) {
      args.data = argv[++i];
    }
  }
  if (!['zh', 'en'].includes(args.lang)) {
    console.error('Error: --lang must be "zh" or "en"');
    process.exit(1);
  }
  return args;
}

// ---------------------------------------------------------------------------
// Load JD from file path or use inline text
// ---------------------------------------------------------------------------
function loadJD(jdArg) {
  if (!jdArg) return '';
  const resolved = path.resolve(jdArg);
  if (fs.existsSync(resolved)) {
    return fs.readFileSync(resolved, 'utf-8').trim();
  }
  return jdArg.trim();
}

// ---------------------------------------------------------------------------
// Load personal data
// ---------------------------------------------------------------------------
function loadData(dataPath) {
  const resolved = path.resolve(dataPath);
  if (!fs.existsSync(resolved)) {
    console.error('Error: Data file not found: ' + resolved);
    process.exit(1);
  }
  try {
    return JSON.parse(fs.readFileSync(resolved, 'utf-8'));
  } catch (e) {
    console.error('Error: Failed to parse data JSON: ' + e.message);
    process.exit(1);
  }
}

// ---------------------------------------------------------------------------
// System prompt — identical to the browser version in resume/index.html
// ---------------------------------------------------------------------------
const SYSTEM_PROMPT = `You are an expert resume writer who understands both ATS (Applicant Tracking System) algorithms and human hiring psychology.

TASK: Given a person's complete career data and a target job description, produce a tailored resume that maximizes the chance of passing ATS screening AND catching a hiring manager's attention.

INPUT FORMAT:
- personalData: JSON object with name, role, bio, work experience, projects, AI works, skills, and social links
- jobDescription: raw text of the target job posting
- language: "zh" or "en"

PROCESS:
1. ANALYZE the JD to extract: required skills, preferred skills, company culture signals, seniority level, domain focus, key responsibilities
2. MATCH JD requirements against personal data to identify relevant experience, projects, and skills
3. GENERATE tailored resume content:
   - Professional Summary: 2-3 sentences aligned with JD keywords and company needs
   - Experience: Rewrite bullets using STAR format with quantified impact. Select and emphasize experiences most relevant to JD.
   - Projects: Select 2-4 projects most relevant to JD requirements.
   - Skills: Order by JD relevance. Group into categories matching JD terminology.

ATS OPTIMIZATION RULES:
- Include exact JD keywords naturally in context (not keyword stuffing)
- Use standard section headers
- No tables, no graphics, no columns in content
- Use action verbs: Led, Built, Designed, Implemented, Optimized, Reduced, Increased, Delivered
- Quantify impact wherever possible

CONSTRAINTS:
- NEVER fabricate experience, skills, or achievements not present in the input data
- Keep all factual claims accurate to the source data
- Optimize for keyword matching while maintaining human readability
- If the person lacks a JD requirement, do not fake it — instead emphasize adjacent strengths

OUTPUT FORMAT:
Return a JSON object with these exact keys:
{
  "summary": "string",
  "experience": [{ "title": "string", "company": "string", "period": "string", "bullets": ["string"] }],
  "projects": [{ "name": "string", "description": "string", "tags": ["string"] }],
  "skills": { "category_name": ["skill1", "skill2"] },
  "education": [{ "degree": "string", "school": "string", "year": "string" }]
}

Respond ONLY with the JSON object, no markdown fences, no commentary.`;

// ---------------------------------------------------------------------------
// Call Claude API
// ---------------------------------------------------------------------------
async function callClaude(personalData, jobDescription, language, apiKey) {
  const Anthropic = require('@anthropic-ai/sdk');
  const client = new Anthropic({ apiKey });

  const userMessage = [
    'personalData: ' + JSON.stringify(personalData),
    '',
    'jobDescription: ' + (jobDescription || 'No specific JD provided — generate a general-purpose resume.'),
    '',
    'language: ' + language
  ].join('\n');

  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [
      { role: 'user', content: userMessage }
    ]
  });

  if (!response.content || !response.content.length || !response.content[0].text) {
    throw new Error('Empty response from Claude API');
  }

  let responseText = response.content[0].text;

  // Strip markdown fences if present
  responseText = responseText.replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?```\s*$/i, '').trim();

  let resumeData;
  try {
    resumeData = JSON.parse(responseText);
  } catch (e) {
    throw new Error('Failed to parse Claude response as JSON. Raw response:\n' + responseText.slice(0, 500));
  }

  return resumeData;
}

// ---------------------------------------------------------------------------
// Inject resume data into HTML template
// ---------------------------------------------------------------------------
function renderTemplate(templateHtml, resumeData, personalData, lang) {
  // Merge name/role from personal data into resume data
  const fullData = {
    name: personalData.name || resumeData.name || '',
    role: personalData.role || resumeData.role || '',
    ...resumeData
  };

  const jsonPayload = JSON.stringify(fullData);
  return templateHtml.replace('__RESUME_DATA__', jsonPayload.replace(/</g, '\\u003c').replace(/<\/script/g, '\\u003c/script'));
}

// ---------------------------------------------------------------------------
// Open file in default browser
// ---------------------------------------------------------------------------
function openInBrowser(filePath) {
  const url = 'file://' + filePath.replace(/\\/g, '/');
  const platform = process.platform;
  let command;
  if (platform === 'win32') {
    command = 'start "" "' + url + '"';
  } else if (platform === 'darwin') {
    command = 'open "' + url + '"';
  } else {
    command = 'xdg-open "' + url + '"';
  }
  exec(command, function(err) {
    if (err) {
      console.log('Could not open browser automatically. Open this file manually:');
      console.log('  ' + filePath);
    }
  });
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const args = parseArgs(process.argv);

  // Validate API key
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === 'sk-ant-your-key-here') {
    console.error('Error: ANTHROPIC_API_KEY not set. Create a .env file with your key (see .env.example).');
    process.exit(1);
  }

  // Load data
  const personalData = loadData(args.data);
  const jobDescription = loadJD(args.jd);

  // Load template
  const templateFile = path.resolve(__dirname, 'templates', args.lang + '.html');
  if (!fs.existsSync(templateFile)) {
    console.error('Error: Template not found: ' + templateFile);
    process.exit(1);
  }
  const templateHtml = fs.readFileSync(templateFile, 'utf-8');

  // Ensure output directory
  const outputDir = path.resolve(__dirname, 'output');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('Generating ' + (args.lang === 'zh' ? 'Chinese' : 'English') + ' resume...');
  if (jobDescription) {
    console.log('JD provided: tailoring resume to job description.');
  } else {
    console.log('No JD provided: generating general-purpose resume.');
  }

  try {
    const resumeData = await callClaude(personalData, jobDescription, args.lang, apiKey);
    const rendered = renderTemplate(templateHtml, resumeData, personalData, args.lang);

    const outputFile = path.resolve(outputDir, 'resume-' + args.lang + '.html');
    fs.writeFileSync(outputFile, rendered, 'utf-8');

    console.log('Resume generated: ' + outputFile);
    openInBrowser(outputFile);
  } catch (err) {
    console.error('Error: ' + err.message);
    process.exit(1);
  }
}

main();
