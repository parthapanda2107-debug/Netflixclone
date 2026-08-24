'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  sway: number;
  swaySpeed: number;
  angle: number;
  angularSpeed: number;
  flip: number;
  flipSpeed: number;
  opacity: number;
  color: string;
  type: 'blossom' | 'snowflake';
}

const PETAL_COLORS = [
  'rgba(255, 183, 197, ', // Classic Sakura pink
  'rgba(255, 192, 203, ', // Light pink
  'rgba(255, 154, 180, ', // Deep blossom pink
  'rgba(254, 215, 226, ', // Soft white-pink
  'rgba(251, 113, 133, ', // Rose accent
];

export default function CherryBlossomEffect({ particleCount = 70 }: { particleCount?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Initialize Particles (Combination of Cherry Blossoms & Snowflakes)
    const count = window.innerWidth < 768 ? Math.min(35, particleCount) : particleCount;
    const particles: Particle[] = Array.from({ length: count }, () => createParticle(width, height, true));

    function createParticle(w: number, h: number, initial = false): Particle {
      const isSnowflake = Math.random() > 0.45;
      const colorBase = isSnowflake
        ? 'rgba(240, 248, 255, '
        : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
      const opacity = isSnowflake ? Math.random() * 0.6 + 0.3 : Math.random() * 0.45 + 0.4;

      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -20 - Math.random() * 50,
        size: isSnowflake ? Math.random() * 3 + 1.5 : Math.random() * 8 + 8,
        speedY: isSnowflake ? Math.random() * 1.0 + 0.6 : Math.random() * 1.3 + 0.8,
        speedX: (Math.random() - 0.5) * 0.6,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.02 + 0.01,
        angle: Math.random() * Math.PI * 2,
        angularSpeed: (Math.random() - 0.5) * 0.03,
        flip: Math.random() * Math.PI,
        flipSpeed: Math.random() * 0.03 + 0.01,
        opacity,
        color: `${colorBase}${opacity})`,
        type: isSnowflake ? 'snowflake' : 'blossom',
      };
    }

    function drawParticle(p: Particle) {
      if (!ctx) return;
      ctx.save();
      ctx.translate(p.x, p.y);

      if (p.type === 'snowflake') {
        // Soft glowing snowflake orb / crystal
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
        ctx.shadowBlur = 6;
        ctx.fill();
      } else {
        // Cherry blossom petal
        ctx.rotate(p.angle);
        ctx.scale(Math.cos(p.flip), 1);

        ctx.beginPath();
        const r = p.size;
        ctx.moveTo(0, -r);
        ctx.bezierCurveTo(r * 0.8, -r * 0.8, r * 1.2, r * 0.3, 0, r);
        ctx.bezierCurveTo(-r * 1.2, r * 0.3, -r * 0.8, -r * 0.8, 0, -r);

        ctx.fillStyle = p.color;
        ctx.shadowColor = 'rgba(255, 183, 197, 0.5)';
        ctx.shadowBlur = 5;
        ctx.fill();
      }

      ctx.restore();
    }

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.sway += p.swaySpeed;
        p.angle += p.angularSpeed;
        p.flip += p.flipSpeed;

        p.y += p.speedY;
        p.x += Math.sin(p.sway) * (p.type === 'snowflake' ? 0.8 : 1.2) + p.speedX + 0.25;

        drawParticle(p);

        // Reset when fallen below screen
        if (p.y > height + 30) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 30) {
          p.x = -20;
        } else if (p.x < -30) {
          p.x = width + 20;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleCount]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30 w-full h-full"
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    />
  );
}
