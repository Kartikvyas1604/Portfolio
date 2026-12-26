import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger, svg } from "animejs";
import { Cpu, Shield, Workflow } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: Shield,
    eyebrow: "01 / AI-Agent Guardrails",
    title: "Enforceable Policy Layers for Autonomous Agents",
    description:
      "Agents propose; deterministic smart contracts and hardware passkeys dispose. Built rolling spend caps, destination whitelists, Cashu mint gates, and StrongBox secp256r1 co-signing across AEGIS, Kalibr, CovenantGuard, and Domicile.",
    proof: "AEGIS · Kalibr · CovenantGuard · Domicile",
  },
  {
    icon: Cpu,
    eyebrow: "02 / Cryptographic Clearing & DeFi",
    title: "Confidential Protocols & Non-Custodial Risk Math",
    description:
      "Engineered SPAN-style cross-margin grids, Uniswap v4 hooks, MagicBlock Ephemeral Rollup rooms, and TEE/MPC bilateral portfolio netting with verified on-chain settlement.",
    proof: "Obligor · ZeroMargin · Cadence · Escapement",
  },
  {
    icon: Workflow,
    eyebrow: "03 / Full-Stack, Mobile & CI/CD",
    title: "End-to-End Delivery with Automated Verification",
    description:
      "From Next.js 16 + TypeScript + FastAPI backends and React Native 12-chain wallets to LiteSVM, Foundry, Playwright E2E, and Docker/K8s observability — automated tests ship on every build.",
    proof: "SafeMask · OpsFlow Guardian · Praman · PatchOps",
  },
] as const;

export function ArchitectureSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let pathAnim: ReturnType<typeof animate> | undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".arch-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
            onEnter: () => {
              const drawables = svg.createDrawable(".arch-flow-line");
              pathAnim = animate(drawables, {
                draw: ["0 0", "0 1"],
                duration: 1100,
                delay: stagger(160),
                ease: "outExpo",
              });
            },
          },
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
      pathAnim?.revert();
    };
  }, []);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative z-10 border-y border-border/70 bg-card/30 py-24 backdrop-blur-sm sm:py-32"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              02 / Engineering Approach
            </p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
              Fail-closed architecture from browser to settlement.
            </h2>
          </div>

          <div className="rounded-xl border border-border/80 bg-background/65 p-4 lg:col-span-5">
            <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <span>Intent → Policy Gate → Settlement</span>
              <span className="text-emerald-400">Deterministic</span>
            </div>
            <svg viewBox="0 0 420 52" className="h-12 w-full" fill="none" aria-hidden="true">
              <rect x="6" y="12" width="86" height="28" rx="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.25" />
              <text x="49" y="30" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono">
                PROPOSE
              </text>

              <path d="M92 26 H158" stroke="#E4E4E7" strokeOpacity="0.7" strokeWidth="1.5" className="arch-flow-line" />

              <rect x="158" y="8" width="104" height="36" rx="6" stroke="#E4E4E7" strokeOpacity="0.55" strokeWidth="1.25" />
              <text x="210" y="30" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontFamily="JetBrains Mono">
                ENFORCE
              </text>

              <path d="M262 26 H328" stroke="#34D399" strokeOpacity="0.85" strokeWidth="1.5" className="arch-flow-line" />

              <rect x="328" y="12" width="86" height="28" rx="6" stroke="#34D399" strokeOpacity="0.5" strokeWidth="1.25" />
              <text x="371" y="30" textAnchor="middle" fill="#34D399" fontSize="10" fontFamily="JetBrains Mono">
                SETTLE
              </text>
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.eyebrow}
                className="arch-card flex flex-col justify-between rounded-xl border border-border/80 bg-background/60 p-7 backdrop-blur-md"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      {pillar.eyebrow}
                    </span>
                    <Icon className="h-4 w-4 text-foreground/75" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-border/60 pt-4 font-mono text-[11px] text-foreground/80">
                  {pillar.proof}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
