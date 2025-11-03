import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import PortfolioLink from "@/components/PortfolioLink";
import { ArrowLeft, Sparkles, Book, Atom, Infinity, Waves, Eye } from "lucide-react";

export default function AncientWisdom() {
  const traditions = [
    {
      id: "vedic",
      name: "Vedic Philosophy",
      period: "1500-500 BCE",
      region: "India",
      icon: "🕉️",
      color: "from-amber-500/20 to-orange-500/20",
      borderColor: "border-amber-500/30",
      core: ["Brahman (Ultimate Reality)", "Atman (Individual Self)", "Maya (Illusion)", "Tat Tvam Asi (That Art Thou)"],
      quantum: [
        "Consciousness as creative force mirrors the observer effect",
        "Double-slit experiment validates conscious observation manifesting reality",
        "Maya parallels wave function collapse and superposition",
        "Unity of Brahman reflects quantum interconnectedness"
      ],
      pioneers: ["Niels Bohr", "Erwin Schrödinger", "Werner Heisenberg"],
      teachings: {
        brahman: "Brahman represents the ultimate reality—boundless, infinite consciousness pervading all existence. It serves as both the source and substance of the universe, transcending all dualities and representing absolute truth beyond the material world.",
        atman: "Atman, the individual self or soul, is understood as a reflection of Brahman itself. The profound teaching 'Tat Tvam Asi' establishes the fundamental identity between Atman and Brahman, suggesting every sentient being participates in universal consciousness.",
        maya: "Maya describes the illusory nature of the physical world, presenting it as a projection of consciousness rather than objective reality. Maya creates the appearance of multiplicity from unity, functioning as a veil over true reality.",
        upanishads: "The Upanishads teach four states of consciousness: waking, dreaming, deep sleep, and turiya (pure consciousness). Creation arises from the interaction between observer (consciousness) and observed (material world), establishing consciousness as fundamental reality."
      }
    },
    {
      id: "buddhist",
      name: "Buddhist Philosophy",
      period: "500 BCE - Present",
      region: "India/Asia",
      icon: "☸️",
      color: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/30",
      core: ["Śūnyatā (Emptiness)", "Pratītyasamutpāda (Dependent Origination)", "Anatta (Non-Self)", "Mindfulness"],
      quantum: [
        "Emptiness mirrors quantum superposition—potentiality without fixed properties",
        "Dependent origination parallels quantum entanglement",
        "Observer effect resonates with mindfulness practices",
        "Interconnected web of relationships reflects quantum field theory"
      ],
      pioneers: ["David Bohm", "Fritjof Capra", "The Dalai Lama"],
      teachings: {
        emptiness: "Śūnyatā teaches that all phenomena lack inherent, independent existence. Things are 'empty' of a fixed self and hold the potential to manifest in various forms based on conditions, much like quantum states hold multiple potentials until interaction specifies an outcome.",
        dependent: "Dependent Origination explains that nothing exists independently—all phenomena arise in dependence upon conditions and relations. 'Because this exists, that exists; when this ceases, that ceases,' describing reality as an interconnected web rather than independent entities.",
        nonself: "Anatta teaches there is no fixed, independent 'self'—only a process of continuous change arising from various conditions and relationships. This challenges the notion of permanent, unchanging entities and emphasizes the relational nature of existence.",
        entanglement: "When two particles become entangled, they behave as a single system regardless of distance. Measuring one particle instantaneously correlates with the other, demonstrating profound non-local interconnectedness that mirrors Buddhist interdependence."
      }
    },
    {
      id: "taoist",
      name: "Taoist Philosophy",
      period: "6th century BCE - Present",
      region: "China",
      icon: "☯️",
      color: "from-cyan-500/20 to-blue-500/20",
      borderColor: "border-cyan-500/30",
      core: ["The Tao (The Way)", "Wu Wei (Effortless Action)", "Yin-Yang (Duality)", "Natural Harmony"],
      quantum: [
        "Wu Wei parallels the Principle of Least Action in physics",
        "Yin-Yang mirrors wave-particle duality",
        "Quantum entanglement visualized as yin-yang symbol",
        "Constant motion at quantum level reflects 'nothing rests; everything moves'"
      ],
      pioneers: ["Fritjof Capra", "David Bohm"],
      teachings: {
        tao: "The Tao represents the fundamental, ineffable principle underlying all existence. The Tao Te Ching opens with 'The Tao that can be told is not the eternal Tao,' emphasizing that ultimate reality transcends conceptual understanding. The Tao is the source of all things and the natural order of the universe.",
        wuwei: "Wu Wei embodies achieving through minimal effort by aligning actions with the natural flow of the universe. It doesn't mean doing nothing, but rather acting in harmony with natural processes without force or resistance. Wu Wei finds a parallel in the Principle of Least Action—nature follows paths requiring minimum energy.",
        yinyang: "Yin-Yang represents fundamental duality and complementarity in all existence. Yin and Yang are equal, opposite complements that signify the harmony of the universe. One cannot exist without the other, creating a dynamic balance that drives all change and transformation.",
        duality: "Wave-particle duality in quantum mechanics mirrors the Yin-Yang principle. Light and matter exhibit both wave-like and particle-like properties depending on observation, demonstrating fundamental complementarity. Scientists have visualized quantum entanglement in the shape of a yin-yang symbol."
      }
    },
    {
      id: "hermetic",
      name: "Hermetic Philosophy",
      period: "1st-3rd century CE",
      region: "Egypt/Greece",
      icon: "🜏",
      color: "from-yellow-500/20 to-amber-500/20",
      borderColor: "border-yellow-500/30",
      core: ["Mentalism", "Correspondence", "Vibration", "Polarity", "Rhythm", "Cause & Effect", "Gender"],
      quantum: [
        "Mentalism validated by observer effect—consciousness collapses wave functions",
        "Correspondence parallels holographic principle—each part contains the whole",
        "Vibration aligns with quantum field theory—all is energy in motion",
        "Polarity manifests in wave-particle duality and matter-antimatter pairs"
      ],
      pioneers: ["Max Planck", "Niels Bohr"],
      teachings: {
        mentalism: "'The ALL is Mind; the Universe is Mental.' This principle teaches that the universe is a mental creation, with consciousness as fundamental reality. All phenomena arise within universal mind, making thought the primary creative force.",
        correspondence: "'As above, so below; as below, so above.' This principle establishes that patterns repeat across all scales of existence, from the cosmic to the quantum. What occurs at one level mirrors what occurs at others, suggesting a fractal, holographic universe.",
        vibration: "'Nothing rests; everything moves; everything vibrates.' This ancient teaching anticipated modern physics' understanding that all matter is in constant motion at the quantum level. Different rates of vibration create different manifestations of energy and matter.",
        principles: "The Seven Hermetic Principles—Mentalism, Correspondence, Vibration, Polarity, Rhythm, Cause and Effect, and Gender—describe fundamental laws by which reality operates. Each principle finds remarkable parallels in modern quantum physics and field theory."
      }
    },
    {
      id: "indigenous",
      name: "Indigenous Wisdom",
      period: "Ancient - Present",
      region: "Global",
      icon: "🌍",
      color: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/30",
      core: ["Dreamtime", "Interconnectedness", "Sacred Geometry", "Wakan (Sacred Power)", "Circular Time"],
      quantum: [
        "Non-linear time aligns with quantum mechanics' challenge to classical time",
        "Interconnectedness validated by quantum entanglement",
        "Sacred geometry corresponds to patterns in quantum mechanics",
        "Dreaming as knowledge transmission parallels consciousness in quantum physics"
      ],
      pioneers: ["Contemporary Indigenous Scientists", "Quantum Social Theorists"],
      teachings: {
        dreamtime: "Dreamtime represents an expansive consciousness dealing with everything from the meaning of life to the nature of reality. In Aboriginal culture, time is not linear but cyclical and interconnected. The Dreaming is both the past (creation time) and an eternal present, accessible through ceremony, art, and connection with land.",
        interconnected: "All things are related and connected in a sacred web of life. This worldview recognizes profound relationships between humans, nature, cosmos, and spirit. The Lakota phrase 'Mitakuye Oyasin' (All My Relations) expresses this fundamental interconnection that quantum entanglement now validates scientifically.",
        geometry: "Sacred Geometry appears across Indigenous cultures as a language for understanding universal patterns. From medicine wheels to sand paintings, Indigenous peoples recognized that geometric patterns encode fundamental truths about reality, consciousness, and the structure of existence.",
        wakan: "Wakan means 'sacred' or 'mysterious power' and describes the spiritual energy pervading all existence. This concept parallels quantum field theory's understanding of fields as fundamental reality underlying all phenomena, suggesting Indigenous wisdom anticipated modern physics."
      }
    }
  ];

  const modernPioneers = [
    {
      name: "David Bohm",
      years: "1917-1992",
      contribution: "Implicate & Explicate Order",
      description: "Proposed that underlying physical appearances (explicate order) exists a deeper, hidden implicate order. This revolutionary concept suggests reality functions like a hologram, where each part contains information about the whole. Bohm argued that consciousness and quantum mechanics share the implicate order in common.",
      key: "Holomovement—the undivided wholeness in flowing movement from which both matter and consciousness emerge."
    },
    {
      name: "Roger Penrose & Stuart Hameroff",
      years: "1990s - Present",
      contribution: "Orchestrated Objective Reduction (Orch OR)",
      description: "Developed the theory that consciousness involves non-computational quantum processes in brain microtubules. Proposed that quantum superpositions reach a threshold related to quantum gravity and collapse, creating conscious moments. Suggests consciousness is a fundamental feature of the universe that pre-dates life.",
      key: "Microtubules in neurons maintain quantum coherence, acting as quantum computers in the brain."
    },
    {
      name: "Fritjof Capra",
      years: "1975 - Present",
      contribution: "The Tao of Physics",
      description: "Wrote the groundbreaking book exploring parallels between modern physics and Eastern mysticism. Argued that quantum mechanics and relativity reveal a worldview similar to ancient Eastern philosophy, with both recognizing the fundamental interconnectedness of all things and the unity of observer and observed.",
      key: "Modern physics and Eastern mysticism describe the same reality through different methodologies."
    },
    {
      name: "Erwin Schrödinger",
      years: "1887-1961",
      contribution: "Vedanta & Quantum Mechanics",
      description: "Deeply influenced by Vedanta philosophy, Schrödinger believed in the unity of consciousness. Famous for stating 'Consciousness is a singular of which the plural is unknown.' His wave equation became foundational to quantum mechanics while his philosophical work explored consciousness as fundamental.",
      key: "Integrated Vedic concepts of unified consciousness into quantum mechanical thinking."
    }
  ];

  const quantumConcepts = [
    {
      concept: "Observer Effect",
      physics: "The act of measurement affects the quantum system, collapsing the wave function into a definite state.",
      wisdom: "Ancient teachings that conscious observation manifests reality, as seen in Vedic philosophy and Buddhist mindfulness.",
      icon: <Eye className="w-6 h-6" />
    },
    {
      concept: "Quantum Entanglement",
      physics: "Particles remain connected regardless of distance; measuring one instantaneously affects the other.",
      wisdom: "Universal interconnectedness taught in all ancient traditions—'All My Relations,' dependent origination, the Tao.",
      icon: <Infinity className="w-6 h-6" />
    },
    {
      concept: "Wave-Particle Duality",
      physics: "Matter exhibits both wave-like and particle-like properties depending on observation.",
      wisdom: "Yin-Yang duality, Hermetic polarity, and the teaching that opposites are unified aspects of one reality.",
      icon: <Waves className="w-6 h-6" />
    },
    {
      concept: "Superposition",
      physics: "Particles exist in multiple states simultaneously until measurement collapses them to one state.",
      wisdom: "Śūnyatā (emptiness)—phenomena lack fixed properties and hold potentiality until conditions manifest them.",
      icon: <Atom className="w-6 h-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PortfolioLink />
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-transparent to-transparent" />
        
        <div className="container relative py-16 md:py-24">
          <Link href="/">
            <Button variant="ghost" className="mb-8 text-amber-200 hover:text-amber-100 hover:bg-amber-500/10">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>

          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-4">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-sm text-amber-200 font-medium">Ancient Wisdom Meets Modern Science</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold bg-gradient-to-r from-amber-200 via-amber-100 to-amber-200 bg-clip-text text-transparent leading-tight">
              The Convergence of<br />Ancient Wisdom & Quantum Physics
            </h1>
            
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              For millennia, ancient wisdom traditions have taught profound truths about consciousness, interconnectedness, and the nature of reality. Modern quantum physics is now validating these insights through mathematical precision and experimental evidence, revealing a remarkable convergence of human knowledge across time and culture.
            </p>
          </div>
        </div>
      </div>

      {/* Five Traditions - Detailed Cards */}
      <div className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-amber-100 mb-4">Five Ancient Traditions</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Explore how five major wisdom traditions anticipated modern quantum discoveries
          </p>
        </div>

        <div className="grid gap-8 max-w-6xl mx-auto">
          {traditions.map((tradition) => (
            <Card 
              key={tradition.id}
              className={`bg-gradient-to-br ${tradition.color} border-2 ${tradition.borderColor} backdrop-blur-sm overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-amber-500/10`}
            >
              <div className="p-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="text-6xl">{tradition.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-serif font-bold text-amber-100 mb-2">{tradition.name}</h3>
                    <div className="flex gap-4 text-sm text-slate-400 mb-4">
                      <span>📅 {tradition.period}</span>
                      <span>🌍 {tradition.region}</span>
                    </div>
                  </div>
                </div>

                {/* Core Teachings */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-amber-200 mb-3 flex items-center gap-2">
                    <Book className="w-5 h-5" />
                    Core Teachings
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {tradition.core.map((teaching, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-slate-300">
                        <span className="text-amber-400 mt-1">•</span>
                        <span>{teaching}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Detailed Teachings */}
                <div className="mb-6 space-y-4 bg-slate-900/40 rounded-lg p-6 border border-slate-700/50">
                  {Object.entries(tradition.teachings).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <h5 className="text-amber-300 font-semibold capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</h5>
                      <p className="text-slate-300 leading-relaxed text-sm">{value}</p>
                    </div>
                  ))}
                </div>

                {/* Quantum Connections */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-amber-200 mb-3 flex items-center gap-2">
                    <Atom className="w-5 h-5" />
                    Quantum Physics Connections
                  </h4>
                  <div className="space-y-2">
                    {tradition.quantum.map((connection, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-slate-300 bg-slate-800/40 rounded p-3">
                        <span className="text-amber-400 font-bold text-lg">→</span>
                        <span className="text-sm leading-relaxed">{connection}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Influenced Pioneers */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 mb-2">Influenced Modern Pioneers:</h4>
                  <div className="flex flex-wrap gap-2">
                    {tradition.pioneers.map((pioneer, idx) => (
                      <span key={idx} className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs text-amber-200">
                        {pioneer}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quantum Concepts Bridge */}
      <div className="container py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-amber-100 mb-4">The Bridge: Quantum Concepts</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Key quantum physics discoveries that validate ancient wisdom
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {quantumConcepts.map((item, idx) => (
              <Card key={idx} className="bg-slate-900/60 border-2 border-amber-500/20 backdrop-blur-sm hover:border-amber-500/40 transition-all">
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-amber-500/10 rounded-lg text-amber-400">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-amber-100">{item.concept}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-cyan-300 mb-1">Modern Physics:</h4>
                      <p className="text-sm text-slate-300 leading-relaxed">{item.physics}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-amber-300 mb-1">Ancient Wisdom:</h4>
                      <p className="text-sm text-slate-300 leading-relaxed">{item.wisdom}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Modern Pioneers */}
      <div className="container py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-amber-100 mb-4">Modern Pioneers</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Scientists and philosophers who bridged ancient wisdom and modern physics
            </p>
          </div>

          <div className="grid gap-6">
            {modernPioneers.map((pioneer, idx) => (
              <Card key={idx} className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-2 border-amber-500/20 backdrop-blur-sm hover:border-amber-500/40 transition-all">
                <div className="p-8">
                  <div className="flex items-start gap-6 mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-serif font-bold text-amber-100 mb-1">{pioneer.name}</h3>
                      <p className="text-sm text-slate-400 mb-2">{pioneer.years}</p>
                      <p className="text-lg text-amber-300 font-semibold mb-4">{pioneer.contribution}</p>
                    </div>
                  </div>
                  
                  <p className="text-slate-300 leading-relaxed mb-4">{pioneer.description}</p>
                  
                  <div className="bg-amber-500/10 border-l-4 border-amber-500 p-4 rounded">
                    <p className="text-sm text-amber-200 italic">
                      <span className="font-semibold">Key Insight:</span> {pioneer.key}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Convergence Summary */}
      <div className="container py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-amber-900/20 to-amber-800/20 border-2 border-amber-500/30 backdrop-blur-sm">
            <div className="p-8 md:p-12 space-y-6">
              <h2 className="text-3xl font-serif font-bold text-amber-100 text-center mb-6">The Convergence</h2>
              
              <div className="space-y-4 text-slate-300">
                <p className="leading-relaxed">
                  All five wisdom traditions converge on fundamental insights that quantum physics is now validating through mathematical precision and experimental evidence. These ancient teachings, developed through contemplation, meditation, and direct experience, anticipated discoveries that modern physics has only recently confirmed.
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    "Consciousness as Fundamental",
                    "Universal Interconnectedness",
                    "Observer-Dependent Reality",
                    "Non-Duality & Unity",
                    "Vibration & Energy",
                    "Holographic Nature",
                    "Cyclical Patterns"
                  ].map((insight, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-slate-900/40 rounded p-3">
                      <span className="text-amber-400 text-xl">✦</span>
                      <span className="text-sm font-medium">{insight}</span>
                    </div>
                  ))}
                </div>
                
                <p className="leading-relaxed text-center italic text-amber-200 pt-4">
                  "This convergence suggests that human consciousness, when properly cultivated, can access deep truths about the nature of reality—truths that transcend culture, time, and methodology."
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* CTA to Tools */}
      <div className="container py-16 pb-24">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-serif font-bold text-amber-100">
            Explore These Insights Yourself
          </h2>
          <p className="text-lg text-slate-400">
            Use our interactive tools to explore consciousness, synchronicity, and the quantum nature of reality
          </p>
          <Link href="/tools">
            <Button size="lg" className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold px-8 py-6 text-lg">
              Explore Interactive Tools
              <Sparkles className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
