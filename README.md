# CodeAlpha_Chatbot

**Task 4 — AI-Powered Chatbot**  
CodeAlpha Cloud Computing Internship

---

## Overview
A hybrid AI chatbot that combines retrieval-based pattern matching with generative AI (Claude API). It provides instant responses for common queries using predefined patterns and falls back to AI for anything outside the pattern library. Designed for commercial use on websites.

## Features
- **Retrieval-based model** — 8 predefined topic categories with keyword triggers
- **Generative AI fallback** — Claude AI for open-ended questions
- **Suggestion chips** — clickable quick-start prompts
- **Message statistics** — tracks total messages, pattern hits, and AI responses
- **Typing indicator** — animated dots for realistic UX
- **Category badges** — each response is labelled by topic
- **Timestamps** — every message timestamped
- **Offline mode** — works without API key using pattern responses only
- **Responsive design** — works on desktop and mobile

## Pattern Categories
| Category | Sample Triggers | 
|----------|----------------|
| Greeting | hello, hi, hey, good morning |
| Help | what can you do, features, capabilities |
| Cloud | aws, azure, docker, kubernetes, serverless |
| Internship | codealpha, task, certificate, github |
| SQL / Database | sql, injection, database, duplicate |
| Coding | python, javascript, react, algorithm |
| Security | encryption, aes, ssl, password, auth |
| Farewell | bye, thanks, goodbye |

## How to Run

### Option A — Offline (Pattern mode)
1. Open `index.html` in any browser
2. Works immediately with pattern-based responses

### Option B — Full AI Mode
1. Get an API key from [console.anthropic.com](https://console.anthropic.com)
2. Open `script.js` and replace:
   ```js
   const API_KEY = 'YOUR_ANTHROPIC_API_KEY_HERE';
   ```
   with your actual key
3. Open `index.html` in a browser (requires internet connection)

## File Structure
```
CodeAlpha_Chatbot/
├── index.html   — Chat UI and layout
├── style.css    — Stylesheet
├── script.js    — Pattern matching + AI API logic
└── README.md    — This file
```

## How It Works (Architecture)
```
User Input
    │
    ▼
Pattern Matcher (keyword scan across 8 categories)
    │
    ├── Match found? ──► Return predefined response instantly
    │
    └── No match? ──► Call Claude AI API ──► Return AI response
```

## Tech Stack
- HTML5, CSS3, Vanilla JavaScript
- Anthropic Claude API (claude-sonnet-4)
- No frameworks or build tools required

## Customization
To add more patterns, edit the `PATTERNS` array in `script.js`:
```js
{
  label: 'Your Topic',
  color: '#hexcolor',
  textColor: '#hexcolor',
  triggers: ['keyword1', 'keyword2'],
  response: "Your predefined answer here."
}
```

## Author
CodeAlpha Internship — Cloud Computing Track
