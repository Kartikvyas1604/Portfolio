import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger } from "animejs";
import { ArrowUpRight, Search, X } from "lucide-react";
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

type FilterMode = "All" | "Live" | ProjectCategory;

const FILTERS: { label: string; value: FilterMode }[] = [
  { label: "all", value: "All" },
  { label: "live demos", value: "Live" },
  { label: "ai & security", value: "AI & Security" },
  { label: "defi & protocols", value: "DeFi & Protocols" },
  { label: "full-stack & mobile", value: "Full-Stack & Mobile" },
];

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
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
          : filter === "Live"
          ? Boolean(p.liveUrl)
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
        ".featured-proj-item",
        { y: 16, opacity: 0 },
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

  useEffect(() => {
    if (!listRef.current || prefersReducedMotion()) return;
    const rows = listRef.current.querySelectorAll(".archive-row");
    if (!rows.length) return;

    const anim = animate(rows, {
      opacity: [0, 1],
      translateY: [8, 0],
      duration: 280,
      delay: stagger(20),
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
      className="relative z-10 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[78ch] px-4 sm:px-6">
        <hr className="mb-12 border-border/80" />

        {/* Selected Work Highlights */}
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            selected work
          </h2>
          <span className="font-mono text-xs text-muted-foreground">
            highlights · 2025–2026
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="featured-proj-item group flex flex-col justify-between rounded-xl border border-border/80 bg-card/50 p-5 transition-colors duration-150 hover:border-foreground/30 hover:bg-card/80"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left font-display text-lg font-semibold text-foreground dotted-link cursor-pointer"
                  >
                    {project.title}
                  </button>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {project.year}
                  </span>
                </div>

                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {project.tagline}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/60 pt-3">
                <span className="truncate font-mono text-[11px] text-muted-foreground">
                  {project.stack.slice(0, 3).join(" · ")}
                </span>

                <div className="flex shrink-0 items-center gap-3 font-mono text-xs">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-foreground dotted-link"
                    >
                      {project.liveLabel?.toLowerCase() || "live"}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground dotted-link"
                  >
                    code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full Project Archive */}
        <div className="mt-16">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-lg font-semibold text-foreground">
              more projects
            </h3>

            <div className="relative w-full sm:w-60">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="filter by tech or name..."
                aria-label="Filter projects"
                className="h-8 rounded-md border-border bg-card/60 pl-8 pr-7 font-mono text-xs"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Project categories"
            className="mb-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs"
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
                  className={`cursor-pointer pb-1 transition-colors ${
                    active
                      ? "border-b border-foreground font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-lg border border-border/70 p-8 text-center text-sm text-muted-foreground">
              No projects match &ldquo;{query}&rdquo;.{" "}
              <button
                type="button"
                onClick={() => {
                  setFilter("All");
                  setQuery("");
                }}
                className="text-foreground dotted-link cursor-pointer"
              >
                Reset
              </button>
            </div>
          ) : (
            <div ref={listRef} className="divide-y divide-border/60 border-y border-border/60">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="archive-row flex flex-col gap-2 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="font-medium text-foreground dotted-link cursor-pointer"
                      >
                        {project.title}
                      </button>
                      <span className="text-sm text-muted-foreground">
                        {project.tagline}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3.5 font-mono text-xs">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-foreground dotted-link"
                      >
                        {project.liveLabel?.toLowerCase() || "live"}
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground dotted-link"
                    >
                      github
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-muted-foreground dotted-link cursor-pointer"
                    >
                      notes
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Notes Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent
          data-lenis-prevent
          className="max-h-[85vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto overscroll-contain border-border bg-card text-foreground"
        >
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span>{selectedProject.category.toLowerCase()}</span>
                  <span>·</span>
                  <span>{selectedProject.year}</span>
                </div>
                <DialogTitle className="font-display text-2xl font-bold">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-foreground/85">
                  {selectedProject.tagline}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 pt-1 text-sm">
                <p className="leading-relaxed text-muted-foreground">
                  {selectedProject.summary}
                </p>

                {selectedProject.highlights.length > 0 && (
                  <ul className="space-y-1.5 rounded-lg border border-border bg-background/60 p-4 text-foreground/90">
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-muted-foreground">-</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="font-mono text-[11px] font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 border-t border-border pt-4">
                  {selectedProject.liveUrl && (
                    <Button size="sm" className="gap-1.5 rounded-full" asChild>
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open {selectedProject.liveLabel || "Live"}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 rounded-full"
                    asChild
                  >
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub Repository
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
