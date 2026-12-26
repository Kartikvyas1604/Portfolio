import { useEffect, useState } from "react";
import { Menu, X, FileText, Sun, Moon, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";

interface NavbarProps {
  onNavigate: (href: string) => void;
  onOpenResume: () => void;
  liveCount: number;
}

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Systems", href: "#architecture" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar({ onNavigate, onOpenResume, liveCount }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setProgress(Math.min(Math.max(y / max, 0), 1));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleLink = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? "border-b border-border/70 bg-background/80 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        {/* Minimal Hairline Progress */}
        <div
          aria-hidden="true"
          className="h-[1px] w-full origin-left bg-foreground/60 transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />

        <nav
          aria-label="Primary navigation"
          className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLink("#top");
            }}
            className="flex items-center gap-2.5 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card font-mono text-[11px] font-semibold text-foreground">
              KV
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-foreground">
              Kartik Vyas
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.href);
                }}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="h-9 w-9 text-muted-foreground hover:text-foreground"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onOpenResume}
              className="h-9 gap-1.5 px-3 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </Button>

            <Button
              type="button"
              size="sm"
              onClick={() => handleLink("#projects")}
              className="h-9 gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>{liveCount} Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
              className="h-10 w-10"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="h-10 w-10"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-30 flex flex-col justify-center bg-background/95 px-6 backdrop-blur-xl md:hidden"
        >
          <div className="space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.href);
                }}
                className="block rounded-lg border border-border/70 bg-card/60 px-5 py-4 font-display text-xl font-semibold text-foreground"
              >
                {item.label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-3">
              <Button
                type="button"
                variant="outline"
                className="h-12 gap-2"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </Button>
              <Button
                type="button"
                className="h-12"
                onClick={() => handleLink("#contact")}
              >
                Contact
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
