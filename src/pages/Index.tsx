import { ThemeProvider } from "@/components/ThemeProvider"
import { MinimalHero } from "@/components/MinimalHero"
import { ModernNavbar } from "@/components/ModernNavbar"
import { CleanAbout } from "@/components/CleanAbout"
import { TechStack } from "@/components/TechStack"
import { ExperienceTimeline } from "@/components/ExperienceTimeline"
import { BentoGridProjects } from "@/components/BentoGridProjects"
import { Testimonials } from "@/components/Testimonials"
import { MinimalContact } from "@/components/MinimalContact"
import { Footer } from "@/components/Footer"
import { LoadingScreen } from "@/components/LoadingScreen"
import { useState } from "react"

const Index = () => {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
      {isLoading && <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />}
      
      <div className={`min-h-screen bg-background text-foreground relative overflow-x-hidden selection:bg-primary/20 selection:text-primary transition-opacity duration-700 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <ModernNavbar />
        
        {/* Main content */}
        <main>
          <MinimalHero />
          <CleanAbout />
          <TechStack />
          <ExperienceTimeline />
          <BentoGridProjects />
          <Testimonials />
          <MinimalContact />
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default Index;
