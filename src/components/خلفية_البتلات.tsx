import { useEffect, useRef } from 'react';

export default function PetalsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const PETAL_COUNT = 28;
    const petalColors = ['#842435', '#511d29', '#B06B6B', '#EDE8D0', '#A68B52'];

    interface Petal {
      x: number;
      y: number;
      size: number;
      speed: number;
      drift: number;
      rot: number;
      rotSpeed: number;
      color: string;
      opacity: number;
      sway: number;
      swaySpeed: number;
    }

    const createPetal = (startY?: number): Petal => ({
      x: Math.random() * canvas.width,
      y: startY !== undefined ? startY : -20,
      size: Math.random() * 9 + 5,
      speed: Math.random() * 0.7 + 0.3,
      drift: (Math.random() - 0.5) * 0.6,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.04,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
      opacity: Math.random() * 0.5 + 0.2,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.015 + 0.005,
    });

    const petals: Petal[] = [];
    for (let i = 0; i < PETAL_COUNT; i++) {
      petals.push(createPetal(i * (window.innerHeight / PETAL_COUNT)));
    }

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.8, p.size, p.size * 0.3, 0, p.size);
      ctx.bezierCurveTo(-p.size, p.size * 0.3, -p.size * 0.8, -p.size * 0.8, 0, -p.size);
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach((p) => {
        p.y += p.speed;
        p.x += p.drift + Math.sin(p.sway) * 0.4;
        p.rot += p.rotSpeed;
        p.sway += p.swaySpeed;

        if (p.y > canvas.height + 20) {
          const np = createPetal(-20);
          Object.assign(p, np);
        }
        drawPetal(p);
      });
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="petals"
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
    />
  );
}
