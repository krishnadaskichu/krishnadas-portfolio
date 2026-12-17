(() => {
  const stage = document.getElementById('footerWaveStage');
  const statusEl = document.getElementById('footerWaveStatus');
  const motionBtn = document.getElementById('motionToggleBtn');

  if (!stage) {
    console.warn(
      '[Footer] #footerWaveStage not found. Save the updated Step 5 SVG footer in index.html first.'
    );
    return;
  }

  stage.setAttribute('tabindex', '0');
  stage.setAttribute('role', 'button');
  stage.setAttribute('title', 'Click to wave');
  stage.classList.add('cursor-pointer');

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isInView = false;
  let waveTimeout = null;

  function isMotionDisabled() {
    if (motionQuery.matches) return true;
    if (document.body.classList.contains('motion-paused')) return true;
    if (motionBtn && /\boff\b/i.test(motionBtn.textContent || '')) return true;
    return false;
  }

  let prevMotionDisabled = isMotionDisabled();

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function stopWave(label) {
    clearTimeout(waveTimeout);
    stage.classList.remove('is-waving');
    if (label) setStatus(label);
  }

  function triggerWave() {
    if (isMotionDisabled()) {
      stopWave('Motion paused');
      return;
    }

    clearTimeout(waveTimeout);
    stage.classList.remove('is-waving');
    void stage.offsetWidth; // Force reflow so repeated clicks/scrolls restart cleanly
    stage.classList.add('is-waving');
    setStatus('Waving hello 👋');

    waveTimeout = setTimeout(() => {
      stage.classList.remove('is-waving');
      setStatus(isMotionDisabled() ? 'Motion paused' : 'Bots coding');
    }, 3100);
  }

  // Trigger wave whenever the footer scrolls into view
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const wasInView = isInView;
          isInView = entry.isIntersecting;

          if (isInView && !wasInView) {
            triggerWave();
          } else if (!isInView && wasInView) {
            stopWave(isMotionDisabled() ? 'Motion paused' : 'Scroll down to wave');
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(stage);
  } else {
    isInView = true;
    triggerWave();
  }

  // Click or keyboard (Enter / Space) re-triggers the wave
  stage.addEventListener('click', triggerWave);
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerWave();
    }
  });

  // React to OS reduced-motion preference changes
  const onMotionPrefChange = () => {
    if (isMotionDisabled()) {
      stopWave('Motion paused');
    } else if (isInView) {
      triggerWave();
    } else {
      setStatus('Scroll down to wave');
    }
  };

  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', onMotionPrefChange);
  } else if (typeof motionQuery.addListener === 'function') {
    motionQuery.addListener(onMotionPrefChange);
  }

  // Sync with header Motion: ON / OFF toggle
  const stateObserver = new MutationObserver(() => {
    const nextDisabled = isMotionDisabled();
    if (nextDisabled !== prevMotionDisabled) {
      prevMotionDisabled = nextDisabled;
      if (nextDisabled) {
        stopWave('Motion paused');
      } else if (isInView) {
        triggerWave();
      } else {
        setStatus('Scroll down to wave');
      }
    }
  });

  stateObserver.observe(document.body, {
    attributes: true,
    attributeFilter: ['class']
  });

  if (motionBtn) {
    stateObserver.observe(motionBtn, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }

  // Initial status sync
  if (isMotionDisabled()) {
    setStatus('Motion paused');
  }
})();