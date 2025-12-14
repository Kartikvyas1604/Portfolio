import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

interface LoadingScreenProps {
  onLoadingComplete: () => void
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      // Initial state
      gsap.set(containerRef.current, { opacity: 1 })
      gsap.set(textRef.current, { y: 20, opacity: 0 })
      gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left" })

      // Entrance
      tl.to(textRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out"
      })

      // Progress simulation
      let currentProgress = 0
      const interval = setInterval(() => {
        currentProgress += Math.random() * 15 + 5
        if (currentProgress > 100) currentProgress = 100
        
        setProgress(currentProgress)
        
        gsap.to(progressRef.current, {
          scaleX: currentProgress / 100,
          duration: 0.5,
          ease: "power2.out"
        })

        if (currentProgress === 100) {
          clearInterval(interval)
          
          // Exit sequence
          setTimeout(() => {
            const exitTl = gsap.timeline({
              onComplete: onLoadingComplete
            })

            exitTl.to([textRef.current, progressRef.current], {
              opacity: 0,
              y: -20,
              duration: 0.5,
              ease: "power2.in"
            })
            .to(containerRef.current, {
              opacity: 0,
              duration: 0.5,
              ease: "power2.inOut"
            })
          }, 500)
        }
      }, 200)

      return () => clearInterval(interval)
    }, containerRef)

    return () => ctx.revert()
  }, [onLoadingComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center"
    >
      <div className="w-full max-w-md px-8 flex flex-col items-center gap-8">
        {/* Minimal Brand/Name */}
        <div ref={textRef} className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Kartik Vyas
          </h1>
          <p className="text-sm text-muted-foreground tracking-widest uppercase">
            Portfolio
          </p>
        </div>

        {/* Minimal Progress Bar */}
        <div className="w-full h-[2px] bg-secondary overflow-hidden rounded-full">
          <div 
            ref={progressRef}
            className="h-full bg-primary w-full"
          />
        </div>
        
        {/* Percentage (Optional, kept very subtle) */}
        <div className="text-xs font-mono text-muted-foreground tabular-nums">
          {Math.round(progress).toString().padStart(3, '0')}%
        </div>
      </div>
    </div>
  )
}