import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { animate, svg } from "animejs";
import { ArrowDownRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/motion";
import { downloadResumePdf } from "@/lib/resume";
import { useToast } from "@/hooks/use-toast";
import { ThreeBanner } from "@/components/ThreeBanner";
import { useTheme } from "@/components/ThemeProvider";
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
  const [downloading, setDownloading] = useState(false);
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-line",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          ease: "power3.out",
        }
      );
    }, heroRef);

    const drawables = svg.createDrawable(".name-underline");
    const underlineAnim = animate(drawables, {
      draw: ["0 0", "0 1"],
      duration: 750,
      delay: 320,
      ease: "outExpo",
    });

    return () => {
      ctx.revert();
      underlineAnim.revert();
    };
  }, [ready]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative z-10 pt-10 pb-12 sm:pt-14"
    >
      <div className="mx-auto max-w-[78ch] px-4 sm:px-6">
        {/* Interactive Three.js Shader Banner */}
        <ThreeBanner isDark={isDark} />

        {/* Subtle Utility Bar Under Banner */}
        <div className="mt-2.5 flex items-center justify-end gap-3 text-xs font-mono text-muted-foreground">
          <button
            type="button"
            onClick={onOpenResume}
            className="dotted-link cursor-pointer"
          >
            résumé
          </button>
          <span aria-hidden="true">·</span>
          <span>
            (
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="mx-1 dotted-link cursor-pointer"
            >
              {isDark ? "light mode" : "dark mode"}
            </button>
            )
          </span>
        </div>

        {/* Overlapping Portrait */}
        <div className="hero-line -mt-10 ml-2 w-fit sm:-mt-12">
          <img
            src={portraitImg}
            alt="Kartik Vyas"
            width={80}
            height={80}
            className="h-20 w-20 rounded-xl border border-border object-cover ring-4 ring-background"
          />
        </div>

        {/* Intro Copy */}
        <div className="mt-7 space-y-6">
          <div className="hero-line">
            <h1 className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              hey, i&apos;m{" "}
              <span className="relative inline-block font-bold">
                Kartik Vyas
                <svg
                  viewBox="0 0 180 10"
                  className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full text-emerald-500/80"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 6.5 C48 2, 128 2, 178 6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="name-underline"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-2 font-mono text-xs text-muted-foreground sm:text-sm">
              {PROFILE.role.toLowerCase()} · {PROFILE.location.toLowerCase()} ·{" "}
              <span className="text-emerald-500">{PROFILE.availability.toLowerCase()}</span>
            </p>
          </div>

          <p className="hero-line text-base leading-relaxed text-foreground/85">
            {PROFILE.bio}
          </p>

          {/* TL;DR Block */}
          <div className="hero-line space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              tl;dr:
            </p>
            <ul className="space-y-1.5 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {PROFILE.tldr.map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono text-muted-foreground select-none">
                    -
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Links Row */}
          <div className="hero-line flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm font-mono">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("#projects");
              }}
              className="inline-flex items-center gap-1 font-medium text-foreground dotted-link"
            >
              selected work
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="text-muted-foreground dotted-link cursor-pointer"
            >
              résumé brief
            </button>
            <button
              type="button"
              disabled={downloading}
              onClick={async () => {
                setDownloading(true);
                const ok = await downloadResumePdf();
                setDownloading(false);
                if (ok) {
                  toast({
                    title: "Resume downloaded",
                    description: "Saved Kartik_Vyas_Resume.pdf",
                  });
                }
              }}
              className="text-muted-foreground dotted-link cursor-pointer disabled:opacity-50"
            >
              {downloading ? "downloading..." : "download pdf"}
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground dotted-link"
            >
              github
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground dotted-link"
            >
              linkedin
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-muted-foreground dotted-link"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
