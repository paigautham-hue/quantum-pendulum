import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";

const TIMELINE = [
  { year: "1500 BCE", event: "Vedic texts describe Brahman as unified consciousness", category: "Ancient", color: "#F59E0B" },
  { year: "500 BCE", event: "Buddha teaches emptiness (śūnyatā) and dependent origination", category: "Ancient", color: "#F59E0B" },
  { year: "400 BCE", event: "Taoism emerges with concepts of the Tao and yin-yang", category: "Ancient", color: "#F59E0B" },
  { year: "300 BCE", event: "Hermetic texts describe 'As above, so below'", category: "Ancient", color: "#F59E0B" },
  { year: "1900", event: "Max Planck discovers quantum of action, birth of quantum theory", category: "Modern", color: "#06B6D4" },
  { year: "1913", event: "Niels Bohr proposes quantum model of the atom", category: "Modern", color: "#06B6D4" },
  { year: "1925", event: "Heisenberg formulates uncertainty principle", category: "Modern", color: "#06B6D4" },
  { year: "1927", event: "Double-slit experiment demonstrates wave-particle duality", category: "Modern", color: "#06B6D4" },
  { year: "1935", event: "Einstein, Podolsky, Rosen publish EPR paradox; Schrödinger introduces entanglement", category: "Modern", color: "#06B6D4" },
  { year: "1944", event: "Schrödinger publishes 'What is Life?', connecting quantum mechanics to biology", category: "Modern", color: "#06B6D4" },
  { year: "1952", event: "Carl Jung publishes 'Synchronicity: An Acausal Connecting Principle'", category: "Modern", color: "#8B5CF6" },
  { year: "1959", event: "Jung publishes 'The Archetypes and the Collective Unconscious'", category: "Modern", color: "#8B5CF6" },
  { year: "1964", event: "John Bell proves quantum entanglement is real (Bell's theorem)", category: "Modern", color: "#06B6D4" },
  { year: "1975", event: "Fritjof Capra publishes 'The Tao of Physics'", category: "Modern", color: "#10B981" },
  { year: "1980", event: "David Bohm publishes 'Wholeness and the Implicate Order'", category: "Modern", color: "#10B981" },
  { year: "1989", event: "Roger Penrose proposes quantum consciousness theory", category: "Modern", color: "#10B981" },
  { year: "1991", event: "Michael Talbot publishes 'The Holographic Universe'", category: "Modern", color: "#10B981" },
  { year: "1993", event: "Amit Goswami publishes 'The Self-Aware Universe'", category: "Modern", color: "#10B981" },
  { year: "2022", event: "Nobel Prize awarded for experimental proof of quantum entanglement", category: "Modern", color: "#D4AF37" },
];

export default function ConsciousnessTimeline() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <div className="container max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/tools")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Tools
          </Button>
        </div>

        <div className="text-center mb-12">
          <TrendingUp className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Consciousness Timeline</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Journey through the history of consciousness theories, from ancient wisdom to modern quantum physics.
          </p>
        </div>

        <div className="relative border-l-2 border-primary/30 pl-8 space-y-8">
          {TIMELINE.map((item, index) => (
            <div key={index} className="relative">
              <div
                className="absolute -left-[41px] w-6 h-6 rounded-full border-4 border-background"
                style={{ backgroundColor: item.color }}
              ></div>
              <Card className="glass-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl" style={{ color: item.color }}>
                      {item.year}
                    </CardTitle>
                    <span
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ backgroundColor: `${item.color}20`, color: item.color }}
                    >
                      {item.category}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 text-lg">{item.event}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <Card className="glass-card mt-12">
          <CardHeader>
            <CardTitle>The Convergence</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground/80">
              This timeline reveals a remarkable pattern: ancient mystics and modern physicists are describing 
              the same reality from different perspectives. What the Vedas called "Brahman," what Buddhists 
              call "emptiness," and what quantum physicists call the "unified field" may all point to the 
              same fundamental truth.
            </p>
            <p className="text-foreground/80">
              The 20th and 21st centuries have seen an acceleration of this convergence, with scientists 
              like Bohm, Capra, and Penrose explicitly connecting quantum physics to consciousness and 
              ancient wisdom traditions.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
