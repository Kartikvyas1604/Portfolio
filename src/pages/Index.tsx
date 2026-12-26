import { useState } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Preloader } from "@/components/Preloader";
import { ThreeStage } from "@/components/ThreeStage";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ContactSection } from "@/components/ContactSection";
import { FooterSection } from "@/components/FooterSection";
import { ResumeModal } from "@/components/ResumeModal";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const Index = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { scrollTo } = useSmoothScroll(isLoaded, resumeOpen);

  return (
    <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
      {!isLoaded && <Preloader onComplete={() => setIsLoaded(true)} />}

      <ThreeStage />

      <div
        className={`relative min-h-screen text-foreground transition-opacity duration-300 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <Navbar
          onNavigate={scrollTo}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <HeroSection
            ready={isLoaded}
            onNavigate={scrollTo}
            onOpenResume={() => setResumeOpen(true)}
          />
          <ProjectsSection />
          <ExperienceSection />
          <TechStackSection />
          <ContactSection />
        </main>

        <FooterSection
          onNavigate={scrollTo}
          onOpenResume={() => setResumeOpen(true)}
        />
      </div>

      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />
    </ThemeProvider>
  );
};

export default Index;
