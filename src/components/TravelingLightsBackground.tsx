import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  length: number;
  speed: number;
  width: number;
  color: string;
  alpha: number;
  angle: number;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  pulsePhase: number;
}

export const TravelingLightsBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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

    // Color palette of deep blue, electric cyan, vibrant light blue
    const colors = [
      '#00d2ff', // bright cyan
      '#38bdf8', // sky blue
      '#60a5fa', // soft blue
      '#2563eb', // royal blue
      '#00f5ff', // neon cyan
    ];

    // Traveling light streams / laser beams
    const streamCount = 35;
    const streams: Particle[] = [];

    for (let i = 0; i < streamCount; i++) {
      streams.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: 80 + Math.random() * 220,
        speed: 2 + Math.random() * 4,
        width: 1.5 + Math.random() * 2.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 0.25 + Math.random() * 0.55,
        angle: (Math.PI / 4) + (Math.random() - 0.5) * 0.2, // diagonal travel (top-left to bottom-right)
      });
    }

    // Floating glowing node points (cyber mesh)
    const nodeCount = 28;
    const nodes: NodePoint[] = [];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: 1.5 + Math.random() * 2.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;

    const render = () => {
      time += 0.02;

      // Clear with subtle trail effect
      ctx.fillStyle = '#040b18';
      ctx.fillRect(0, 0, width, height);

      // Draw faint cyber grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw ambient moving blue radial light orbs in corners and center
      const orb1X = width * 0.2 + Math.sin(time * 0.5) * 80;
      const orb1Y = height * 0.3 + Math.cos(time * 0.4) * 60;
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, width * 0.45);
      grad1.addColorStop(0, 'rgba(0, 210, 255, 0.12)');
      grad1.addColorStop(0.6, 'rgba(37, 99, 235, 0.06)');
      grad1.addColorStop(1, 'transparent');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * 0.8 + Math.cos(time * 0.6) * 100;
      const orb2Y = height * 0.7 + Math.sin(time * 0.5) * 80;
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, width * 0.4);
      grad2.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
      grad2.addColorStop(0.7, 'rgba(14, 116, 144, 0.04)');
      grad2.addColorStop(1, 'transparent');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Connect nodes with light blue threads if close
      ctx.lineWidth = 0.75;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.25;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Update and draw floating nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0) node.x = width;
        if (node.x > width) node.x = 0;
        if (node.y < 0) node.y = height;
        if (node.y > height) node.y = 0;

        node.pulsePhase += 0.03;
        const currentRadius = node.radius + Math.sin(node.pulsePhase) * 1.2;

        ctx.fillStyle = node.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = node.color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, Math.max(0.5, currentRadius), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Update and draw traveling light streaks (light blue & blue speed beams)
      for (let i = 0; i < streams.length; i++) {
        const s = streams[i];

        // Move in angle direction
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;

        // Wrap around bounds
        if (s.x - s.length > width) {
          s.x = -s.length;
          s.y = Math.random() * height;
        }
        if (s.y - s.length > height) {
          s.y = -s.length;
          s.x = Math.random() * width;
        }

        const headX = s.x;
        const headY = s.y;
        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const beamGrad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        beamGrad.addColorStop(0, 'rgba(0, 210, 255, 0)');
        beamGrad.addColorStop(0.7, s.color);
        beamGrad.addColorStop(1, '#ffffff');

        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = s.width;
        ctx.lineCap = 'round';

        ctx.shadowBlur = 8;
        ctx.shadowColor = s.color;

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.stroke();

        // Bright glowing tip
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(headX, headY, s.width * 0.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Subtle overlay gradient vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(3,7,18,0.65)_100%)]" />
    </div>
  );
};
