import React, { useEffect, useRef } from 'react';

export const StarBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Star[] = [];

    class Star {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      twinkleSpeed: number;
      twinklePhase: number;
      phase: number;
      flareTimer: number;
      color: string;

      constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = 0.5 + Math.random() * 2.5;
        this.speedX = (Math.random() - 0.5) * 0.08;
        this.speedY = (Math.random() - 0.5) * 0.08;
        this.opacity = 0.5;
        this.twinklePhase = Math.random() * Math.PI * 2;
        this.phase = Math.random() * Math.PI * 2;
        this.twinkleSpeed = 0.02 + Math.random() * 0.06;
        this.flareTimer = 0;

        // Shades of gold and white for stars
        const colors = ['#ffffff', '#ffe3ac', '#fef3c7', '#fbbf24', '#ffffff'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update(width: number, height: number, isMobile: boolean) {
        this.x += this.speedX;
        this.y += this.speedY;

        // Reduce brightness on mobile for better readability
        const opacityRange = isMobile ? 0.12 : 0.75;
        const minOpacity = isMobile ? 0.02 : 0.25;
        const flareMax = isMobile ? 0.15 : 0.95;

        // Phase-based twinkle for smoother, more noticeable variation
        this.twinklePhase += this.twinkleSpeed;
        this.opacity = minOpacity + opacityRange * Math.abs(Math.sin(this.twinklePhase + this.phase));

        // Occasional quick flare to draw attention
        if (this.flareTimer > 0) {
          this.flareTimer -= 1;
          this.opacity = Math.max(this.opacity, flareMax);
        } else if (Math.random() < 0.0006) {
          this.flareTimer = 18; // frames of bright flare
        }

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.shadowBlur = this.size * 6;
        context.shadowColor = this.color;
        context.fillStyle = this.color;
        context.globalAlpha = Math.max(0, Math.min(1, this.opacity));
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = Array.from({ length: 600 }, () => new Star(canvas.width, canvas.height));
    };

    const isMobile = window.innerWidth < 768;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach(star => {
        star.update(canvas.width, canvas.height, isMobile);
        star.draw(ctx);
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="star-canvas"
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};
