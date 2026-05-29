"use client";

import { useState, useEffect, useRef } from "react";

const TOTAL_FRAMES = 240;

function getFramePath(drink: string, index: number): string {
  const num = String(index + 1).padStart(3, "0");
  return `/frames/${drink}/ezgif-frame-${num}.jpg`;
}

export function useFramePreloader(drink: string) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const loadingRef = useRef(false);

  useEffect(() => {
    if (loadingRef.current) return;
    loadingRef.current = true;

    const imageArray: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let loaded = 0;

    // Load in chunks for progressive display
    const CHUNK_SIZE = 20;

    const loadChunk = (startIdx: number) => {
      const end = Math.min(startIdx + CHUNK_SIZE, TOTAL_FRAMES);

      for (let i = startIdx; i < end; i++) {
        const img = new Image();
        img.src = getFramePath(drink, i);
        img.onload = () => {
          loaded++;
          imageArray[i] = img;
          setLoadedCount(loaded);
          if (loaded === TOTAL_FRAMES) {
            setImages([...imageArray]);
            setIsReady(true);
          }
        };
        img.onerror = () => {
          loaded++;
          if (loaded === TOTAL_FRAMES) {
            setImages([...imageArray]);
            setIsReady(true);
          }
        };
        imageArray[i] = img;
      }

      if (end < TOTAL_FRAMES) {
        setTimeout(() => loadChunk(end), 50);
      }
    };

    loadChunk(0);
    setImages(imageArray);
  }, [drink]);

  return {
    images,
    loadedCount,
    totalFrames: TOTAL_FRAMES,
    progress: Math.round((loadedCount / TOTAL_FRAMES) * 100),
    isReady,
  };
}
