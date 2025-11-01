import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Home, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

const BOOKS = [
  {
    title: "The Archetypes and the Collective Unconscious",
    author: "Carl Jung",
    year: 1959,
    description: "Jung's seminal work on archetypes, exploring the universal patterns that exist in the collective unconscious of humanity.",
    category: "Jungian Psychology",
  },
  {
    title: "The Tao of Physics",
    author: "Fritjof Capra",
    year: 1975,
    description: "Groundbreaking exploration of parallels between modern physics and Eastern mysticism, particularly Buddhism and Taoism.",
    category: "Quantum Consciousness",
  },
  {
    title: "Synchronicity: An Acausal Connecting Principle",
    author: "Carl Jung",
    year: 1952,
    description: "Jung's exploration of meaningful coincidences and the principle of synchronicity as a fundamental aspect of reality.",
    category: "Jungian Psychology",
  },
  {
    title: "The Holographic Universe",
    author: "Michael Talbot",
    year: 1991,
    description: "Explores the theory that the universe is a giant hologram, connecting quantum physics with consciousness and mystical experiences.",
    category: "Quantum Consciousness",
  },
  {
    title: "Wholeness and the Implicate Order",
    author: "David Bohm",
    year: 1980,
    description: "Physicist David Bohm's theory of the implicate order—a deeper level of reality where everything is interconnected.",
    category: "Quantum Physics",
  },
  {
    title: "The Self-Aware Universe",
    author: "Amit Goswami",
    year: 1993,
    description: "Proposes that consciousness, not matter, is the ground of all being, integrating quantum physics with Vedantic philosophy.",
    category: "Quantum Consciousness",
  },
];

const PAPERS = [
  {
    title: "Quantum Approaches to Consciousness",
    authors: "Harald Atmanspacher",
    journal: "Stanford Encyclopedia of Philosophy",
    year: 2020,
    description: "Comprehensive review of quantum theories of consciousness, including Penrose-Hameroff orchestrated objective reduction.",
  },
  {
    title: "The Conscious Universe",
    authors: "Dean Radin",
    journal: "Frontier Perspectives",
    year: 1997,
    description: "Meta-analysis of psi research suggesting consciousness has measurable effects on physical systems.",
  },
  {
    title: "Quantum Entanglement and the Collective Unconscious",
    authors: "Christian de Quincey",
    journal: "Journal of Consciousness Studies",
    year: 2010,
    description: "Explores potential connections between quantum entanglement and Jung's collective unconscious.",
  },
  {
    title: "Time, Consciousness, and Quantum Events",
    authors: "Henry Stapp",
    journal: "Foundations of Physics",
    year: 2007,
    description: "Examines the role of consciousness in quantum measurement and the nature of time.",
  },
];

const TIMELINE = [
  { year: "1500 BCE", event: "Vedic texts describe Brahman as unified consciousness", category: "Ancient" },
  { year: "500 BCE", event: "Buddha teaches emptiness (śūnyatā) and dependent origination", category: "Ancient" },
  { year: "400 BCE", event: "Taoism emerges with concepts of the Tao and yin-yang", category: "Ancient" },
  { year: "300 BCE", event: "Hermetic texts describe 'As above, so below'", category: "Ancient" },
  { year: "1900", event: "Max Planck discovers quantum of action, birth of quantum theory", category: "Modern" },
  { year: "1913", event: "Niels Bohr proposes quantum model of the atom", category: "Modern" },
  { year: "1925", event: "Heisenberg formulates uncertainty principle", category: "Modern" },
  { year: "1927", event: "Double-slit experiment demonstrates wave-particle duality", category: "Modern" },
  { year: "1935", event: "Einstein, Podolsky, Rosen publish EPR paradox; Schrödinger introduces entanglement", category: "Modern" },
  { year: "1944", event: "Schrödinger publishes 'What is Life?', connecting quantum mechanics to biology", category: "Modern" },
  { year: "1952", event: "Carl Jung publishes 'Synchronicity: An Acausal Connecting Principle'", category: "Modern" },
  { year: "1959", event: "Jung publishes 'The Archetypes and the Collective Unconscious'", category: "Modern" },
  { year: "1964", event: "John Bell proves quantum entanglement is real (Bell's theorem)", category: "Modern" },
  { year: "1975", event: "Fritjof Capra publishes 'The Tao of Physics'", category: "Modern" },
  { year: "1980", event: "David Bohm publishes 'Wholeness and the Implicate Order'", category: "Modern" },
  { year: "1989", event: "Roger Penrose proposes quantum consciousness theory", category: "Modern" },
  { year: "1991", event: "Michael Talbot publishes 'The Holographic Universe'", category: "Modern" },
  { year: "1993", event: "Amit Goswami publishes 'The Self-Aware Universe'", category: "Modern" },
  { year: "2022", event: "Nobel Prize awarded for experimental proof of quantum entanglement", category: "Modern" },
];

export default function KnowledgeLibrary() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<'books' | 'papers' | 'timeline'>('books');
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(BOOKS.map(b => b.category)))];
  const filteredBooks = filterCategory === 'All' ? BOOKS : BOOKS.filter(b => b.category === filterCategory);

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/tools")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Tools
          </Button>
        </div>

        <div className="text-center mb-12">
          <BookOpen className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Knowledge Library</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Curated collection of essential books, research papers, and a timeline of consciousness exploration.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="books">Books</TabsTrigger>
            <TabsTrigger value="papers">Research Papers</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>

          {/* Books Tab */}
          <TabsContent value="books">
            <div className="flex flex-wrap gap-2 justify-center mb-8">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={filterCategory === category ? 'default' : 'outline'}
                  onClick={() => setFilterCategory(category)}
                  size="sm"
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book, index) => (
                <Card key={index} className="glass-card hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">
                        {book.category}
                      </span>
                      <span className="text-xs text-foreground/60">{book.year}</span>
                    </div>
                    <CardTitle className="text-xl">{book.title}</CardTitle>
                    <CardDescription className="text-primary">{book.author}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-foreground/70 mb-4">{book.description}</p>
                    <Button variant="outline" size="sm" className="w-full">
                      <ExternalLink className="mr-2 h-3 w-3" />
                      Find Book
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Research Papers Tab */}
          <TabsContent value="papers">
            <div className="space-y-4">
              {PAPERS.map((paper, index) => (
                <Card key={index} className="glass-card">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{paper.title}</CardTitle>
                        <CardDescription>
                          {paper.authors} • {paper.journal} • {paper.year}
                        </CardDescription>
                      </div>
                      <Button variant="ghost" size="icon">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/70">{paper.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Timeline Tab */}
          <TabsContent value="timeline">
            <div className="max-w-4xl mx-auto">
              <div className="relative border-l-2 border-primary/30 pl-8 space-y-8">
                {TIMELINE.map((item, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-[41px] w-6 h-6 rounded-full bg-primary border-4 border-background"></div>
                    <Card className="glass-card">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{item.year}</CardTitle>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            item.category === 'Ancient' 
                              ? 'bg-amber-500/20 text-amber-500' 
                              : 'bg-blue-500/20 text-blue-500'
                          }`}>
                            {item.category}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-foreground/80">{item.event}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
