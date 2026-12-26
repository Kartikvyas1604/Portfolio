import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILL_GROUPS } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stack-row",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="stack" ref={sectionRef} className="relative z-10 py-10 sm:py-14">
      <div className="mx-auto max-w-[78ch] px-4 sm:px-6">
        <hr className="mb-12 border-border/80" />

        <h2 className="mb-6 font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          stack & tooling
        </h2>

        <dl className="divide-y divide-border/60 border-y border-border/60">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="stack-row grid grid-cols-1 gap-1.5 py-3 sm:grid-cols-12 sm:gap-4"
            >
              <dt className="font-mono text-xs text-muted-foreground sm:col-span-4">
                {group.label}
              </dt>
              <dd className="text-sm text-foreground/90 sm:col-span-8">
                {group.items.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
