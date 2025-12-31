import React, { useEffect, useRef } from 'react';

export const TechBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let frame = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);

    // Grid parameters
    const gridSize = 40;
    const speed = 1;

    const draw = () => {
      ctx.fillStyle = '#022c22'; // Background color (agro-black)
      ctx.fillRect(0, 0, width, height);

      ctx.lineWidth = 1;
      
      // Perspective transformation
      const horizonY = height * 0.4;
      const bottomY = height;
      
      // Moving vertical lines
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.1)'; // Primary color low opacity
      const offsetX = (frame * speed) % gridSize;
      
      // Draw Grid
      ctx.beginPath();
      
      // Vertical lines (converging to center)
      for (let x = 0; x <= width; x += gridSize * 2) {
        const xPos = x;
        // Simple lines for now, could be perspective
        ctx.moveTo(xPos, 0);
        ctx.lineTo(xPos, height);
      }

      // Horizontal lines (moving down)
      const offsetY = (frame * speed) % gridSize;
      for (let y = 0; y <= height; y += gridSize) {
        const yPos = y + offsetY;
        ctx.moveTo(0, yPos);
        ctx.lineTo(width, yPos);
      }
      ctx.stroke();

      // Scanning line effect
      const scanY = (frame * 2) % height;
      const gradient = ctx.createLinearGradient(0, scanY, 0, scanY + 100);
      gradient.addColorStop(0, 'rgba(16, 185, 129, 0)');
      gradient.addColorStop(0.5, 'rgba(16, 185, 129, 0.5)');
      gradient.addColorStop(1, 'rgba(16, 185, 129, 0)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, scanY, width, 100);

      frame++;
      requestAnimationFrame(draw);
    };

    const animId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};