import { useEffect, useRef, useState } from "react";
import { createTimeline, stagger, svg } from "animejs";
import { prefersReducedMotion } from "@/lib/motion";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      return;
    }

    let cancelled = false;
    const counter = { value: 0 };

    const tl = createTimeline({
      defaults: { ease: "outExpo" },
      onComplete: () => {
        if (!cancelled) onComplete();
      },
    });

    const drawables = svg.createDrawable(".preloader-stroke");

    tl.add(drawables, {
      draw: ["0 0", "0 1"],
      duration: 420,
      delay: stagger(55),
    })
      .add(
        counter,
        {
          value: 100,
          duration: 540,
          ease: "outQuart",
          onUpdate: () => {
            if (!cancelled) setPercent(Math.round(counter.value));
          },
        },
        0
      )
      .add(
        ".preloader-bar",
        {
          scaleX: [0, 1],
          duration: 540,
          ease: "outQuart",
        },
        0
      )
      .add(
        rootRef.current!,
        {
          opacity: [1, 0],
          translateY: [0, -16],
          duration: 260,
          ease: "inQuad",
        },
        560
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
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090B] px-6 text-foreground"
    >
      <div className="w-full max-w-xs space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 40 40"
              className="h-8 w-8 text-foreground"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="34"
                height="34"
                rx="7"
                stroke="currentColor"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                className="preloader-stroke"
              />
              <path
                d="M12 11V29M12 20L21 11M15 17.5L21.5 29M23 11L27.5 29L32 11"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="preloader-stroke"
              />
            </svg>
            <span className="font-display text-sm font-semibold tracking-tight">
              Kartik Vyas
            </span>
          </div>

          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            {String(percent).padStart(3, "0")}%
          </span>
        </div>

        <div className="h-[1px] w-full overflow-hidden bg-white/10">
          <div className="preloader-bar h-full w-full origin-left bg-foreground" />
        </div>
      </div>
    </div>
  );
}
