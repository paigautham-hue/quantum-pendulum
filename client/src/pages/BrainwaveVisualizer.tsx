import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Waves } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

const BRAINWAVES = [
  {
    name: "Delta (0.5-4 Hz)",
    color: "#8B5CF6",
    frequency: "0.5-4",
    state: "Deep Sleep",
    description: "Delta waves are the slowest brainwaves, associated with deep, dreamless sleep and healing. This is when the body repairs itself and the unconscious mind is most active.",
    benefits: ["Physical healing", "Immune system boost", "Deep rest", "Unconscious processing"],
  },
  {
    name: "Theta (4-8 Hz)",
    color: "#06B6D4",
    frequency: "4-8",
    state: "Deep Meditation",
    description: "Theta waves occur during deep meditation, light sleep, and REM dreaming. This is the realm of the subconscious, where creativity, intuition, and spiritual experiences emerge.",
    benefits: ["Creativity", "Intuition", "Spiritual connection", "Memory consolidation", "Emotional healing"],
  },
  {
    name: "Alpha (8-13 Hz)",
    color: "#10B981",
    frequency: "8-13",
    state: "Relaxed Awareness",
    description: "Alpha waves are present during relaxed, calm states—when you're awake but not actively thinking. This is the bridge between conscious and subconscious mind.",
    benefits: ["Relaxation", "Stress reduction", "Mental coordination", "Learning enhancement", "Positive thinking"],
  },
  {
    name: "Beta (13-30 Hz)",
    color: "#F59E0B",
    frequency: "13-30",
    state: "Active Thinking",
    description: "Beta waves dominate during normal waking consciousness, active thinking, and problem-solving. This is the state of focused attention and logical reasoning.",
    benefits: ["Focus", "Problem-solving", "Decision-making", "Active conversation", "Analytical thinking"],
  },
  {
    name: "Gamma (30-100 Hz)",
    color: "#EC4899",
    frequency: "30-100",
    state: "Higher Consciousness",
    description: "Gamma waves are the fastest brainwaves, associated with peak cognitive functioning, heightened perception, and moments of insight. Buddhist monks in deep meditation show high gamma activity.",
    benefits: ["Peak awareness", "Transcendence", "Universal love", "Insight", "Information processing"],
  },
];

export default function BrainwaveVisualizer() {
  const [, setLocation] = useLocation();
  const [selectedWave, setSelectedWave] = useState(BRAINWAVES[2]); // Alpha by default

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <div className="container max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/tools")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Tools
          </Button>
        </div>

        <div className="text-center mb-12">
          <Waves className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Brainwave Visualizer</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Explore the five brainwave frequencies and their associated states of consciousness.
          </p>
        </div>

        {/* Wave selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {BRAINWAVES.map((wave) => (
            <Button
              key={wave.name}
              variant={selectedWave.name === wave.name ? 'default' : 'outline'}
              onClick={() => setSelectedWave(wave)}
              className="transition-all"
              style={selectedWave.name === wave.name ? { backgroundColor: wave.color, borderColor: wave.color } : {}}
            >
              {wave.name.split(' ')[0]}
            </Button>
          ))}
        </div>

        {/* Visualization */}
        <Card className="glass-card mb-8">
          <CardHeader>
            <CardTitle className="text-3xl" style={{ color: selectedWave.color }}>
              {selectedWave.name}
            </CardTitle>
            <CardDescription className="text-lg">
              {selectedWave.state}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Wave animation */}
            <div className="bg-black/40 p-8 rounded-lg border border-primary/30 h-48 flex items-center justify-center overflow-hidden">
              <div className="w-full h-full relative">
                <svg className="w-full h-full" viewBox="0 0 800 200">
                  <path
                    d={`M 0 100 ${Array.from({ length: 20 }, (_, i) => {
                      const x = (i / 19) * 800;
                      const freq = parseFloat(selectedWave.frequency.split('-')[0]);
                      const amplitude = 40;
                      const y = 100 + Math.sin((i / 19) * Math.PI * freq) * amplitude;
                      return `L ${x} ${y}`;
                    }).join(' ')}`}
                    fill="none"
                    stroke={selectedWave.color}
                    strokeWidth="3"
                    className="animate-pulse"
                  />
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-foreground/80 text-lg">
                {selectedWave.description}
              </p>

              <div>
                <h4 className="font-semibold mb-3 text-lg">Benefits & Characteristics:</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {selectedWave.benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-3 rounded-lg glass-card"
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: selectedWave.color }}
                      ></div>
                      <span className="text-foreground/80">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comparison chart */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Brainwave Frequency Spectrum</CardTitle>
            <CardDescription>From slowest (deep sleep) to fastest (peak awareness)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {BRAINWAVES.map((wave) => (
                <div
                  key={wave.name}
                  className="flex items-center gap-4 p-4 rounded-lg glass-card hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedWave(wave)}
                >
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{ backgroundColor: wave.color }}
                  ></div>
                  <div className="flex-1">
                    <h4 className="font-semibold" style={{ color: wave.color }}>
                      {wave.name}
                    </h4>
                    <p className="text-sm text-foreground/70">{wave.state}</p>
                  </div>
                  <div className="text-sm text-foreground/60">
                    {wave.frequency} Hz
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
