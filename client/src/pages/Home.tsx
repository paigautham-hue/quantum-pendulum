import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ArrowDown, Brain, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { Streamdown } from "streamdown";
import EnhancedPendulum from "@/components/EnhancedPendulum";
import PortfolioLink from "@/components/PortfolioLink";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Home() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [shareOpen, setShareOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [expTitle, setExpTitle] = useState("");
  const [expCategory, setExpCategory] = useState("");
  const [expContent, setExpContent] = useState("");
  const [expAnonymous, setExpAnonymous] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ role: string; content: string }>>([]);
  const [isTyping, setIsTyping] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleShareExperience = () => {
    // TODO: Implement share experience functionality
    setShareOpen(false);
  };

  const handleChat = () => {
    if (!chatMessage.trim()) return;
    // TODO: Implement AI chat functionality
    setChatMessage("");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Portfolio Link */}
      <PortfolioLink />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden cosmic-bg">
        {/* Enhanced Animated Pendulum */}
        <EnhancedPendulum />

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl animate-fadeIn">
          <h1 className="mb-6">The Quantum Pendulum</h1>
          <p className="text-xl md:text-2xl text-foreground/90 mb-8 leading-relaxed">
            Explore the profound connections between Carl Jung's collective unconscious, 
            quantum consciousness, and the nature of time itself.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button onClick={() => scrollToSection("jung")} size="lg" className="glow-gold">
              Begin Journey <ArrowDown className="ml-2" />
            </Button>
            <Button onClick={() => navigate("/tools")} size="lg" variant="outline">
              Explore Tools
            </Button>
            <Button onClick={() => navigate("/ancient-wisdom")} size="lg" variant="outline">
              Ancient Wisdom
            </Button>
            <Button onClick={() => navigate("/books")} size="lg" variant="outline" className="border-primary/40">
              Books & Concepts
            </Button>
            <Button onClick={() => navigate("/dashboard")} size="lg" variant="outline">
              <Brain className="mr-2" /> My Dashboard
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <ArrowDown className="text-primary" size={32} />
        </div>
      </section>

      {/* Section 2: Jung's Collective Unconscious */}
      <section id="jung" className="py-20 px-4">
        <div className="container max-w-6xl">
          <h2 className="text-center mb-12 gold-foil">Jung's Collective Unconscious</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Left: Text content */}
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                Carl Jung discovered that far beneath our personal unconscious lies a deeper 
                layer—the <span className="gold-foil font-semibold">collective unconscious</span>—
                a universal psychic inheritance shared by all humanity.
              </p>

              <div className="space-y-4">
                <div className="glass-card p-4 rounded-lg">
                  <h4 className="text-primary font-semibold mb-2">Archetypes</h4>
                  <p className="text-sm text-foreground/80">Universal patterns and symbols: Self, Shadow, Anima/Animus, Persona</p>
                </div>

                <div className="glass-card p-4 rounded-lg">
                  <h4 className="text-primary font-semibold mb-2">Symbols & Dreams</h4>
                  <p className="text-sm text-foreground/80">The language of the unconscious, speaking in images and metaphors</p>
                </div>

                <div className="glass-card p-4 rounded-lg">
                  <h4 className="text-primary font-semibold mb-2">Synchronicity</h4>
                  <p className="text-sm text-foreground/80">Meaningful coincidences that reveal acausal connections between psyche and matter</p>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                Jung proposed that certain universal patterns—archetypes—exist in the collective unconscious 
                and manifest across cultures through myths, dreams, and symbols. These archetypes shape our 
                experiences and connect us to a deeper layer of reality.
              </p>
              <p className="text-foreground/80">
                His concept of synchronicity suggests that events can be meaningfully related without causal 
                connection, pointing to an underlying order that transcends our ordinary understanding of time and space.
              </p>
            </div>
          </div>

          {/* Key Figures */}
          <div className="glass-card p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Key Figures</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <p className="font-semibold text-primary">Carl Jung</p>
                <p className="text-sm text-foreground/70">Founder of analytical psychology</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Marie-Louise von Franz</p>
                <p className="text-sm text-foreground/70">Jung's closest collaborator</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Joseph Campbell</p>
                <p className="text-sm text-foreground/70">Mythologist, Hero's Journey</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Quantum Consciousness */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container max-w-6xl">
          <h2 className="text-center mb-12 gold-foil">Quantum Consciousness</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Left: Content */}
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                Quantum physics reveals that the act of <span className="gold-foil font-semibold">observation</span> 
                fundamentally shapes reality at the subatomic level, suggesting consciousness plays a 
                primary role in the fabric of existence.
              </p>

              <div className="space-y-4">
                <div className="glass-card p-4 rounded-lg">
                  <h4 className="text-primary font-semibold mb-2">Quantum Basics</h4>
                  <p className="text-sm text-foreground/80">Superposition, entanglement, wave-particle duality, observer effect</p>
                </div>

                <div className="glass-card p-4 rounded-lg">
                  <h4 className="text-primary font-semibold mb-2">Observer Effect</h4>
                  <p className="text-sm text-foreground/80">Measurement collapses the wave function—consciousness shapes reality</p>
                </div>

                <div className="glass-card p-4 rounded-lg">
                  <h4 className="text-primary font-semibold mb-2">Quantum Theories</h4>
                  <p className="text-sm text-foreground/80">Penrose-Hameroff Orch OR, quantum brain dynamics, holographic universe</p>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                Leading physicists and neuroscientists propose that consciousness may arise from quantum 
                processes in the brain, particularly in microtubules within neurons. This suggests that 
                our minds are directly connected to the quantum field.
              </p>
              <p className="text-foreground/80">
                The double-slit experiment demonstrates that particles behave differently when observed, 
                implying that consciousness is not merely a passive observer but an active participant 
                in creating reality.
              </p>
            </div>
          </div>

          {/* Key Scientists */}
          <div className="glass-card p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Key Scientists</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <p className="font-semibold text-primary">Roger Penrose</p>
                <p className="text-sm text-foreground/70">Physicist, Orch OR theory</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Stuart Hameroff</p>
                <p className="text-sm text-foreground/70">Anesthesiologist, quantum consciousness</p>
              </div>
              <div>
                <p className="font-semibold text-primary">David Bohm</p>
                <p className="text-sm text-foreground/70">Physicist, implicate order</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: The Bridge */}
      <section className="py-20 px-4">
        <div className="container max-w-6xl">
          <h2 className="text-center mb-12 gold-foil">The Bridge: Where Jung Meets Quantum</h2>
          
          <div className="max-w-4xl mx-auto space-y-8">
            <p className="text-xl leading-relaxed text-center">
              Jung's collective unconscious and quantum consciousness theories converge on a profound insight: 
              <span className="gold-foil font-semibold"> consciousness is fundamental to reality</span>, 
              not merely an emergent property of matter.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-primary">Synchronicity ↔ Entanglement</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80">
                    Jung's synchronicity parallels quantum entanglement—both describe non-local connections 
                    that transcend space and time, suggesting an underlying unity to reality.
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-primary">Archetypes ↔ Wave Functions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80">
                    Archetypes exist as potentials in the collective unconscious, much like quantum 
                    wave functions exist in superposition until observed and collapsed into specific forms.
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-primary">Psyche ↔ Quantum Field</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80">
                    The collective unconscious may be understood as a psychic field, analogous to quantum 
                    fields in physics—an invisible substrate connecting all consciousness.
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-primary">Observer ↔ Consciousness</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80">
                    Both frameworks place consciousness at the center—Jung through individuation, 
                    quantum physics through the observer effect that collapses possibilities into reality.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="glass-card p-6 rounded-lg mt-8">
              <p className="text-lg leading-relaxed">
                Wolfgang Pauli, Nobel Prize-winning physicist and Jung's collaborator, explored these 
                connections deeply. Their correspondence reveals a shared conviction that psyche and 
                matter are two aspects of a unified reality—what Pauli called the 
                <span className="gold-foil font-semibold"> "unus mundus"</span> or "one world."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Consciousness Folding Into Time */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container max-w-6xl">
          <h2 className="text-center mb-12 gold-foil">Consciousness Folding Into Time</h2>
          
          <div className="max-w-4xl mx-auto space-y-8">
            <p className="text-xl leading-relaxed text-center">
              What if consciousness doesn't exist <em>in</em> time, but time exists <em>in</em> consciousness? 
              Both quantum physics and mystical traditions suggest that our linear experience of time 
              may be an illusion created by the observing mind.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass-card p-6 rounded-lg">
                <h4 className="text-primary font-semibold mb-3">Eternal Now</h4>
                <p className="text-sm text-foreground/80">
                  Quantum mechanics suggests all moments exist simultaneously in superposition. 
                  Consciousness "collapses" this eternal now into a sequential experience.
                </p>
              </div>

              <div className="glass-card p-6 rounded-lg">
                <h4 className="text-primary font-semibold mb-3">Retrocausality</h4>
                <p className="text-sm text-foreground/80">
                  Experiments show quantum effects can work backwards in time. The future may 
                  influence the past, suggesting time's arrow is not absolute.
                </p>
              </div>

              <div className="glass-card p-6 rounded-lg">
                <h4 className="text-primary font-semibold mb-3">Timeless Mind</h4>
                <p className="text-sm text-foreground/80">
                  Meditation and psychedelic experiences reveal states where time dissolves. 
                  Consciousness may access a dimension beyond temporal flow.
                </p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">The Pendulum Metaphor</h3>
              <p className="text-lg leading-relaxed mb-4">
                The pendulum represents consciousness oscillating between the quantum realm of infinite 
                possibility and the classical realm of manifest reality. Each swing is a moment of 
                observation, collapsing the wave function of potential into the particle of experience.
              </p>
              <p className="text-foreground/80">
                Just as a pendulum traces a path through space-time, consciousness traces a path through 
                the field of all possibilities, creating the narrative we call "life." But the pendulum's 
                motion is deterministic only when observed—left unobserved, it exists in quantum superposition, 
                simultaneously swinging in all possible directions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Share Experience + AI Chat */}
      <section className="py-20 px-4">
        <div className="container max-w-4xl">
          <h2 className="text-center mb-12 gold-foil">Join the Exploration</h2>
          
          <p className="text-xl text-center mb-12 leading-relaxed">
            Share your experiences with synchronicity, quantum insights, or timeless moments. 
            Or ask the AI Oracle about consciousness, Jung, quantum physics, and the mysteries of existence.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-16">
            <Dialog open={shareOpen} onOpenChange={setShareOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="glow-gold">
                  <Share2 className="mr-2" /> Share Experience
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Share Your Experience</DialogTitle>
                  <DialogDescription>
                    Share a moment of synchronicity, quantum insight, or consciousness exploration with the community.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div>
                    <Label>Title</Label>
                    <Input 
                      value={expTitle} 
                      onChange={(e) => setExpTitle(e.target.value)}
                      placeholder="Give your experience a title..."
                    />
                  </div>

                  <div>
                    <Label>Category</Label>
                    <Select value={expCategory} onValueChange={setExpCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="synchronicity">Synchronicity</SelectItem>
                        <SelectItem value="dream">Dream</SelectItem>
                        <SelectItem value="meditation">Meditation</SelectItem>
                        <SelectItem value="psychedelic">Psychedelic</SelectItem>
                        <SelectItem value="intuition">Intuition</SelectItem>
                        <SelectItem value="timeless_moment">Timeless Moment</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Your Experience</Label>
                    <Textarea 
                      value={expContent} 
                      onChange={(e) => setExpContent(e.target.value)}
                      rows={6}
                      placeholder="Describe your experience..."
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Switch checked={expAnonymous} onCheckedChange={setExpAnonymous} />
                    <Label>Share anonymously</Label>
                  </div>

                  <Button onClick={handleShareExperience} className="w-full">
                    Share Experience
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={chatOpen} onOpenChange={setChatOpen}>
              <DialogTrigger asChild>
                <Button size="lg" variant="outline">
                  <MessageCircle className="mr-2" /> Ask the Oracle
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[80vh]">
                <DialogHeader>
                  <DialogTitle>AI Oracle</DialogTitle>
                  <DialogDescription>
                    Ask about Jung, quantum consciousness, synchronicity, or your personal journey.
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col h-[500px]">
                  <div className="flex-1 overflow-y-auto space-y-4 p-4">
                    {chatHistory.map((msg, idx) => (
                      <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-3 rounded-lg ${
                          msg.role === 'user' 
                            ? 'bg-primary text-primary-foreground' 
                            : 'glass-card'
                        }`}>
                          <Streamdown>{msg.content}</Streamdown>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="glass-card p-3 rounded-lg">
                          <span className="animate-pulse">Thinking...</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 p-4 border-t border-border">
                    <Input 
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleChat()}
                      placeholder="Ask your question..."
                    />
                    <Button onClick={handleChat} disabled={isTyping}>
                      Send
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>
    </div>
  );
}
