import { useEffect, useState } from "react";

interface NavbarProps {
  onNavigate: (href: string) => void;
  onOpenResume: () => void;
}

const LINKS = [
  { label: "work", href: "#projects" },
  { label: "experience", href: "#experience" },
  { label: "stack", href: "#stack" },
  { label: "contact", href: "#contact" },
] as const;

export function Navbar({ onNavigate, onOpenResume }: NavbarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[transform,opacity] duration-200 ${
        visible
          ? "translate-y-0 opacity-100 border-b border-border/70 bg-background/85 backdrop-blur-md"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <nav
        aria-label="Quick navigation"
        className="mx-auto flex h-12 max-w-[78ch] items-center justify-between px-4 sm:px-6"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("#top");
          }}
          className="font-mono text-xs font-medium text-foreground hover:underline underline-offset-4 decoration-dotted"
        >
          kartik vyas
        </a>

        <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.href);
              }}
              className="hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="text-foreground hover:underline underline-offset-4 decoration-dotted"
          >
            résumé
          </button>
        </div>
      </nav>
    </header>
  );
}
