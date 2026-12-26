import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/portfolio";

interface FooterSectionProps {
  onNavigate: (href: string) => void;
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  return (
    <footer className="relative z-10 border-t border-border/70 bg-card/30 py-10 backdrop-blur-sm">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-semibold text-foreground">
              {PROFILE.name}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {PROFILE.handle}
            </span>
          </div>
          <p className="font-mono text-[11px] text-muted-foreground">
            Three.js · GSAP · Lenis · Anime.js
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onNavigate("#top")}
            className="ml-2 h-9 gap-1.5 rounded-full font-mono text-xs"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
