import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Briefcase, Calendar, GraduationCap } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/motion";
import ackeeBadge from "@/assets/S7-graduate-badge.png";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (railRef.current) {
        gsap.fromTo(
          railRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

      gsap.fromTo(
        ".exp-item",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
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
      className="relative z-10 border-t border-border/70 bg-card/25 py-24 backdrop-blur-sm sm:py-32"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Summary + Ackee Certificate */}
          <div className="space-y-6 lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                04 / Track Record
              </p>
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
                Experience & Education
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                3+ years delivering production client systems and winning 10+
                hackathons alongside formal CS engineering and Solana security training.
              </p>
            </div>

            <div className="rounded-xl border border-border/80 bg-card/70 p-5 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <img
                  src={ackeeBadge}
                  alt="Ackee Blockchain School of Solana Season 7 Graduation Badge"
                  width={60}
                  height={60}
                  className="h-16 w-16 shrink-0 rounded-full border border-border object-contain"
                />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Verified Credential
                  </span>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    Ackee School of Solana
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Season 7 Graduate · Top 13%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Timeline */}
          <div className="relative pl-8 lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-3 top-2 w-[1px] bg-border"
            />
            <div
              ref={railRef}
              aria-hidden="true"
              className="absolute bottom-2 left-3 top-2 w-[1px] origin-top bg-foreground"
            />

            <div className="space-y-5">
              {EXPERIENCE_TIMELINE.map((item) => {
                const Icon =
                  item.type === "work"
                    ? Briefcase
                    : item.type === "certification"
                    ? Award
                    : GraduationCap;

                return (
                  <div
                    key={item.id}
                    className="exp-item relative rounded-xl border border-border/80 bg-background/65 p-6 backdrop-blur-md"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -left-[29px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background text-foreground"
                    >
                      <Icon className="h-3 w-3" />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-mono text-xs text-muted-foreground">
                          {item.organization} · {item.location}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-foreground">
                          {item.role}
                        </h3>
                      </div>

                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-sm text-foreground/85">
                      {item.highlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 border-t border-border/60 pt-3 font-mono text-[11px] text-muted-foreground">
                      {item.tags.join(" · ")}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
