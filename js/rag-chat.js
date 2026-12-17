/* =========================================================
   Krishnadas Panicker — Portfolio RAG Chatbot
   Persona: "Krishna’s chatbot" (third-person)
   Backend: FastAPI /api/chat + Local Grounded Fallback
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
        'Krishnadas Panicker is an AI Engineer based in Kochi, Kerala, working at Acquarius Capstorm Limited since June 2026. He holds a BTech in Computer Science and builds production RAG pipelines, AI applicant tracking systems, voice AI calling workflows, and Computer Vision solutions using Python, FastAPI, Gemini, Claude, and FAISS.',
      bullets: [
        'AI Developer at Acquarius Capstorm Limited (since June 2026)',
        'BTech in Computer Science · Planned MBA in Data Science at Amity University (2027–2029)',
        'Core focus: RAG, Voice AI, ATS automation, and production LLM tooling'
      ]
    },
    {
      id: 'CHUNK-02 // EXPERIENCE',
      title: 'Current Role & Work Experience',
      keywords:
        'current role experience work job career timeline company where does he work working on acquarius capstorm supervista brillen.de resonate cx totoys internship luminar technolab',
      content:
        'Since June 2026, Krishna has worked as an AI Developer at Acquarius Capstorm Limited in Kochi, building recruitment automation, ATS Smart Screen, Exotel voice callers, AI interview evaluation pipelines, and client web workflows for SuperVista Group, SuperVista Academy, brillen.de, and Resonate CX. Previously, he completed an AI-ML Engineer Internship at TOTOYS AI Pvt Ltd in Bengaluru (Feb 2025 – Aug 2025), contributing to 3+ ML model pipelines with an 18–25% accuracy lift, and technical training at Luminar Technolab in Kochi (Feb 2024 – Aug 2024).',
      bullets: [
        'Acquarius Capstorm Limited (June 2026 – Present): AI Developer',
        'TOTOYS AI Pvt Ltd, Bengaluru (Feb 2025 – Aug 2025): AI-ML Engineer Intern',
        'Luminar Technolab, Kochi (Feb 2024 – Aug 2024): Python Data Science, ML, AI & Power BI'
      ]
    },
    {
      id: 'CHUNK-03 // PROJECTS-OVERVIEW',
      title: 'Flagship Projects',
      keywords:
        'flagship projects projects portfolio built showcase best work main projects apps systems what has he built',
      content:
        'Krishna’s flagship projects include: (1) ATS Smart Screen — a full-stack AI Applicant Tracking System where hiring-manager prompts override the JD during semantic ranking; (2) Outbound AI Screening Caller (Resonate CX) — automated Exotel + Google Speech + WhatsApp calling with OCR phone extraction; (3) AI Interview Pipeline — automated 100-point rubric evaluation powered by Gemini & Sheets; (4) JARVIS-OS — a local Windows voice assistant with wake-word HUD and SQLite memory; plus the WhatsApp Leave Management backend (68 staff) and brillen.de Store Locator.',
      bullets: [
        'ATS Smart Screen: FastAPI, Gemini, Sentence Transformers & FAISS',
        'Outbound AI Caller: Exotel, Google Speech, WhatsApp Cloud API & OCR',
        'AI Interview Pipeline & JARVIS-OS: Gemini evaluation & wake-word desktop agent'
      ]
    },
    {
      id: 'CHUNK-04 // ATS-SMART-SCREEN',
      title: 'ATS Smart Screen (ATS_AI_ENTERPRISE_V3)',
      keywords:
        'ats smart screen applicant tracking system resume screening fastapi sqlalchemy alembic mysql postgresql supabase gemini sentence transformers faiss hiring manager prompt jd',
      content:
        'ATS Smart Screen is a full-stack AI Applicant Tracking System built with FastAPI, HTML5/CSS3/Vanilla JS, MySQL/PostgreSQL (Supabase), SQLAlchemy, Alembic, Google Gemini, Sentence Transformers, and FAISS. Hiring managers can enter a custom prompt that takes 1st priority over the uploaded job description when ranking candidates.',
      bullets: [
        'Stack: FastAPI, SQLAlchemy, Alembic, MySQL/Supabase, Gemini, Sentence Transformers, FAISS',
        '1st priority: Hiring manager custom prompt · 2nd priority: Job description',
        'End-to-end resume parsing, semantic scoring, and recruiter dashboard'
      ]
    },
    {
      id: 'CHUNK-05 // VOICE-AI-CALLER',
      title: 'Outbound AI Screening Caller (Resonate CX Calling AI)',
      keywords:
        'voice ai caller outbound calling resonate cx exotel telephony speech pipeline whatsapp cloud api ocr phone extraction screening interview automation google drive ctc notice period',
      content:
        'Krishna built an automated AI candidate screening voice system for Resonate CX integrating Exotel telephony APIs, Google speech pipelines, Meta WhatsApp Cloud API follow-ups, and Google Sheets. The backend downloads resumes from Google Drive links, runs OCR and text parsing to extract phone numbers, triggers automated screening calls, and logs CTC and notice period back to Sheets.',
      bullets: [
        'Integrations: Exotel Telephony, Google Speech Pipelines, Meta WhatsApp Cloud API, Sheets',
        'Automated Google Drive resume download + OCR phone extraction',
        'Captures screening answers, CTC, and notice period automatically'
      ]
    },
    {
      id: 'CHUNK-06 // JARVIS-OS-AND-OPS',
      title: 'JARVIS-OS, WhatsApp Leave Backend & brillen.de Store Locator',
      keywords:
        'jarvis os voice assistant desktop windows websocket sqlite wake word hey jarvis whatsapp leave management 68 employees sick leave carry forward apl brillen.de store locator germany linkedin auto resume downloader apps script',
      content:
        'JARVIS-OS is a local voice-activated Windows desktop AI assistant built with FastAPI, WebSockets, SQLite 2-tier memory, and Gemini with wake-word activation ("Hey Jarvis"). Krishna also built a FastAPI + Google Sheets WhatsApp Leave Management backend tracking 68 staff (enforcing Sick Leave -> Carry Forward -> APL financial-year order), the interactive brillen.de Store Locator for Germany, linkedin-auto-resume-downloader on GitHub, and Google Apps Script HR automations.',
      bullets: [
        'JARVIS-OS: FastAPI, WebSockets, SQLite, Gemini, "Hey Jarvis" wake word',
        'WhatsApp Leave Backend: 68 staff synced with Google Sheets & FY leave rules',
        'brillen.de Store Locator & HR Scripts: Radius search, click-to-call & bulk resume sync'
      ]
    },
    {
      id: 'CHUNK-07 // TECH-STACK',
      title: 'Technical Stack, Cloud, Databases & Frontend',
      keywords:
        'tech stack skills core tools languages python sql random forest svc knn decision tree gaussiannb cnns transformers gemini claude llms embeddings sentence transformers rag lora peft prompt engineering pytorch tensorflow hugging face transformers langchain ner text classification tokenization hyperparameter tuning benchmarks cross-validation precision recall f1-score auc latency monitoring faiss pinecone chromadb weaviate postgresql mysql sqlite supabase fastapi flask restful apis microservices docker kubernetes ci/cd github actions yolo opencv image processing object detection tracking pandas numpy matplotlib seaborn etl automation airflow concepts aws azure gcp exotel telephony power bi git github agile scrum html css javascript tailwind responsive svg frontend ui',
      content:
        'Krishna’s technical stack covers: Languages & Core (Python, SQL); Machine Learning & Deep Learning (Random Forest, SVC, KNN, Decision Tree, GaussianNB, CNNs, Transformers); Generative AI & LLMs (Gemini, Claude, LLMs, Embeddings, Sentence Transformers, RAG, LoRA, PEFT, Prompt Engineering); Frameworks & NLP (PyTorch, TensorFlow, Hugging Face Transformers, LangChain, NER, Text Classification, Tokenization); Model Training & Evaluation (Hyperparameter Tuning, Benchmarks, Cross-Validation, Precision, Recall, F1-Score, AUC, Latency Monitoring); Vector & Databases (FAISS, Pinecone, ChromaDB, Weaviate, PostgreSQL, MySQL, SQLite, Supabase); Backend & MLOps (FastAPI, Flask, RESTful APIs, Microservices, Docker, Kubernetes, CI/CD, GitHub Actions); Computer Vision (YOLO, OpenCV, Image Processing, Object Detection, Tracking); and Data, Cloud & Tools (Pandas, NumPy, Matplotlib, Seaborn, ETL Automation, Airflow Concepts, AWS, Azure, GCP, Exotel Telephony, Power BI, Git & GitHub, Agile & SCRUM).',
      bullets: [
        'AI, ML & Vision: Gemini, Claude, RAG, LoRA, PEFT, LangChain, Hugging Face, PyTorch, TensorFlow, YOLO, OpenCV',
        'Evaluation & Data: Cross-Validation, Precision/Recall/F1/AUC, Latency Monitoring, Pandas, NumPy, Airflow',
        'Backend, Vector & Cloud: FastAPI, Flask, Docker, Kubernetes, CI/CD, GitHub Actions, FAISS, Pinecone, ChromaDB, Weaviate, AWS, Azure, GCP'
      ]
    },
    {
      id: 'CHUNK-08 // EDUCATION',
      title: 'Education & Academic Background',
      keywords:
        'education degree btech b.tech computer science engineering graduation college mba data science amity university noida luminar technolab certification training academic qualification',
      content:
        'Krishna holds a BTech in Computer Science. He completed technical training in Python Data Science, Machine Learning, AI, and Power BI at Luminar Technolab in Kakkanad, Kochi (Feb 2024 – Aug 2024), and plans to pursue an MBA in Data Science at Amity University, Noida (2027–2029).',
      bullets: [
        'BTech in Computer Science',
        'Luminar Technolab, Kochi (Feb 2024 – Aug 2024): Python Data Science, ML, AI & Power BI',
        'Upcoming: MBA in Data Science — Amity University, Noida (2027–2029)'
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
    },
    {
      id: 'CHUNK-10 // QUICK-FACTS',
      title: 'Quick Personal & Availability Facts',
      keywords:
        'how much experience total experience years of experience months of experience current location where do you live where is he based relocation remote hybrid notice period availability open to work fresher or experienced salary expected ctc languages',
      content:
        'Krishna has ~6 months of full-time production AI Developer experience at Acquarius Capstorm Limited (since June 2026), preceded by a 6-month AI-ML Engineer Internship at TOTOYS AI Pvt Ltd in Bengaluru (Feb 2025 – Aug 2025) and hands-on training at Luminar Technolab (Feb 2024 – Aug 2024). He is currently based in Kochi, Kerala, India, and holds a BTech in Computer Science.',
      bullets: [
        'Full-time: ~6 months (AI Developer since June 2026)',
        'Internship: 6 months at TOTOYS AI Pvt Ltd, Bengaluru (Feb 2025 – Aug 2025)',
        'Current location: Kochi, Kerala, India'
      ]
    }
  ];

  const STOP_WORDS = new Set([
    'a', 'an', 'the', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'to', 'for',
    'of', 'and', 'or', 'what', 'who', 'how', 'does', 'do', 'did', 'can', 'about',
    'tell', 'me', 'his', 'him', 'he', 'with', 'from', 'by', 'this', 'that', 'any',
    'give', 'have'
  ]);

  function tokenize(text) {
    return (text || '')
      .toLowerCase()
      .replace(/[^a-z0-9.+#/-]+/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
  }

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
      return 'Krishna’s chatbot could not find an exact match in the portfolio knowledge base for that query. Try asking about Self Introduction, Current Role, Flagship Projects, Tech Stack, Experience & Location, or Contact details.';
    }
    const top = chunks[0];
    if (top.id === 'CHUNK-09 // CONTACT') {
      return top.content;
    }
    const extra = chunks
      .slice(1)
      .map((c) => `• ${c.title}: ${c.bullets[0]}`)
      .join('\n');
    return `${top.content}${extra ? `\n\nRelated context:\n${extra}` : ''}`;
  }

  const toggleBtn = document.getElementById('ragToggleBtn');
  const drawer = document.getElementById('ragDrawer');
  const closeBtn = document.getElementById('ragCloseBtn');
  const form = document.getElementById('ragForm');
  const input = document.getElementById('ragInput');
  const messagesEl = document.getElementById('ragMessages');
  const inspectorToggleBtn = document.getElementById('inspectorToggleBtn');
  const inspectorPanel = document.getElementById('vectorInspectorPanel');
  const chunksEl =
    document.getElementById('vectorChunksList') ||
    document.getElementById('ragChunks') ||
    document.getElementById('ragSources');

  if (!drawer || !messagesEl) return;

  function openDrawer() {
    drawer.classList.remove('hidden');
    drawer.classList.add('flex');
    drawer.setAttribute('aria-hidden', 'false');
    if (input) setTimeout(() => input.focus(), 120);
  }

  function closeDrawer() {
    drawer.classList.add('hidden');
    drawer.classList.remove('flex');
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
        ? 'rag-msg-user max-w-[85%] ml-auto rounded-2xl rounded-br-sm px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line'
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
        '<p class="text-[10px] font-mono-tech text-zinc-500">No vector chunks matched.</p>';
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

  if (inspectorToggleBtn && inspectorPanel) {
    inspectorToggleBtn.addEventListener('click', () => {
      inspectorPanel.classList.toggle('hidden');
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleQuery(input ? input.value : '');
    });
  }

  // Quick-prompt chips (supports both data-q and data-query)
  document.querySelectorAll('.rag-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q =
        chip.getAttribute('data-q') ||
        chip.getAttribute('data-query') ||
        chip.textContent ||
        '';
      if (drawer.classList.contains('hidden')) openDrawer();
      handleQuery(q);
    });
  });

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

  window.addEventListener('resize', () => {
    if (!botBtn.style.left) return;
    const rect = botBtn.getBoundingClientRect();
    const pos = clampToViewport(rect.left, rect.top);
    botBtn.style.left = `${pos.left}px`;
    botBtn.style.top = `${pos.top}px`;
    updateLabelSide();
  });
})();