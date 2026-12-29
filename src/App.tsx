import { AboutSection } from './sections/AboutSection';
import { Footer } from './sections/Footer';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { useSmoothScroll } from './lib/useSmoothScroll';

export default function App() {
  useSmoothScroll();
  return (
    <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip', background: '#0C0C0C' }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <Footer />
    </main>
  );
}
