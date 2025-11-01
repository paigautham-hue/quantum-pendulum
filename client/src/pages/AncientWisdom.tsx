import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { useLocation } from "wouter";
import { Home } from "lucide-react";

export default function AncientWisdom() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<'traditions' | 'comparison' | 'pioneers'>('traditions');
  const [selectedTradition, setSelectedTradition] = useState<'vedic' | 'buddhist' | 'taoist' | 'hermetic' | 'indigenous'>('vedic');

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Home
          </Button>
        </div>

        <div className="text-center mb-12">
          <h1 className="mb-4">Ancient Wisdom Meets Quantum Physics</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            For millennia, mystics and philosophers described reality in ways that 
            quantum physics is only now beginning to validate scientifically.
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="traditions">Wisdom Traditions</TabsTrigger>
            <TabsTrigger value="comparison">Side-by-Side</TabsTrigger>
            <TabsTrigger value="pioneers">Modern Pioneers</TabsTrigger>
          </TabsList>

          {/* Tab 1: Wisdom Traditions */}
          <TabsContent value="traditions">
            {/* Tradition selector buttons */}
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              {[
                { id: 'vedic', label: 'Vedic/Hindu' },
                { id: 'buddhist', label: 'Buddhist' },
                { id: 'taoist', label: 'Taoist' },
                { id: 'hermetic', label: 'Hermetic' },
                { id: 'indigenous', label: 'Indigenous' }
              ].map((tradition) => (
                <Button
                  key={tradition.id}
                  variant={selectedTradition === tradition.id ? 'default' : 'outline'}
                  onClick={() => setSelectedTradition(tradition.id as typeof selectedTradition)}
                  className="capitalize"
                >
                  {tradition.label}
                </Button>
              ))}
            </div>

            {/* Tradition content */}
            {selectedTradition === 'vedic' && (
              <div className="space-y-8">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-primary">Vedic/Hindu Tradition</CardTitle>
                    <CardDescription>Ancient India, 1500 BCE - Present</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Core Concepts</h4>
                      <p className="text-foreground/80">
                        <strong>Brahman:</strong> The ultimate reality, infinite consciousness that underlies all existence.
                        <br />
                        <strong>Atman:</strong> The individual soul, identical to Brahman—"Tat Tvam Asi" (You are That).
                        <br />
                        <strong>Maya:</strong> The illusion of separation, the veil that makes the one appear as many.
                        <br />
                        <strong>Akasha:</strong> The primordial field, the space in which all phenomena arise.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Quantum Parallels</h4>
                      <p className="text-foreground/80">
                        The Vedic concept of Brahman as a unified field of consciousness mirrors the quantum field theory's 
                        description of a unified field underlying all particles and forces. The observer (Atman) and the 
                        observed (Brahman) are ultimately one, just as quantum mechanics reveals the inseparability of 
                        observer and observed.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Key Texts</h4>
                      <p className="text-foreground/80">
                        Upanishads, Bhagavad Gita, Yoga Sutras of Patanjali
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {selectedTradition === 'buddhist' && (
              <div className="space-y-8">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-primary">Buddhist Tradition</CardTitle>
                    <CardDescription>Ancient India/Asia, 500 BCE - Present</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Core Concepts</h4>
                      <p className="text-foreground/80">
                        <strong>Śūnyatā (Emptiness):</strong> All phenomena lack inherent existence; they arise through interdependence.
                        <br />
                        <strong>Pratītyasamutpāda:</strong> Dependent origination—everything arises in relation to everything else.
                        <br />
                        <strong>Mind-Only (Cittamatra):</strong> Reality is fundamentally mental; the external world is a projection of consciousness.
                        <br />
                        <strong>Buddha-nature:</strong> The inherent potential for awakening present in all beings.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Quantum Parallels</h4>
                      <p className="text-foreground/80">
                        Emptiness (śūnyatā) parallels quantum superposition—particles have no definite properties until measured. 
                        Dependent origination mirrors quantum entanglement, where particles exist in relation to each other. 
                        The Buddhist insight that observation creates reality aligns perfectly with the observer effect in quantum mechanics.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Key Texts</h4>
                      <p className="text-foreground/80">
                        Heart Sutra, Diamond Sutra, Prajnaparamita Sutras, Madhyamaka texts
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {selectedTradition === 'taoist' && (
              <div className="space-y-8">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-primary">Taoist Tradition</CardTitle>
                    <CardDescription>Ancient China, 400 BCE - Present</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Core Concepts</h4>
                      <p className="text-foreground/80">
                        <strong>Tao:</strong> The Way, the source and pattern of all existence, beyond words and concepts.
                        <br />
                        <strong>Wu Wei:</strong> Non-action, flowing with the natural order rather than forcing.
                        <br />
                        <strong>Yin-Yang:</strong> Complementary opposites that create dynamic balance and transformation.
                        <br />
                        <strong>Qi:</strong> Vital energy or life force flowing through all things.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Quantum Parallels</h4>
                      <p className="text-foreground/80">
                        The Tao as the unnameable source mirrors the quantum vacuum—the ground state from which all particles 
                        emerge and return. Yin-yang duality parallels wave-particle duality. Wu wei reflects the quantum principle 
                        that observation disturbs the system; by not forcing, we allow natural quantum processes to unfold.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Key Texts</h4>
                      <p className="text-foreground/80">
                        Tao Te Ching, Zhuangzi, I Ching
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {selectedTradition === 'hermetic' && (
              <div className="space-y-8">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-primary">Hermetic Tradition</CardTitle>
                    <CardDescription>Ancient Egypt/Greece, 300 BCE - Present</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Core Concepts</h4>
                      <p className="text-foreground/80">
                        <strong>"As above, so below":</strong> The microcosm reflects the macrocosm; patterns repeat at all scales.
                        <br />
                        <strong>The All is Mind:</strong> The universe is mental; reality is thought made manifest.
                        <br />
                        <strong>Vibration:</strong> Everything vibrates at different frequencies; matter is condensed energy.
                        <br />
                        <strong>Correspondence:</strong> Patterns and laws are universal across all planes of existence.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Quantum Parallels</h4>
                      <p className="text-foreground/80">
                        "As above, so below" mirrors fractal patterns and scale invariance in quantum field theory. 
                        The Hermetic principle that "all is mind" aligns with quantum consciousness theories. 
                        Vibration corresponds to quantum wave functions and frequency. The holographic principle 
                        in physics echoes Hermetic correspondence.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Key Texts</h4>
                      <p className="text-foreground/80">
                        The Kybalion, Corpus Hermeticum, Emerald Tablet
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {selectedTradition === 'indigenous' && (
              <div className="space-y-8">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-primary">Indigenous Wisdom</CardTitle>
                    <CardDescription>Global, Timeless</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Core Concepts</h4>
                      <p className="text-foreground/80">
                        <strong>Interconnectedness:</strong> All beings are related; humans are part of nature, not separate from it.
                        <br />
                        <strong>Dreamtime/Spirit World:</strong> A timeless realm where past, present, and future coexist.
                        <br />
                        <strong>Animism:</strong> Consciousness pervades all things—rocks, rivers, plants, animals.
                        <br />
                        <strong>Reciprocity:</strong> Balance and exchange maintain the web of life.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Quantum Parallels</h4>
                      <p className="text-foreground/80">
                        Indigenous interconnectedness mirrors quantum entanglement—all particles are connected across space and time. 
                        The Dreamtime parallels the quantum realm where time is non-linear. Animism aligns with panpsychism, 
                        the theory that consciousness is a fundamental property of matter. Indigenous wisdom recognizes what 
                        quantum physics proves: separation is an illusion.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Traditions</h4>
                      <p className="text-foreground/80">
                        Aboriginal Australian, Native American, Amazonian, African, Celtic, and countless other indigenous cultures worldwide
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Tab 2: Side-by-Side Comparison */}
          <TabsContent value="comparison">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-semibold text-primary">Concept</th>
                    <th className="text-left p-4 font-semibold text-primary">Quantum Physics</th>
                    <th className="text-left p-4 font-semibold text-primary">Ancient Wisdom</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-semibold">Unity</td>
                    <td className="p-4 text-foreground/80">Unified quantum field underlies all particles and forces</td>
                    <td className="p-4 text-foreground/80">Brahman (Vedic), Tao (Taoist), The All (Hermetic) — one consciousness</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-semibold">Observer Effect</td>
                    <td className="p-4 text-foreground/80">Observation collapses wave function into definite state</td>
                    <td className="p-4 text-foreground/80">Mind creates reality (Buddhist Mind-Only, Hermetic "All is Mind")</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-semibold">Interconnection</td>
                    <td className="p-4 text-foreground/80">Quantum entanglement — particles connected across space-time</td>
                    <td className="p-4 text-foreground/80">Dependent origination (Buddhist), Web of life (Indigenous)</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-semibold">Emptiness</td>
                    <td className="p-4 text-foreground/80">Particles have no inherent properties until measured</td>
                    <td className="p-4 text-foreground/80">Śūnyatā (Buddhist) — all phenomena lack inherent existence</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-semibold">Duality</td>
                    <td className="p-4 text-foreground/80">Wave-particle duality — light is both wave and particle</td>
                    <td className="p-4 text-foreground/80">Yin-Yang (Taoist) — complementary opposites create wholeness</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-semibold">Non-locality</td>
                    <td className="p-4 text-foreground/80">Instantaneous correlations across any distance</td>
                    <td className="p-4 text-foreground/80">Synchronicity (Jungian), Akashic field (Vedic)</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-semibold">Timelessness</td>
                    <td className="p-4 text-foreground/80">Quantum realm exists outside linear time</td>
                    <td className="p-4 text-foreground/80">Eternal Now (Vedic), Dreamtime (Indigenous)</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-semibold">Holism</td>
                    <td className="p-4 text-foreground/80">Holographic principle — whole encoded in each part</td>
                    <td className="p-4 text-foreground/80">"As above, so below" (Hermetic), Indra's Net (Buddhist)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-12 glass-card p-6 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4 gold-foil">The Convergence</h3>
              <p className="text-lg leading-relaxed mb-4">
                What ancient mystics knew through direct experience, quantum physicists are now discovering through mathematics 
                and experimentation. Both point to the same truth: consciousness is fundamental, separation is illusion, 
                and reality is far stranger and more interconnected than our everyday perception suggests.
              </p>
              <p className="text-foreground/80">
                This convergence suggests that mystical experiences and scientific discoveries are two paths to the same 
                understanding—one through inner exploration, the other through outer investigation. Together, they reveal 
                a cosmos that is alive, conscious, and unified at its deepest level.
              </p>
            </div>
          </TabsContent>

          {/* Tab 3: Modern Pioneers */}
          <TabsContent value="pioneers">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-primary">Fritjof Capra</CardTitle>
                  <CardDescription>Physicist & Systems Theorist</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80 mb-3">
                    Author of "The Tao of Physics," Capra was among the first to systematically explore parallels 
                    between modern physics and Eastern mysticism, particularly Taoism and Buddhism.
                  </p>
                  <p className="text-xs text-foreground/60">
                    Key Work: The Tao of Physics (1975)
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-primary">David Bohm</CardTitle>
                  <CardDescription>Theoretical Physicist</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80 mb-3">
                    Proposed the "implicate order"—a deeper level of reality where everything is interconnected, 
                    similar to the Vedic concept of Brahman and the Buddhist concept of emptiness.
                  </p>
                  <p className="text-xs text-foreground/60">
                    Key Work: Wholeness and the Implicate Order (1980)
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-primary">Erwin Schrödinger</CardTitle>
                  <CardDescription>Quantum Physicist</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80 mb-3">
                    Nobel laureate who studied the Upanishads and saw deep connections between quantum mechanics 
                    and Vedantic philosophy, particularly the unity of consciousness.
                  </p>
                  <p className="text-xs text-foreground/60">
                    Key Work: What is Life? (1944)
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-primary">Amit Goswami</CardTitle>
                  <CardDescription>Quantum Physicist</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80 mb-3">
                    Proposes "monistic idealism"—consciousness, not matter, is the ground of all being. 
                    Integrates quantum physics with Vedantic philosophy and mystical traditions.
                  </p>
                  <p className="text-xs text-foreground/60">
                    Key Work: The Self-Aware Universe (1993)
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-primary">Rupert Sheldrake</CardTitle>
                  <CardDescription>Biologist & Researcher</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80 mb-3">
                    Proposed "morphic resonance"—a field of memory and habit that connects all living things, 
                    similar to Jung's collective unconscious and the Akashic field.
                  </p>
                  <p className="text-xs text-foreground/60">
                    Key Work: A New Science of Life (1981)
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-primary">Dean Radin</CardTitle>
                  <CardDescription>Parapsychology Researcher</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80 mb-3">
                    Chief scientist at IONS, conducting rigorous experiments on consciousness, psi phenomena, 
                    and quantum effects in biology, bridging mysticism and science.
                  </p>
                  <p className="text-xs text-foreground/60">
                    Key Work: The Conscious Universe (1997)
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
