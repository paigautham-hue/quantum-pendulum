import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Home, Clock, Play, Pause, RotateCcw } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";

const FREQUENCIES = [
  { name: "Schumann Resonance", value: "7.83", description: "Earth's natural frequency, grounding" },
  { name: "Theta (4-8 Hz)", value: "6", description: "Deep meditation, creativity" },
  { name: "Alpha (8-13 Hz)", value: "10", description: "Relaxation, light meditation" },
  { name: "Beta (13-30 Hz)", value: "20", description: "Alert, focused awareness" },
  { name: "Gamma (30-100 Hz)", value: "40", description: "Higher consciousness, insight" },
  { name: "Delta (0.5-4 Hz)", value: "2", description: "Deep sleep, healing" },
];

const DURATIONS = [
  { label: "5 minutes", value: 5 },
  { label: "10 minutes", value: 10 },
  { label: "15 minutes", value: 15 },
  { label: "20 minutes", value: 20 },
  { label: "30 minutes", value: 30 },
  { label: "45 minutes", value: 45 },
  { label: "60 minutes", value: 60 },
];

export default function MeditationTimer() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const [duration, setDuration] = useState(15);
  const [frequency, setFrequency] = useState("7.83");
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const createMeditation = trpc.meditations.create.useMutation({
    onSuccess: () => {
      toast.success("Meditation session saved!");
    },
  });

  useEffect(() => {
    setTimeLeft(duration * 60);
  }, [duration]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsComplete(true);
            stopBinauralBeat();
            
            // Save meditation session
            if (isAuthenticated) {
              createMeditation.mutate({
                duration,
                frequency: FREQUENCIES.find(f => f.value === frequency)?.name,
                type: "Binaural Beat",
              });
            }
            
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, duration, frequency, isAuthenticated]);

  const startBinauralBeat = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const context = audioContextRef.current;
      const baseFreq = 200; // Base carrier frequency
      const beatFreq = parseFloat(frequency);

      // Left channel
      const leftOsc = context.createOscillator();
      leftOsc.frequency.value = baseFreq;
      
      // Right channel
      const rightOsc = context.createOscillator();
      rightOsc.frequency.value = baseFreq + beatFreq;

      // Merge to stereo
      const merger = context.createChannelMerger(2);
      
      // Gain for volume control
      const gainNode = context.createGain();
      gainNode.gain.value = 0.1; // Low volume
      gainNodeRef.current = gainNode;

      leftOsc.connect(merger, 0, 0);
      rightOsc.connect(merger, 0, 1);
      merger.connect(gainNode);
      gainNode.connect(context.destination);

      leftOsc.start();
      rightOsc.start();

      oscillatorRef.current = leftOsc;
    } catch (error) {
      console.error("Failed to start binaural beat:", error);
      toast.error("Audio not supported in this browser");
    }
  };

  const stopBinauralBeat = () => {
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
        oscillatorRef.current = null;
      } catch (e) {
        // Already stopped
      }
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  const handleStart = () => {
    setIsRunning(true);
    setIsComplete(false);
    startBinauralBeat();
  };

  const handlePause = () => {
    setIsRunning(false);
    stopBinauralBeat();
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsComplete(false);
    setTimeLeft(duration * 60);
    stopBinauralBeat();
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((duration * 60 - timeLeft) / (duration * 60)) * 100;

  const selectedFreq = FREQUENCIES.find(f => f.value === frequency);

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <div className="container max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/tools")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Tools
          </Button>
        </div>

        <div className="text-center mb-12">
          <Clock className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="mb-4">Meditation Timer</h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Guided meditation with binaural beats and Schumann resonance frequencies.
          </p>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-center text-3xl">
              {isComplete ? "Session Complete! 🎉" : "Meditation Session"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            {!isRunning && !isComplete && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Duration</label>
                  <Select value={duration.toString()} onValueChange={(v) => setDuration(parseInt(v))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DURATIONS.map((d) => (
                        <SelectItem key={d.value} value={d.value.toString()}>
                          {d.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Frequency</label>
                  <Select value={frequency} onValueChange={setFrequency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FREQUENCIES.map((f) => (
                        <SelectItem key={f.value} value={f.value}>
                          {f.name} - {f.description}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedFreq && (
                  <Card className="bg-primary/10 border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-lg">{selectedFreq.name}</CardTitle>
                      <CardDescription>{selectedFreq.description}</CardDescription>
                    </CardHeader>
                  </Card>
                )}
              </div>
            )}

            <div className="text-center">
              <div className="text-8xl font-bold mb-8 gold-foil">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>

              {(isRunning || timeLeft < duration * 60) && (
                <div className="w-full bg-foreground/10 rounded-full h-2 mb-8">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              <div className="flex justify-center gap-4">
                {!isRunning ? (
                  <Button onClick={handleStart} size="lg" className="px-8">
                    <Play className="mr-2 h-5 w-5" /> Start
                  </Button>
                ) : (
                  <Button onClick={handlePause} size="lg" variant="outline" className="px-8">
                    <Pause className="mr-2 h-5 w-5" /> Pause
                  </Button>
                )}
                
                {(timeLeft < duration * 60 || isComplete) && (
                  <Button onClick={handleReset} size="lg" variant="outline">
                    <RotateCcw className="mr-2 h-5 w-5" /> Reset
                  </Button>
                )}
              </div>
            </div>

            {isComplete && (
              <div className="text-center space-y-4">
                <p className="text-lg text-foreground/80">
                  You've completed a {duration}-minute meditation session.
                </p>
                <Button onClick={() => setLocation("/dashboard")}>
                  View Dashboard
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="glass-card mt-8">
          <CardHeader>
            <CardTitle>About Brainwave Frequencies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground/80">
              Binaural beats work by playing slightly different frequencies in each ear. Your brain perceives 
              the difference as a rhythmic beat, which can help entrain your brainwaves to specific states of consciousness.
            </p>
            <p className="text-foreground/80">
              The Schumann Resonance (7.83 Hz) is Earth's natural electromagnetic frequency, often associated 
              with grounding, balance, and connection to the planet's energy field.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
