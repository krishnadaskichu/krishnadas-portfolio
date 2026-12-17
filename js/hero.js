(() => {
  const canvas = document.getElementById('neuralCanvas');
  const ctx = canvas.getContext('2d');
  const motionBtn = document.getElementById('motionToggleBtn');
  const heroCard = document.querySelector('.hero-crowd-card');

  let width = 0;
  let height = 0;
  let motionEnabled = true;
  let mouse = { x: -9999, y: -9999 };
  const particles = [];
  const PARTICLE_COUNT = 58;
  const LINK_DIST = 145;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    particles.length = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.6 + 0.8,
        accent: i % 9 === 0
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (motionEnabled) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * 0.16;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      // Connect to cursor
      const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (md < 160) {
        ctx.strokeStyle = `rgba(250, 204, 21, ${(1 - md / 160) * 0.35})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }

      ctx.fillStyle = p.accent ? 'rgba(250, 204, 21, 0.85)' : 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  // Subtle 3D tilt on hero crowd card
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;

    if (!motionEnabled || !heroCard) return;
    const rx = ((e.clientY / window.innerHeight) - 0.5) * -5;
    const ry = ((e.clientX / window.innerWidth) - 0.5) * 6;
    heroCard.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
    if (heroCard) heroCard.style.transform = 'none';
  });

  if (motionBtn) {
    motionBtn.addEventListener('click', () => {
      motionEnabled = !motionEnabled;
      motionBtn.textContent = motionEnabled ? 'Motion: ON' : 'Motion: OFF';
      if (!motionEnabled && heroCard) heroCard.style.transform = 'none';
    });
  }

  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });

  resize();
  initParticles();
  draw();
})();