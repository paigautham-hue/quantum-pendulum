import { Button } from "@/components/ui/button";
import PortfolioLink from "@/components/PortfolioLink";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, BarChart3, Sparkles, Moon, Zap, PenTool, Clock } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Streamdown } from "streamdown";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const [generatingInsights, setGeneratingInsights] = useState(false);

  const { data: dreams } = trpc.dreams.list.useQuery(undefined, { enabled: isAuthenticated });
  const { data: synchronicities } = trpc.synchronicities.list.useQuery(undefined, { enabled: isAuthenticated });
  const { data: meditations } = trpc.meditations.list.useQuery(undefined, { enabled: isAuthenticated });
  const { data: journalEntries } = trpc.journal.list.useQuery(undefined, { enabled: isAuthenticated });
  const { data: insights } = trpc.dashboard.getInsights.useQuery(undefined, { enabled: isAuthenticated });

  const generateInsights = trpc.dashboard.generateInsights.useMutation({
    onSuccess: () => {
      setGeneratingInsights(false);
    },
    onError: () => {
      setGeneratingInsights(false);
    },
  });

  const handleGenerateInsights = () => {
    setGeneratingInsights(true);
    generateInsights.mutate();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen cosmic-bg py-12 px-4">
        <PortfolioLink />
        <div className="container max-w-4xl">
          <div className="flex items-center justify-between mb-8">
            <Button variant="outline" onClick={() => navigate("/")} size="sm">
              <Home className="mr-2 h-4 w-4" /> Home
            </Button>
          </div>
          <Card className="glass-card text-center py-12">
            <CardHeader>
              <BarChart3 className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-3xl">Dashboard</CardTitle>
              <CardDescription className="text-lg">
                Please log in to view your consciousness journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => window.location.href = getLoginUrl()}>
                Log In to Continue
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const stats = [
    { label: "Dreams Recorded", value: dreams?.length || 0, icon: Moon, color: "text-blue-400" },
    { label: "Synchronicities", value: synchronicities?.length || 0, icon: Zap, color: "text-yellow-400" },
    { label: "Meditations", value: meditations?.length || 0, icon: Clock, color: "text-green-400" },
    { label: "Journal Entries", value: journalEntries?.length || 0, icon: PenTool, color: "text-purple-400" },
  ];

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <PortfolioLink />
      <div className="container max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => navigate("/")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Home
          </Button>
          <Button onClick={() => navigate("/tools")}>
            View All Tools
          </Button>
        </div>

        <div className="text-center mb-12">
          <BarChart3 className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Your Consciousness Dashboard</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Welcome back, {user?.name || "Seeker"}. Track your journey through the realms of consciousness.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => (
            <Card key={stat.label} className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-foreground/70">
                  {stat.label}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold gold-foil">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Insights */}
        <Card className="glass-card mb-12">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-primary" />
                  AI-Powered Insights
                </CardTitle>
                <CardDescription>
                  Personalized analysis of your consciousness journey
                </CardDescription>
              </div>
              {!insights && (
                <Button onClick={handleGenerateInsights} disabled={generatingInsights}>
                  <Sparkles className="mr-2 h-4 w-4" />
                  {generatingInsights ? "Generating..." : "Generate Insights"}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {insights ? (
              <div className="prose prose-invert max-w-none">
                <Streamdown>{insights}</Streamdown>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-foreground/60 mb-4">
                  {generatingInsights 
                    ? "Analyzing your consciousness data..." 
                    : "Click the button above to generate personalized insights based on your dreams, synchronicities, meditations, and journal entries."}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Recent Dreams */}
          {dreams && dreams.length > 0 && (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Moon className="h-5 w-5 text-blue-400" />
                  Recent Dreams
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {dreams.slice(0, 3).map((dream) => (
                    <div key={dream.id} className="p-3 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-colors">
                      <h4 className="font-semibold text-sm mb-1">{dream.title}</h4>
                      <p className="text-xs text-foreground/60">
                        {new Date(dream.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" onClick={() => navigate("/tools/dreams")}>
                  View All Dreams
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Recent Synchronicities */}
          {synchronicities && synchronicities.length > 0 && (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-400" />
                  Recent Synchronicities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {synchronicities.slice(0, 3).map((sync) => (
                    <div key={sync.id} className="p-3 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-colors">
                      <p className="text-sm line-clamp-2">{sync.description}</p>
                      <p className="text-xs text-foreground/60 mt-1">
                        {new Date(sync.date).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" onClick={() => navigate("/tools/synchronicity")}>
                  View All Synchronicities
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Recent Journal Entries */}
          {journalEntries && journalEntries.length > 0 && (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PenTool className="h-5 w-5 text-purple-400" />
                  Recent Journal Entries
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {journalEntries.slice(0, 3).map((entry) => (
                    <div key={entry.id} className="p-3 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-colors">
                      {entry.title && <h4 className="font-semibold text-sm mb-1">{entry.title}</h4>}
                      <p className="text-xs text-foreground/60">
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" onClick={() => navigate("/tools/journal")}>
                  View All Entries
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Meditation Stats */}
          {meditations && meditations.length > 0 && (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-green-400" />
                  Meditation Practice
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-foreground/5">
                    <p className="text-sm text-foreground/70">Total Sessions</p>
                    <p className="text-2xl font-bold gold-foil">{meditations.length}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-foreground/5">
                    <p className="text-sm text-foreground/70">Total Minutes</p>
                    <p className="text-2xl font-bold gold-foil">
                      {meditations.reduce((sum, m) => sum + m.duration, 0)}
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4" onClick={() => navigate("/tools/meditation")}>
                  Start Meditation
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Empty State */}
        {(!dreams || dreams.length === 0) && 
         (!synchronicities || synchronicities.length === 0) && 
         (!meditations || meditations.length === 0) && 
         (!journalEntries || journalEntries.length === 0) && (
          <Card className="glass-card text-center py-12 mt-12">
            <CardContent>
              <BarChart3 className="h-16 w-16 text-foreground/40 mx-auto mb-4" />
              <p className="text-foreground/60 mb-4">
                Your consciousness journey begins here. Start exploring the tools to track your growth.
              </p>
              <Button onClick={() => navigate("/tools")}>
                Explore Tools
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
