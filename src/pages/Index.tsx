import { useState } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Preloader } from "@/components/Preloader";
import { ThreeStage } from "@/components/ThreeStage";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { FooterSection } from "@/components/FooterSection";
import { ResumeModal } from "@/components/ResumeModal";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { PROJECTS } from "@/data/portfolio";

const Index = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { scrollTo } = useSmoothScroll(isLoaded);

  const liveCount = PROJECTS.filter((p) => p.isLive).length;

  return (
    <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
      {!isLoaded && <Preloader onComplete={() => setIsLoaded(true)} />}

      <ThreeStage />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-subtle-grid opacity-35 dark:opacity-40"
      />

      <div
        className={`relative min-h-screen text-foreground transition-opacity duration-500 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <Navbar
          onNavigate={scrollTo}
          onOpenResume={() => setResumeOpen(true)}
          liveCount={liveCount}
        />

        <main>
          <HeroSection
            ready={isLoaded}
            onNavigate={scrollTo}
            onOpenResume={() => setResumeOpen(true)}
          />
          <ProjectsSection />
          <ArchitectureSection />
          <TechStackSection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <FooterSection onNavigate={scrollTo} />
      </div>

      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />
    </ThemeProvider>
  );
};

export default Index;
