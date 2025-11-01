import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Play, Pause, RotateCcw } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";

export default function PendulumSimulation() {
  const [, navigate] = useLocation();
  const [isRunning, setIsRunning] = useState(false);
  const [angle, setAngle] = useState(Math.PI / 4); // 45 degrees
  const [velocity, setVelocity] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  const gravity = 9.81;
  const length = 200;
  const damping = 0.995;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = Math.min(window.innerWidth - 40, 600);
    canvas.width = size;
    canvas.height = size;

    const centerX = size / 2;
    const centerY = size / 4;

    const draw = () => {
      // Clear canvas
      ctx.clearRect(0, 0, size, size);

      // Calculate pendulum position
      const bobX = centerX + length * Math.sin(angle);
      const bobY = centerY + length * Math.cos(angle);

      // Draw pivot point
      ctx.fillStyle = '#D4AF37';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
      ctx.fill();

      // Draw rod
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();

      // Draw bob
      ctx.fillStyle = '#D4AF37';
      ctx.shadowColor = '#D4AF37';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(bobX, bobY, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw trail
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.1)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, length, 0, Math.PI * 2);
      ctx.stroke();

      // Update physics if running
      if (isRunning) {
        const acceleration = (-gravity / length) * Math.sin(angle);
        setVelocity((v) => v + acceleration * 0.016); // Assuming 60fps
        setAngle((a) => {
          const newAngle = a + velocity * 0.016;
          setVelocity((v) => v * damping); // Apply damping
          return newAngle;
        });
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [angle, velocity, isRunning]);

  const handleReset = () => {
    setIsRunning(false);
    setAngle(Math.PI / 4);
    setVelocity(0);
  };

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <div className="container max-w-5xl">
        <div className="flex items-center justify-between mb-8">
            <Button variant="outline" onClick={() => navigate("/tools")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Tools
          </Button>
        </div>

        <div className="text-center mb-12">
          <div className="h-16 w-16 mx-auto mb-4 text-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="18" r="3" />
              <line x1="12" y1="3" x2="12" y2="15" />
              <circle cx="12" cy="3" r="1" fill="currentColor" />
            </svg>
          </div>
          <h1 className="mb-4">3D Pendulum Simulation</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Watch the pendulum swing between order and chaos, a metaphor for consciousness itself.
          </p>
        </div>

        <Card className="glass-card mb-8">
          <CardHeader>
            <CardTitle className="text-center">The Quantum Pendulum</CardTitle>
            <CardDescription className="text-center">
              Oscillating between possibility and actuality
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-center">
              <canvas
                ref={canvasRef}
                className="border border-primary/30 rounded-lg bg-black/20"
              />
            </div>

            <div className="flex justify-center gap-4">
              {!isRunning ? (
                <Button onClick={() => setIsRunning(true)} size="lg">
                  <Play className="mr-2 h-5 w-5" /> Start
                </Button>
              ) : (
                <Button onClick={() => setIsRunning(false)} size="lg" variant="outline">
                  <Pause className="mr-2 h-5 w-5" /> Pause
                </Button>
              )}
              <Button onClick={handleReset} size="lg" variant="outline">
                <RotateCcw className="mr-2 h-5 w-5" /> Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>The Pendulum as Metaphor</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground/80">
                The pendulum has fascinated philosophers and scientists for centuries. It represents the eternal 
                dance between opposing forces: left and right, past and future, conscious and unconscious.
              </p>
              <p className="text-foreground/80">
                In quantum mechanics, particles exist in superposition—like a pendulum frozen at all points 
                simultaneously—until observation collapses them into a definite state.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Consciousness & Oscillation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground/80">
                Jung observed that consciousness oscillates between different states and archetypes. We swing 
                between persona and shadow, thinking and feeling, order and chaos.
              </p>
              <p className="text-foreground/80">
                The goal isn't to stop the pendulum but to find the center point—the still point of awareness 
                from which all movement arises and to which it returns.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
