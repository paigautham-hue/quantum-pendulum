import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Home, Atom, Play } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function QuantumExperiments() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<'double-slit' | 'entanglement' | 'observer'>('double-slit');
  const [isObserving, setIsObserving] = useState(false);
  const [experimentRunning, setExperimentRunning] = useState(false);

  const runExperiment = () => {
    setExperimentRunning(true);
    setTimeout(() => setExperimentRunning(false), 2000);
  };

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <div className="container max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/tools")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Tools
          </Button>
        </div>

        <div className="text-center mb-12">
          <Atom className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Quantum Experiments</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Interactive demonstrations of quantum phenomena that challenge our understanding of reality.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="double-slit">Double-Slit</TabsTrigger>
            <TabsTrigger value="entanglement">Entanglement</TabsTrigger>
            <TabsTrigger value="observer">Observer Effect</TabsTrigger>
          </TabsList>

          <TabsContent value="double-slit">
            <Card className="glass-card mb-6">
              <CardHeader>
                <CardTitle>The Double-Slit Experiment</CardTitle>
                <CardDescription>Wave-particle duality in action</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-black/40 p-8 rounded-lg border border-primary/30 min-h-[300px] flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="flex justify-center gap-8 items-center">
                      {/* Electron source */}
                      <div className="w-4 h-4 bg-primary rounded-full animate-pulse"></div>
                      
                      {/* Double slits */}
                      <div className="flex flex-col gap-4">
                        <div className="w-1 h-8 bg-foreground/50"></div>
                        <div className="w-1 h-8 bg-foreground/50"></div>
                      </div>
                      
                      {/* Detection screen */}
                      <div className="w-2 h-32 bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0 rounded"></div>
                    </div>
                    
                    {experimentRunning && (
                      <p className="text-primary animate-pulse">Particles passing through...</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Button onClick={runExperiment} disabled={experimentRunning}>
                    <Play className="mr-2 h-4 w-4" />
                    {experimentRunning ? "Running..." : "Run Experiment"}
                  </Button>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="observe"
                      checked={isObserving}
                      onChange={(e) => setIsObserving(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <label htmlFor="observe" className="text-sm">Observe which slit</label>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-foreground/80">
                    When electrons are fired one at a time through two slits, they create an interference pattern—
                    suggesting they behave as waves and pass through both slits simultaneously.
                  </p>
                  <p className="text-foreground/80">
                    However, when we observe which slit each electron passes through, the interference pattern 
                    disappears and they behave like particles, going through one slit or the other.
                  </p>
                  <p className="text-foreground/80">
                    <strong>Result:</strong> {isObserving 
                      ? "Particle behavior - Two bands (no interference)" 
                      : "Wave behavior - Interference pattern"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="entanglement">
            <Card className="glass-card mb-6">
              <CardHeader>
                <CardTitle>Quantum Entanglement</CardTitle>
                <CardDescription>"Spooky action at a distance"</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-black/40 p-8 rounded-lg border border-primary/30 min-h-[300px] flex items-center justify-center">
                  <div className="flex items-center justify-between w-full max-w-2xl">
                    {/* Particle A */}
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 bg-primary/30 rounded-full flex items-center justify-center border-2 border-primary">
                        <div className="w-8 h-8 bg-primary rounded-full animate-spin"></div>
                      </div>
                      <p className="text-sm">Particle A</p>
                      <p className="text-xs text-primary">Spin: ↑</p>
                    </div>

                    {/* Connection */}
                    <div className="flex-1 h-0.5 bg-gradient-to-r from-primary via-primary/50 to-primary mx-4 relative">
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs text-primary">
                        Entangled
                      </div>
                    </div>

                    {/* Particle B */}
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 bg-primary/30 rounded-full flex items-center justify-center border-2 border-primary">
                        <div className="w-8 h-8 bg-primary rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
                      </div>
                      <p className="text-sm">Particle B</p>
                      <p className="text-xs text-primary">Spin: ↓</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-foreground/80">
                    When two particles become entangled, they remain connected regardless of distance. 
                    Measuring the state of one particle instantly determines the state of the other, 
                    even if they're on opposite sides of the universe.
                  </p>
                  <p className="text-foreground/80">
                    Einstein called this "spooky action at a distance" and believed it proved quantum mechanics 
                    was incomplete. However, experiments have confirmed entanglement is real.
                  </p>
                  <p className="text-foreground/80">
                    <strong>Implication:</strong> Particles can be connected in ways that transcend space and time, 
                    suggesting reality is fundamentally non-local.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="observer">
            <Card className="glass-card mb-6">
              <CardHeader>
                <CardTitle>The Observer Effect</CardTitle>
                <CardDescription>Consciousness collapses the wave function</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-black/40 p-8 rounded-lg border border-primary/30 min-h-[300px] flex items-center justify-center">
                  <div className="text-center space-y-6">
                    <div className="relative w-48 h-48 mx-auto">
                      {!isObserving ? (
                        // Superposition - multiple states
                        <>
                          <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse"></div>
                          <div className="absolute inset-4 bg-primary/30 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                          <div className="absolute inset-8 bg-primary/40 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <p className="text-sm text-primary">Superposition</p>
                          </div>
                        </>
                      ) : (
                        // Collapsed state
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-24 h-24 bg-primary rounded-full"></div>
                          <p className="absolute bottom-4 text-sm text-primary">Collapsed</p>
                        </div>
                      )}
                    </div>

                    <Button onClick={() => setIsObserving(!isObserving)}>
                      {isObserving ? "Stop Observing" : "Observe Particle"}
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-foreground/80">
                    Before measurement, quantum particles exist in a superposition—simultaneously in all possible states. 
                    The act of observation "collapses" this superposition into a single definite state.
                  </p>
                  <p className="text-foreground/80">
                    This suggests consciousness plays a fundamental role in creating reality. The universe exists 
                    in a state of infinite possibility until an observer brings it into definite being.
                  </p>
                  <p className="text-foreground/80">
                    <strong>Philosophical implication:</strong> Reality is not independent of observation—
                    consciousness and matter are inseparably linked.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
