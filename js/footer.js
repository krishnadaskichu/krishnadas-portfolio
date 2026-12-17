(() => {
  const stage = document.getElementById('footerWaveStage');
  const statusEl = document.getElementById('footerWaveStatus');
  const motionBtn = document.getElementById('motionToggleBtn');

  if (!stage) return;

  const wavingGroup = stage.querySelector('.dev-waving-arm');
  const armPath = wavingGroup ? wavingGroup.querySelector('path') : null;
  const handCircle = wavingGroup ? wavingGroup.querySelector('circle') : null;
  const devChar = stage.querySelector('.dev-char-bob');
  const bgBot = stage.querySelector('.bg-bot-bob');
  const bgBotArm = stage.querySelector('.bg-bot-arm');

  // Turn off CSS keyframes so JS controls the movement cleanly
  [wavingGroup, devChar, bgBot, bgBotArm].forEach((el) => {
    if (!el) return;
    el.style.animation = 'none';
  });

  stage.setAttribute('tabindex', '0');
  stage.setAttribute('role', 'button');
  stage.setAttribute('title', 'Click to wave');
  stage.classList.add('cursor-pointer');

  let isInView = true;
  let waveUntil = performance.now() + 4000;
  let nextAutoWaveAt = performance.now() + 7500;

  function isMotionOff() {
    if (document.body.classList.contains('motion-paused')) return true;
    if (motionBtn && /\boff\b/i.test(motionBtn.textContent || '')) return true;
    return false;
  }

  function setStatus(text) {
    if (statusEl && statusEl.textContent !== text) {
      statusEl.textContent = text;
    }
  }

  function rotatePt(x, y, px, py, deg) {
    const rad = (deg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const dx = x - px;
    const dy = y - py;
    return [
      px + dx * cos - dy * sin,
      py + dx * sin + dy * cos
    ];
  }

  // Directly updates SVG path + circle coordinates (cannot be blocked by CSS transform)
  function setDeveloperArmPose(shoulderDeg, forearmDeg) {
    if (!armPath || !handCircle) return;
    const [ex, ey] = rotatePt(256, 116, 228, 152, shoulderDeg);
    const rad = ((shoulderDeg + forearmDeg) * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const wx = ex + 10 * cos - -30 * sin;
    const wy = ey + 10 * sin + -30 * cos;
    const hx = ex + 12 * cos - -34 * sin;
    const hy = ey + 12 * sin + -34 * cos;

    armPath.setAttribute(
      'd',
      `M228 152 L${ex.toFixed(1)} ${ey.toFixed(1)} L${wx.toFixed(1)} ${wy.toFixed(1)}`
    );
    handCircle.setAttribute('cx', hx.toFixed(1));
    handCircle.setAttribute('cy', hy.toFixed(1));
  }

  function setBotArmPose(deg) {
    if (!bgBotArm) return;
    const [ex, ey] = rotatePt(530, 146, 551, 124, deg);
    const [hx, hy] = rotatePt(538, 158, 551, 124, deg);
    bgBotArm.setAttribute(
      'd',
      `M551 124 L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}`
    );
  }

  function startWave(durationMs = 4000) {
    if (isMotionOff()) {
      setStatus('Motion paused');
      return;
    }
    const now = performance.now();
    waveUntil = now + durationMs;
    nextAutoWaveAt = waveUntil + 3500;
    setStatus('Waving hello 👋');
  }

  function resetPoses() {
    setDeveloperArmPose(0, 0);
    setBotArmPose(0);
    if (devChar) devChar.style.transform = 'translateY(0px)';
    if (bgBot) bgBot.style.transform = 'translateY(0px)';
  }

  function tick(now) {
    if (isMotionOff()) {
      resetPoses();
      setStatus('Motion paused');
      requestAnimationFrame(tick);
      return;
    }

    if (isInView) {
      if (now >= nextAutoWaveAt) {
        startWave(3600);
      }

      if (now < waveUntil) {
        const shoulderDeg = Math.sin(now * 0.011) * 14;
        const forearmDeg = Math.sin(now * 0.011 - 0.5) * 28;
        setDeveloperArmPose(shoulderDeg, forearmDeg);
        setStatus('Waving hello 👋');
      } else {
        setDeveloperArmPose(0, 0);
        setStatus('Bots coding');
      }

      setBotArmPose(Math.sin(now * 0.01) * 12);

      if (devChar) {
        devChar.style.transform = `translateY(${(Math.sin(now * 0.0024) * 3.5).toFixed(2)}px)`;
      }
      if (bgBot) {
        bgBot.style.transform = `translateY(${(Math.sin(now * 0.003 + 1.4) * 3.5).toFixed(2)}px)`;
      }
    }

    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const entering = entry.isIntersecting && !isInView;
          isInView = entry.isIntersecting;
          if (entering) startWave(4000);
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(stage);
  }

  stage.addEventListener('click', () => startWave(4000));
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      startWave(4000);
    }
  });

  requestAnimationFrame(tick);
})();