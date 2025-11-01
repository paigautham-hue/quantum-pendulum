import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Home, Hexagon } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";

export default function SacredGeometry() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<'flower' | 'metatron' | 'sri'>('flower');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const size = Math.min(window.innerWidth - 40, 600);
    canvas.width = size;
    canvas.height = size;

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size / 3;

    // Clear canvas
    ctx.clearRect(0, 0, size, size);
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 2;

    if (activeTab === 'flower') {
      // Flower of Life
      const drawCircle = (x: number, y: number, r: number) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
      };

      // Center circle
      drawCircle(centerX, centerY, radius / 3);

      // First ring (6 circles)
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6;
        const x = centerX + Math.cos(angle) * (radius / 3);
        const y = centerY + Math.sin(angle) * (radius / 3);
        drawCircle(x, y, radius / 3);
      }

      // Second ring (12 circles)
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12;
        const x = centerX + Math.cos(angle) * (radius / 3 * 2);
        const y = centerY + Math.sin(angle) * (radius / 3 * 2);
        drawCircle(x, y, radius / 3);
      }
    } else if (activeTab === 'metatron') {
      // Metatron's Cube
      const points: [number, number][] = [];
      
      // Generate 13 points (center + 12 around)
      points.push([centerX, centerY]);
      
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        points.push([x, y]);
      }

      // Draw circles at each point
      ctx.fillStyle = '#D4AF37';
      points.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Connect all points to all other points
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          ctx.beginPath();
          ctx.moveTo(points[i][0], points[i][1]);
          ctx.lineTo(points[j][0], points[j][1]);
          ctx.stroke();
        }
      }
    } else if (activeTab === 'sri') {
      // Sri Yantra (simplified)
      const drawTriangle = (x1: number, y1: number, x2: number, y2: number, x3: number, y3: number) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.closePath();
        ctx.stroke();
      };

      // Outer circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Upward triangles (Shiva - masculine)
      const triangleHeight = radius * 1.5;
      drawTriangle(
        centerX, centerY - triangleHeight / 2,
        centerX - radius * 0.8, centerY + triangleHeight / 3,
        centerX + radius * 0.8, centerY + triangleHeight / 3
      );

      drawTriangle(
        centerX, centerY - triangleHeight / 3,
        centerX - radius * 0.6, centerY + triangleHeight / 4,
        centerX + radius * 0.6, centerY + triangleHeight / 4
      );

      // Downward triangles (Shakti - feminine)
      drawTriangle(
        centerX, centerY + triangleHeight / 2,
        centerX - radius * 0.8, centerY - triangleHeight / 3,
        centerX + radius * 0.8, centerY - triangleHeight / 3
      );

      drawTriangle(
        centerX, centerY + triangleHeight / 3,
        centerX - radius * 0.6, centerY - triangleHeight / 4,
        centerX + radius * 0.6, centerY - triangleHeight / 4
      );

      // Center point (bindu)
      ctx.fillStyle = '#D4AF37';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <div className="container max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/tools")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Tools
          </Button>
        </div>

        <div className="text-center mb-12">
          <Hexagon className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Sacred Geometry</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Explore the fundamental patterns that underlie all of creation.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="flower">Flower of Life</TabsTrigger>
            <TabsTrigger value="metatron">Metatron's Cube</TabsTrigger>
            <TabsTrigger value="sri">Sri Yantra</TabsTrigger>
          </TabsList>

          <div className="flex justify-center mb-8">
            <canvas
              ref={canvasRef}
              className="border border-primary/30 rounded-lg bg-black/20"
            />
          </div>

          <TabsContent value="flower">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>The Flower of Life</CardTitle>
                <CardDescription>Ancient symbol found in cultures worldwide</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground/80">
                  The Flower of Life is a geometric pattern consisting of multiple evenly-spaced, overlapping circles 
                  arranged in a flower-like pattern. It has been found in ancient temples, manuscripts, and art across 
                  many cultures, from Egypt to China.
                </p>
                <p className="text-foreground/80">
                  This pattern is said to contain the fundamental forms of space and time. Within it, you can find 
                  the Seed of Life, the Egg of Life, and the Fruit of Life—each representing different stages of 
                  creation and consciousness.
                </p>
                <p className="text-foreground/80">
                  <strong>Meaning:</strong> Unity, interconnection, the blueprint of creation
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metatron">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Metatron's Cube</CardTitle>
                <CardDescription>Contains all five Platonic solids</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground/80">
                  Metatron's Cube is derived from the Flower of Life and contains all five Platonic solids—the only 
                  perfectly symmetrical three-dimensional forms. These shapes are the building blocks of all physical matter.
                </p>
                <p className="text-foreground/80">
                  The five Platonic solids are: the tetrahedron (fire), hexahedron/cube (earth), octahedron (air), 
                  dodecahedron (ether/universe), and icosahedron (water). Ancient philosophers believed these shapes 
                  represented the fundamental elements of existence.
                </p>
                <p className="text-foreground/80">
                  <strong>Meaning:</strong> The underlying structure of reality, balance, divine geometry
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sri">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Sri Yantra</CardTitle>
                <CardDescription>Sacred geometry of Hindu and Buddhist traditions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground/80">
                  The Sri Yantra is one of the most powerful and important yantras in Hindu tantra. It consists of 
                  nine interlocking triangles that radiate from a central point (bindu), representing the cosmos and 
                  the human body.
                </p>
                <p className="text-foreground/80">
                  Four triangles point upward (representing Shiva, the masculine principle) and five point downward 
                  (representing Shakti, the feminine principle). Their intersection creates 43 smaller triangles, 
                  symbolizing the entire cosmos and the union of opposites.
                </p>
                <p className="text-foreground/80">
                  <strong>Meaning:</strong> Unity of masculine and feminine, the cosmos, spiritual ascent
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
