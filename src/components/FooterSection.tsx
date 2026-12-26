import { PROFILE } from "@/data/portfolio";

interface FooterSectionProps {
  onNavigate: (href: string) => void;
  onOpenResume: () => void;
}

export function FooterSection({ onNavigate, onOpenResume }: FooterSectionProps) {
  return (
    <footer className="relative z-10 pb-16 pt-6">
      <div className="mx-auto max-w-[78ch] px-4 sm:px-6">
        <hr className="mb-8 border-foreground/25" />

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("#top");
            }}
            className="hover:text-foreground hover:underline underline-offset-4"
          >
            home
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("#projects");
            }}
            className="hover:text-foreground hover:underline underline-offset-4"
          >
            work
          </a>
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("#experience");
            }}
            className="hover:text-foreground hover:underline underline-offset-4"
          >
            experience
          </a>
          <a
            href="#stack"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("#stack");
            }}
            className="hover:text-foreground hover:underline underline-offset-4"
          >
            stack
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="hover:text-foreground hover:underline underline-offset-4 cursor-pointer"
          >
            résumé
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("#contact");
            }}
            className="hover:text-foreground hover:underline underline-offset-4"
          >
            contact
          </a>
        </nav>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
          <span>{PROFILE.location.toLowerCase()}</span>
          <span>{PROFILE.name.toLowerCase()}</span>
        </div>
      </div>
    </footer>
  );
}
