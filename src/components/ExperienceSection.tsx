import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/motion";
import ackeeBadge from "@/assets/S7-graduate-badge.png";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-row",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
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
      id="experience"
      ref={sectionRef}
      className="relative z-10 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-[78ch] px-4 sm:px-6">
        <hr className="mb-12 border-border/80" />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            experience & education
          </h2>

          <div className="flex items-center gap-2.5 rounded-full border border-border/80 bg-card/60 py-1 pl-1.5 pr-3">
            <img
              src={ackeeBadge}
              alt="Ackee School of Solana Season 7"
              width={24}
              height={24}
              className="h-6 w-6 rounded-full object-contain"
            />
            <span className="font-mono text-[11px] text-muted-foreground">
              Ackee School of Solana · Top 13%
            </span>
          </div>
        </div>

        <div className="space-y-6">
          {EXPERIENCE_TIMELINE.map((item) => (
            <div key={item.id} className="exp-row space-y-1.5">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <span className="font-medium text-foreground">{item.role}</span>
                  <span className="text-muted-foreground">
                    {" "}
                    — {item.organization}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                  {item.period}
                </span>
              </div>

              {item.summary && (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              )}

              {item.highlights.length > 0 && (
                <ul className="space-y-1 pt-0.5 text-sm text-muted-foreground">
                  {item.highlights.map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono select-none">-</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
