import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Home, Zap, Plus, Trash2, Star } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

const TYPES = ["Number Pattern", "Name/Word", "Animal/Symbol", "Meeting/Encounter", "Dream Connection", "Other"];

export default function SynchronicityTracker() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [significance, setSignificance] = useState<number>(3);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const utils = trpc.useUtils();
  const { data: synchronicities, isLoading } = trpc.synchronicities.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const createSync = trpc.synchronicities.create.useMutation({
    onSuccess: () => {
      toast.success("Synchronicity recorded!");
      setIsDialogOpen(false);
      setDescription("");
      setType("");
      setSignificance(3);
      setDate(new Date().toISOString().split('T')[0]);
      utils.synchronicities.list.invalidate();
    },
    onError: (error) => {
      toast.error("Failed to record: " + error.message);
    },
  });

  const deleteSync = trpc.synchronicities.delete.useMutation({
    onSuccess: () => {
      toast.success("Synchronicity deleted");
      utils.synchronicities.list.invalidate();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      toast.error("Please describe the synchronicity");
      return;
    }
    createSync.mutate({
      description,
      type: type || undefined,
      significance,
      date: new Date(date),
    });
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
              <Zap className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-3xl">Synchronicity Tracker</CardTitle>
              <CardDescription className="text-lg">
                Please log in to track meaningful coincidences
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
                <Plus className="mr-2 h-4 w-4" /> Record Synchronicity
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Record a Synchronicity</DialogTitle>
                <DialogDescription>
                  Capture meaningful coincidences and patterns
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the synchronicity in detail..."
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Type</Label>
                    <Select value={type} onValueChange={setType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {TYPES.map((t) => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="significance">Significance (1-5)</Label>
                  <div className="flex items-center gap-2 mt-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSignificance(level)}
                        className={`p-2 rounded-lg transition-colors ${
                          significance >= level
                            ? 'text-primary'
                            : 'text-foreground/30 hover:text-foreground/60'
                        }`}
                      >
                        <Star className="h-6 w-6" fill={significance >= level ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createSync.isPending}>
                    {createSync.isPending ? "Saving..." : "Save"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="text-center mb-12">
          <Zap className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Synchronicity Tracker</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Track meaningful coincidences and discover patterns in your life's synchronicities.
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-foreground/60">Loading synchronicities...</p>
          </div>
        ) : synchronicities && synchronicities.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {synchronicities.map((sync) => (
              <Card key={sync.id} className="glass-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {sync.type && (
                          <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">
                            {sync.type}
                          </span>
                        )}
                        <CardDescription>
                          {new Date(sync.date).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      {sync.significance && (
                        <div className="flex items-center gap-1 mb-2">
                          {Array.from({ length: sync.significance }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 text-primary" fill="currentColor" />
                          ))}
                        </div>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        if (confirm("Delete this synchronicity?")) {
                          deleteSync.mutate({ id: sync.id });
                        }
                      }}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 whitespace-pre-wrap">{sync.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="glass-card text-center py-12">
            <CardContent>
              <Zap className="h-16 w-16 text-foreground/40 mx-auto mb-4" />
              <p className="text-foreground/60 mb-4">No synchronicities recorded yet</p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> Record Your First Synchronicity
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
