import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { animate } from "animejs";
import {
  ArrowRight,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/motion";
import portraitImg from "@/assets/real.jpg";

interface HeroSectionProps {
  ready: boolean;
  onNavigate: (href: string) => void;
  onOpenResume: () => void;
}

export function HeroSection({
  ready,
  onNavigate,
  onOpenResume,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [statNumbers, setStatNumbers] = useState<number[]>(
    PROFILE.stats.map(() => 0)
  );

  useEffect(() => {
    if (!ready) return;

    if (prefersReducedMotion()) {
      setStatNumbers(PROFILE.stats.map((s) => s.value));
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, heroRef);

    const cleanups: (() => void)[] = [];
    PROFILE.stats.forEach((stat, idx) => {
      const proxy = { val: 0 };
      const anim = animate(proxy, {
        val: stat.value,
        duration: 900,
        delay: 180 + idx * 70,
        ease: "outExpo",
        onUpdate: () => {
          setStatNumbers((prev) => {
            const next = [...prev];
            next[idx] = Math.round(proxy.val);
            return next;
          });
        },
      });
      cleanups.push(() => anim.revert());
    });

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, [ready]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative z-10 flex min-h-screen flex-col justify-between pt-28 pb-12 sm:pt-36 sm:pb-16"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-8">
          {/* Minimal Identity Eyebrow */}
          <div className="hero-reveal flex flex-wrap items-center gap-3.5">
            <img
              src={portraitImg}
              alt="Kartik Vyas"
              width={44}
              height={44}
              className="h-11 w-11 rounded-full border border-border object-cover"
            />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono text-xs font-medium tracking-wide text-foreground">
                {PROFILE.role}
              </span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {PROFILE.availability}
              </span>
            </div>
          </div>

          {/* Monumental Editorial Display Typography */}
          <div className="hero-reveal space-y-4">
            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-7xl lg:text-[5.25rem]">
              Kartik Vyas.
            </h1>
            <p className="font-display text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-muted-foreground sm:text-4xl">
              {PROFILE.headline}
            </p>
          </div>

          {/* Concise Executive Summary */}
          <p className="hero-reveal max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {PROFILE.summary}
          </p>

          {/* High-Contrast CTA Pair */}
          <div className="hero-reveal flex flex-wrap items-center gap-3 pt-1">
            <Button
              type="button"
              size="lg"
              onClick={() => onNavigate("#projects")}
              className="h-12 gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              View Working Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={onOpenResume}
              className="h-12 gap-2 rounded-full border-border bg-background/60 px-6 text-sm font-medium backdrop-blur-md hover:bg-secondary/60"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Recruiter Brief
            </Button>

            <Button
              variant="ghost"
              size="lg"
              className="h-12 gap-2 rounded-full px-4 text-sm text-muted-foreground hover:text-foreground"
              asChild
            >
              <a
                href={PROFILE.resumeDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume PDF
              </a>
            </Button>
          </div>

          {/* Minimal Social Links */}
          <div className="hero-reveal flex flex-wrap items-center gap-6 pt-2 text-xs font-mono text-muted-foreground">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              github.com/Kartikvyas1604
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.email}
            </a>
          </div>
        </div>
      </div>

      {/* Architectural Bottom Telemetry Strip */}
      <div className="container mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <div className="hero-reveal grid grid-cols-2 divide-y divide-border/70 border-y border-border/70 bg-background/45 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {PROFILE.stats.map((stat, idx) => (
            <div key={stat.label} className="px-4 py-5 sm:px-6">
              <div className="font-display text-2xl font-bold tabular-nums text-foreground sm:text-3xl">
                {"prefix" in stat ? stat.prefix : ""}
                {statNumbers[idx]}
                <span className="text-muted-foreground">{stat.suffix}</span>
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
