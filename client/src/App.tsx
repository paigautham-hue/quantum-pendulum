import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import BooksAndConcepts from "./pages/BooksAndConcepts";
import AncientWisdom from "./pages/AncientWisdom";
import Tools from "./pages/Tools";
import ArchetypeQuiz from "./pages/ArchetypeQuiz";
import DreamJournal from "./pages/DreamJournal";
import KnowledgeLibrary from "./pages/KnowledgeLibrary";
import SynchronicityTracker from "./pages/SynchronicityTracker";
import MeditationTimer from "./pages/MeditationTimer";
import ConsciousnessJournal from "./pages/ConsciousnessJournal";
import SacredGeometry from "./pages/SacredGeometry";
import QuantumExperiments from "./pages/QuantumExperiments";
import BrainwaveVisualizer from "./pages/BrainwaveVisualizer";
import ConsciousnessTimeline from "./pages/ConsciousnessTimeline";
import CollectiveMap from "./pages/CollectiveMap";
import PendulumSimulation from "./pages/PendulumSimulation";
import Dashboard from "./pages/Dashboard";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/books"} component={BooksAndConcepts} />
      <Route path={"/ancient-wisdom"} component={AncientWisdom} />
      <Route path={"/tools"} component={Tools} />
      <Route path={"/tools/archetypes"} component={ArchetypeQuiz} />
      <Route path={"/tools/dreams"} component={DreamJournal} />
      <Route path={"/tools/library"} component={KnowledgeLibrary} />
      <Route path={"/tools/synchronicity"} component={SynchronicityTracker} />
      <Route path={"/tools/meditation"} component={MeditationTimer} />
      <Route path={"/tools/journal"} component={ConsciousnessJournal} />
      <Route path={"/tools/geometry"} component={SacredGeometry} />
      <Route path={"/tools/quantum"} component={QuantumExperiments} />
      <Route path={"/tools/brainwaves"} component={BrainwaveVisualizer} />
      <Route path={"/tools/timeline"} component={ConsciousnessTimeline} />
      <Route path={"/tools/map"} component={CollectiveMap} />
      <Route path={"/tools/pendulum"} component={PendulumSimulation} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
