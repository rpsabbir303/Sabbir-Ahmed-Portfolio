"use client";

import { useEffect, useRef, useState } from "react";
import "@/components/ui/custom-cursor.css";

const DOT_LERP = 0.38;
const RING_LERP = 0.16;
const SCALE_LERP = 0.18;
const MOVE_THRESHOLD = 0.35;

const INTERACTIVE_SELECTOR = [
  "a",
  "button",
  "summary",
  "label",
  "[role='button']",
  "[role='tab']",
  "[role='link']",
  ".btn-primary",
  ".btn-outline",
  ".featured-projects-cta",
].join(",");

const PROJECT_CARD_SELECTOR = [
  ".project-card",
  ".featured-project-card",
  ".resume-featured-card",
  ".resume-work-item",
].join(",");

const NATIVE_CURSOR_SELECTOR = [
  "input",
  "textarea",
  "select",
  "[contenteditable='true']",
].join(",");

function canEnableCustomCursor() {
  if (typeof window === "undefined") return false;
  const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  return finePointer.matches && !reduceMotion.matches;
}

function lerp(current: number, target: number, factor: number, dt: number) {
  const t = 1 - Math.pow(1 - factor, dt / (1000 / 60));
  return current + (target - current) * t;
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncEnabled = () => {
      setEnabled(canEnableCustomCursor());
    };

    syncEnabled();
    finePointer.addEventListener("change", syncEnabled);
    reduceMotion.addEventListener("change", syncEnabled);

    return () => {
      finePointer.removeEventListener("change", syncEnabled);
      reduceMotion.removeEventListener("change", syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove(
        "has-custom-cursor",
        "is-native-cursor"
      );
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dotPos = { x: mouse.x, y: mouse.y };
    const ringPos = { x: mouse.x, y: mouse.y };
    const scale = { dot: 1, ring: 1 };
    const targetScale = { dot: 1, ring: 1 };

    let visible = false;
    let hoveringInteractive = false;
    let hoveringProject = false;
    let usingNativeCursor = false;
    let lastMoveAt = 0;
    let frame = 0;
    let lastFrameAt = performance.now();

    const setNativeCursor = (active: boolean) => {
      usingNativeCursor = active;
      root.classList.toggle("is-native-cursor", active);
    };

    const updateHoverState = (x: number, y: number) => {
      const element = document.elementFromPoint(x, y);
      const native = Boolean(element?.closest(NATIVE_CURSOR_SELECTOR));
      hoveringProject = Boolean(element?.closest(PROJECT_CARD_SELECTOR));
      hoveringInteractive =
        hoveringProject || Boolean(element?.closest(INTERACTIVE_SELECTOR));
      setNativeCursor(native);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      lastMoveAt = performance.now();
      if (!visible) {
        visible = true;
        dotPos.x = mouse.x;
        dotPos.y = mouse.y;
        ringPos.x = mouse.x;
        ringPos.y = mouse.y;
      }
      updateHoverState(mouse.x, mouse.y);
    };

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      updateHoverState(event.clientX, event.clientY);
    };

    const onPointerLeave = () => {
      visible = false;
    };

    const tick = (now: number) => {
      const dt = Math.min(32, now - lastFrameAt);
      lastFrameAt = now;

      if (visible) {
        updateHoverState(mouse.x, mouse.y);
      }

      const moving =
        Math.hypot(mouse.x - ringPos.x, mouse.y - ringPos.y) > MOVE_THRESHOLD ||
        now - lastMoveAt < 90;

      if (usingNativeCursor) {
        targetScale.dot = 1;
        targetScale.ring = 1;
      } else if (hoveringProject) {
        targetScale.dot = 0.72;
        targetScale.ring = moving ? 1.78 : 1.62;
      } else if (hoveringInteractive) {
        targetScale.dot = 0.7;
        targetScale.ring = moving ? 1.52 : 1.42;
      } else {
        targetScale.dot = moving ? 0.92 : 1;
        targetScale.ring = moving ? 1.12 : 1;
      }

      dotPos.x = lerp(dotPos.x, mouse.x, DOT_LERP, dt);
      dotPos.y = lerp(dotPos.y, mouse.y, DOT_LERP, dt);
      ringPos.x = lerp(ringPos.x, mouse.x, RING_LERP, dt);
      ringPos.y = lerp(ringPos.y, mouse.y, RING_LERP, dt);
      scale.dot = lerp(scale.dot, targetScale.dot, SCALE_LERP, dt);
      scale.ring = lerp(scale.ring, targetScale.ring, SCALE_LERP, dt);

      const opacity = visible && !usingNativeCursor ? "1" : "0";
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) scale(${scale.dot})`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) scale(${scale.ring})`;

      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("mouseleave", onPointerLeave);
      root.classList.remove("has-custom-cursor", "is-native-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="custom-cursor" aria-hidden="true">
      <div ref={ringRef} className="custom-cursor__ring" />
      <div ref={dotRef} className="custom-cursor__dot" />
    </div>
  );
}
