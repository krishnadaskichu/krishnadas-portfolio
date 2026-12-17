(() => {
  const wavePath = document.getElementById('timelineWavePath');
  const timelineSection = document.getElementById('timeline');
  const cards = document.querySelectorAll('.timeline-card');

  if (!wavePath) return;

  // Position the 4 nodes along the SVG sine curve (aligned with the 4 desktop columns)
  // Order: 0 = MBA, 1 = Acquarius (Active Gold), 2 = TOTOYS, 3 = Luminar
  const nodeFractions = [0.125, 0.375, 0.625, 0.875];
  const nodes = [
    document.getElementById('waveNode0'),
    document.getElementById('waveNode1'),
    document.getElementById('waveNode2'),
    document.getElementById('waveNode3')
  ];

  function positionWaveNodes() {
    const totalLength = wavePath.getTotalLength();
    nodeFractions.forEach((fraction, idx) => {
      const node = nodes[idx];
      if (!node) return;
      const pt = wavePath.getPointAtLength(totalLength * fraction);
      node.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
    });
  }

  // Draw the wave smoothly when scrolled into view
  function setupWaveReveal() {
    const totalLength = wavePath.getTotalLength();
    wavePath.style.strokeDasharray = `${totalLength}`;
    wavePath.style.strokeDashoffset = `${totalLength}`;
    wavePath.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1)';

    if (!('IntersectionObserver' in window) || !timelineSection) {
      wavePath.style.strokeDashoffset = '0';
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            wavePath.style.strokeDashoffset = '0';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(timelineSection);
  }

  // Highlight matching wave node when hovering a timeline card
  cards.forEach((card, idx) => {
    const node = nodes[idx];
    if (!node) return;

    card.addEventListener('mouseenter', () => {
      const baseTransform = node.getAttribute('transform') || '';
      node.dataset.baseTransform = baseTransform;
      node.setAttribute('transform', `${baseTransform} scale(1.25)`);
    });

    card.addEventListener('mouseleave', () => {
      if (node.dataset.baseTransform) {
        node.setAttribute('transform', node.dataset.baseTransform);
      }
    });
  });

  positionWaveNodes();
  setupWaveReveal();
})();