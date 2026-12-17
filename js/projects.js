(() => {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('closeModalBtn');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDiagram = document.getElementById('modalDiagram');
  const modalSummary = document.getElementById('modalSummary');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalStack = document.getElementById('modalStack');
  const triggers = document.querySelectorAll('.folder-trigger');

  const PROJECTS = {
    ats: {
      tag: '01 // RAG-ATS · V3.0',
      title: 'ATS Smart Screen',
      summary:
        'Enterprise AI Applicant Tracking System that ranks resumes semantically while prioritizing custom hiring manager prompts over generic job descriptions.',
      highlights: [
        'Hybrid semantic retrieval using Sentence Transformers + FAISS vector indexing.',
        'Gemini-powered candidate scoring with deterministic structured JSON outputs.',
        'Full-stack FastAPI + MySQL (SQLAlchemy & Alembic) backend for recruiter workflows.'
      ],
      stack: ['Python', 'FastAPI', 'Google Gemini API', 'FAISS', 'Sentence Transformers', 'MySQL', 'SQLAlchemy'],
      nodes: ['Resumes + HM Prompt', 'Sentence Embeddings', 'FAISS Vector Index', 'Gemini Scorer', 'Ranked Shortlist']
    },
    caller: {
      tag: '02 // VOICE-AI · EXOTEL',
      title: 'Outbound AI Screening Caller',
      summary:
        'Automated outbound telephony screening pipeline that pulls resumes from Google Drive, extracts phone numbers via OCR/text parsing, places screening calls, and logs CTC & notice period.',
      highlights: [
        'Automated Google Drive PDF ingestion with OCR/text phone number extraction.',
        'Exotel telephony webhook orchestration via FastAPI for outbound candidate calls.',
        'Structured extraction of notice period, current/expected CTC directly into Google Sheets.'
      ],
      stack: ['Python', 'FastAPI', 'Exotel Telephony', 'OCR / PDF Parsing', 'Google Drive API', 'Google Sheets'],
      nodes: ['Drive Resumes', 'OCR Phone Parser', 'FastAPI Orchestrator', 'Exotel Voice Call', 'Sheets CTC Log']
    },
    interview: {
      tag: '03 // EVAL-PIPE · GAS + LLM',
      title: 'AI Interview Evaluation Pipeline',
      summary:
        'Multi-tab Google Apps Script evaluation engine powered by Gemini Flash-Lite to score candidate interview responses automatically and sync results across recruiter trackers.',
      highlights: [
        'Multi-tab Google Apps Script workflow (`AI_Interview.gs`) with zero external server overhead.',
        'Low-latency rubric-based scoring using Gemini Flash-Lite.',
        'Automated candidate status updates and structured feedback logging in Google Sheets.'
      ],
      stack: ['Google Apps Script', 'Google Gemini API', 'Google Sheets', 'Prompt Engineering', 'JSON Rubrics'],
      nodes: ['Candidate Responses', 'AI_Interview.gs', 'Gemini Flash-Lite', 'Rubric Scoring', 'Multi-Tab Sheet']
    },
    jarvis: {
      tag: '04 // DESKTOP-OS · HUD + WS',
      title: 'JARVIS-OS Desktop Assistant',
      summary:
        'Voice-activated Windows desktop AI assistant featuring wake-word detection ("Hey Jarvis"), real-time WebSocket HUD updates, and a two-tier SQLite memory architecture.',
      highlights: [
        'Low-latency wake-word trigger ("Hey Jarvis") paired with a custom desktop HUD.',
        'Real-time bi-directional FastAPI WebSocket streaming between voice engine and UI.',
        'Two-tier SQLite memory (short-term session context + long-term persistent recall).'
      ],
      stack: ['Python', 'FastAPI', 'WebSockets', 'SQLite', 'Google Gemini API', 'Wake-Word Engine', 'Custom HUD'],
      nodes: ['"Hey Jarvis" Audio', 'FastAPI WebSockets', '2-Tier SQLite Memory', 'Gemini Reasoning', 'Desktop HUD']
    }
  };

  function buildDiagramSVG(nodes) {
    const boxW = 108;
    const boxH = 44;
    const gap = 22;
    const startX = 12;
    const totalW = startX * 2 + nodes.length * boxW + (nodes.length - 1) * gap;
    const y = 28;

    let svg = `<svg viewBox="0 0 ${totalW} 100" class="w-full min-w-[560px] h-24" fill="none" xmlns="http://www.w3.org/2000/svg">`;

    nodes.forEach((label, idx) => {
      const x = startX + idx * (boxW + gap);
      const isHighlight = idx === 2 || idx === nodes.length - 1;
      const stroke = isHighlight ? '#FACC15' : 'rgba(255,255,255,0.22)';
      const fill = isHighlight ? 'rgba(250,204,21,0.08)' : '#141418';
      const textFill = isHighlight ? '#FACC15' : '#E4E4E7';

      // Connecting animated dashed line
      if (idx < nodes.length - 1) {
        const lineX1 = x + boxW;
        const lineX2 = x + boxW + gap;
        const midY = y + boxH / 2;
        svg += `<line x1="${lineX1}" y1="${midY}" x2="${lineX2}" y2="${midY}" stroke="#FACC15" stroke-width="1.6" class="arch-flow-line" />`;
      }

      // Node box
      svg += `<rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.2" />`;

      // Split long labels into 2 lines if needed
      const words = label.split(' ');
      if (words.length > 2) {
        const line1 = words.slice(0, Math.ceil(words.length / 2)).join(' ');
        const line2 = words.slice(Math.ceil(words.length / 2)).join(' ');
        svg += `<text x="${x + boxW / 2}" y="${y + 19}" text-anchor="middle" fill="${textFill}" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">${line1}</text>`;
        svg += `<text x="${x + boxW / 2}" y="${y + 32}" text-anchor="middle" fill="${textFill}" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">${line2}</text>`;
      } else {
        svg += `<text x="${x + boxW / 2}" y="${y + 25}" text-anchor="middle" fill="${textFill}" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">${label}</text>`;
      }
    });

    svg += `</svg>`;
    return svg;
  }

  function openProjectModal(key) {
    const data = PROJECTS[key];
    if (!data || !modal) return;

    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDiagram.innerHTML = buildDiagramSVG(data.nodes);
    modalSummary.textContent = data.summary;

    modalHighlights.innerHTML = data.highlights
      .map(
        (item) =>
          `<li class="flex items-start gap-2.5"><span class="text-[#FACC15] mt-0.5">▸</span><span>${item}</span></li>`
      )
      .join('');

    modalStack.innerHTML = data.stack
      .map(
        (tech) =>
          `<span class="px-2.5 py-1 rounded-full text-[11px] font-mono-tech bg-white/5 border border-white/10 text-zinc-200">${tech}</span>`
      )
      .join('');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.project);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });
})();