import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <main
      className="relative w-full bg-[#0C0C0C]"
      style={{ overflowX: 'clip', backgroundColor: '#0C0C0C' }}
    >
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <BackToTop />
    </main>
  );
}
