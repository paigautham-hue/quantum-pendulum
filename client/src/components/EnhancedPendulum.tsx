import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

export default function EnhancedPendulum() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const animationRef = useRef<number | undefined>(undefined);
  const angleRef = useRef(Math.PI / 3); // Start at 60 degrees
  const velocityRef = useRef(0);
  const particlesRef = useRef<Particle[]>([]);
  const trailRef = useRef<Array<{ x: number; y: number; alpha: number }>>([]);

  useEffect(() => {
    const updateDimensions = () => {
      const width = Math.min(window.innerWidth, 800);
      const height = Math.min(window.innerHeight * 0.7, 600);
      setDimensions({ width, height });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    const centerX = dimensions.width / 2;
    const centerY = 80;
    const length = Math.min(dimensions.width, dimensions.height) * 0.4;
    const gravity = 0.5;
    const damping = 0.998;

    // Create particles
    const createParticle = (x: number, y: number) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2 + 1;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        maxLife: Math.random() * 30 + 30,
        size: Math.random() * 3 + 1,
      });
    };

    const animate = () => {
      // Clear with fade effect for trails
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);

      // Update physics
      const acceleration = (-gravity / length) * Math.sin(angleRef.current);
      velocityRef.current += acceleration;
      velocityRef.current *= damping;
      angleRef.current += velocityRef.current;

      // Calculate bob position
      const bobX = centerX + length * Math.sin(angleRef.current);
      const bobY = centerY + length * Math.cos(angleRef.current);
      
      // Validate bob position is finite
      if (!isFinite(bobX) || !isFinite(bobY)) {
        angleRef.current = Math.PI / 3; // Reset to default
        velocityRef.current = 0;
        return;
      }

      // Add to trail
      trailRef.current.push({ x: bobX, y: bobY, alpha: 1 });
      if (trailRef.current.length > 30) {
        trailRef.current.shift();
      }

      // Draw glowing trail
      trailRef.current.forEach((point, i) => {
        // Validate point coordinates are finite
        if (!isFinite(point.x) || !isFinite(point.y)) return;
        
        const alpha = (i / trailRef.current.length) * 0.5;
        const size = (i / trailRef.current.length) * 8 + 2;
        
        // Ensure size is finite and positive
        if (!isFinite(size) || size <= 0) return;
        
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, size);
        gradient.addColorStop(0, `rgba(212, 175, 55, ${alpha})`);
        gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = gradient;
        ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw energy waves from pivot
      const time = Date.now() * 0.001;
      for (let i = 0; i < 3; i++) {
        const waveRadius = ((time * 50 + i * 30) % 150);
        const waveAlpha = 1 - (waveRadius / 150);
        
        ctx.beginPath();
        ctx.strokeStyle = `rgba(212, 175, 55, ${waveAlpha * 0.3})`;
        ctx.lineWidth = 2;
        ctx.arc(centerX, centerY, waveRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw pivot point with glow
      ctx.beginPath();
      const pivotGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 20);
      pivotGradient.addColorStop(0, 'rgba(212, 175, 55, 1)');
      pivotGradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.5)');
      pivotGradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = pivotGradient;
      ctx.arc(centerX, centerY, 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.fillStyle = '#D4AF37';
      ctx.arc(centerX, centerY, 6, 0, Math.PI * 2);
      ctx.fill();

      // Draw rod with glow
      ctx.save();
      ctx.shadowColor = '#D4AF37';
      ctx.shadowBlur = 15;
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();
      ctx.restore();

      // Draw bob with intense glow
      ctx.save();
      ctx.shadowColor = '#D4AF37';
      ctx.shadowBlur = 40;
      
      // Outer glow
      ctx.beginPath();
      const bobGradient = ctx.createRadialGradient(bobX, bobY, 0, bobX, bobY, 30);
      bobGradient.addColorStop(0, 'rgba(212, 175, 55, 1)');
      bobGradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.6)');
      bobGradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = bobGradient;
      ctx.arc(bobX, bobY, 30, 0, Math.PI * 2);
      ctx.fill();

      // Inner bob
      ctx.beginPath();
      ctx.fillStyle = '#D4AF37';
      ctx.arc(bobX, bobY, 16, 0, Math.PI * 2);
      ctx.fill();
      
      // Highlight
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255, 255, 200, 0.8)';
      ctx.arc(bobX - 4, bobY - 4, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Create particles occasionally
      if (Math.random() < 0.3) {
        createParticle(bobX, bobY);
      }

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1; // Gravity
        p.life++;

        const alpha = 1 - (p.life / p.maxLife);
        if (alpha <= 0) return false;

        ctx.beginPath();
        const particleGradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        particleGradient.addColorStop(0, `rgba(212, 175, 55, ${alpha})`);
        particleGradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = particleGradient;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      // Draw arc path
      ctx.save();
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(centerX, centerY, length, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [dimensions]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <canvas
        ref={canvasRef}
        className="max-w-full"
        style={{ filter: 'contrast(1.1) brightness(1.1)' }}
      />
    </div>
  );
}
