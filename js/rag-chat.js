/* =========================================================
   Krishnadas Panicker — Portfolio RAG Chatbot
   Persona: "Krishna’s chatbot" (third-person)
   Backend: FastAPI /api/chat (Gemini 3.5-Flash) + Local Fallback
   ========================================================= */

(() => {
  const API_ENDPOINT = '/api/chat';
  const TOP_K = 3;

  const CORPUS = [
    {
      id: 'CHUNK-01 // IDENTITY',
      title: 'Self Introduction & Profile',
      keywords:
        'self introduction introduce yourself intro who are you about bio overview summary profile krishna krishnadas panicker ai developer engineer kochi kerala',
      content:
        'Krishnadas Panicker is an AI Developer based in Kochi, Kerala, working at Acquarius Capstorm Limited since June 2026. He holds a BTech in Computer Science and builds production RAG pipelines, AI applicant tracking systems, voice AI calling workflows, and HR automation using Python, FastAPI, Gemini, Claude, and FAISS.',
      bullets: [
        'AI Developer at Acquarius Capstorm Limited (since June 2026)',
        'BTech in Computer Science · Planned MBA in Data Science (2027–2029)',
        'Core focus: RAG, Voice AI, ATS automation, and LLM tooling'
      ]
    },
    {
      id: 'CHUNK-02 // EXPERIENCE',
      title: 'Current Role & Work Experience',
      keywords:
        'current role experience work job career timeline company where does he work acquarius capstorm supervista brillen.de resonate cx totoys internship whatsapp leave management 68 employees',
      content:
        'Since June 2026, Krishna has worked as an AI Developer at Acquarius Capstorm Limited, building end-to-end recruitment, HR operations, and client web workflows for SuperVista Group, SuperVista Academy, brillen.de, and Resonate CX. He also built a Python/FastAPI WhatsApp Leave Management backend synced with Google Sheets for 68 employees. Earlier, he completed training at Luminar Technolab (Feb 2024 – Aug 2024) and an internship at TOTOYS.',
      bullets: [
        'Acquarius Capstorm Limited (June 2026 – Present): AI Developer',
        'Client Workflows: SuperVista Group, SuperVista Academy, brillen.de, Resonate CX',
        'Prior: Internship at TOTOYS & Luminar Technolab (Feb 2024 – Aug 2024)'
      ]
    },
    {
      id: 'CHUNK-03 // PROJECTS-OVERVIEW',
      title: 'Flagship Projects',
      keywords:
        'flagship projects projects portfolio built showcase best work main projects apps systems what has he built',
      content:
        'Krishna’s flagship projects include: (1) ATS Smart Screen — a full-stack AI Applicant Tracking System where hiring-manager prompts override the job description during semantic ranking; (2) Outbound AI Screening Caller (Resonate CX) — automated Exotel + Google Speech + WhatsApp calling with OCR phone extraction from resumes; (3) JARVIS-OS — a local Windows voice assistant with "Hey Jarvis" wake-word tool execution; and (4) the brillen.de Store Locator and WhatsApp Leave Management backend (68 staff).',
      bullets: [
        'ATS Smart Screen: FastAPI, Gemini, Sentence Transformers & FAISS',
        'Outbound AI Screening Caller: Exotel, Google Speech, WhatsApp Cloud API & OCR',
        'JARVIS-OS: FastAPI, WebSockets, SQLite & Gemini wake-word desktop assistant'
      ]
    },
    {
      id: 'CHUNK-04 // ATS-SMART-SCREEN',
      title: 'ATS Smart Screen (ATS_AI_ENTERPRISE_V3)',
      keywords:
        'ats smart screen applicant tracking system resume screening fastapi sqlalchemy alembic mysql postgresql supabase gemini sentence transformers faiss hiring manager prompt jd',
      content:
        'ATS Smart Screen is a full-stack AI Applicant Tracking System built with FastAPI, HTML5/CSS3/Vanilla JS, MySQL/PostgreSQL (Supabase), SQLAlchemy, Alembic, Google Gemini, Sentence Transformers, and FAISS. A key feature lets hiring managers enter a custom prompt that takes first priority over the uploaded job description when ranking candidates.',
      bullets: [
        'Stack: FastAPI, SQLAlchemy, Alembic, MySQL/Supabase, Gemini, Sentence Transformers, FAISS',
        'Priority ranking: Hiring manager custom prompt overrides standard JD criteria',
        'End-to-end resume parsing, semantic scoring, and recruiter dashboard'
      ]
    },
    {
      id: 'CHUNK-05 // VOICE-AI-CALLER',
      title: 'Outbound AI Screening Caller (Resonate CX Calling AI)',
      keywords:
        'voice ai caller outbound calling resonate cx exotel telephony speech pipeline whatsapp cloud api ocr phone extraction screening interview automation',
      content:
        'Krishna built an automated AI candidate screening voice system for Resonate CX integrating Exotel telephony APIs, Google speech pipelines, Meta WhatsApp Cloud API follow-ups, and Google Sheets. The backend downloads candidate resumes from Google Drive links, runs OCR and text parsing to extract phone numbers, triggers automated screening calls, and logs follow-ups.',
      bullets: [
        'Integrations: Exotel Telephony, Google Speech Pipelines, Meta WhatsApp Cloud API',
        'Automated Google Drive resume download + OCR phone extraction',
        'End-to-end screening calls with WhatsApp follow-up workflows'
      ]
    },
    {
      id: 'CHUNK-06 // JARVIS-OS',
      title: 'JARVIS-OS Desktop Assistant & Automation Suite',
      keywords:
        'jarvis os voice assistant desktop windows websocket sqlite wake word hey jarvis automation apps script linkedin auto resume downloader puppeteer brillen store locator',
      content:
        'JARVIS-OS is a local voice-activated Windows desktop AI assistant built with FastAPI, WebSockets, SQLite memory, and Google Gemini, featuring wake-word activation ("Hey Jarvis") and system tool execution. Krishna also built the brillen.de Store Locator web app (Germany), linkedin-auto-resume-downloader on GitHub, and a suite of Google Apps Script HR automations (mail merges, payslip emailing, QR attendance, and resume syncing).',
      bullets: [
        'JARVIS-OS: FastAPI, WebSockets, SQLite, Gemini, "Hey Jarvis" wake word',
        'brillen.de Store Locator: Search, radius filtering, click-to-call, Maps redirects',
        'HR Automations: LinkedIn bulk resume downloader & Google Apps Script suite'
      ]
    },
    {
      id: 'CHUNK-07 // TECH-STACK',
      title: 'Technical Stack, Cloud, Databases & Frontend',
      keywords:
        'tech stack skills tools languages python fastapi uvicorn pydantic rest api webhooks puppeteer gemini anthropic claude rag faiss pytorch ocr voice speech machine learning feature engineering llm evaluation tool calling agents tf-idf cosine similarity aws ec2 rds ecr app runner docker sql postgresql mysql sqlite supabase render digitalocean netlify google ai studio power bi git github html css javascript tailwind responsive svg frontend ui',
      content:
        'Krishna’s technical stack spans four pillars: (1) AI, LLMs & Retrieval — Google Gemini API, RAG Pipelines, FAISS, Claude, Sentence Transformers, Prompt Engineering, AI Guardrails, PyTorch, NLP & OCR, Semantic Search, Voice AI & Speech Pipelines, Machine Learning, Feature Engineering, LLM Evaluation, Tool Calling / AI Agents, and TF-IDF & Cosine Similarity; (2) Backend & Automation — Python, FastAPI, Uvicorn, WebSockets, SQLAlchemy, Alembic, Exotel Telephony, WhatsApp Cloud API, Google Apps Script, REST APIs & Webhooks, Pydantic, Puppeteer, Google Workspace APIs, and Geolocation & Maps; (3) Tools, Databases & Cloud — AWS (EC2 / ECR / RDS / App Runner), PostgreSQL, MySQL, SQLite, Supabase, SQL, Docker, Render, Netlify, DigitalOcean, Google AI Studio, Git & GitHub, and Power BI; (4) Frontend & UI — JavaScript, Tailwind CSS, HTML5, CSS3, Responsive Design, and SVG Animations.',
      bullets: [
        'AI & Retrieval: Gemini API, Claude, RAG, FAISS, Voice AI, ML, LLM Eval, AI Agents, TF-IDF',
        'Backend & Automation: Python, FastAPI, Pydantic, REST/Webhooks, Exotel, Puppeteer, Workspace APIs',
        'Cloud & Frontend: AWS (EC2/ECR/RDS/App Runner), PostgreSQL, Docker, Netlify, JS, Tailwind CSS'
      ]
    },
    {
      id: 'CHUNK-08 // EDUCATION',
      title: 'Education & Academic Background',
      keywords:
        'education degree btech b.tech computer science engineering graduation college mba data science luminar technolab certification training academic qualification',
      content:
        'Krishna holds a BTech in Computer Science. He completed technical training in Python Data Science, Machine Learning, AI, and Power BI at Luminar Technolab in Kakkanad, Kochi (Feb 2024 – Aug 2024), and plans to pursue an MBA in Data Science (2027–2029).',
      bullets: [
        'BTech in Computer Science',
        'Python Data Science, ML, AI & Power BI (Feb 2024 – Aug 2024) — Luminar Technolab, Kochi',
        'Planned MBA in Data Science (2027–2029)'
      ]
    },
    {
      id: 'CHUNK-09 // CONTACT',
      title: 'Contact Details',
      keywords:
        'contact reach email mail id phone number call mobile hire hiring touch',
      content:
        'Phone: +91 8281884477\nEmail: krishnadaspanicker82@gmail.com',
      bullets: [
        'Phone: +91 8281884477',
        'Email: krishnadaspanicker82@gmail.com'
      ]
    }
  ];

  const STOP_WORDS = new Set([
    'a', 'an', 'the', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'to', 'for',
    'of', 'and', 'or', 'what', 'who', 'how', 'does', 'do', 'did', 'can', 'about',
    'tell', 'me', 'his', 'him', 'he', 'with', 'from', 'by', 'this', 'that', 'any'
  ]);

  function tokenize(text) {
    return (text || '')
      .toLowerCase()
      .replace(/[^a-z0-9.+#/-]+/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
  }

  // Lightweight TF-style lexical scorer for instant fallback retrieval
  function retrieveChunks(query, k = TOP_K) {
    const qTokens = tokenize(query);
    if (!qTokens.length) return CORPUS.slice(0, k).map((c) => ({ ...c, score: 0.25 }));

    const scored = CORPUS.map((chunk) => {
      const hay = `${chunk.title} ${chunk.keywords} ${chunk.content}`.toLowerCase();
      let hits = 0;
      qTokens.forEach((tok) => {
        if (chunk.keywords.toLowerCase().includes(tok)) hits += 2;
        else if (hay.includes(tok)) hits += 1;
      });
      const score = Math.min(0.98, hits / Math.max(2, qTokens.length * 1.8));
      return { ...chunk, score };
    });

    return scored
      .filter((c) => c.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, k);
  }

  function buildLocalReply(query, chunks) {
    if (!chunks.length) {
      return 'Krishna’s chatbot could not find an exact match in the portfolio knowledge base for that query. Try asking about Self Introduction, Current Role, Flagship Projects, BTech degree, Claude and AI skills, or contact details.';
    }
    const top = chunks[0];
    // Return phone & email cleanly without appending unrelated chunks
    if (top.id === 'CHUNK-09 // CONTACT') {
      return top.content;
    }
    const extra = chunks
      .slice(1)
      .map((c) => `• ${c.title}: ${c.bullets[0]}`)
      .join('\n');
    return `${top.content}${extra ? `\n\nRelated context:\n${extra}` : ''}`;
  }

  // DOM References (supports common IDs from index.html)
  const toggleBtn = document.getElementById('ragToggleBtn');
  const drawer = document.getElementById('ragDrawer');
  const closeBtn = document.getElementById('ragCloseBtn');
  const form = document.getElementById('ragForm');
  const input = document.getElementById('ragInput');
  const messagesEl = document.getElementById('ragMessages');
  const chunksEl =
    document.getElementById('ragChunks') || document.getElementById('ragSources');

  if (!drawer || !messagesEl) return;

  function openDrawer() {
    drawer.classList.remove('hidden', 'translate-y-4', 'opacity-0', 'pointer-events-none');
    drawer.setAttribute('aria-hidden', 'false');
    if (input) setTimeout(() => input.focus(), 120);
  }

  function closeDrawer() {
    drawer.classList.add('hidden');
    drawer.setAttribute('aria-hidden', 'true');
  }

  function escapeHtml(str) {
    return (str || '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function appendMessage(role, text) {
    const bubble = document.createElement('div');
    bubble.className =
      role === 'user'
        ? 'rag-msg-user max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line'
        : 'rag-msg-bot max-w-[90%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs leading-relaxed text-zinc-200 whitespace-pre-line';
    bubble.innerHTML = escapeHtml(text);
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return bubble;
  }

  function renderChunks(chunks) {
    if (!chunksEl) return;
    chunksEl.innerHTML = '';
    if (!chunks || !chunks.length) {
      chunksEl.innerHTML =
        '<span class="text-[10px] font-mono-tech text-zinc-500">No vector chunks matched.</span>';
      return;
    }
    chunks.forEach((chunk) => {
      const chip = document.createElement('div');
      chip.className =
        'px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-[10px] font-mono-tech text-zinc-300 flex items-center justify-between gap-2';
      const scorePct =
        typeof chunk.score === 'number' ? `${Math.round(chunk.score * 100)}%` : 'RAG';
      chip.innerHTML = `<span class="truncate">${escapeHtml(chunk.id || chunk.title)}</span><span class="text-[#FACC15] shrink-0">${scorePct}</span>`;
      chunksEl.appendChild(chip);
    });
  }

  async function handleQuery(rawQuery) {
    const query = (rawQuery || '').trim();
    if (!query) return;

    appendMessage('user', query);
    if (input) input.value = '';

    const localChunks = retrieveChunks(query);
    renderChunks(localChunks);

    const thinkingBubble = appendMessage('bot', 'Searching Krishna’s portfolio corpus…');

    try {
      const res = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          message: query,
          top_k: TOP_K,
          context: localChunks.map((c) => ({ id: c.id, title: c.title, content: c.content }))
        })
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const answer =
        data.answer || data.reply || data.response || buildLocalReply(query, localChunks);

      thinkingBubble.innerHTML = escapeHtml(answer);
      if (Array.isArray(data.sources) && data.sources.length) {
        renderChunks(
          data.sources.map((s) =>
            typeof s === 'string' ? { id: s, title: s } : s
          )
        );
      }
    } catch (_err) {
      // Graceful client-side fallback when FastAPI /api/chat is unavailable
      thinkingBubble.innerHTML = escapeHtml(buildLocalReply(query, localChunks));
    } finally {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (drawer.classList.contains('hidden')) openDrawer();
      else closeDrawer();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeDrawer);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleQuery(input ? input.value : '');
    });
  }

  // Quick-prompt chips
  document.querySelectorAll('.rag-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-query') || chip.textContent || '';
      if (drawer.classList.contains('hidden')) openDrawer();
      handleQuery(q);
    });
  });

  // Expose helper for inline footer prompt bars or external triggers
  window.askKrishnasBot = (q) => {
    openDrawer();
    if (q) handleQuery(q);
  };
})();

// Animated Bot Launcher: Cursor Eye-Tracking & Drag-to-Move
(() => {
  const botBtn = document.getElementById('ragToggleBtn');
  if (!botBtn) return;

  const DRAG_THRESHOLD_PX = 6;
  const VIEWPORT_PAD_PX = 12;

  let isPointerDown = false;
  let hasDragged = false;
  let startX = 0;
  let startY = 0;
  let offsetX = 0;
  let offsetY = 0;
  let activePointerId = null;

  function clampToViewport(left, top) {
    const maxLeft = window.innerWidth - botBtn.offsetWidth - VIEWPORT_PAD_PX;
    const maxTop = window.innerHeight - botBtn.offsetHeight - VIEWPORT_PAD_PX;
    return {
      left: Math.min(Math.max(VIEWPORT_PAD_PX, left), maxLeft),
      top: Math.min(Math.max(VIEWPORT_PAD_PX, top), maxTop)
    };
  }

  function updateLabelSide() {
    const rect = botBtn.getBoundingClientRect();
    const isLeft = rect.left + rect.width / 2 < window.innerWidth / 2;
    botBtn.classList.toggle('is-left-side', isLeft);
  }

  // Eyes gently follow the cursor inside the visor bounds
  window.addEventListener('pointermove', (e) => {
    if (hasDragged || document.body.classList.contains('motion-paused')) return;
    const rect = botBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const angle = Math.atan2(dy, dx);
    const ex = (Math.cos(angle) * Math.min(2.4, Math.hypot(dx, dy) / 55)).toFixed(2);
    const ey = (Math.sin(angle) * Math.min(1.8, Math.hypot(dx, dy) / 55)).toFixed(2);
    botBtn.style.setProperty('--eye-x', `${ex}px`);
    botBtn.style.setProperty('--eye-y', `${ey}px`);
  });

  // Pointer drag start (mouse & touch)
  botBtn.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const rect = botBtn.getBoundingClientRect();
    isPointerDown = true;
    hasDragged = false;
    activePointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    botBtn.setPointerCapture(e.pointerId);
  });

  botBtn.addEventListener('pointermove', (e) => {
    if (!isPointerDown || e.pointerId !== activePointerId) return;
    const dist = Math.hypot(e.clientX - startX, e.clientY - startY);

    if (!hasDragged && dist > DRAG_THRESHOLD_PX) {
      hasDragged = true;
      botBtn.classList.add('is-dragging');
    }

    if (hasDragged) {
      const pos = clampToViewport(e.clientX - offsetX, e.clientY - offsetY);
      botBtn.style.left = `${pos.left}px`;
      botBtn.style.top = `${pos.top}px`;
      botBtn.style.right = 'auto';
      botBtn.style.bottom = 'auto';
      updateLabelSide();
    }
  });

  function endDrag(e) {
    if (!isPointerDown || e.pointerId !== activePointerId) return;
    isPointerDown = false;
    botBtn.classList.remove('is-dragging');
    if (botBtn.hasPointerCapture(e.pointerId)) {
      botBtn.releasePointerCapture(e.pointerId);
    }
    activePointerId = null;
  }

  botBtn.addEventListener('pointerup', endDrag);
  botBtn.addEventListener('pointercancel', endDrag);

  // Prevent opening the chat drawer when the user just finished dragging
  botBtn.addEventListener(
    'click',
    (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopImmediatePropagation();
        hasDragged = false;
      }
    },
    true
  );

  // Keep custom-dragged bot inside the viewport on window resize
  window.addEventListener('resize', () => {
    if (!botBtn.style.left) return;
    const rect = botBtn.getBoundingClientRect();
    const pos = clampToViewport(rect.left, rect.top);
    botBtn.style.left = `${pos.left}px`;
    botBtn.style.top = `${pos.top}px`;
    updateLabelSide();
  });
})();