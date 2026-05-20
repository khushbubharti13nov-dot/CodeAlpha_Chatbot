// ── Configuration ──────────────────────────────────────────────
// Add your Anthropic API key here for AI-powered responses.
// Pattern-based responses work without a key.
const API_KEY = 'YOUR_ANTHROPIC_API_KEY_HERE';
const AI_MODEL = 'claude-sonnet-4-20250514';

// ── Predefined Patterns (Retrieval-Based) ──────────────────────
const PATTERNS = [
  {
    label: 'Greeting', color: '#eff6ff', textColor: '#1e3a8a',
    triggers: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'good afternoon', 'greetings', 'howdy'],
    response: "Hello! I'm CodeAlpha Assistant, your AI-powered helper.\n\nI can answer questions about:\n• Cloud computing (AWS, Azure, GCP)\n• Internship tasks & guidance\n• Programming & databases\n• SQL, security, and more\n\nWhat can I help you with today?"
  },
  {
    label: 'Help', color: '#f0fdf4', textColor: '#14532d',
    triggers: ['help', 'what can you do', 'features', 'capabilities', 'how do you work', 'what are you'],
    response: "I'm a hybrid chatbot that uses:\n\n1. Retrieval-based matching — predefined answers for common queries (instant, no API needed)\n2. Generative AI — Claude AI for anything else\n\nTry asking about cloud computing, internship tasks, programming, or SQL!"
  },
  {
    label: 'Cloud', color: '#ecfeff', textColor: '#164e63',
    triggers: ['cloud', 'aws', 'azure', 'google cloud', 'gcp', 'ec2', 's3', 'lambda', 'serverless', 'virtualization', 'container', 'docker', 'kubernetes'],
    response: "Cloud computing delivers computing services over the internet.\n\nMajor Platforms:\n• AWS — Market leader, 200+ services\n• Azure — Best for enterprise & Microsoft stack\n• GCP — Strongest for data & ML/AI\n\nKey concepts:\n• IaaS / PaaS / SaaS models\n• Auto-scaling & load balancing\n• Serverless functions (Lambda, Cloud Functions)\n• Containers: Docker + Kubernetes"
  },
  {
    label: 'Internship', color: '#fffbeb', textColor: '#78350f',
    triggers: ['internship', 'codealpha', 'task', 'certificate', 'linkedin', 'github', 'submission', 'project'],
    response: "CodeAlpha Internship Guide:\n\n1. Complete any 2 or 3 of the 4 tasks\n2. Upload code to GitHub → repo: CodeAlpha_ProjectName\n3. Post a LinkedIn video with your GitHub link, tag @CodeAlpha\n4. Submit via the WhatsApp group form\n\nTasks:\n• Task 1: Data Redundancy System\n• Task 2: SQL Injection Detection\n• Task 3: Cloud Bus Pass System\n• Task 4: AI Chatbot (you're looking at it!)"
  },
  {
    label: 'SQL', color: '#fef2f2', textColor: '#7f1d1d',
    triggers: ['sql', 'database', 'query', 'injection', 'mysql', 'postgres', 'sqlite', 'redundancy', 'duplicate', 'data leak'],
    response: "SQL Security Best Practices:\n\n• Parameterized queries — #1 defense against SQL injection\n• AES-256 encryption — secure credentials at rest\n• Input validation — sanitize ALL user inputs\n• Least privilege — restrict DB user permissions\n• Stored procedures — limit direct table access\n\nNever concatenate user input directly into SQL strings!"
  },
  {
    label: 'Coding', color: '#faf5ff', textColor: '#3b0764',
    triggers: ['python', 'javascript', 'java', 'code', 'programming', 'html', 'css', 'react', 'node', 'api', 'function', 'algorithm'],
    response: "I can help with coding! Supported languages:\nPython, JavaScript, Java, HTML/CSS, React, Node.js\n\nBest practices:\n• Write clean, well-documented code\n• Use Git for version control\n• Test your code before submitting\n• Follow naming conventions\n• Handle errors gracefully\n\nWhat specific language or problem can I help with?"
  },
  {
    label: 'Security', color: '#fff7ed', textColor: '#7c2d12',
    triggers: ['security', 'encryption', 'aes', 'hash', 'password', 'auth', 'ssl', 'https', 'firewall', 'vulnerability'],
    response: "Cloud Security Essentials:\n\n• AES-256 — industry-standard symmetric encryption\n• HTTPS/TLS — encrypt data in transit\n• JWT / OAuth2 — secure authentication\n• MFA — multi-factor authentication\n• IAM — identity & access management\n• Regular security audits and penetration testing\n\nSecurity is not optional — build it in from day one!"
  },
  {
    label: 'Farewell', color: '#f9fafb', textColor: '#374151',
    triggers: ['bye', 'goodbye', 'see you', 'take care', 'thanks', 'thank you', 'thx', 'cheers'],
    response: "You're welcome! It was great chatting with you.\n\nGood luck with your CodeAlpha internship!\nRemember to upload your code to GitHub and post on LinkedIn.\n\nFeel free to come back anytime!"
  },
];

const SUGGESTIONS = ['Hello!', 'Cloud computing', 'Internship tasks', 'SQL security', 'Python help', 'What can you do?'];

// ── State ──────────────────────────────────────────────────────
let msgCount = 0, patternCount = 0, aiCount = 0;
let isBusy = false;

// ── Pattern Matching ───────────────────────────────────────────
function matchPattern(text) {
  const lower = text.toLowerCase();
  for (const p of PATTERNS) {
    if (p.triggers.some(t => lower.includes(t))) return p;
  }
  return null;
}

// ── AI API Call ────────────────────────────────────────────────
async function callAI(userMsg) {
  if (!API_KEY || API_KEY === 'YOUR_ANTHROPIC_API_KEY_HERE') {
    return "I'm running in offline mode (no API key configured).\n\nFor AI-powered responses, add your Anthropic API key in script.js.\n\nI can still answer many questions using my built-in pattern library — try asking about cloud computing, SQL, or the internship!";
  }
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: AI_MODEL,
        max_tokens: 1000,
        system: "You are CodeAlpha Assistant, an AI chatbot for a cloud computing internship platform. Be concise (3-5 lines max), friendly, and helpful. Focus on cloud computing, programming, databases, and internship topics. Use bullet points for lists. Suitable for student interns.",
        messages: [{ role: 'user', content: userMsg }]
      })
    });
    const data = await res.json();
    return data.content?.[0]?.text || "Sorry, I couldn't process that. Please try again.";
  } catch (e) {
    return "Network error. Please check your internet connection and try again.";
  }
}

// ── UI Helpers ─────────────────────────────────────────────────
function timestamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function renderChips(chips) {
  document.getElementById('chips-row').innerHTML = chips
    .map(c => `<div class="chip" onclick="useChip('${c}')">${c}</div>`).join('');
}

function useChip(text) {
  document.getElementById('chat-input').value = text;
  sendMsg();
}

function addMessage(role, text, category = null) {
  const body = document.getElementById('chat-body');
  const div  = document.createElement('div');
  div.className = 'msg ' + role;

  const icon = role === 'user' ? '&#128100;' : '&#129302;';
  let badge = '';
  if (category) {
    badge = `<div class="cat-badge" style="background:${category.color};color:${category.textColor}">${category.label}</div>`;
  }
  const formatted = text.replace(/\n/g, '<br>').replace(/•/g, '&bull;');
  div.innerHTML = `<div class="msg-avatar">${icon}</div><div><div class="bubble">${badge}${formatted}<div style="font-size:10px;color:#9ca3af;margin-top:5px;text-align:right">${timestamp()}</div></div></div>`;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;

  msgCount++;
  document.getElementById('s-msgs').textContent = msgCount;
}

function showTyping() {
  const body = document.getElementById('chat-body');
  const div  = document.createElement('div');
  div.className = 'msg bot'; div.id = 'typing-indicator';
  div.innerHTML = `<div class="msg-avatar">&#129302;</div><div class="bubble typing-bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

// ── Send Message ───────────────────────────────────────────────
async function sendMsg() {
  if (isBusy) return;
  const input = document.getElementById('chat-input');
  const text  = input.value.trim();
  if (!text) return;

  input.value = '';
  document.getElementById('send-btn').disabled = true;
  isBusy = true;

  addMessage('user', text);
  showTyping();

  // Simulate thinking delay for realism
  await new Promise(r => setTimeout(r, 500 + Math.random() * 400));

  const pattern = matchPattern(text);
  removeTyping();

  if (pattern) {
    addMessage('bot', pattern.response, pattern);
    patternCount++;
    document.getElementById('s-matched').textContent = patternCount;
    renderChips(SUGGESTIONS.filter(s => s.toLowerCase() !== text.toLowerCase()).slice(0, 5));
  } else {
    showTyping();
    const reply = await callAI(text);
    removeTyping();
    addMessage('bot', reply, { color: '#faf5ff', textColor: '#3b0764', label: 'AI' });
    aiCount++;
    document.getElementById('s-ai').textContent = aiCount;
    renderChips(SUGGESTIONS.slice(0, 4));
  }

  document.getElementById('send-btn').disabled = false;
  isBusy = false;
  input.focus();
}

// ── Clear Chat ─────────────────────────────────────────────────
function clearChat() {
  document.getElementById('chat-body').innerHTML = '';
  msgCount = 0; patternCount = 0; aiCount = 0;
  ['s-msgs', 's-matched', 's-ai'].forEach(id => document.getElementById(id).textContent = 0);
  init();
}

// ── Init ───────────────────────────────────────────────────────
function init() {
  addMessage('bot',
    "Hi! I'm CodeAlpha Assistant — your AI-powered chatbot.\n\nI use predefined patterns for common topics (instant replies) and Claude AI for everything else.\n\nTry the suggestion buttons below or type any question!",
    PATTERNS[0]
  );
  renderChips(SUGGESTIONS);
}

init();
