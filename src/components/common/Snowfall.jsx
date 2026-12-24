import { useEffect, useRef } from 'react';
import { useApp } from '../../hooks/useApp';

export function Snowfall() {
  const canvasRef = useRef(null);
  const { theme } = useApp();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const hoverRadius = 64;
    const flakeCount = width < 640 ? 35 : width < 1024 ? 55 : 75;
    const burstParticles = [];

    const flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.4 + 1.2,
      speedY: Math.random() * 0.85 + 0.45,
      speedX: (Math.random() - 0.5) * 0.45,
      opacity: Math.random() * 0.45 + 0.3,
    }));

    const spawnBurst = (x, y, baseVx, baseVy) => {
      if (burstParticles.length > 180) return;
      for (let i = 0; i < 2; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2.2 + 0.7;
        burstParticles.push({
          x,
          y,
          vx: Math.cos(angle) * speed + baseVx * 0.25,
          vy: Math.sin(angle) * speed - 0.5 + baseVy * 0.2,
          r: Math.random() * 1.9 + 0.9,
          life: 1,
          decay: Math.random() * 0.03 + 0.025,
        });
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (clientX, clientY) => {
      if (mouse.active) {
        mouse.vx = clientX - mouse.x;
        mouse.vy = clientY - mouse.y;
      }
      mouse.x = clientX;
      mouse.y = clientY;
      mouse.active = true;
    };

    const onMouseMove = (e) => handlePointerMove(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches?.[0]) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, hoverRadius, 0, Math.PI * 2);
        ctx.strokeStyle =
          theme === 'dark'
            ? 'rgba(147, 197, 253, 0.18)'
            : 'rgba(37, 99, 235, 0.14)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.y * 0.01) * 0.25;

        if (mouse.active) {
          const dx = f.x - mouse.x;
          const dy = f.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < hoverRadius && dist > 0.1) {
            const push = (1 - dist / hoverRadius) * 4.5;
            f.x += (dx / dist) * push + mouse.vx * 0.12;
            f.y += (dy / dist) * push;
            if (Math.random() < 0.25) {
              spawnBurst(f.x, f.y, mouse.vx, mouse.vy);
            }
          }
        }

        if (f.y > height + 5) {
          f.y = -5;
          f.x = Math.random() * width;
        }
        if (f.x > width + 5) f.x = -5;
        else if (f.x < -5) f.x = width + 5;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle =
          theme === 'dark'
            ? `rgba(255, 255, 255, ${f.opacity})`
            : `rgba(147, 197, 253, ${Math.min(f.opacity + 0.15, 0.75)})`;
        ctx.fill();
      }

      for (let i = burstParticles.length - 1; i >= 0; i -= 1) {
        const b = burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.05;
        b.life -= b.decay;

        if (b.life <= 0) {
          burstParticles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
        ctx.fillStyle =
          theme === 'dark'
            ? `rgba(219, 234, 254, ${b.life * 0.9})`
            : `rgba(37, 99, 235, ${b.life * 0.55})`;
        ctx.fill();
      }

      mouse.vx *= 0.8;
      mouse.vy *= 0.8;

      animationId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
