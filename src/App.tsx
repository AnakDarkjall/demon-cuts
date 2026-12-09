import { AbilitiesSection } from './components/AbilitiesSection';
import { CharacterProfile } from './components/CharacterProfile';
import { ClassifiedSection } from './components/ClassifiedSection';
import { ClippingArchive } from './components/ClippingArchive';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LoreSection } from './components/LoreSection';
import { Navbar } from './components/Navbar';
import { Particles } from './components/Particles';
import { PersonalitySection } from './components/PersonalitySection';
import { QuoteSection } from './components/QuoteSection';
import { ScrollProgress } from './components/ScrollProgress';
import { TimelineSection } from './components/TimelineSection';
import { WeaknessSection } from './components/WeaknessSection';
import { useAmbientSound } from './hooks/useAmbientSound';

export default function App() {
  const { enabled, supported, toggle } = useAmbientSound();

  return (
    <div className="relative min-h-screen bg-obsidian text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-crimson focus:bg-obsidian focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.24em] focus:text-ink"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <CustomCursor />
      <Particles />

      <Navbar soundEnabled={enabled} soundSupported={supported} onToggleSound={toggle} />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <CharacterProfile />
        <PersonalitySection />
        <LoreSection />
        <AbilitiesSection />
        <WeaknessSection />
        <TimelineSection />
        <QuoteSection />
        <ClippingArchive />
        <ClassifiedSection />
      </main>

      <Footer />
    </div>
  );
}
