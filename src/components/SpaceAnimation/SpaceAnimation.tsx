'use client';

import React, { useEffect, useRef } from 'react';

// Inline CSS styles as a React component
const SpaceAnimationStyles = () => (
  <style jsx>{`
    .space-animation-container {
      position: relative;
      width: 100%;
      height: 100vh;
      background: #141414;
      overflow: hidden;
    }

    .space-animation-container::before {
      position: absolute;
      top: 50%;
      left: 50%;
      z-index: 2;
      display: block;
      width: 150%;
      height: 140%;
      background: radial-gradient(ellipse at 50% 55%, transparent 10%, black 50%);
      transform: translate3d(-50%, -50%, 0);
      content: "";
    }

    .space-animation-container::after {
      position: absolute;
      top: 50%;
      left: 50%;
      z-index: 5;
      display: block;
      width: 100%;
      height: 100%;
      background: radial-gradient(ellipse at 50% 75%, #a900ff 20%, transparent 75%);
      mix-blend-mode: overlay;
      transform: translate3d(-50%, -50%, 0);
      content: "";
    }

    @keyframes aura-glow {
      0% {
        background-position: 0 100%;
      }
      100% {
        background-position: 0 300%;
      }
    }

    .space-aura {
      position: absolute;
      top: -71.5%;
      left: 50%;
      z-index: 3;
      width: 30%;
      height: 140%;
      background: linear-gradient(20deg, #00f8f1, #ffbd1e20 16.5%, #fe848f 33%, #fe848f20 49.5%, #00f8f1 66%, #00f8f160 85.5%, #ffbd1e 100%) 0 100%/100% 200%;
      border-radius: 0 0 100% 100%;
      filter: blur(50px);
      mix-blend-mode: plus-lighter;
      opacity: 0.75;
      transform: translate3d(-50%, 0, 0);
      animation: aura-glow 5s infinite linear;
    }

    .space-overlay {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 10;
      width: 100%;
      height: 100%;
      background: repeating-linear-gradient(transparent, transparent 1px, white 1px, white 2px);
      mix-blend-mode: overlay;
      opacity: 0.5;
    }

    .space-canvas {
      display: block;
      width: 100%;
      height: 100%;
      position: relative;
      z-index: 1;
    }
  `}</style>
);

// Easing utility functions
const easingUtils = {
  linear: (t: number) => t,
  easeInExpo: (t: number) => t === 0 ? 0 : Math.pow(2, 10 * (t - 1)),
  easeOutExpo: (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
  easeInOutExpo: (t: number) => {
    if (t === 0) return 0;
    if (t === 1) return 1;
    if ((t /= 1/2) < 1) return 1/2 * Math.pow(2, 10 * (t - 1));
    return 1/2 * (-Math.pow(2, -10 * --t) + 2);
  }
};

interface Particle {
  x: number;
  sx: number;
  dx: number;
  y: number;
  vy: number;
  p: number;
  r: number;
  c: string;
}

interface Disc {
  x: number;
  y: number;
  w: number;
  h: number;
  p: number;
}

const SpaceAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let discs: Disc[] = [];
    let particles: Particle[] = [];
    let rect: DOMRect;
    let render: { dpi: number; width: number; height: number };
    let startDisc: Disc;
    let endDisc: Disc;
    let clip: { disc: Disc; path: Path2D };
    let particleArea: { sx: number; ex: number; sw: number; ew: number; h: number };
    let linesCanvas: HTMLCanvasElement;

    const setSize = () => {
      rect = container.getBoundingClientRect();
      const dpi = window.devicePixelRatio || 1;

      render = {
        dpi,
        width: rect.width * dpi,
        height: rect.height * dpi
      };

      canvas.width = render.width;
      canvas.height = render.height;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    const setDiscs = () => {
      const { width, height } = rect;
      const centerX = width / 2;
      const centerY = height / 2;

      startDisc = {
        x: centerX,
        y: centerY,
        w: Math.min(width, height) * 0.4,
        h: Math.min(width, height) * 0.4,
        p: 0
      };

      endDisc = {
        x: centerX,
        y: height * 0.15,
        w: 5,
        h: 2,
        p: 1
      };

      clip = {
        disc: { ...startDisc },
        path: new Path2D()
      };

      clip.path.ellipse(
        clip.disc.x,
        clip.disc.y,
        clip.disc.w,
        clip.disc.h,
        0,
        0,
        Math.PI * 2
      );

      discs = [];
      const totalDiscs = 50;

      for (let i = 0; i < totalDiscs; i++) {
        const disc: Disc = {
          x: startDisc.x,
          y: startDisc.y,
          w: startDisc.w,
          h: startDisc.h,
          p: i / totalDiscs
        };

        tweenDisc(disc);
        discs.push(disc);
      }
    };

    const setLines = () => {
      linesCanvas = document.createElement('canvas');
      const linesCtx = linesCanvas.getContext('2d');
      if (!linesCtx) return;

      linesCanvas.width = render.width;
      linesCanvas.height = render.height;

      const { width, height } = rect;
      const lines = 20;

      linesCtx.strokeStyle = '#333';
      linesCtx.lineWidth = 1;

      for (let i = 0; i < lines; i++) {
        const angle = (Math.PI * 2 * i) / lines;
        const startX = width / 2 + Math.cos(angle) * startDisc.w;
        const startY = height / 2 + Math.sin(angle) * startDisc.h;
        const endX = width / 2 + Math.cos(angle) * endDisc.w;
        const endY = endDisc.y + Math.sin(angle) * endDisc.h;

        linesCtx.save();
        linesCtx.clip(clip.path);
        
        linesCtx.beginPath();
        linesCtx.moveTo(startX * render.dpi, startY * render.dpi);
        linesCtx.lineTo(endX * render.dpi, endY * render.dpi);
        linesCtx.stroke();
        
        linesCtx.restore();
      }
    };

    const setParticles = () => {
      const { width, height } = rect;

      particles = [];

      particleArea = {
        sw: clip.disc.w * 0.5,
        ew: clip.disc.w * 2,
        h: height * 0.85,
        sx: 0,
        ex: 0
      };
      particleArea.sx = (width - particleArea.sw) / 2;
      particleArea.ex = (width - particleArea.ew) / 2;

      const totalParticles = 100;

      for (let i = 0; i < totalParticles; i++) {
        const particle = initParticle(true);
        particles.push(particle);
      }
    };

    const initParticle = (start = false): Particle => {
      const sx = particleArea.sx + particleArea.sw * Math.random();
      const ex = particleArea.ex + particleArea.ew * Math.random();
      const dx = ex - sx;
      const y = start ? particleArea.h * Math.random() : particleArea.h;
      const r = 0.5 + Math.random() * 4;
      const vy = 0.5 + Math.random();

      return {
        x: sx,
        sx,
        dx,
        y,
        vy,
        p: 0,
        r,
        c: `rgba(255, 255, 255, ${Math.random()})`
      };
    };

    const tweenValue = (start: number, end: number, p: number, ease = 'linear') => {
      const delta = end - start;
      const easeFn = easingUtils[ease as keyof typeof easingUtils] || easingUtils.linear;
      return start + delta * easeFn(p);
    };

    const tweenDisc = (disc: Disc) => {
      disc.x = tweenValue(startDisc.x, endDisc.x, disc.p);
      disc.y = tweenValue(startDisc.y, endDisc.y, disc.p, 'easeInExpo');
      disc.w = tweenValue(startDisc.w, endDisc.w, disc.p);
      disc.h = tweenValue(startDisc.h, endDisc.h, disc.p);
      return disc;
    };

    const drawDiscs = () => {
      ctx.strokeStyle = '#444';
      ctx.lineWidth = 2;

      // Outer disc
      ctx.beginPath();
      ctx.ellipse(
        startDisc.x,
        startDisc.y,
        startDisc.w,
        startDisc.h,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.closePath();

      // Inner discs
      discs.forEach((disc, i) => {
        if (i % 5 !== 0) return;

        if (disc.w < clip.disc.w - 5) {
          ctx.save();
          ctx.clip(clip.path);
        }

        ctx.beginPath();
        ctx.ellipse(disc.x, disc.y, disc.w, disc.h, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.closePath();

        if (disc.w < clip.disc.w - 5) {
          ctx.restore();
        }
      });
    };

    const drawLines = () => {
      if (linesCanvas) {
        ctx.drawImage(linesCanvas, 0, 0);
      }
    };

    const drawParticles = () => {
      ctx.save();
      ctx.clip(clip.path);

      particles.forEach((particle) => {
        ctx.fillStyle = particle.c;
        ctx.beginPath();
        ctx.rect(particle.x, particle.y, particle.r, particle.r);
        ctx.closePath();
        ctx.fill();
      });

      ctx.restore();
    };

    const moveDiscs = () => {
      discs.forEach((disc) => {
        disc.p = (disc.p + 0.001) % 1;
        tweenDisc(disc);
      });
    };

    const moveParticles = () => {
      particles.forEach((particle) => {
        particle.p = 1 - particle.y / particleArea.h;
        particle.x = particle.sx + particle.dx * particle.p;
        particle.y -= particle.vy;

        if (particle.y < 0) {
          const newParticle = initParticle();
          particle.y = newParticle.y;
        }
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.scale(render.dpi, render.dpi);

      moveDiscs();
      moveParticles();

      drawDiscs();
      drawLines();
      drawParticles();

      ctx.restore();

      animationRef.current = requestAnimationFrame(tick);
    };

    const handleResize = () => {
      setSize();
      setDiscs();
      setLines();
      setParticles();
    };

    // Initialize
    setSize();
    setDiscs();
    setLines();
    setParticles();

    // Start animation
    tick();

    // Event listeners
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <>
      <SpaceAnimationStyles />
      <div ref={containerRef} className="space-animation-container">
        <canvas ref={canvasRef} className="space-canvas" />
        <div className="space-aura"></div>
        <div className="space-overlay"></div>
      </div>
    </>
  );
};

export default SpaceAnimation;
