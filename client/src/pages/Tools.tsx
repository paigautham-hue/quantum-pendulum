import { Button } from "@/components/ui/button";
import PortfolioLink from "@/components/PortfolioLink";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Atom, BookOpen, Brain, Clock, Hexagon, Home, Map, Moon, PenTool, Sparkles, TrendingUp, Waves, Zap } from "lucide-react";
import { useLocation } from "wouter";

const TOOLS = [
  {
    title: "Archetype Quiz",
    description: "Discover your dominant Jungian archetypes and shadow aspects",
    icon: Sparkles,
    path: "/tools/archetypes",
    color: "#F59E0B",
    available: true,
  },
  {
    title: "Dream Journal",
    description: "Record dreams and receive AI-powered Jungian interpretations",
    icon: Moon,
    path: "/tools/dreams",
    color: "#8B5CF6",
    available: true,
  },
  {
    title: "Synchronicity Tracker",
    description: "Log meaningful coincidences and discover patterns",
    icon: Zap,
    path: "/tools/synchronicity",
    color: "#EC4899",
    available: true,
  },
  {
    title: "Meditation Timer",
    description: "Guided meditations with binaural beats and Schumann resonance",
    icon: Clock,
    path: "/tools/meditation",
    color: "#10B981",
    available: true,
  },
  {
    title: "Consciousness Journal",
    description: "Private journaling with AI insights on your evolution",
    icon: PenTool,
    path: "/tools/journal",
    color: "#6366F1",
    available: true,
  },
  {
    title: "Knowledge Library",
    description: "Curated books, research papers, and timeline",
    icon: BookOpen,
    path: "/tools/library",
    color: "#F97316",
    available: true,
  },
  {
    title: "Consciousness Timeline",
    description: "Interactive journey through history of consciousness theories",
    icon: TrendingUp,
    path: "/tools/timeline",
    color: "#14B8A6",
    available: true,
  },
  {
    title: "Collective Map",
    description: "Visualize global community of consciousness explorers",
    icon: Map,
    path: "/tools/map",
    color: "#06B6D4",
    available: true,
  },
  {
    title: "3D Pendulum",
    description: "Interactive physics simulation of consciousness oscillation",
    icon: Activity,
    path: "/tools/pendulum",
    color: "#D4AF37",
    available: true,
  },
  {
    title: "Sacred Geometry",
    description: "Generate Flower of Life, Metatron's Cube, Sri Yantra",
    icon: Hexagon,
    path: "/tools/geometry",
    color: "#F59E0B",
    available: true,
  },
  {
    title: "Quantum Experiments",
    description: "Interactive demonstrations of double-slit, entanglement, observer effect",
    icon: Atom,
    path: "/tools/quantum",
    color: "#8B5CF6",
    available: true,
  },
  {
    title: "Brainwave Visualizer",
    description: "Explore five brainwave frequencies and consciousness states",
    icon: Waves,
    path: "/tools/brainwaves",
    color: "#FF0080",
    available: true,
  },
];

export default function Tools() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <PortfolioLink />
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Home
          </Button>
        </div>

        <div className="text-center mb-12">
          <Brain className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Consciousness Tools</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            A comprehensive suite of tools for exploring your psyche, tracking synchronicities, 
            and deepening your understanding of consciousness.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Card
                key={tool.path}
                className="glass-card hover:border-primary/50 transition-all cursor-pointer group"
                onClick={() => tool.available && setLocation(tool.path)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div
                      className="p-3 rounded-lg mb-4 group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: `${tool.color}20` }}
                    >
                      <Icon className="h-6 w-6" style={{ color: tool.color }} />
                    </div>
                    {!tool.available && (
                      <span className="text-xs px-2 py-1 bg-muted rounded-full">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">
                    {tool.title}
                  </CardTitle>
                  <CardDescription className="text-foreground/70">
                    {tool.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    Open Tool
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
