/* =========================
   script.js — UseDev (DevGuide IA)
   Features:
   - mobile menu toggle
   - AI chat with history
   - typing animation
   - suggestions (chips)
   - restart / close / open AI
   - show plan preview & download (print)
   - injects uploaded image as illustration
   ========================= */

/* ---------- Helpers ---------- */
function qs(sel) { return document.querySelector(sel); }
function qsa(sel) { return Array.from(document.querySelectorAll(sel)); }
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

/* ---------- UseDev uploaded image (local path) ---------- */
/* developer note: using the image path you uploaded */
const UPLOADED_IMAGE_URL = '/mnt/data/749292bd-bcda-47fc-bf57-cf63c77fefc8.png';

/* Insert the image into the finish-section as a decorative illustration */
/* Insert modern SVG illustration into finish-section */
/* Insert animated "brain IA" SVG into finish-section (uses uploaded image as texture) */
(function insertFinishIllustration(){
  const finish = qs('.finish-section');
  if(!finish) return;

  // remove existing if any (safe re-init)
  const prev = finish.querySelector('.finish-illustration');
  if(prev) prev.remove();

  const wrapper = document.createElement('div');
  wrapper.className = 'finish-illustration';
  wrapper.setAttribute('aria-hidden', 'true');

  // NOTE: uses local uploaded image path from conversation history
  const imageUrl = '/mnt/data/2d77b65c-9968-416a-8119-4fde241f64f7.png';

  wrapper.innerHTML = `
    <svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração cérebro IA">
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0%" stop-color="#FF6A00"/>
          <stop offset="100%" stop-color="#FF9E33"/>
        </linearGradient>

        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" result="b"/>
          <feMerge>
            <feMergeNode in="b"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <!-- animated mask to reveal the texture with a soft wipe -->
        <mask id="mask-wipe">
          <rect x="0" y="0" width="100%" height="100%" fill="#000"/>
          <rect x="-420" y="0" width="420" height="300" fill="#fff">
            <animate attributeName="x" from="-420" to="420" dur="2.6s" repeatCount="indefinite" />
          </rect>
        </mask>
      </defs>

      <!-- card background -->
      <rect x="12" y="12" width="396" height="276" rx="20" fill="rgba(255,255,255,0.03)" stroke="url(#g1)" stroke-width="2"/>

      <!-- texture image (brain) clipped inside a shape -->
      <g transform="translate(40,30)">
        <clipPath id="brainClip">
          <!-- stylized brain silhouette path (simple rounded blob) -->
          <path d="M60 10 C40 10 20 30 20 52 C20 80 40 100 60 100 C70 100 78 98 88 92 C110 110 150 110 170 90 C190 70 190 44 170 28 C160 18 140 12 120 12 C110 12 95 10 88 10 C78 10 70 10 60 10 Z" />
        </clipPath>

        <!-- background glow behind brain -->
        <circle cx="130" cy="70" r="70" fill="url(#g1)" opacity="0.12" filter="url(#glow)">
          <animate attributeName="r" values="68;75;68" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.08;0.16;0.08" dur="3s" repeatCount="indefinite" />
        </circle>

        <!-- the user's uploaded image used as texture, masked into brain shape -->
        <image href="${imageUrl}" x="20" y="0" width="180" height="110" preserveAspectRatio="xMidYMid slice" clip-path="url(#brainClip)" opacity="0.95"></image>

        <!-- animated neon stroke around brain -->
        <path d="M60 10 C40 10 20 30 20 52 C20 80 40 100 60 100 C70 100 78 98 88 92 C110 110 150 110 170 90 C190 70 190 44 170 28 C160 18 140 12 120 12 C110 12 95 10 88 10 C78 10 70 10 60 10 Z"
              fill="none" stroke="url(#g1)" stroke-width="4" stroke-linejoin="round" filter="url(#glow)" stroke-linecap="round">
          <animate attributeName="stroke-opacity" values="0.6;1;0.6" dur="2.8s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="rotate" values="0 115 55;3 115 55;0 115 55" dur="6s" repeatCount="indefinite"/>
        </path>

        <!-- subtle inner lines to mimic neural connections -->
        <g stroke="rgba(255,255,255,0.18)" stroke-width="1.2" stroke-linecap="round">
          <path d="M40 46 C60 36 90 36 110 46" opacity="0.9">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="3.2s" repeatCount="indefinite"/>
          </path>
          <path d="M50 68 C80 78 110 78 140 68" opacity="0.7">
            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3.6s" repeatCount="indefinite"/>
          </path>
        </g>

        <!-- small pulsing node to simulate activity -->
        <circle cx="150" cy="50" r="4" fill="#fff">
          <animate attributeName="r" values="2;6;2" dur="1.6s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.6;1;0.6" dur="1.6s" repeatCount="indefinite"/>
        </circle>
      </g>

      <!-- decorative bottom line that slowly glows -->
      <rect x="20" y="250" width="380" height="6" rx="3" fill="url(#g1)" opacity="0.12">
        <animate attributeName="opacity" values="0.06;0.16;0.06" dur="4s" repeatCount="indefinite"/>
      </rect>
    </svg>
  `;

  finish.appendChild(wrapper);
})();



/* ---------- Mobile menu ---------- */
(function mobileMenuInit(){
  const menuBtn = qs('#menuBtn');
  const menuMobile = qs('#menuMobile');
  if(!menuBtn || !menuMobile) return;
  menuBtn.addEventListener('click', () => {
    const opened = menuMobile.classList.toggle('active');
    menuMobile.setAttribute('aria-hidden', !opened);
    menuBtn.classList.toggle('open', opened);
  });
})();

/* ---------- AI Chat system ---------- */
const aiState = {
  open: false,
  history: [] // {who: 'user'|'ai', text: '...'}
};

const aiBox = qs('#aiBox');
const openAIBtn = qs('#openAI');
const closeAI = qs('#closeAI');
const restartChatBtn = qs('#restartChat');
const aiMessages = qs('#aiMessages');
const aiInput = qs('#aiInput');
const sendAI = qs('#sendAI');
const aiSuggestions = qs('#aiSuggestions');
const createPlanBtn = qs('#createPlanBtn'); // may not exist in current HTML; safe-check later

/* Basic initial message */
const INITIAL_MESSAGE = "👋 Olá! Eu sou a DevGuide IA — posso montar um plano de estudos personalizado pra você. Clique numa sugestão ou escreva seu objetivo.";

/* Initialize UI state */
function setAiOpen(shouldOpen){
  aiState.open = shouldOpen;
  if(shouldOpen){
    aiBox.classList.remove('hidden');
    // put initial message if empty
    if(aiState.history.length === 0){
      pushAiMessage('ai', INITIAL_MESSAGE);
    } else {
      renderHistory();
      scrollMessagesToBottom();
    }
    // focus input on open
    setTimeout(()=> aiInput && aiInput.focus(), 220);
  } else {
    aiBox.classList.add('hidden');
  }
}

/* Render history */
function renderHistory(){
  if(!aiMessages) return;
  aiMessages.innerHTML = '';
  aiState.history.forEach(item => {
    const el = document.createElement('div');
    el.className = 'ai-msg';
    el.innerHTML = item.text;
    if(item.who === 'user'){
      el.style.borderLeftColor = 'transparent';
      el.style.background = 'linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))';
      el.style.alignSelf = 'flex-end';
      el.style.textAlign = 'right';
    } else {
      el.style.borderLeftColor = getComputedStyle(document.documentElement).getPropertyValue('--accent1') || '#FF6A00';
    }
    aiMessages.appendChild(el);
  });
}

/* Add message to history and render (user or ai) */
function pushAiMessage(who, text){
  aiState.history.push({who, text});
  renderHistory();
  scrollMessagesToBottom();
}

/* Scroll messages to bottom */
function scrollMessagesToBottom(){
  if(!aiMessages) return;
  aiMessages.scrollTop = aiMessages.scrollHeight + 200;
}

/* Typing animation: target element will display the typed text */
function typeText(targetEl, fullText, delay = 15){
  targetEl.innerHTML = ''; // ensure empty
  return new Promise(resolve => {
    let i = 0;
    const interval = setInterval(()=>{
      targetEl.innerHTML += escapeHtml(fullText.charAt(i));
      i++;
      targetEl.scrollIntoView({behavior:'smooth', block:'end'});
      if(i >= fullText.length){
        clearInterval(interval);
        resolve();
      }
    }, delay);
  });
}

/* Compose a plan (simple heuristic) */
function buildPlanFromGoal(goal){
  // naive heuristics to customize steps slightly by keywords
  const low = goal.toLowerCase();
  let stackHint = null;
  if(/front|react|css|html|ui|ux/.test(low)) stackHint = 'Front-end (HTML, CSS, JavaScript, React)';
  else if(/back|node|server|database|sql|api/.test(low)) stackHint = 'Back-end (Node, APIs, Databases)';
  else if(/mobile|android|ios|flutter/.test(low)) stackHint = 'Mobile (React Native / Flutter)';
  else if(/ia|machine|ml|ai/.test(low)) stackHint = 'IA & ML (Python, módulos de ML)';
  else stackHint = 'Full-Stack (fundamentos + projetos)';
  const plan = [
    `📘 Passo 1 — Fundamentos: HTML, CSS e JavaScript (entenda a base).`,
    `⚡ Passo 2 — Projeto prático: construa um mini-projeto focado em ${stackHint}.`,
    `🔗 Passo 3 — Versionamento e portfólio: publique no GitHub e construa 1 página de portfólio.`,
    `🚀 Passo 4 — Networking: entre na comunidade, participe de desafios e refine seu currículo.`
  ];
  return plan;
}

/* Simulate AI processing with typing and then push final message */
async function processGoal(goal){
  // Render user message immediately
  pushAiMessage('user', `<strong>Você:</strong> ${escapeHtml(goal)}`);

  // temporary placeholder for AI typing message
  const placeholder = document.createElement('div');
  placeholder.className = 'ai-msg';
  placeholder.innerHTML = '⏳ A DevGuide IA está pensando...';
  aiMessages.appendChild(placeholder);
  aiMessages.scrollTop = aiMessages.scrollHeight;

  // small delay to simulate "thinking"
  await new Promise(r => setTimeout(r, 700));

  // remove placeholder
  placeholder.remove();

  // Build plan
  const planSteps = buildPlanFromGoal(goal);
  const finalText = [
    `🔍 Entendi! Seu objetivo: <strong>${escapeHtml(goal)}</strong>`,
    `<br>✨ Plano inicial sugerido:`,
    `<ul style="margin-top:10px;line-height:1.6">` +
      planSteps.map(s => `<li>${s}</li>`).join('') +
    `</ul>`,
    `<div style="margin-top:8px;color:var(--muted-text)">Quer que eu gere um PDF com este plano e passos detalhados?</div>`
  ].join('');

  // Insert new element for typing effect
  const aiEl = document.createElement('div');
  aiEl.className = 'ai-msg';
  aiMessages.appendChild(aiEl);
  aiMessages.scrollTop = aiMessages.scrollHeight;

  // Type the text (char-by-char). For HTML, we'll type stripped, then set HTML.
  // To keep structure, type plain text of a summary then replace with full HTML.
  const simpleText = `Entendi! Gerando plano para "${goal}"...`;
  await typeText(aiEl, simpleText, 20);

  // small pause before revealing full plan
  await new Promise(r => setTimeout(r, 450));
  aiEl.innerHTML = finalText;
  pushAiMessage('ai', finalText);
}

/* ---------- Suggestions/chips handling ---------- */
if(aiSuggestions){
  aiSuggestions.addEventListener('click', (e) => {
    const chip = e.target.closest('span[data-suggest]');
    if(!chip) return;
    const text = chip.getAttribute('data-suggest');
    // make a readable goal phrasing
    const phrasing = {
      'front-end': 'Quero me tornar desenvolvedor front-end, focando em React.',
      'back-end': 'Quero me tornar desenvolvedor back-end, construindo APIs.',
      'mobile': 'Quero aprender desenvolvimento mobile.',
      'full-stack': 'Quero aprender full-stack e ligar front/back.',
      'ia': 'Quero trabalhar com IA e Machine Learning.'
    }[text] || `Quero aprender ${text}.`;
    // set input and process
    if(aiInput){
      aiInput.value = phrasing;
      aiInput.focus();
      handleSendAI();
    }
  });
}

/* ---------- Send / handle input ---------- */
async function handleSendAI(){
  const val = aiInput && aiInput.value.trim();
  if(!val) return;
  await processGoal(val);
  aiInput.value = '';
  // after suggestion, show "Generate PDF?" via UI: we push a little action button inside messages
  addGeneratePrompt();
}

/* Add a small inline action message with generate / download button */
function addGeneratePrompt(){
  const el = document.createElement('div');
  el.className = 'ai-msg';
  el.innerHTML = `
    <div>Se quiser, posso gerar um PDF com esse plano.</div>
    <div style="margin-top:8px;display:flex;gap:8px;justify-content:flex-end">
      <button class="dg-generate" style="background:linear-gradient(90deg,var(--accent1),var(--accent2));border:none;padding:8px 10px;border-radius:8px;cursor:pointer;color:#0d0d0d;font-weight:800">Gerar PDF</button>
      <button class="dg-close" style="background:transparent;border:1px solid rgba(255,255,255,0.08);padding:8px 10px;border-radius:8px;cursor:pointer;color:var(--text)">Fechar</button>
    </div>
  `;
  aiMessages.appendChild(el);
  aiMessages.scrollTop = aiMessages.scrollHeight;

  // listeners
  el.querySelector('.dg-generate').addEventListener('click', () => {
    // gather latest plan in history to build PDF
    const lastAi = aiState.history.slice().reverse().find(h => h.who === 'ai');
    const lastUser = aiState.history.slice().reverse().find(h => h.who === 'user');
    const userGoal = lastUser ? lastUser.text.replace(/^<strong>Você:<\/strong>\s*/,'') : 'Seu objetivo';
    const planHtml = generatePlanHtml(userGoal, lastAi ? lastAi.text : null);
    openPlanPreview(planHtml, true); // show + print/download
  });

  el.querySelector('.dg-close').addEventListener('click', () => {
    el.remove();
  });
}

/* ---------- Generate printable plan HTML ---------- */
function generatePlanHtml(userGoalRaw, aiHtml){
  // try to extract plan steps if aiHtml contains <ul>, otherwise fallback to building plan
  let userGoal = String(userGoalRaw || '').replace(/<[^>]+>/g,'');
  if(!userGoal) userGoal = 'Seu objetivo';

  const planSteps = buildPlanFromGoal(userGoal);

  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Plano UseDev - ${escapeHtml(userGoal)}</title>
        <style>
          body{font-family:Arial,Helvetica,sans-serif;color:#111;padding:24px;line-height:1.5}
          h1{color:#222}
          ul{margin-top:12px}
          li{margin:8px 0}
          .meta{color:#555;font-size:0.95rem;margin-top:18px}
          .footer{margin-top:30px;font-size:0.9rem;color:#666}
        </style>
      </head>
      <body>
        <h1>Plano de estudos — ${escapeHtml(userGoal)}</h1>
        <p>Gerado por DevGuide IA — UseDev</p>
        <ul>
          ${planSteps.map(s => `<li>${s}</li>`).join('')}
        </ul>
        <div class="meta">Dica: implemente o passo 1 por 2 semanas, depois foque em projetos do passo 2.</div>
        <div class="footer">UseDev • https://usedev.example • Gerado em ${new Date().toLocaleString()}</div>
      </body>
    </html>
  `;
  return html;
}

/* ---------- Plan preview & download (print fallback) ---------- */
function openPlanPreview(htmlString, autoPrint=false){
  const w = window.open('', '_blank', 'noopener,noreferrer');
  if(!w) {
    alert('Não foi possível abrir nova janela. Verifique o bloqueador de pop-ups.');
    return;
  }
  w.document.open();
  w.document.write(htmlString);
  w.document.close();
  if(autoPrint){
    // try to focus and print after a short delay so styles load
    setTimeout(()=> {
      try {
        w.print();
      } catch(e){ /* ignore */ }
    }, 700);
  }
  // provide download button: create blob and trigger download as HTML (browser will save as .html)
  const blob = new Blob([htmlString], {type: 'text/html'});
  const url = URL.createObjectURL(blob);
  const a = w.document.createElement('a');
  a.href = url;
  a.download = 'plano-usedev.html';
  a.textContent = 'Download do plano (HTML)';
  a.style.display = 'inline-block';
  a.style.marginTop = '18px';
  a.style.padding = '8px 12px';
  a.style.background = '#ff8a33';
  a.style.color = '#0d0d0d';
  a.style.fontWeight = '700';
  a.style.borderRadius = '8px';
  w.document.body.appendChild(a);
}

/* ---------- Open / Close / Restart handlers ---------- */
if(openAIBtn){
  openAIBtn.addEventListener('click', () => {
    setAiOpen(true);
  });
}
if(closeAI){
  closeAI.addEventListener('click', () => {
    setAiOpen(false);
    // push a polite closing message to history (optional)
    pushAiMessage('ai', '✅ Conversa encerrada. Quando quiser, clique em "Abrir DevGuide IA" para retomar.');
  });
}
if(restartChatBtn){
  restartChatBtn.addEventListener('click', () => {
    aiState.history = [];
    aiMessages.innerHTML = '';
    pushAiMessage('ai', INITIAL_MESSAGE);
    aiInput && (aiInput.value = '');
  });
}

/* ---------- Input and send ---------- */
if(sendAI){
  sendAI.addEventListener('click', handleSendAI);
}
if(aiInput){
  aiInput.addEventListener('keydown', (e) => {
    if(e.key === 'Enter') handleSendAI();
  });
}

/* When user hits createPlanBtn in the UI (if present), show simple action */
if(createPlanBtn){
  createPlanBtn.addEventListener('click', () => {
    // try to use last conversation
    const lastUser = aiState.history.slice().reverse().find(h => h.who === 'user');
    const userGoal = lastUser ? lastUser.text.replace(/^<strong>Você:<\/strong>\s*/,'') : 'Meu objetivo';
    const html = generatePlanHtml(userGoal, null);
    openPlanPreview(html, true);
  });
}

/* ---------- Small UX: close AI when clicked outside (on desktop) ---------- */
document.addEventListener('click', (e) => {
  if(!aiState.open) return;
  const box = aiBox;
  const btn = openAIBtn;
  if(!box || !btn) return;
  if(box.contains(e.target) || btn.contains(e.target)) return;
  // click outside: do not auto-close (we keep it open). We'll not auto-close to avoid UX issues.
});

/* ---------- Initialize with initial message hidden until open ---------- */
(function init(){
  // Set footer year if exists
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Start AI closed (as requested)
  setAiOpen(false);

  // Preload image for smoother rendering
  const preloadImg = new Image();
  preloadImg.src = UPLOADED_IMAGE_URL;
})();

/* ---------- Accessibility: focus trap when AI open (basic) ---------- */
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape' && aiState.open){
    // close
    setAiOpen(false);
  }
});

/* ---------- Optional: small AOS-like fade animation for elements with data-anim ---------- */
(function simpleAOS(){
  const els = qsa('[data-anim]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.style.opacity = '0';
        entry.target.style.transform = 'translateY(8px)';
        setTimeout(()=> {
          entry.target.style.transition = 'all 560ms cubic-bezier(.2,.9,.2,1)';
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 60);
        io.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  els.forEach(el => io.observe(el));
})();

/* End of script.js */
