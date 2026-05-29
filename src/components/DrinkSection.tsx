"use client";

import { useCallback, useEffect, useState } from "react";

interface DrinkSectionProps {
  id: string;
  drinkName: string;
  headline1: string;
  description1: string;
  headline2: string;
  description2: string;
  accentColor: string;
  accentColorLight: string;
  prices: { tall: string; grande: string; venti: string };
  sectionIndex: number; // 0, 1, 2
  titleFontVar: string; // CSS variable for this drink's title font
}

// Section layout constants (vh)
const HERO_HEIGHT = 100;
const DRINK_HEIGHT = 500;

// Now 4 stages instead of 5 (removed title reappearance)
const NUM_STAGES = 4;

export default function DrinkSection({
  id,
  drinkName,
  headline1,
  description1,
  headline2,
  description2,
  accentColor,
  accentColorLight,
  prices,
  sectionIndex,
  titleFontVar,
}: DrinkSectionProps) {
  const [stage, setStage] = useState(0);
  const [stageProgress, setStageProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const vh = window.innerHeight;
    const sectionStartPx = ((HERO_HEIGHT + sectionIndex * DRINK_HEIGHT) * vh) / 100;
    const sectionEndPx = sectionStartPx + (DRINK_HEIGHT * vh) / 100;
    const scrollY = window.scrollY;

    if (scrollY < sectionStartPx || scrollY > sectionEndPx) {
      setStage(scrollY < sectionStartPx ? 0 : NUM_STAGES + 1);
      setStageProgress(0);
      return;
    }

    const sectionProgress = (scrollY - sectionStartPx) / (sectionEndPx - sectionStartPx);
    const currentStage = Math.min(NUM_STAGES, Math.floor(sectionProgress * NUM_STAGES) + 1);
    const currentStageProgress = (sectionProgress * NUM_STAGES) % 1;

    setStage(currentStage);
    setStageProgress(sectionProgress >= 1 ? 1 : currentStageProgress);
  }, [sectionIndex]);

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

  // Stage 1: Drink title (0–25%)
  const getStage1Opacity = () => {
    if (stage === 1) return stageProgress < 0.6 ? 1 : 1 - (stageProgress - 0.6) / 0.4;
    return 0;
  };

  // Stage 2: Left content (25–50%)
  const getStage2Opacity = () => {
    if (stage === 1 && stageProgress > 0.7) return (stageProgress - 0.7) / 0.3;
    if (stage === 2) return stageProgress < 0.7 ? 1 : 1 - (stageProgress - 0.7) / 0.3;
    return 0;
  };

  // Stage 3: Right content (50–75%)
  const getStage3Opacity = () => {
    if (stage === 2 && stageProgress > 0.7) return (stageProgress - 0.7) / 0.3;
    if (stage === 3) return stageProgress < 0.7 ? 1 : 1 - (stageProgress - 0.7) / 0.3;
    return 0;
  };

  // Stage 4: Pricing (75–100%)
  const getStage4Opacity = () => {
    if (stage === 3 && stageProgress > 0.7) return (stageProgress - 0.7) / 0.3;
    if (stage === 4) return 1;
    return 0;
  };

  const stage1Opacity = getStage1Opacity();
  const stage2Opacity = getStage2Opacity();
  const stage3Opacity = getStage3Opacity();
  const stage4Opacity = getStage4Opacity();

  return (
    <section
      id={id}
      className="relative w-full"
      style={{
        height: `${DRINK_HEIGHT}vh`,
        zIndex: 1,
      }}
    >
      {/* Sticky viewport container for overlays */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">

        {/* Stage 1: Drink Name — large centered, per-drink font */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            opacity: stage1Opacity,
            transform: `translateY(${(1 - stage1Opacity) * -30}px)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          <div className="text-center px-4">
            <p
              className="font-[family-name:var(--font-dm-sans)] text-white/50 text-xs md:text-sm tracking-[0.4em] uppercase mb-6 text-shadow-sm"
            >
              Introducing
            </p>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold text-white text-glow uppercase tracking-[0.15em] leading-none"
              style={{ fontFamily: `var(${titleFontVar})` }}
            >
              {drinkName}
            </h2>
            <div
              className="w-16 h-[2px] mx-auto mt-8"
              style={{ backgroundColor: accentColorLight, opacity: 0.6 }}
            />
          </div>
        </div>

        {/* Stage 2: First Content Block — LEFT */}
        <div
          className="absolute inset-0 flex items-center pointer-events-none"
          style={{
            opacity: stage2Opacity,
            transform: `translateX(${(1 - stage2Opacity) * -40}px)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="max-w-lg">
              <div
                className="w-10 h-[2px] mb-6"
                style={{ backgroundColor: accentColorLight }}
              />
              <h3 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-6 leading-tight text-shadow">
                {headline1}
              </h3>
              <p className="font-[family-name:var(--font-dm-sans)] text-base md:text-lg text-white/80 leading-relaxed font-light text-shadow-sm">
                {description1}
              </p>
            </div>
          </div>
        </div>

        {/* Stage 3: Second Content Block — RIGHT */}
        <div
          className="absolute inset-0 flex items-center justify-end pointer-events-none"
          style={{
            opacity: stage3Opacity,
            transform: `translateX(${(1 - stage3Opacity) * 40}px)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex justify-end">
            <div className="max-w-lg text-right">
              <div
                className="w-10 h-[2px] mb-6 ml-auto"
                style={{ backgroundColor: accentColorLight }}
              />
              <h3 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-6 leading-tight text-shadow">
                {headline2}
              </h3>
              <p className="font-[family-name:var(--font-dm-sans)] text-base md:text-lg text-white/80 leading-relaxed font-light text-shadow-sm">
                {description2}
              </p>
            </div>
          </div>
        </div>

        {/* Stage 4: Premium Typography Pricing */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          style={{
            opacity: stage4Opacity,
          }}
        >
          {/* Subtle dark vignette behind pricing for readability */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.15) 50%, transparent 75%)',
            }}
          />

          {/* Drink name label */}
          <p
            className="relative text-white/70 text-xs md:text-sm tracking-[0.3em] uppercase mb-10 font-[family-name:var(--font-dm-sans)] text-shadow-price"
          >
            {drinkName}
          </p>

          {/* Pricing row */}
          <div className="relative flex items-end gap-12 sm:gap-16 md:gap-24">
            {/* Tall */}
            <div className="text-center">
              <p className="font-[family-name:var(--font-dm-sans)] text-white/80 text-[10px] md:text-xs tracking-[0.3em] uppercase mb-3 text-shadow-price">
                Tall
              </p>
              <p className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-white font-light text-shadow-price">
                {prices.tall}
              </p>
            </div>

            {/* Grande — emphasized */}
            <div className="text-center">
              <p className="font-[family-name:var(--font-dm-sans)] text-white/80 text-[10px] md:text-xs tracking-[0.3em] uppercase mb-3 text-shadow-price">
                Grande
              </p>
              <p className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-white font-normal text-shadow-price">
                {prices.grande}
              </p>
            </div>

            {/* Venti */}
            <div className="text-center">
              <p className="font-[family-name:var(--font-dm-sans)] text-white/80 text-[10px] md:text-xs tracking-[0.3em] uppercase mb-3 text-shadow-price">
                Venti
              </p>
              <p className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-white font-light text-shadow-price">
                {prices.venti}
              </p>
            </div>
          </div>

          {/* Subtle accent line */}
          <div
            className="relative w-12 h-[1px] mt-10 opacity-30"
            style={{ backgroundColor: accentColorLight }}
          />
        </div>
      </div>
    </section>
  );
}
