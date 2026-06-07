import React, { useEffect, useRef } from 'react';

export default function AudioWaveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // EQ bars configuration
    const BAR_COUNT = 48;
    const bars = Array.from({ length: BAR_COUNT }, (_, i) => ({
      freq: 0.3 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
      amp: 0.3 + Math.random() * 0.7,
      x: (i / (BAR_COUNT - 1)),
    }));

    // Floating particles
    const PARTICLE_COUNT = 30;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 1 + Math.random() * 2,
      speed: 0.0002 + Math.random() * 0.0004,
      opacity: 0.1 + Math.random() * 0.3,
      drift: (Math.random() - 0.5) * 0.0002,
    }));

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      time += 0.008;

      // --- Waveform line (center) ---
      ctx.beginPath();
      ctx.strokeStyle = 'hsla(20, 100%, 50%, 0.12)';
      ctx.lineWidth = 1.5;
      for (let x = 0; x <= W; x += 2) {
        const t = x / W;
        const y = H * 0.5
          + Math.sin(t * 8 + time) * H * 0.04
          + Math.sin(t * 14 + time * 1.3) * H * 0.02
          + Math.sin(t * 3 + time * 0.7) * H * 0.06;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Second subtle wave
      ctx.beginPath();
      ctx.strokeStyle = 'hsla(207, 27%, 40%, 0.1)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= W; x += 2) {
        const t = x / W;
        const y = H * 0.5
          + Math.sin(t * 5 - time * 0.9) * H * 0.05
          + Math.sin(t * 11 + time * 1.1) * H * 0.025;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // --- EQ bars at bottom ---
      const barAreaH = H * 0.22;
      const barW = (W / BAR_COUNT) * 0.55;
      bars.forEach((bar, i) => {
        const barHeight = barAreaH * bar.amp
          * (0.4 + 0.6 * Math.abs(Math.sin(time * bar.freq + bar.phase)));
        const x = bar.x * W;
        const y = H - barHeight;

        const grad = ctx.createLinearGradient(x, y, x, H);
        grad.addColorStop(0, 'hsla(20, 100%, 50%, 0.25)');
        grad.addColorStop(1, 'hsla(20, 100%, 50%, 0.04)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x - barW / 2, y, barW, barHeight, 2);
        ctx.fill();
      });

      // Mirror EQ bars at top (inverted, dimmer)
      bars.forEach((bar, i) => {
        const barHeight = H * 0.1 * bar.amp
          * (0.3 + 0.7 * Math.abs(Math.sin(time * bar.freq * 0.8 + bar.phase + 1)));
        const x = bar.x * W;

        const grad = ctx.createLinearGradient(x, 0, x, barHeight);
        grad.addColorStop(0, 'hsla(207, 27%, 40%, 0.1)');
        grad.addColorStop(1, 'hsla(207, 27%, 40%, 0.02)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x - (barW * 0.4) / 2, 0, barW * 0.4, barHeight, 2);
        ctx.fill();
      });

      // --- Floating particles ---
      particles.forEach((p) => {
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
        if (p.x < -0.05 || p.x > 1.05) p.x = Math.random();

        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(20, 100%, 60%, ${p.opacity * (0.5 + 0.5 * Math.sin(time + p.phase || 0))})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.85 }}
    />
  );
}