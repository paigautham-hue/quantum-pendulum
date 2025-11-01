import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Home, Moon, Plus, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Streamdown } from "streamdown";

export default function DreamJournal() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [symbols, setSymbols] = useState("");
  const [emotions, setEmotions] = useState("");
  const [interpretingId, setInterpretingId] = useState<number | null>(null);

  const utils = trpc.useUtils();
  const { data: dreams, isLoading } = trpc.dreams.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const createDream = trpc.dreams.create.useMutation({
    onSuccess: () => {
      toast.success("Dream saved!");
      setIsDialogOpen(false);
      setTitle("");
      setContent("");
      setSymbols("");
      setEmotions("");
      utils.dreams.list.invalidate();
    },
    onError: (error) => {
      toast.error("Failed to save dream: " + error.message);
    },
  });

  const getInterpretation = trpc.dreams.getInterpretation.useMutation({
    onSuccess: () => {
      toast.success("Interpretation generated!");
      setInterpretingId(null);
      utils.dreams.list.invalidate();
    },
    onError: (error) => {
      toast.error("Failed to generate interpretation: " + error.message);
      setInterpretingId(null);
    },
  });

  const deleteDream = trpc.dreams.delete.useMutation({
    onSuccess: () => {
      toast.success("Dream deleted");
      utils.dreams.list.invalidate();
    },
    onError: (error) => {
      toast.error("Failed to delete dream: " + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("Please fill in title and content");
      return;
    }
    createDream.mutate({ title, content, symbols, emotions });
  };

  const handleInterpret = (dreamId: number) => {
    setInterpretingId(dreamId);
    getInterpretation.mutate({ dreamId });
  };

  const handleDelete = (dreamId: number) => {
    if (confirm("Are you sure you want to delete this dream?")) {
      deleteDream.mutate({ dreamId });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen cosmic-bg py-12 px-4">
        <div className="container max-w-4xl">
          <div className="flex items-center justify-between mb-8">
            <Button variant="outline" onClick={() => setLocation("/tools")} size="sm">
              <Home className="mr-2 h-4 w-4" /> Tools
            </Button>
          </div>
          <Card className="glass-card text-center py-12">
            <CardHeader>
              <Moon className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-3xl">Dream Journal</CardTitle>
              <CardDescription className="text-lg">
                Please log in to record and interpret your dreams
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

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/tools")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Tools
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Record Dream
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Record a New Dream</DialogTitle>
                <DialogDescription>
                  Capture your dream while it's fresh in your memory
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="title">Dream Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Flying over the ocean"
                  />
                </div>
                <div>
                  <Label htmlFor="content">Dream Content</Label>
                  <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Describe your dream in detail..."
                    rows={6}
                  />
                </div>
                <div>
                  <Label htmlFor="symbols">Key Symbols (optional)</Label>
                  <Input
                    id="symbols"
                    value={symbols}
                    onChange={(e) => setSymbols(e.target.value)}
                    placeholder="e.g., water, bird, door"
                  />
                </div>
                <div>
                  <Label htmlFor="emotions">Emotions Felt (optional)</Label>
                  <Input
                    id="emotions"
                    value={emotions}
                    onChange={(e) => setEmotions(e.target.value)}
                    placeholder="e.g., fear, joy, confusion"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createDream.isPending}>
                    {createDream.isPending ? "Saving..." : "Save Dream"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="text-center mb-12">
          <Moon className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Dream Journal</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Record your dreams and receive AI-powered Jungian interpretations to explore your unconscious mind.
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-foreground/60">Loading dreams...</p>
          </div>
        ) : dreams && dreams.length > 0 ? (
          <div className="space-y-6">
            {dreams.map((dream) => (
              <Card key={dream.id} className="glass-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-2xl">{dream.title}</CardTitle>
                      <CardDescription>
                        {new Date(dream.createdAt).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(dream.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Dream Content</h4>
                    <p className="text-foreground/80 whitespace-pre-wrap">{dream.content}</p>
                  </div>

                  {dream.symbols && (
                    <div>
                      <h4 className="font-semibold mb-2">Key Symbols</h4>
                      <p className="text-foreground/70">{dream.symbols}</p>
                    </div>
                  )}

                  {dream.emotions && (
                    <div>
                      <h4 className="font-semibold mb-2">Emotions</h4>
                      <p className="text-foreground/70">{dream.emotions}</p>
                    </div>
                  )}

                  {dream.interpretation ? (
                    <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-primary" />
                        Jungian Interpretation
                      </h4>
                      <div className="prose prose-invert max-w-none">
                        <Streamdown>{dream.interpretation}</Streamdown>
                      </div>
                    </div>
                  ) : (
                    <Button
                      onClick={() => handleInterpret(dream.id)}
                      disabled={interpretingId === dream.id}
                      className="mt-4"
                    >
                      <Sparkles className="mr-2 h-4 w-4" />
                      {interpretingId === dream.id ? "Generating Interpretation..." : "Get AI Interpretation"}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="glass-card text-center py-12">
            <CardContent>
              <Moon className="h-16 w-16 text-foreground/40 mx-auto mb-4" />
              <p className="text-foreground/60 mb-4">No dreams recorded yet</p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> Record Your First Dream
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
