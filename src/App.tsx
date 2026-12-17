import { useEffect, useState } from 'react';
import { portfolioData, type WorkProject } from './data/portfolio';
import { SmoothScroll } from './components/motion/SmoothScroll';
import { CustomCursor } from './components/motion/CustomCursor';
import { NoiseOverlay } from './components/motion/NoiseOverlay';
import { HologramPresenter } from './components/motion/HologramPresenter';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { ImpactStatement } from './components/sections/ImpactStatement';
import { About } from './components/sections/About';
import { PortalBridge } from './components/sections/PortalBridge';
import { SelectedWork } from './components/sections/SelectedWork';
import { FeaturedProjects } from './components/sections/FeaturedProjects';
import { SkillsPlayground } from './components/sections/SkillsPlayground';
import { JourneyDial } from './components/sections/JourneyDial';
import { Recognition } from './components/sections/Recognition';
import { ContactFooter } from './components/sections/ContactFooter';
import { ProjectModal } from './components/ui/ProjectModal';

export function App() {
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);
  const [hologramOpen, setHologramOpen] = useState(false);
  const [tourActive, setTourActive] = useState(false);

  useEffect(() => {
    document.title = `${portfolioData.identity.fullName} — ${portfolioData.identity.displayHeadline}`;
  }, []);

  const handleStartHologramTour = () => {
    setHologramOpen(true);
    setTourActive(true);
  };

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#07060A] text-[#F4F7FC]">
        <NoiseOverlay />
        <CustomCursor />
        <Navbar />

        <main>
          <Hero
            onOpenHologram={() => setHologramOpen(true)}
            onStartHologramTour={handleStartHologramTour}
          />
          <ImpactStatement />
          <About />
          <PortalBridge />
          <SelectedWork onSelectProject={setSelectedProject} />
          <FeaturedProjects onSelectProject={setSelectedProject} />
          <SkillsPlayground />
          <JourneyDial />
          <Recognition />
        </main>

        <ContactFooter />

        <HologramPresenter
          open={hologramOpen}
          onOpenChange={setHologramOpen}
          tourActive={tourActive}
          onToggleTour={() => setTourActive((prev) => !prev)}
        />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </SmoothScroll>
  );
}

export default App;
