import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Home, MapPin, Plus, Globe } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

const EXPERIENCE_TYPES = [
  "Synchronicity",
  "Meditation Insight",
  "Dream Vision",
  "Mystical Experience",
  "Quantum Observation",
  "Archetypal Encounter",
  "Other",
];

export default function CollectiveMap() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation_] = useState("");

  const utils = trpc.useUtils();
  const { data: experiences, isLoading } = trpc.experiences.list.useQuery();

  const createExperience = trpc.experiences.create.useMutation({
    onSuccess: () => {
      toast.success("Experience shared!");
      setIsDialogOpen(false);
      setTitle("");
      setDescription("");
      setType("");
      setLocation_("");
      utils.experiences.list.invalidate();
    },
    onError: (error) => {
      toast.error("Failed to share: " + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast.error("Please fill in title and description");
      return;
    }
    createExperience.mutate({ title, content: description, category: type || "Other", isAnonymous: false });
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
              <Globe className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-3xl">Collective Map</CardTitle>
              <CardDescription className="text-lg">
                Please log in to share and explore consciousness experiences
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
                <Plus className="mr-2 h-4 w-4" /> Share Experience
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Share Your Experience</DialogTitle>
                <DialogDescription>
                  Contribute to the collective consciousness map
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Brief title for your experience"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your experience in detail..."
                    rows={6}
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
                        {EXPERIENCE_TYPES.map((t) => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="location">Location (optional)</Label>
                    <Input
                      id="location"
                      value={location}
                      onChange={(e) => setLocation_(e.target.value)}
                      placeholder="City, Country"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createExperience.isPending}>
                    {createExperience.isPending ? "Sharing..." : "Share Experience"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="text-center mb-12">
          <Globe className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Collective Map</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Explore consciousness experiences shared by seekers around the world. Together, we map the terrain of human awareness.
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-foreground/60">Loading experiences...</p>
          </div>
        ) : experiences && experiences.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.map((exp) => (
              <Card key={exp.id} className="glass-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    {exp.category && (
                      <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">
                        {exp.category}
                      </span>
                    )}
                  </div>
                  <CardTitle className="text-lg">{exp.title}</CardTitle>
                  <CardDescription>
                    {new Date(exp.createdAt).toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70 text-sm line-clamp-4">
                    {exp.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="glass-card text-center py-12">
            <CardContent>
              <Globe className="h-16 w-16 text-foreground/40 mx-auto mb-4" />
              <p className="text-foreground/60 mb-4">No experiences shared yet</p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> Share the First Experience
              </Button>
            </CardContent>
          </Card>
        )}

        <Card className="glass-card mt-12">
          <CardHeader>
            <CardTitle>About the Collective Map</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground/80">
              The Collective Map is inspired by Jung's concept of the collective unconscious—a shared reservoir 
              of experiences, symbols, and archetypes that connects all of humanity.
            </p>
            <p className="text-foreground/80">
              By sharing our consciousness experiences, we contribute to a living map of human awareness. 
              Patterns emerge, synchronicities reveal themselves, and we discover we're not alone in our journey.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
