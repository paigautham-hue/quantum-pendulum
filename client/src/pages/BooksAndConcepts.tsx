import PortfolioLink from "@/components/PortfolioLink";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Book, Atom, Waves, Circle, Infinity, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";

export default function BooksAndConcepts() {
  const { user } = useAuth();
  const [selectedBook, setSelectedBook] = useState<"tao" | "pendulum" | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PortfolioLink />
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Home
              </Button>
            </Link>
            <h1 className="text-2xl font-serif font-bold text-primary">Books & Concepts</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-5xl md:text-6xl font-serif font-bold">
              Bridging <span className="text-primary">Science</span> and{" "}
              <span className="text-primary">Mysticism</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore the profound insights from two revolutionary books that reveal the deep connections
              between modern physics and ancient wisdom traditions.
            </p>
          </div>
        </div>
      </section>

      {/* Book Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* The Tao of Physics */}
            <Card className="p-8 bg-card/50 backdrop-blur border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Atom className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-serif font-bold mb-2">The Tao of Physics</h3>
                    <p className="text-sm text-muted-foreground">by Fritjof Capra, 1975</p>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  An exploration of the parallels between modern physics and Eastern mysticism, revealing how
                  quantum mechanics, relativity, and particle physics describe the same reality that mystics
                  have experienced for millennia.
                </p>

                <div className="space-y-3">
                  <h4 className="font-semibold text-sm uppercase tracking-wide text-primary">Key Concepts</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Bootstrap Theory: All particles are equally fundamental</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                      <span>The Cosmic Dance: Matter as rhythmic energy patterns</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Form is Emptiness: Particles emerge from the quantum vacuum</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Dynamic Universe: All matter in perpetual motion</span>
                    </li>
                  </ul>
                </div>

                <Button
                  onClick={() => setSelectedBook("tao")}
                  className="w-full"
                  variant={selectedBook === "tao" ? "default" : "outline"}
                >
                  Explore Visualizations
                </Button>
              </div>
            </Card>

            {/* Stalking the Wild Pendulum */}
            <Card className="p-8 bg-card/50 backdrop-blur border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Waves className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-serif font-bold mb-2">Stalking the Wild Pendulum</h3>
                    <p className="text-sm text-muted-foreground">by Itzhak Bentov, 1977</p>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  On the Mechanics of Consciousness—a revolutionary exploration of how consciousness operates
                  through vibration, revealing the universe as a cosmic egg and reality as a holographic
                  interference pattern.
                </p>

                <div className="space-y-3">
                  <h4 className="font-semibold text-sm uppercase tracking-wide text-primary">Key Concepts</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Cosmic Egg: Universe as torus with continuous creation cycle</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Holographic Universe: Each part contains the whole</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Matter is 99.9999% void filled with oscillating fields</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Consciousness permeates all existence, from atoms to galaxies</span>
                    </li>
                  </ul>
                </div>

                <Button
                  onClick={() => setSelectedBook("pendulum")}
                  className="w-full"
                  variant={selectedBook === "pendulum" ? "default" : "outline"}
                >
                  Explore Visualizations
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Visualizations */}
      {selectedBook && (
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            {selectedBook === "tao" && <TaoVisualizations />}
            {selectedBook === "pendulum" && <PendulumVisualizations />}
          </div>
        </section>
      )}

      {/* Synthesis Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <Infinity className="w-12 h-12 mx-auto text-primary" />
              <h2 className="text-4xl font-serif font-bold">The Unified Vision</h2>
              <p className="text-xl text-muted-foreground">
                How These Works Complement Each Other
              </p>
            </div>

            <Card className="p-8 bg-card/50 backdrop-blur border-primary/20">
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">Capra's "The Tao of Physics"</strong> demonstrates that
                  when physicists probe deeply into matter, they find not solid building blocks but dynamic
                  patterns of energy, interconnected webs of relationships, and a fundamental unity that
                  mystics have described for millennia.
                </p>
                <p>
                  <strong className="text-foreground">Bentov's "Stalking the Wild Pendulum"</strong> takes this
                  further by providing a mechanical model of how consciousness itself operates—through
                  vibration, resonance, and holographic principles. He shows that consciousness is not an
                  emergent property but a fundamental attribute of the universe.
                </p>
                <p>
                  Together, these works reveal that <strong className="text-primary">reality is far stranger,
                  more beautiful, and more interconnected</strong> than classical physics imagined—and
                  remarkably similar to what contemplatives discovered through direct experience.
                </p>
                <p>
                  Both authors validate ancient wisdom through modern scientific discovery, offering a holistic
                  worldview desperately needed in our fragmented modern world. They demonstrate that{" "}
                  <strong className="text-primary">science and spirituality are not opposites but complementary
                  ways of understanding the same profound truth</strong>: we are all interconnected nodes in a
                  vast, conscious, pulsating universe.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

// Tao of Physics Visualizations Component
function TaoVisualizations() {
  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4 mb-12">
        <h3 className="text-3xl font-serif font-bold">The Tao of Physics: Interactive Concepts</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore Capra's revolutionary insights through interactive visualizations
        </p>
      </div>

      {/* Bootstrap Theory / Indra's Net */}
      <Card className="p-8 bg-card/50 backdrop-blur border-primary/20">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            <h4 className="text-2xl font-serif font-bold">Bootstrap Theory: Indra's Net</h4>
          </div>
          <p className="text-muted-foreground">
            In bootstrap theory, no particle is more fundamental than another. Each particle helps generate
            other particles, which in turn generate it. This mirrors the Buddhist concept of Indra's Net—an
            infinite web where each jewel reflects all others.
          </p>
          <BootstrapVisualization />
        </div>
      </Card>

      {/* Particle Dance */}
      <Card className="p-8 bg-card/50 backdrop-blur border-primary/20">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Waves className="w-6 h-6 text-primary" />
            <h4 className="text-2xl font-serif font-bold">The Cosmic Dance of Shiva</h4>
          </div>
          <p className="text-muted-foreground">
            All particles engage in a continuous dance of creation and destruction. They emit and reabsorb
            virtual particles in an eternal rhythm—Shiva's cosmic dance made manifest at the quantum level.
          </p>
          <ParticleDanceVisualization />
        </div>
      </Card>

      {/* Void and Form */}
      <Card className="p-8 bg-card/50 backdrop-blur border-primary/20">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Circle className="w-6 h-6 text-primary" />
            <h4 className="text-2xl font-serif font-bold">Form is Emptiness, Emptiness is Form</h4>
          </div>
          <p className="text-muted-foreground">
            The quantum vacuum is not empty nothingness but contains unlimited potential for all particle
            forms. Particles spontaneously emerge from and return to the void—the Buddhist teaching made
            physical.
          </p>
          <VoidFormVisualization />
        </div>
      </Card>
    </div>
  );
}

// Stalking the Wild Pendulum Visualizations Component
function PendulumVisualizations() {
  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4 mb-12">
        <h3 className="text-3xl font-serif font-bold">Stalking the Wild Pendulum: Interactive Concepts</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Experience Bentov's revolutionary model of consciousness and the universe
        </p>
      </div>

      {/* Cosmic Egg / Torus Universe */}
      <Card className="p-8 bg-card/50 backdrop-blur border-primary/20">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Infinity className="w-6 h-6 text-primary" />
            <h4 className="text-2xl font-serif font-bold">The Cosmic Egg: Torus Universe</h4>
          </div>
          <p className="text-muted-foreground">
            The universe has the shape of a torus (hollow doughnut). Matter emerges from a white hole,
            flows along the surface, and returns through a black hole in a continuous cycle of creation
            and destruction. We are made of atoms from the most distant galaxies.
          </p>
          <CosmicEggVisualization />
        </div>
      </Card>

      {/* Holographic Universe */}
      <Card className="p-8 bg-card/50 backdrop-blur border-primary/20">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            <h4 className="text-2xl font-serif font-bold">The Holographic Universe</h4>
          </div>
          <p className="text-muted-foreground">
            The universe is a hologram where each part contains information about the whole. As galaxies
            move, they radiate information waves that interweave into an interference pattern—the Universal
            Mind. By accessing heightened awareness, we can tap into this universal knowledge.
          </p>
          <HolographicVisualization />
        </div>
      </Card>

      {/* Vibratory Reality */}
      <Card className="p-8 bg-card/50 backdrop-blur border-primary/20">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Waves className="w-6 h-6 text-primary" />
            <h4 className="text-2xl font-serif font-bold">Vibratory Reality: 99.9999% Empty Space</h4>
          </div>
          <p className="text-muted-foreground">
            Matter is mostly void. What appears solid is actually 99.9999% empty space filled with
            oscillating fields. Our physical reality is a dance of energy creating the illusion of solidity.
          </p>
          <VibratoryRealityVisualization />
        </div>
      </Card>

      {/* Consciousness Hierarchy */}
      <Card className="p-8 bg-card/50 backdrop-blur border-primary/20">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Atom className="w-6 h-6 text-primary" />
            <h4 className="text-2xl font-serif font-bold">Hierarchy of Consciousness</h4>
          </div>
          <p className="text-muted-foreground">
            Consciousness is fundamental—not emergent. It exists in varying degrees throughout all matter,
            from atoms to galaxies. All forms of consciousness are interconnected through the underlying
            fabric of the universe.
          </p>
          <ConsciousnessHierarchyVisualization />
        </div>
      </Card>
    </div>
  );
}

// Individual Visualization Components

function BootstrapVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.35;

    // Create network of interconnected particles
    const particles: Array<{ angle: number; radius: number; connections: number[] }> = [];
    const particleCount = 12;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        angle: (i / particleCount) * Math.PI * 2,
        radius: radius,
        connections: [(i + 1) % particleCount, (i + 2) % particleCount, (i + 5) % particleCount],
      });
    }

    let time = 0;

    function animate() {
      if (!ctx || !canvas) return;

      ctx.fillStyle = "rgba(10, 10, 15, 0.1)";
      ctx.fillRect(0, 0, width, height);

      time += 0.01;

      // Draw connections
      particles.forEach((particle, i) => {
        const x1 = centerX + Math.cos(particle.angle + time * 0.5) * particle.radius;
        const y1 = centerY + Math.sin(particle.angle + time * 0.5) * particle.radius;

        particle.connections.forEach((connIdx) => {
          const conn = particles[connIdx];
          const x2 = centerX + Math.cos(conn.angle + time * 0.5) * conn.radius;
          const y2 = centerY + Math.sin(conn.angle + time * 0.5) * conn.radius;

          const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
          gradient.addColorStop(0, "rgba(212, 175, 55, 0.3)");
          gradient.addColorStop(0.5, "rgba(212, 175, 55, 0.1)");
          gradient.addColorStop(1, "rgba(212, 175, 55, 0.3)");

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        });
      });

      // Draw particles
      particles.forEach((particle) => {
        const x = centerX + Math.cos(particle.angle + time * 0.5) * particle.radius;
        const y = centerY + Math.sin(particle.angle + time * 0.5) * particle.radius;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 8);
        gradient.addColorStop(0, "rgba(212, 175, 55, 1)");
        gradient.addColorStop(0.5, "rgba(212, 175, 55, 0.6)");
        gradient.addColorStop(1, "rgba(212, 175, 55, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <div className="relative w-full aspect-video bg-black/20 rounded-lg overflow-hidden">
      <canvas ref={canvasRef} width={800} height={450} className="w-full h-full" />
      <div className="absolute bottom-4 left-4 right-4 text-center text-sm text-muted-foreground">
        Each particle generates and is generated by all others—cosmic democracy
      </div>
    </div>
  );
}

function ParticleDanceVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
    }> = [];

    let time = 0;

    function createParticle(x: number, y: number) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2 + 1;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: Math.random() * 60 + 40,
      });
    }

    function animate() {
      if (!ctx || !canvas) return;

      ctx.fillStyle = "rgba(10, 10, 15, 0.1)";
      ctx.fillRect(0, 0, width, height);

      time += 0.02;

      // Create new particles at center
      if (Math.random() < 0.3) {
        createParticle(width / 2, height / 2);
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        // Remove dead particles
        if (p.life > p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = 1 - p.life / p.maxLife;
        const size = 3 + Math.sin(time + i) * 2;

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size * 2);
        gradient.addColorStop(0, `rgba(212, 175, 55, ${alpha})`);
        gradient.addColorStop(1, `rgba(212, 175, 55, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw central source
      const pulseSize = 15 + Math.sin(time * 2) * 5;
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        0,
        width / 2,
        height / 2,
        pulseSize
      );
      gradient.addColorStop(0, "rgba(212, 175, 55, 1)");
      gradient.addColorStop(0.5, "rgba(212, 175, 55, 0.5)");
      gradient.addColorStop(1, "rgba(212, 175, 55, 0)");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, pulseSize, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <div className="relative w-full aspect-video bg-black/20 rounded-lg overflow-hidden">
      <canvas ref={canvasRef} width={800} height={450} className="w-full h-full" />
      <div className="absolute bottom-4 left-4 right-4 text-center text-sm text-muted-foreground">
        The eternal dance of creation and destruction—particles emerging and dissolving
      </div>
    </div>
  );
}

function VoidFormVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      phase: "emerging" | "existing" | "dissolving";
      life: number;
      maxLife: number;
    }> = [];

    function createParticle() {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 0,
        phase: "emerging",
        life: 0,
        maxLife: 120,
      });
    }

    function animate() {
      if (!ctx || !canvas) return;

      ctx.fillStyle = "rgba(10, 10, 15, 0.05)";
      ctx.fillRect(0, 0, width, height);

      // Create new particles
      if (Math.random() < 0.1) {
        createParticle();
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;

        // Phase transitions
        if (p.life < 40) {
          p.phase = "emerging";
          p.size = (p.life / 40) * 5;
        } else if (p.life < 80) {
          p.phase = "existing";
          p.size = 5;
        } else {
          p.phase = "dissolving";
          p.size = ((p.maxLife - p.life) / 40) * 5;
        }

        // Remove dissolved particles
        if (p.life > p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        let color;
        if (p.phase === "emerging") {
          color = `rgba(212, 175, 55, ${p.life / 40})`;
        } else if (p.phase === "existing") {
          color = "rgba(212, 175, 55, 1)";
        } else {
          color = `rgba(212, 175, 55, ${(p.maxLife - p.life) / 40})`;
        }

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, "rgba(212, 175, 55, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <div className="relative w-full aspect-video bg-black/20 rounded-lg overflow-hidden">
      <canvas ref={canvasRef} width={800} height={450} className="w-full h-full" />
      <div className="absolute bottom-4 left-4 right-4 text-center text-sm text-muted-foreground">
        Form emerges from emptiness and returns to it—the quantum vacuum in action
      </div>
    </div>
  );
}

function CosmicEggVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    let time = 0;

    function animate() {
      if (!ctx || !canvas) return;

      ctx.fillStyle = "rgba(10, 10, 15, 1)";
      ctx.fillRect(0, 0, width, height);

      time += 0.01;

      // Draw torus outline
      const majorRadius = 180;
      const minorRadius = 60;

      // Draw outer torus curve
      ctx.strokeStyle = "rgba(212, 175, 55, 0.3)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
        const x = centerX + (majorRadius + minorRadius * Math.cos(angle)) * Math.cos(time * 0.5);
        const y = centerY + minorRadius * Math.sin(angle);
        if (angle === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.stroke();

      // Draw inner torus curve
      ctx.beginPath();
      for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
        const x = centerX + (majorRadius - minorRadius * Math.cos(angle)) * Math.cos(time * 0.5);
        const y = centerY + minorRadius * Math.sin(angle);
        if (angle === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.stroke();

      // Draw matter flow particles
      const particleCount = 30;
      for (let i = 0; i < particleCount; i++) {
        const progress = (time * 0.3 + i / particleCount) % 1;
        const angle = progress * Math.PI * 2;

        let x, y;
        if (progress < 0.5) {
          // Flowing out along top
          x = centerX + (majorRadius + minorRadius * Math.cos(angle * 2)) * Math.cos(time * 0.5);
          y = centerY + minorRadius * Math.sin(angle * 2) - minorRadius;
        } else {
          // Flowing back along bottom
          x = centerX + (majorRadius - minorRadius * Math.cos(angle * 2)) * Math.cos(time * 0.5);
          y = centerY + minorRadius * Math.sin(angle * 2) + minorRadius;
        }

        const size = 3 + Math.sin(progress * Math.PI) * 2;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 2);
        gradient.addColorStop(0, "rgba(212, 175, 55, 1)");
        gradient.addColorStop(1, "rgba(212, 175, 55, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw central white/black hole
      const holeSize = 10 + Math.sin(time * 2) * 3;
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, holeSize * 2);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(0.3, "rgba(212, 175, 55, 0.8)");
      gradient.addColorStop(0.7, "rgba(100, 50, 200, 0.5)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 1)");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, holeSize, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <div className="relative w-full aspect-video bg-black/20 rounded-lg overflow-hidden">
      <canvas ref={canvasRef} width={800} height={450} className="w-full h-full" />
      <div className="absolute bottom-4 left-4 right-4 text-center text-sm text-muted-foreground">
        The cosmic egg—matter flows from white hole, cycles around, returns through black hole
      </div>
    </div>
  );
}

function HolographicVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const sources: Array<{ x: number; y: number; phase: number }> = [];
    const sourceCount = 5;

    // Create wave sources
    for (let i = 0; i < sourceCount; i++) {
      sources.push({
        x: (width / (sourceCount + 1)) * (i + 1),
        y: height / 2 + (Math.random() - 0.5) * 100,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;

    function animate() {
      if (!ctx || !canvas) return;

      ctx.fillStyle = "rgba(10, 10, 15, 1)";
      ctx.fillRect(0, 0, width, height);

      time += 0.05;

      // Draw interference pattern
      const gridSize = 8;
      for (let x = 0; x < width; x += gridSize) {
        for (let y = 0; y < height; y += gridSize) {
          let amplitude = 0;

          // Calculate interference from all sources
          sources.forEach((source) => {
            const dx = x - source.x;
            const dy = y - source.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const wave = Math.sin(distance * 0.05 - time + source.phase);
            amplitude += wave / sources.length;
          });

          const brightness = (amplitude + 1) / 2;
          const alpha = brightness * 0.8;

          ctx.fillStyle = `rgba(212, 175, 55, ${alpha})`;
          ctx.fillRect(x, y, gridSize, gridSize);
        }
      }

      // Draw sources
      sources.forEach((source) => {
        const size = 8 + Math.sin(time + source.phase) * 3;
        const gradient = ctx.createRadialGradient(source.x, source.y, 0, source.x, source.y, size * 2);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.5, "rgba(212, 175, 55, 0.8)");
        gradient.addColorStop(1, "rgba(212, 175, 55, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(source.x, source.y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <div className="relative w-full aspect-video bg-black/20 rounded-lg overflow-hidden">
      <canvas ref={canvasRef} width={800} height={450} className="w-full h-full" />
      <div className="absolute bottom-4 left-4 right-4 text-center text-sm text-muted-foreground">
        Information waves from galaxies create holographic interference pattern—the Universal Mind
      </div>
    </div>
  );
}

function VibratoryRealityVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [zoomLevel, setZoomLevel] = useState(0); // 0 = macro, 1 = atomic, 2 = subatomic

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    let time = 0;

    function animate() {
      if (!ctx || !canvas) return;

      ctx.fillStyle = "rgba(10, 10, 15, 1)";
      ctx.fillRect(0, 0, width, height);

      time += 0.02;

      if (zoomLevel === 0) {
        // Macro level - solid object
        ctx.fillStyle = "rgba(212, 175, 55, 0.8)";
        ctx.fillRect(width / 2 - 100, height / 2 - 100, 200, 200);
        ctx.strokeStyle = "rgba(212, 175, 55, 1)";
        ctx.lineWidth = 2;
        ctx.strokeRect(width / 2 - 100, height / 2 - 100, 200, 200);
      } else if (zoomLevel === 1) {
        // Atomic level - mostly empty space
        const atomCount = 9;
        const spacing = 80;
        const startX = width / 2 - spacing;
        const startY = height / 2 - spacing;

        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 3; j++) {
            const x = startX + i * spacing;
            const y = startY + j * spacing;

            // Draw nucleus
            ctx.fillStyle = "rgba(212, 175, 55, 1)";
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();

            // Draw electron orbits
            ctx.strokeStyle = "rgba(212, 175, 55, 0.3)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(x, y, 25, 0, Math.PI * 2);
            ctx.stroke();

            // Draw electrons
            const electronAngle = time + i + j;
            const electronX = x + Math.cos(electronAngle) * 25;
            const electronY = y + Math.sin(electronAngle) * 25;

            const gradient = ctx.createRadialGradient(electronX, electronY, 0, electronX, electronY, 3);
            gradient.addColorStop(0, "rgba(212, 175, 55, 1)");
            gradient.addColorStop(1, "rgba(212, 175, 55, 0)");

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(electronX, electronY, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else {
        // Subatomic level - oscillating fields
        const gridSize = 20;
        for (let x = 0; x < width; x += gridSize) {
          for (let y = 0; y < height; y += gridSize) {
            const wave =
              Math.sin(x * 0.05 + time) * Math.cos(y * 0.05 + time) * Math.sin(time * 2);
            const brightness = (wave + 1) / 2;
            const alpha = brightness * 0.6;

            ctx.fillStyle = `rgba(212, 175, 55, ${alpha})`;
            ctx.fillRect(x, y, gridSize, gridSize);
          }
        }
      }

      requestAnimationFrame(animate);
    }

    animate();
  }, [zoomLevel]);

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-video bg-black/20 rounded-lg overflow-hidden">
        <canvas ref={canvasRef} width={800} height={450} className="w-full h-full" />
        <div className="absolute bottom-4 left-4 right-4 text-center text-sm text-muted-foreground">
          {zoomLevel === 0 && "Macro level: Appears solid"}
          {zoomLevel === 1 && "Atomic level: 99.9999% empty space"}
          {zoomLevel === 2 && "Subatomic level: Oscillating fields"}
        </div>
      </div>
      <div className="flex gap-2 justify-center">
        <Button
          size="sm"
          variant={zoomLevel === 0 ? "default" : "outline"}
          onClick={() => setZoomLevel(0)}
        >
          Macro
        </Button>
        <Button
          size="sm"
          variant={zoomLevel === 1 ? "default" : "outline"}
          onClick={() => setZoomLevel(1)}
        >
          Atomic
        </Button>
        <Button
          size="sm"
          variant={zoomLevel === 2 ? "default" : "outline"}
          onClick={() => setZoomLevel(2)}
        >
          Subatomic
        </Button>
      </div>
    </div>
  );
}

function ConsciousnessHierarchyVisualization() {
  const levels = [
    { name: "Atoms", description: "Simplest consciousness, responding to physical forces", size: 20 },
    { name: "Plants", description: "Growth, reproduction, environmental response", size: 40 },
    { name: "Animals", description: "Emotions, instincts, limited self-awareness", size: 60 },
    { name: "Humans", description: "Abstract thought, self-reflection, spiritual experiences", size: 80 },
    {
      name: "Planets & Stars",
      description: "Vast collective consciousnesses guiding evolution",
      size: 100,
    },
  ];

  return (
    <div className="space-y-6">
      {levels.map((level, index) => (
        <div key={level.name} className="flex items-center gap-4">
          <div
            className="flex-shrink-0 rounded-full bg-primary/20 flex items-center justify-center transition-all duration-300 hover:bg-primary/30"
            style={{ width: `${level.size}px`, height: `${level.size}px` }}
          >
            <div
              className="rounded-full bg-primary animate-pulse"
              style={{ width: `${level.size * 0.4}px`, height: `${level.size * 0.4}px` }}
            />
          </div>
          <div className="flex-1">
            <h5 className="font-semibold text-lg">{level.name}</h5>
            <p className="text-sm text-muted-foreground">{level.description}</p>
          </div>
        </div>
      ))}
      <div className="mt-8 p-4 bg-primary/10 rounded-lg border border-primary/20">
        <p className="text-sm text-center text-muted-foreground">
          All levels are interconnected through the Universal Mind—consciousness is fundamental, not emergent
        </p>
      </div>
    </div>
  );
}
