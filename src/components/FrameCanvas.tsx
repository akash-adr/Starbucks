"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useFramePreloader } from "@/hooks/useFramePreloader";

// Section layout in vh units
const HERO_HEIGHT = 100;
const DRINK_HEIGHT = 500;
const DRINKS = ["mocha", "strawberry", "latte"] as const;

export default function FrameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentDrinkIdx, setCurrentDrinkIdx] = useState(0);

  // Preload all three drink sequences
  const mocha = useFramePreloader("mocha");
  const strawberry = useFramePreloader("strawberry");
  const latte = useFramePreloader("latte");

  const drinkData = [mocha, strawberry, latte];

  const drawFrame = useCallback(
    (ctx: CanvasRenderingContext2D, img: HTMLImageElement, canvas: HTMLCanvasElement) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const canvasW = canvas.width;
      const canvasH = canvas.height;
      const imgW = img.naturalWidth;
      const imgH = img.naturalHeight;

      // object-fit: contain calculation — preserve full frame composition
      const scale = Math.min(canvasW / imgW, canvasH / imgH);
      const scaledW = imgW * scale;
      const scaledH = imgH * scale;
      const x = (canvasW - scaledW) / 2;
      const y = (canvasH - scaledH) / 2;

      ctx.drawImage(img, x, y, scaledW, scaledH);
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animFrameId: number;
    let lastFrameIdx = -1;
    let lastDrinkIdx = -1;
    let lastBlendKey = -1;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      // No ctx.scale(dpr, dpr) — drawFrame works directly in bitmap
      // coordinates (canvas.width/height already include DPR).
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      lastFrameIdx = -1; // force redraw
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const render = () => {
      const vh = window.innerHeight;
      const scrollY = window.scrollY;

      // Calculate which drink section we're in
      const drinkStartPx = HERO_HEIGHT * vh / 100;
      const drinkSectionPx = DRINK_HEIGHT * vh / 100;

      // Continuous position across all drink sections (0 to 3)
      const globalDrinkPos = (scrollY - drinkStartPx) / drinkSectionPx;

      let activeDrink: number;
      let sectionProgress: number;

      if (globalDrinkPos < 0) {
        // Before drink sections — hero covers canvas
        activeDrink = 0;
        sectionProgress = 0;
      } else if (globalDrinkPos >= 3) {
        // After all drink sections
        activeDrink = 2;
        sectionProgress = 1;
      } else {
        activeDrink = Math.min(2, Math.floor(globalDrinkPos));
        sectionProgress = globalDrinkPos - activeDrink;
      }

      setCurrentDrinkIdx(activeDrink);

      // Crossfade zone: last 10% of each section blends into next drink
      const CROSSFADE_ZONE = 0.10;
      let blendAlpha = 0;
      let nextDrink = -1;

      if (sectionProgress > (1 - CROSSFADE_ZONE) && activeDrink < 2) {
        nextDrink = activeDrink + 1;
        // Ease the blend for a smoother feel (smoothstep)
        const t = (sectionProgress - (1 - CROSSFADE_ZONE)) / CROSSFADE_ZONE;
        blendAlpha = t * t * (3 - 2 * t);
      }

      const frameIndex = Math.min(239, Math.max(0, Math.floor(sectionProgress * 239)));

      // Use a composite cache key that includes blend state
      const blendKey = Math.round(blendAlpha * 100);
      const cacheKey = `${activeDrink}-${frameIndex}-${blendKey}`;
      const lastCacheKey = `${lastDrinkIdx}-${lastFrameIdx}-${lastBlendKey}`;

      if (cacheKey !== lastCacheKey) {
        const drink = drinkData[activeDrink];

        if (drink && drink.images[frameIndex] && drink.images[frameIndex].complete) {
          // Clear canvas
          ctx.globalAlpha = 1;
          ctx.fillStyle = "#000000";
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          if (nextDrink >= 0 && blendAlpha > 0) {
            // CROSSFADE: Draw outgoing drink at reduced opacity
            ctx.globalAlpha = 1 - blendAlpha;
            drawFrame(ctx, drink.images[frameIndex], canvas);

            // Draw incoming drink's early frames at blend opacity
            const nextDrinkData = drinkData[nextDrink];
            // Map blend progress to first ~20 frames of next drink for motion continuity
            const nextFrameIndex = Math.min(19, Math.floor(blendAlpha * 20));

            if (nextDrinkData && nextDrinkData.images[nextFrameIndex] && nextDrinkData.images[nextFrameIndex].complete) {
              ctx.globalAlpha = blendAlpha;
              drawFrame(ctx, nextDrinkData.images[nextFrameIndex], canvas);
            }

            ctx.globalAlpha = 1;
          } else {
            // Normal single-drink render
            drawFrame(ctx, drink.images[frameIndex], canvas);
          }
        }
        lastFrameIdx = frameIndex;
        lastDrinkIdx = activeDrink;
        lastBlendKey = blendKey;
      }

      animFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [mocha.images, strawberry.images, latte.images, drawFrame, drinkData]);

  // Calculate overall loading progress
  const totalProgress = Math.round(
    ((mocha.loadedCount + strawberry.loadedCount + latte.loadedCount) /
      (240 * 3)) *
      100
  );

  return (
    <>
      {/* Loading indicator */}
      {totalProgress < 100 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3">
          <div className="glass-dark rounded-full px-5 py-2.5 flex items-center gap-3">
            <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-white/80 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${totalProgress}%` }}
              />
            </div>
            <span className="text-white/60 text-xs font-[family-name:var(--font-dm-sans)] tracking-wider">
              {totalProgress}%
            </span>
          </div>
        </div>
      )}

      {/* The Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-screen h-screen"
        style={{
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
    </>
  );
}
