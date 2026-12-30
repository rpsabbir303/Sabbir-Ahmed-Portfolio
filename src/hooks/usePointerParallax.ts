"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useReducedMotion } from "framer-motion";

export function usePointerParallax() {
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    let frame = 0;
    let pending: MouseEvent | null = null;

    const flush = () => {
      frame = 0;
      const event = pending;
      pending = null;
      if (!event) return;

      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;

      mouseX.set((event.clientX - rect.left) / rect.width);
      mouseY.set((event.clientY - rect.top) / rect.height);
    };

    const handleMove = (event: MouseEvent) => {
      pending = event;
      if (!frame) {
        frame = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [mouseX, mouseY, reduceMotion]);

  return { sectionRef, mouseX, mouseY, reduceMotion };
}
