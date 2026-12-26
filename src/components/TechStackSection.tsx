import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILL_GROUPS } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_TOKENS = [
  "TypeScript",
  "Rust",
  "Solidity",
  "Solana (Anchor)",
  "Uniswap v4",
  "Next.js 16",
  "React 19",
  "Three.js",
  "GSAP",
  "Lenis",
  "Anime.js",
  "Kotlin / MWA",
  "Docker & K8s",
  "x402 Payments",
  "LiteSVM & Foundry",
];

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (trackRef.current) {
        gsap.to(trackRef.current, {
          xPercent: -50,
          duration: 34,
          ease: "none",
          repeat: -1,
        });
      }

      gsap.fromTo(
        ".skill-group-card",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            03 / Technical Arsenal
          </p>
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
            Full-Stack, Protocol & AI Tooling
          </h2>
        </div>

        {/* Continuous GSAP Ticker */}
        <div
          aria-hidden="true"
          className="mb-10 overflow-hidden rounded-full border border-border/80 bg-card/50 py-3 backdrop-blur-sm"
        >
          <div ref={trackRef} className="flex w-max items-center gap-6 whitespace-nowrap">
            {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
              <div key={idx} className="flex items-center gap-6">
                <span className="font-mono text-xs tracking-wide text-foreground/85">
                  {token}
                </span>
                <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="skill-group-card rounded-xl border border-border/80 bg-card/55 p-6 backdrop-blur-md"
            >
              <h3 className="font-display text-base font-semibold text-foreground">
                {group.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">{group.subtitle}</p>
              <p className="mt-4 font-mono text-xs leading-relaxed text-foreground/85">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
