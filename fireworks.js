// Canvas Fireworks & Confetti Celebration Engine 🎆🎉
(function () {
  const canvas = document.getElementById('fireworks-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId = null;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const COLORS = [
    '#FF6B4A', '#F7B731', '#27AE60', '#2E86DE',
    '#FF9FF3', '#00D2D3', '#FF5252', '#FFD32A', '#A29BFE'
  ];

  function createBurst(x, y, count = 48, power = 7) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const speed = (Math.random() * 0.7 + 0.3) * power;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        gravity: 0.14,
        drag: 0.97,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.012,
        size: Math.random() * 4.5 + 2.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: Math.random() > 0.45 ? 'circle' : 'rect',
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25
      });
    }
    startLoop();
  }

  function startLoop() {
    if (animId) return;
    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.rotation += p.rotSpeed;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size, -p.size * 0.6, p.size * 2, p.size * 1.2);
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        animId = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        animId = null;
      }
    }
    animId = requestAnimationFrame(frame);
  }

  // Mini burst for answering a question right
  window.fireMiniConfetti = function () {
    const x = window.innerWidth * (0.3 + Math.random() * 0.4);
    const y = window.innerHeight * (0.28 + Math.random() * 0.25);
    createBurst(x, y, 36, 6.5);
  };

  // Grand fireworks show for clearing a level or pressing 🎆
  window.fireGrandFireworks = function () {
    const bursts = 6;
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => {
        const x = window.innerWidth * (0.15 + Math.random() * 0.7);
        const y = window.innerHeight * (0.15 + Math.random() * 0.4);
        createBurst(x, y, 65, 9);
      }, i * 240);
    }
  };
})();
