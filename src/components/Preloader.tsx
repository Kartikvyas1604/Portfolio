import { useEffect, useRef } from "react";
import { createTimeline, stagger, svg } from "animejs";
import { prefersReducedMotion } from "@/lib/motion";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      return;
    }

    let cancelled = false;
    const tl = createTimeline({
      defaults: { ease: "outExpo" },
      onComplete: () => {
        if (!cancelled) onComplete();
      },
    });

    const drawables = svg.createDrawable(".preloader-stroke");

    tl.add(drawables, {
      draw: ["0 0", "0 1"],
      duration: 360,
      delay: stagger(45),
    }).add(
      rootRef.current!,
      {
        opacity: [1, 0],
        duration: 220,
        ease: "inQuad",
      },
      420
    );

    return () => {
      cancelled = true;
      tl.revert();
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background text-foreground"
    >
      <div className="flex items-center gap-3">
        <svg
          viewBox="0 0 36 36"
          className="h-7 w-7 text-foreground"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="2.5"
            width="31"
            height="31"
            rx="6"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            className="preloader-stroke"
          />
          <path
            d="M11 10V26M11 18L19 10M13.5 16L19.5 26M21 10L25 26L29 10"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="preloader-stroke"
          />
        </svg>
        <span className="font-mono text-xs tracking-wide text-muted-foreground">
          kartik vyas
        </span>
      </div>
    </div>
  );
}
