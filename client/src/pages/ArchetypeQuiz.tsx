import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Home, ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

const ARCHETYPES = [
  { name: "The Innocent", description: "Optimistic, trusting, seeks happiness and simplicity" },
  { name: "The Sage", description: "Wise, analytical, seeks truth and understanding" },
  { name: "The Explorer", description: "Independent, adventurous, seeks freedom and discovery" },
  { name: "The Outlaw", description: "Rebellious, revolutionary, seeks liberation and change" },
  { name: "The Magician", description: "Visionary, transformative, seeks to make dreams reality" },
  { name: "The Hero", description: "Courageous, determined, seeks to prove worth through brave acts" },
  { name: "The Lover", description: "Passionate, intimate, seeks connection and beauty" },
  { name: "The Jester", description: "Playful, humorous, seeks joy and living in the moment" },
  { name: "The Caregiver", description: "Compassionate, nurturing, seeks to help and protect others" },
  { name: "The Ruler", description: "Authoritative, responsible, seeks control and order" },
  { name: "The Creator", description: "Imaginative, artistic, seeks to create enduring value" },
  { name: "The Orphan", description: "Realistic, empathetic, seeks connection and belonging" },
];

const QUESTIONS = [
  {
    question: "When faced with a major life challenge, you tend to:",
    options: [
      { text: "Stay optimistic and trust things will work out", archetype: "The Innocent", weight: 3 },
      { text: "Analyze the situation deeply to understand it", archetype: "The Sage", weight: 3 },
      { text: "See it as an adventure and opportunity to grow", archetype: "The Explorer", weight: 3 },
      { text: "Challenge the status quo and break the rules", archetype: "The Outlaw", weight: 3 },
      { text: "Envision a transformative solution", archetype: "The Magician", weight: 3 },
    ],
  },
  {
    question: "Your ideal way to spend a weekend is:",
    options: [
      { text: "Relaxing in nature or with loved ones", archetype: "The Innocent", weight: 2 },
      { text: "Reading, learning, or exploring ideas", archetype: "The Sage", weight: 2 },
      { text: "Traveling somewhere new or trying something adventurous", archetype: "The Explorer", weight: 2 },
      { text: "Attending a protest or working on a cause", archetype: "The Outlaw", weight: 2 },
      { text: "Creating art, music, or working on a project", archetype: "The Creator", weight: 2 },
    ],
  },
  {
    question: "In relationships, you value:",
    options: [
      { text: "Trust, harmony, and simplicity", archetype: "The Innocent", weight: 3 },
      { text: "Deep conversations and intellectual connection", archetype: "The Sage", weight: 3 },
      { text: "Freedom, independence, and shared adventures", archetype: "The Explorer", weight: 3 },
      { text: "Passion, intimacy, and emotional depth", archetype: "The Lover", weight: 3 },
      { text: "Support, care, and being there for each other", archetype: "The Caregiver", weight: 3 },
    ],
  },
  {
    question: "Your approach to work or projects is:",
    options: [
      { text: "Organized, responsible, and in control", archetype: "The Ruler", weight: 3 },
      { text: "Creative, innovative, and original", archetype: "The Creator", weight: 3 },
      { text: "Determined, focused, and achievement-oriented", archetype: "The Hero", weight: 3 },
      { text: "Collaborative, helpful, and service-oriented", archetype: "The Caregiver", weight: 3 },
      { text: "Playful, spontaneous, and fun", archetype: "The Jester", weight: 3 },
    ],
  },
  {
    question: "When you see injustice, you:",
    options: [
      { text: "Hope someone in authority will fix it", archetype: "The Innocent", weight: 2 },
      { text: "Analyze the root causes and educate others", archetype: "The Sage", weight: 2 },
      { text: "Take bold action to challenge it", archetype: "The Outlaw", weight: 3 },
      { text: "Step up to defend the vulnerable", archetype: "The Hero", weight: 3 },
      { text: "Provide care and support to those affected", archetype: "The Caregiver", weight: 2 },
    ],
  },
  {
    question: "Your greatest fear is:",
    options: [
      { text: "Being abandoned or doing something wrong", archetype: "The Innocent", weight: 3 },
      { text: "Being ignorant or misled", archetype: "The Sage", weight: 3 },
      { text: "Being trapped or conforming", archetype: "The Explorer", weight: 3 },
      { text: "Being powerless or ineffective", archetype: "The Outlaw", weight: 2 },
      { text: "Being unloved or unwanted", archetype: "The Lover", weight: 3 },
    ],
  },
  {
    question: "People often describe you as:",
    options: [
      { text: "Sweet, trusting, and pure-hearted", archetype: "The Innocent", weight: 2 },
      { text: "Intelligent, thoughtful, and wise", archetype: "The Sage", weight: 2 },
      { text: "Independent, adventurous, and free-spirited", archetype: "The Explorer", weight: 2 },
      { text: "Rebellious, edgy, and unconventional", archetype: "The Outlaw", weight: 2 },
      { text: "Visionary, inspiring, and transformative", archetype: "The Magician", weight: 2 },
    ],
  },
  {
    question: "Your life motto is closest to:",
    options: [
      { text: "Free to be you and me", archetype: "The Innocent", weight: 2 },
      { text: "The truth will set you free", archetype: "The Sage", weight: 2 },
      { text: "Don't fence me in", archetype: "The Explorer", weight: 2 },
      { text: "Rules are made to be broken", archetype: "The Outlaw", weight: 2 },
      { text: "It can be done", archetype: "The Magician", weight: 2 },
    ],
  },
  {
    question: "When making decisions, you rely on:",
    options: [
      { text: "Faith and optimism", archetype: "The Innocent", weight: 2 },
      { text: "Logic and research", archetype: "The Sage", weight: 2 },
      { text: "Intuition and spontaneity", archetype: "The Explorer", weight: 2 },
      { text: "Passion and values", archetype: "The Lover", weight: 2 },
      { text: "Responsibility and duty", archetype: "The Ruler", weight: 2 },
    ],
  },
  {
    question: "Your shadow side (hidden aspect) might be:",
    options: [
      { text: "Naivety or denial of reality", archetype: "The Innocent", weight: -2 },
      { text: "Overthinking or emotional detachment", archetype: "The Sage", weight: -2 },
      { text: "Restlessness or inability to commit", archetype: "The Explorer", weight: -2 },
      { text: "Destructiveness or cruelty", archetype: "The Outlaw", weight: -2 },
      { text: "Manipulation or ego", archetype: "The Magician", weight: -2 },
    ],
  },
];

export default function ArchetypeQuiz() {
  const [, setLocation] = useLocation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<Record<string, number>>({});

  const createArchetype = trpc.archetypes.create.useMutation();

  const handleAnswer = (optionIndex: number) => {
    setAnswers({ ...answers, [currentQuestion]: optionIndex });
  };

  const handleNext = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = () => {
    const scores: Record<string, number> = {};
    
    // Initialize all archetypes with 0
    ARCHETYPES.forEach(arch => {
      scores[arch.name] = 0;
    });

    // Calculate scores based on answers
    Object.entries(answers).forEach(([questionIndex, optionIndex]) => {
      const question = QUESTIONS[parseInt(questionIndex)];
      const option = question.options[optionIndex];
      scores[option.archetype] = (scores[option.archetype] || 0) + option.weight;
    });

    // Sort by score
    const sortedArchetypes = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    
    const primary = sortedArchetypes[0][0];
    const secondary = sortedArchetypes[1][0];
    
    // Shadow is the archetype with negative score or lowest positive score
    const shadow = sortedArchetypes[sortedArchetypes.length - 1][0];

    setResults(scores);
    setShowResults(true);

    // Save to database
    createArchetype.mutate({
      results: JSON.stringify(scores),
      primary,
      secondary,
      shadow,
    }, {
      onSuccess: () => {
        toast.success("Archetype results saved!");
      },
      onError: (error) => {
        toast.error("Failed to save results: " + error.message);
      },
    });
  };

  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;
  const sortedResults = Object.entries(results).sort((a, b) => b[1] - a[1]);
  const topThree = sortedResults.slice(0, 3);

  return (
    <div className="min-h-screen cosmic-bg py-12 px-4">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => setLocation("/tools")} size="sm">
            <Home className="mr-2 h-4 w-4" /> Tools
          </Button>
        </div>

        <div className="text-center mb-12">
          <h1 className="mb-4">Archetype Quiz</h1>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Discover your dominant Jungian archetypes and shadow aspects through this comprehensive assessment.
          </p>
        </div>

        {!showResults ? (
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <CardDescription>Question {currentQuestion + 1} of {QUESTIONS.length}</CardDescription>
                <CardDescription>{Math.round(progress)}% Complete</CardDescription>
              </div>
              <Progress value={progress} className="mb-4" />
              <CardTitle className="text-2xl">{QUESTIONS[currentQuestion].question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup
                value={answers[currentQuestion]?.toString()}
                onValueChange={(value) => handleAnswer(parseInt(value))}
              >
                {QUESTIONS[currentQuestion].options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2 p-4 rounded-lg glass-card hover:border-primary/50 transition-colors">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option.text}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> Previous
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={answers[currentQuestion] === undefined}
                >
                  {currentQuestion === QUESTIONS.length - 1 ? "See Results" : "Next"} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-3xl text-center gold-foil">Your Archetype Profile</CardTitle>
                <CardDescription className="text-center text-lg">
                  Your top three dominant archetypes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {topThree.map(([archetype, score], index) => {
                  const archetypeInfo = ARCHETYPES.find(a => a.name === archetype);
                  const maxScore = Math.max(...Object.values(results));
                  const percentage = (score / maxScore) * 100;
                  
                  return (
                    <div key={archetype} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-primary">
                            {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"} {archetype}
                          </h3>
                          <p className="text-sm text-foreground/70">{archetypeInfo?.description}</p>
                        </div>
                        <span className="text-2xl font-bold text-primary">{score}</span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>All Archetype Scores</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {sortedResults.map(([archetype, score]) => {
                    const archetypeInfo = ARCHETYPES.find(a => a.name === archetype);
                    return (
                      <div key={archetype} className="flex items-center justify-between p-3 rounded-lg glass-card">
                        <div>
                          <p className="font-semibold">{archetype}</p>
                          <p className="text-xs text-foreground/60">{archetypeInfo?.description}</p>
                        </div>
                        <span className="text-lg font-bold text-primary">{score}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center gap-4">
              <Button onClick={() => {
                setCurrentQuestion(0);
                setAnswers({});
                setShowResults(false);
                setResults({});
              }}>
                Retake Quiz
              </Button>
              <Button variant="outline" onClick={() => setLocation("/dashboard")}>
                View Dashboard
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
