import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Home, PenTool, Plus, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Streamdown } from "streamdown";

export default function ConsciousnessJournal() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [generatingInsights, setGeneratingInsights] = useState<number | null>(null);

  const utils = trpc.useUtils();
  const { data: entries, isLoading } = trpc.journal.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const createEntry = trpc.journal.create.useMutation({
    onSuccess: () => {
      toast.success("Journal entry saved!");
      setIsDialogOpen(false);
      setTitle("");
      setContent("");
      setTags("");
      utils.journal.list.invalidate();
    },
    onError: (error) => {
      toast.error("Failed to save entry: " + error.message);
    },
  });

  const getInsights = trpc.journal.getInsights.useMutation({
    onSuccess: () => {
      toast.success("Insights generated!");
      setGeneratingInsights(null);
      utils.journal.list.invalidate();
    },
    onError: (error) => {
      toast.error("Failed to generate insights: " + error.message);
      setGeneratingInsights(null);
    },
  });

  const deleteEntry = trpc.journal.delete.useMutation({
    onSuccess: () => {
      toast.success("Entry deleted");
      utils.journal.list.invalidate();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      toast.error("Please write something");
      return;
    }
    createEntry.mutate({ title, content, tags });
  };

  const handleGenerateInsights = (entryId: number) => {
    setGeneratingInsights(entryId);
    getInsights.mutate({ entryId });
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
              <PenTool className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-3xl">Consciousness Journal</CardTitle>
              <CardDescription className="text-lg">
                Please log in to start journaling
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
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/tools")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Tools
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" /> New Entry
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>New Journal Entry</DialogTitle>
                <DialogDescription>
                  Reflect on your consciousness journey
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="title">Title (optional)</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Give your entry a title..."
                  />
                </div>
                <div>
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your thoughts, reflections, insights..."
                    rows={10}
                  />
                </div>
                <div>
                  <Label htmlFor="tags">Tags (optional)</Label>
                  <Input
                    id="tags"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="e.g., meditation, insight, growth"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createEntry.isPending}>
                    {createEntry.isPending ? "Saving..." : "Save Entry"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="text-center mb-12">
          <PenTool className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Consciousness Journal</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Private journaling space with AI-powered insights on your consciousness evolution.
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-foreground/60">Loading entries...</p>
          </div>
        ) : entries && entries.length > 0 ? (
          <div className="space-y-6">
            {entries.map((entry) => (
              <Card key={entry.id} className="glass-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {entry.title && (
                        <CardTitle className="text-2xl mb-2">{entry.title}</CardTitle>
                      )}
                      <div className="flex items-center gap-2">
                        <CardDescription>
                          {new Date(entry.createdAt).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </CardDescription>
                        {entry.tags && (
                          <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">
                            {entry.tags}
                          </span>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        if (confirm("Delete this entry?")) {
                          deleteEntry.mutate({ entryId: entry.id });
                        }
                      }}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-foreground/80 whitespace-pre-wrap">{entry.content}</p>
                  </div>

                  {entry.insights ? (
                    <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-primary" />
                        AI Insights
                      </h4>
                      <div className="prose prose-invert max-w-none">
                        <Streamdown>{entry.insights}</Streamdown>
                      </div>
                    </div>
                  ) : (
                    <Button
                      onClick={() => handleGenerateInsights(entry.id)}
                      disabled={generatingInsights === entry.id}
                      className="mt-4"
                    >
                      <Sparkles className="mr-2 h-4 w-4" />
                      {generatingInsights === entry.id ? "Generating Insights..." : "Get AI Insights"}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="glass-card text-center py-12">
            <CardContent>
              <PenTool className="h-16 w-16 text-foreground/40 mx-auto mb-4" />
              <p className="text-foreground/60 mb-4">No journal entries yet</p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> Start Journaling
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
