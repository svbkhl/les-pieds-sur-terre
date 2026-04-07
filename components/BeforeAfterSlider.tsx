"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Img = { src: string; alt: string };

type Props = {
  before: Img;
  after: Img;
};

/**
 * Deux photos distinctes : « Avant » à gauche du curseur, « Après » à droite.
 */
export function BeforeAfterSlider({ before, after }: Props) {
  const [pct, setPct] = useState(50);
  const dragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    setPct(Math.round((x / rect.width) * 100));
  }, []);

  useEffect(() => {
    const stop = () => {
      dragging.current = false;
    };
    const move = (e: PointerEvent) => {
      if (!dragging.current) return;
      updateFromClientX(e.clientX);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, [updateFromClientX]);

  const labelCompare = `Avant : ${before.alt} — Après : ${after.alt}`;

  return (
    <figure className="mx-auto w-full">
      <div
        ref={containerRef}
        className="relative aspect-[2/1] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-xl border border-pierre-dark bg-pierre shadow-lg md:aspect-[2.2/1]"
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          dragging.current = true;
          updateFromClientX(e.clientX);
        }}
        role="slider"
        aria-label={labelCompare}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <span className="sr-only">{labelCompare}</span>

        {/* Après : calque plein */}
        <div className="absolute inset-0 z-0">
          <Image
            src={after.src}
            alt=""
            fill
            sizes="(max-width: 3840px) 100vw, 3840px"
            className="object-cover object-center"
            draggable={false}
            priority
          />
        </div>

        {/* Avant : même cadrage, masqué à droite du curseur */}
        <div
          className="absolute inset-0 z-[1] overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          <Image
            src={before.src}
            alt=""
            fill
            sizes="(max-width: 3840px) 100vw, 3840px"
            className="object-cover object-center"
            draggable={false}
            priority
          />
        </div>

        <div
          className="pointer-events-none absolute bottom-0 top-0 z-20 w-0.5 bg-white shadow-md"
          style={{ left: `${pct}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[var(--vert-clair)] shadow-lg">
            <span className="text-lg leading-none text-white" aria-hidden>
              ↔
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}
