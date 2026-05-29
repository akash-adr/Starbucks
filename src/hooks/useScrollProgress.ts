"use client";

import { useState, useEffect, useCallback } from "react";

export function useScrollProgress(
  startVh: number,
  endVh: number
): number {
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const vh = window.innerHeight;
    const startPx = startVh * vh / 100;
    const endPx = endVh * vh / 100;
    const scrollY = window.scrollY;

    if (scrollY <= startPx) {
      setProgress(0);
    } else if (scrollY >= endPx) {
      setProgress(1);
    } else {
      setProgress((scrollY - startPx) / (endPx - startPx));
    }
  }, [startVh, endVh]);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [handleScroll]);

  return progress;
}

/**
 * Returns which stage (1-5) is active and the progress within that stage (0-1).
 * Each stage occupies 20% of the total section.
 */
export function useStageProgress(sectionProgress: number): {
  stage: number;
  stageProgress: number;
} {
  const stage = Math.min(5, Math.floor(sectionProgress * 5) + 1);
  const stageProgress = (sectionProgress * 5) % 1;

  if (sectionProgress >= 1) {
    return { stage: 5, stageProgress: 1 };
  }

  return { stage, stageProgress };
}
