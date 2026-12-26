import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger } from "animejs";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  Layers,
  Search,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

type FilterMode = "All" | "Live Demos" | ProjectCategory;

const FILTERS: { label: string; value: FilterMode }[] = [
  { label: `All (${PROJECTS.length})`, value: "All" },
  {
    label: `Live Verified (${PROJECTS.filter((p) => p.isLive).length})`,
    value: "Live Demos",
  },
  { label: "AI Agents & Security", value: "AI Agents & Security" },
  { label: "DeFi & Protocols", value: "DeFi & Protocols" },
  { label: "Full-Stack & Infra", value: "Full-Stack & Infrastructure" },
];

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ledgerRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<FilterMode>("All");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured),
    []
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesTab =
        filter === "All"
          ? true
          : filter === "Live Demos"
          ? p.isLive
          : p.category === filter;

      if (!matchesTab) return false;
      if (!q) return true;

      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".flagship-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".flagship-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ledgerRef.current || prefersReducedMotion()) return;
    const rows = ledgerRef.current.querySelectorAll(".ledger-row");
    if (!rows.length) return;

    const anim = animate(rows, {
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 320,
      delay: stagger(24),
      ease: "outCubic",
    });

    return () => {
      anim.revert();
    };
  }, [filter, query]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Section Heading */}
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              01 / Selected Flagships
            </p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
              Production Systems & Protocols
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Every system below is verified against its live deployment or repository test suite.
          </p>
        </div>

        {/* Flagship 6 Editorial Panels */}
        <div className="flagship-grid grid grid-cols-1 gap-5 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              onMouseMove={handleSpotlightMove}
              className="flagship-card spotlight-card editorial-surface group flex flex-col justify-between rounded-xl border border-border/80 p-7 transition-colors duration-200 hover:border-foreground/25"
            >
              <div>
                {/* Index & Status Row */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-border" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.category}
                    </span>
                  </div>

                  {project.isLive && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {project.impactMetric}
                    </span>
                  )}
                </div>

                {/* Title + Description */}
                <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-foreground/85">
                  {project.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
              </div>

              {/* Footer: Clean Stack Line + Action Row */}
              <div className="mt-8 space-y-4 border-t border-border/60 pt-5">
                <p className="truncate font-mono text-[11px] text-muted-foreground">
                  {project.stack.slice(0, 5).join(" · ")}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {project.isLive && project.liveUrl && (
                      <Button
                        size="sm"
                        className="h-9 gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                        asChild
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.liveLabel || "Live"}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </Button>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      className="h-9 gap-1.5 rounded-full border-border bg-background/50 px-3.5 text-xs"
                      asChild
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                    </Button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex h-9 items-center gap-1 rounded-full px-3 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Architecture
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Part B: Complete Verified Engineering Ledger */}
        <div className="mt-24">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Complete Working Index
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                All {PROJECTS.length} Audited Builds
              </h3>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by stack or name..."
                aria-label="Filter projects by stack or name"
                className="h-10 rounded-full border-border bg-card/70 pl-9 pr-8 text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Minimal Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter engineering index"
            className="mb-6 flex flex-wrap gap-2"
          >
            {FILTERS.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.value)}
                  className={`h-9 rounded-full border px-4 font-mono text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    active
                      ? "border-foreground bg-foreground text-background font-medium"
                      : "border-border bg-transparent text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Precision Ledger Table */}
          {filteredProjects.length === 0 ? (
            <div className="rounded-xl border border-border bg-card/50 p-12 text-center">
              <Code2
                className="mx-auto mb-3 h-7 w-7 text-muted-foreground"
                aria-hidden="true"
              />
              <p className="font-display text-base font-semibold text-foreground">
                No matching builds
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Reset filters to view all {PROJECTS.length} verified repositories.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4 rounded-full"
                onClick={() => {
                  setFilter("All");
                  setQuery("");
                }}
              >
                Reset
              </Button>
            </div>
          ) : (
            <div
              ref={ledgerRef}
              className="divide-y divide-border/70 overflow-hidden rounded-xl border border-border/80 bg-card/55 backdrop-blur-md"
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="ledger-row flex flex-col gap-4 px-5 py-4 transition-colors duration-150 hover:bg-secondary/35 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="font-display text-base font-semibold text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                      >
                        {project.title}
                      </button>

                      {project.isLive ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          LIVE
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {project.updatedAt}
                        </span>
                      )}

                      <span className="font-mono text-[11px] text-muted-foreground">
                        {project.impactMetric}
                      </span>
                    </div>

                    <p className="truncate text-sm text-muted-foreground">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden max-w-[220px] truncate font-mono text-[11px] text-muted-foreground lg:inline">
                      {project.stack.slice(0, 3).join(" · ")}
                    </span>

                    {project.isLive && project.liveUrl && (
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 gap-1 rounded-full px-3 font-mono text-[11px]"
                        asChild
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </Button>
                    )}

                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      asChild
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source on GitHub`}
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex h-8 items-center rounded-full border border-border px-3 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Specs
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Architecture Dossier Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="max-w-2xl border-border bg-card text-foreground">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 pb-1">
                  {selectedProject.isLive ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {selectedProject.verificationNote}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                      <Layers className="h-3 w-3" aria-hidden="true" />
                      {selectedProject.verificationNote}
                    </span>
                  )}
                </div>
                <DialogTitle className="font-display text-2xl font-bold">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-base text-foreground/85">
                  {selectedProject.tagline}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 pt-2">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.summary}
                </p>

                <div className="rounded-lg border border-border bg-background/60 p-4">
                  <h4 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Verified Architecture & Highlights
                  </h4>
                  <ul className="space-y-2 text-sm text-foreground/90">
                    {selectedProject.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.stack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="font-mono text-xs font-normal"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-border pt-4">
                  {selectedProject.isLive && selectedProject.liveUrl && (
                    <Button className="gap-2 rounded-full" asChild>
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open Live Deployment
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    className="gap-2 rounded-full"
                    asChild
                  >
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      View Source
                    </a>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
