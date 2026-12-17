(() => {
  const video = document.getElementById('footerDevVideo');
  const badge = document.getElementById('footerVideoBadge');
  const motionBtn = document.getElementById('motionToggleBtn');

  if (!video) {
    console.warn(
      '[Footer] #footerDevVideo not found. Save the updated Step 5 video footer in index.html first.'
    );
    return;
  }

  // Enforce muted inline looping properties for reliable browser autoplay
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;

  // Keyboard accessibility without modifying index.html
  video.setAttribute('tabindex', '0');
  video.setAttribute('role', 'button');

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = motionQuery.matches;
  let isInView = true;
  let isTabVisible = !document.hidden;
  let hasLoadError = false;

  function isGlobalMotionPaused() {
    if (document.body.classList.contains('motion-paused')) return true;
    if (motionBtn && /\boff\b/i.test(motionBtn.textContent || '')) return true;
    return false;
  }

  let prevGlobalPaused = isGlobalMotionPaused();

  function updateUi(badgeLabel, showBadge, ariaLabel) {
    if (badge) {
      if (badgeLabel) badge.textContent = badgeLabel;
      badge.classList.toggle('hidden', !showBadge);
    }
    video.setAttribute('aria-label', ariaLabel);
    video.setAttribute('title', ariaLabel);
  }

  function safePlay() {
    if (!video.paused) return;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        if (err && err.name === 'NotAllowedError') {
          updateUi('Paused', true, 'Click to play studio animation');
        }
      });
    }
  }

  function syncPlayback() {
    if (hasLoadError) {
      updateUi('Video missing', true, 'Footer video could not be loaded');
      return;
    }

    const globalPaused = isGlobalMotionPaused();

    if (globalPaused) {
      video.pause();
      updateUi('Motion Off', true, 'Turn Motion ON in the top bar to play animation');
      return;
    }

    if (userPaused) {
      video.pause();
      updateUi('Paused', true, 'Click to play developer studio animation');
      return;
    }

    // Pause decoding quietly when scrolled off-screen or tab is hidden (no badge shown)
    if (!isInView || !isTabVisible) {
      video.pause();
      updateUi('Paused', false, 'Click to pause developer studio animation');
      return;
    }

    safePlay();
    updateUi('Paused', false, 'Click to pause developer studio animation');
  }

  function toggleManualPlayback() {
    if (hasLoadError || isGlobalMotionPaused()) return;
    userPaused = !video.paused;
    syncPlayback();
  }

  // Click and keyboard (Enter / Space) play-pause toggle
  video.addEventListener('click', toggleManualPlayback);
  video.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleManualPlayback();
    }
  });

  // Catch missing/corrupt MP4 errors on both <video> and <source>
  function handleLoadError() {
    hasLoadError = true;
    console.warn(
      '[Footer] Could not load ./assets/footer-developer.mp4. Check the file path and filename inside assets/.'
    );
    syncPlayback();
  }

  video.addEventListener('error', handleLoadError);
  video.querySelectorAll('source').forEach((srcEl) => {
    srcEl.addEventListener('error', handleLoadError);
  });

  video.addEventListener('canplay', () => {
    if (hasLoadError) {
      hasLoadError = false;
      syncPlayback();
    }
  });

  // Only decode video frames while the footer is near the viewport
  if ('IntersectionObserver' in window) {
    const viewObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isInView = entry.isIntersecting;
          syncPlayback();
        });
      },
      { threshold: 0.05 }
    );
    viewObserver.observe(video);
  }

  // Pause automatically when switching browser tabs
  document.addEventListener('visibilitychange', () => {
    isTabVisible = !document.hidden;
    syncPlayback();
  });

  // React to live OS reduced-motion preference changes
  const onMotionPrefChange = (e) => {
    userPaused = e.matches;
    syncPlayback();
  };
  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', onMotionPrefChange);
  } else if (typeof motionQuery.addListener === 'function') {
    motionQuery.addListener(onMotionPrefChange);
  }

  // Sync with header Motion toggle without double-toggling hero.js
  const stateObserver = new MutationObserver(() => {
    const nextGlobalPaused = isGlobalMotionPaused();
    if (prevGlobalPaused && !nextGlobalPaused) {
      userPaused = false;
    }
    prevGlobalPaused = nextGlobalPaused;
    syncPlayback();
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

  // Initial state sync
  syncPlayback();
})();