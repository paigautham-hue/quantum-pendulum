import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import EnhancedPendulum from "@/components/EnhancedPendulum";
import PortfolioLink from "@/components/PortfolioLink";
import { 
  Brain, 
  BookOpen, 
  Sparkles, 
  BarChart3,
  ArrowRight,
  Atom,
  Moon,
  Infinity
} from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const { isAuthenticated, user } = useAuth();
  const [, setLocation] = useLocation();
  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      toast.success("Logged out successfully");
      window.location.href = "/";
    },
  });

  const navigationCards = [
    {
      icon: Sparkles,
      title: "Explore Tools",
      description: "12 interactive tools for consciousness exploration",
      path: "/tools",
      color: "#D4AF37"
    },
    {
      icon: BookOpen,
      title: "Ancient Wisdom",
      description: "5 traditions meeting quantum physics",
      path: "/ancient-wisdom",
      color: "#F0C050"
    },
    {
      icon: Brain,
      title: "Books & Concepts",
      description: "Deep insights from Capra and Bentov",
      path: "/books",
      color: "#D4AF37"
    },
    {
      icon: BarChart3,
      title: "My Dashboard",
      description: "Track your consciousness journey",
      path: "/dashboard",
      color: "#F0C050"
    }
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-foreground overflow-hidden">
      <PortfolioLink />
      
      {/* Auth Button - Top Right */}
      <div className="fixed top-4 right-4 z-50">
        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-medium text-[#fafafa]">{user?.name || "User"}</span>
              <span className="text-xs text-[#a0a0a0]">{user?.email}</span>
            </div>
            <Button
              onClick={() => logoutMutation.mutate()}
              variant="outline"
              size="sm"
              className="bg-card/80 backdrop-blur-sm border-primary/30 hover:border-primary/60 hover:bg-card/90"
            >
              Logout
            </Button>
          </div>
        ) : (
          <Button
            onClick={() => window.location.href = getLoginUrl()}
            className="bg-primary hover:bg-primary/90 text-black font-medium"
            size="sm"
          >
            Login
          </Button>
        )}
      </div>
      
      {/* Split Canvas Layout */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        
        {/* Left Panel - Pendulum Animation (40%) */}
        <div className="relative lg:w-[40%] h-[40vh] lg:h-screen bg-gradient-to-br from-[#000000] via-[#0a0a1a] to-[#000000] flex items-center justify-center border-r border-primary/10">
          <EnhancedPendulum />
          
          {/* Subtle decorative elements */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
        </div>

        {/* Right Panel - Editorial Content (60%) */}
        <div className="lg:w-[60%] bg-[#0f0f1f] flex items-center justify-center px-6 lg:px-16 py-16 lg:py-0">
          <div className="max-w-3xl w-full space-y-12">
            
            {/* Header Section */}
            <div className="space-y-8">
              {/* Eyebrow text - larger and more prominent */}
              <div className="flex items-center gap-3 text-primary text-lg lg:text-xl font-semibold tracking-widest uppercase pt-8">
                <Atom className="w-6 h-6" />
                <span>Where Science Meets Spirit</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] text-[#fafafa]">
                The Quantum
                <br />
                <span className="text-primary">Pendulum</span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl lg:text-2xl font-serif text-[#fafafa]/80 leading-relaxed max-w-2xl">
                Where Ancient Wisdom Meets Modern Physics
              </p>

              {/* Divider */}
              <div className="w-24 h-[2px] bg-gradient-to-r from-primary/60 to-transparent" />

              {/* Description */}
              <p className="text-lg text-[#a0a0a0] leading-[1.8] max-w-2xl">
                Explore the profound connections between Carl Jung's collective unconscious, 
                quantum consciousness, and the nature of time itself. Journey through ancient 
                wisdom traditions, interactive tools, and cutting-edge physics.
              </p>
            </div>

            {/* Navigation Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {navigationCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <Card
                    key={card.path}
                    onClick={() => setLocation(card.path)}
                    className="group relative bg-white/[0.02] backdrop-blur-sm border border-primary/20 hover:border-primary/40 transition-all duration-300 cursor-pointer overflow-hidden p-6 hover:bg-white/[0.04]"
                    style={{
                      animationDelay: `${index * 40}ms`
                    }}
                  >
                    {/* Hover glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Content */}
                    <div className="relative z-10 space-y-3">
                      <div className="flex items-start justify-between">
                        <div 
                          className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300"
                        >
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <ArrowRight className="w-5 h-5 text-primary/40 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-serif font-semibold text-[#fafafa] mb-2 group-hover:text-primary transition-colors duration-300">
                          {card.title}
                        </h3>
                        <p className="text-sm text-[#a0a0a0] leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    {/* Subtle border glow on hover */}
                    <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <div className="absolute inset-0 rounded-lg shadow-lg shadow-primary/20" />
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Key Concepts Preview */}
            <div className="pt-8 border-t border-primary/10">
              <div className="flex items-center gap-8 text-sm">
                <div className="flex items-center gap-2 text-[#a0a0a0]">
                  <Moon className="w-4 h-4 text-primary/60" />
                  <span>12 Interactive Tools</span>
                </div>
                <div className="flex items-center gap-2 text-[#a0a0a0]">
                  <Infinity className="w-4 h-4 text-primary/60" />
                  <span>5 Wisdom Traditions</span>
                </div>
                <div className="flex items-center gap-2 text-[#a0a0a0]">
                  <Atom className="w-4 h-4 text-primary/60" />
                  <span>Quantum Insights</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
