import { ArrowUpRight, Download, Github, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EXPERIENCE_TIMELINE, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ResumeModal({ open, onOpenChange }: ResumeModalProps) {
  const liveProjects = PROJECTS.filter((p) => Boolean(p.liveUrl));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-lenis-prevent
        className="flex max-h-[85vh] w-[calc(100%-2rem)] max-w-3xl flex-col gap-0 overflow-hidden border-border bg-card p-0 text-foreground"
      >
        <DialogHeader className="shrink-0 border-b border-border px-6 py-5 pr-12 text-left">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <DialogTitle className="font-display text-2xl font-bold">
                {PROFILE.name}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm font-medium text-foreground/80">
                {PROFILE.role} · {PROFILE.location}
              </DialogDescription>
              <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs text-muted-foreground">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1 hover:text-foreground"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {PROFILE.email}
                </a>
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {PROFILE.phone}
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-foreground"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  github.com/Kartikvyas1604
                </a>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button size="sm" className="gap-1.5 rounded-full" asChild>
                <a
                  href={PROFILE.resumeDownloadUrl}
                  download="Kartik_Vyas_Resume.pdf"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download PDF
                </a>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-1 rounded-full"
                asChild
              >
                <a
                  href={PROFILE.resumeDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div
          data-lenis-prevent
          className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-6 py-5 text-sm"
        >
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Summary
            </h4>
            <p className="mt-1.5 leading-relaxed text-foreground/85">
              {PROFILE.bio}
            </p>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Selected Live Projects
            </h4>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {liveProjects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-lg border border-border bg-background/60 px-3 py-2"
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate font-semibold text-foreground">{p.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {p.stack.slice(0, 3).join(", ")}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${p.title} live`}
                        className="rounded p-1.5 text-foreground hover:bg-secondary"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${p.title} GitHub`}
                      className="rounded p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Experience & Education
            </h4>
            <div className="space-y-2.5">
              {EXPERIENCE_TIMELINE.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-border bg-background/50 p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-semibold text-foreground">
                      {item.role} — {item.organization}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {item.period}
                    </span>
                  </div>
                  {item.summary && (
                    <p className="mt-1 text-xs text-muted-foreground">{item.summary}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Technical Skills
            </h4>
            <div className="space-y-1.5 text-xs text-muted-foreground">
              {SKILL_GROUPS.map((g) => (
                <p key={g.id}>
                  <span className="font-semibold text-foreground">{g.label}:</span>{" "}
                  {g.items.join(" · ")}
                </p>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
