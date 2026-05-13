"use client";

import { useEffect, useRef, useCallback, memo } from "react";
import { gsap } from "@/lib/gsap";
import { useCursor } from "./cursor-provider";

// ─── Element type → cursor state mapping ─────────────────────────────
const TEXT_ELEMENTS = new Set([
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "P",
  "SPAN",
  "LI",
  "LABEL",
]);

const INTERACTIVE_ELEMENTS = new Set(["A", "BUTTON"]);

// Padding zones for proximity detection
const TEXT_PADDING = 30;
const INTERACTIVE_PADDING = 100;

// ─── Spring physics config ───────────────────────────────────────────
// Primary cursor — tight, responsive
const PRIMARY_SPRING = { duration: 0.45, ease: "power3.out" };
// Secondary ring — soft, trailing
const SECONDARY_SPRING = { duration: 0.85, ease: "power2.out" };
// Size & shape transitions
const MORPH_DURATION = 0.35;
const MORPH_EASE = "power2.out";

// ─── Cursor state visual configs ─────────────────────────────────────
interface CursorVisuals {
  width: number;
  height: number;
  borderRadius: string;
  background: string;
  border: string;
  backdropFilter: string;
}

const CURSOR_STATES: Record<string, CursorVisuals> = {
  default: {
    width: 12,
    height: 12,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.3)",
    backdropFilter: "invert(100%)",
  },
  cta: {
    width: 66,
    height: 66,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.5)",
    backdropFilter: "invert(100%) brightness(1.2)",
  },
  view: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.5)",
    backdropFilter: "invert(100%) blur(2px) brightness(1.2)",
  },
  open: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.5)",
    backdropFilter: "invert(100%) blur(2px) brightness(1.2)",
  },
  text: {
    width: 4,
    height: 32,
    borderRadius: "4px",
    background: "rgba(255,255,255,0.1)",
    border: "none",
    backdropFilter: "invert(100%) contrast(1.5)",
  },
  read: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.5)",
    backdropFilter: "invert(100%) blur(2px) brightness(1.2)",
  },
  drag: {
    width: 66,
    height: 66,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.5)",
    backdropFilter: "invert(100%) brightness(1.2)",
  },
};

// Default label text for states that show labels
const DEFAULT_LABELS: Record<string, string> = {
  view: "View",
  open: "Open",
  read: "Read",
  drag: "Drag",
};

// States that show label text
const LABEL_STATES = new Set(["view", "open", "read", "drag"]);

// ─── Utility: distance from point to rect edge ──────────────────────
function distanceToRect(
  mx: number,
  my: number,
  rect: DOMRect,
  padding: number,
): number {
  const expandedLeft = rect.left - padding;
  const expandedRight = rect.right + padding;
  const expandedTop = rect.top - padding;
  const expandedBottom = rect.bottom + padding;

  // Check if point is inside the expanded rect
  if (
    mx >= expandedLeft &&
    mx <= expandedRight &&
    my >= expandedTop &&
    my <= expandedBottom
  ) {
    // Calculate distance to the actual element edge (not padded)
    const dx = Math.max(rect.left - mx, 0, mx - rect.right);
    const dy = Math.max(rect.top - my, 0, my - rect.bottom);
    return Math.sqrt(dx * dx + dy * dy);
  }

  return Infinity;
}

// ─── Component ───────────────────────────────────────────────────────
function MagneticCursorInner() {
  const { setCursorType, setCursorText } = useCursor();

  const primaryRef = useRef<HTMLDivElement>(null);
  const secondaryRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  // GSAP quickTo instances for smooth cursor tracking
  const quickToXPrimary = useRef<gsap.QuickToFunc | null>(null);
  const quickToYPrimary = useRef<gsap.QuickToFunc | null>(null);
  const quickToXSecondary = useRef<gsap.QuickToFunc | null>(null);
  const quickToYSecondary = useRef<gsap.QuickToFunc | null>(null);

  // State tracking refs (avoid React state for per-frame updates)
  const currentState = useRef("default");
  const currentLabel = useRef("");
  const cachedElements = useRef<Element[]>([]);
  const rafId = useRef<number>(0);
  const mousePos = useRef({ x: -100, y: -100 });
  const isVisible = useRef(false);
  const isTouchDevice = useRef(false);

  // ─── Cache DOM elements for proximity detection ──────────────────
  const refreshElementCache = useCallback(() => {
    cachedElements.current = Array.from(
      document.querySelectorAll(
        "[data-cursor], a, button, h1, h2, h3, h4, h5, h6, p, span, li, label",
      ),
    ).filter((el) => {
      // Skip cursor elements themselves and invisible elements
      if ((el as HTMLElement).closest(".magnetic-cursor-container"))
        return false;
      const style = window.getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden";
    });
  }, []);

  // ─── Determine cursor state from element ─────────────────────────
  const getElementCursorInfo = useCallback(
    (el: Element): { state: string; text: string; padding: number } => {
      const dataCursor = el.getAttribute("data-cursor");
      const dataText = el.getAttribute("data-cursor-text");

      if (dataCursor) {
        return {
          state: dataCursor,
          text: dataText || DEFAULT_LABELS[dataCursor] || "",
          padding: INTERACTIVE_PADDING,
        };
      }

      const tagName = el.tagName;

      if (INTERACTIVE_ELEMENTS.has(tagName)) {
        return { state: "cta", text: "", padding: INTERACTIVE_PADDING };
      }

      if (TEXT_ELEMENTS.has(tagName)) {
        // Skip text elements that are inside interactive elements
        if (el.closest("a") || el.closest("button")) {
          return { state: "cta", text: "", padding: INTERACTIVE_PADDING };
        }
        return { state: "text", text: "", padding: TEXT_PADDING };
      }

      return { state: "default", text: "", padding: 0 };
    },
    [],
  );

  // ─── Apply visual state to cursor DOM ────────────────────────────
  const applyVisualState = useCallback(
    (state: string, text: string) => {
      if (
        state === currentState.current &&
        text === currentLabel.current
      )
        return;

      const primary = primaryRef.current;
      const secondary = secondaryRef.current;
      const label = labelRef.current;
      if (!primary || !secondary || !label) return;

      const prev = currentState.current;
      currentState.current = state;
      currentLabel.current = text;

      // Update context (for consumers)
      setCursorType(state as any);
      setCursorText(text);

      const visuals = CURSOR_STATES[state] || CURSOR_STATES.default;

      // Morph primary cursor
      gsap.to(primary, {
        width: visuals.width,
        height: visuals.height,
        borderRadius: visuals.borderRadius,
        background: visuals.background,
        border: visuals.border,
        backdropFilter: visuals.backdropFilter,
        duration: MORPH_DURATION,
        ease: MORPH_EASE,
        overwrite: "auto",
      });

      // Morph secondary ring
      const isHovering = state !== "default";
      gsap.to(secondary, {
        width: isHovering ? 140 : 32,
        height: isHovering ? 140 : 32,
        opacity: isHovering ? 0.15 : 0.3,
        duration: MORPH_DURATION * 1.2,
        ease: MORPH_EASE,
        overwrite: "auto",
      });

      // Label animation
      if (LABEL_STATES.has(state) && text) {
        label.textContent = text;
        gsap.to(label, {
          scale: 1,
          opacity: 1,
          duration: 0.25,
          ease: "back.out(1.4)",
          overwrite: "auto",
        });
      } else if (LABEL_STATES.has(prev) && !LABEL_STATES.has(state)) {
        gsap.to(label, {
          scale: 0.5,
          opacity: 0,
          duration: 0.18,
          ease: "power2.in",
          overwrite: "auto",
        });
      }
    },
    [setCursorType, setCursorText],
  );

  // ─── Proximity detection (runs per rAF) ──────────────────────────
  const detectProximity = useCallback(() => {
    const { x, y } = mousePos.current;
    const elements = cachedElements.current;

    let nearestDistance = Infinity;
    let nearestState = "default";
    let nearestText = "";

    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      const info = getElementCursorInfo(el);
      if (info.padding === 0) continue;

      const rect = el.getBoundingClientRect();

      // Quick bounds check — skip if clearly out of range
      if (
        x < rect.left - info.padding ||
        x > rect.right + info.padding ||
        y < rect.top - info.padding ||
        y > rect.bottom + info.padding
      ) {
        continue;
      }

      const dist = distanceToRect(x, y, rect, info.padding);

      if (dist < nearestDistance) {
        nearestDistance = dist;
        nearestState = info.state;
        nearestText = info.text;
      }
    }

    applyVisualState(nearestState, nearestText);
  }, [getElementCursorInfo, applyVisualState]);

  // ─── Main effect: setup cursor tracking ──────────────────────────
  useEffect(() => {
    // Touch device detection
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      isTouchDevice.current = true;
      return;
    }

    const primary = primaryRef.current;
    const secondary = secondaryRef.current;
    if (!primary || !secondary) return;

    // Init GSAP quickTo for butter-smooth position tracking
    quickToXPrimary.current = gsap.quickTo(primary, "x", PRIMARY_SPRING);
    quickToYPrimary.current = gsap.quickTo(primary, "y", PRIMARY_SPRING);
    quickToXSecondary.current = gsap.quickTo(
      secondary,
      "x",
      SECONDARY_SPRING,
    );
    quickToYSecondary.current = gsap.quickTo(
      secondary,
      "y",
      SECONDARY_SPRING,
    );

    // Set initial hidden state
    gsap.set([primary, secondary], {
      xPercent: -50,
      yPercent: -50,
      x: -100,
      y: -100,
    });

    // Initial cache build
    refreshElementCache();

    // MutationObserver to refresh cache on DOM changes
    const observer = new MutationObserver(() => {
      // Debounce: refresh after mutations settle
      clearTimeout((observer as any)._debounce);
      (observer as any)._debounce = setTimeout(refreshElementCache, 200);
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-cursor", "data-cursor-text"],
    });

    // ─── Mouse handlers ──────────────────────────────────────────
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Position cursors
      quickToXPrimary.current?.(e.clientX);
      quickToYPrimary.current?.(e.clientY);
      quickToXSecondary.current?.(e.clientX);
      quickToYSecondary.current?.(e.clientY);

      // Show cursor on first move
      if (!isVisible.current) {
        isVisible.current = true;
        gsap.to([primary, secondary], {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      }

      // Schedule proximity detection on next frame
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(detectProximity);
    };

    const handleMouseLeave = () => {
      isVisible.current = false;
      gsap.to([primary, secondary], {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseEnter = () => {
      if (mousePos.current.x > 0) {
        isVisible.current = true;
        gsap.to([primary, secondary], {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    // Attach listeners
    document.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave,
      );
      document.documentElement.removeEventListener(
        "mouseenter",
        handleMouseEnter,
      );
      cancelAnimationFrame(rafId.current);
      observer.disconnect();
    };
  }, [refreshElementCache, detectProximity]);

  // Don't render on touch devices (checked inside useEffect, ref prevents render)

  return (
    <div
      className="magnetic-cursor-container"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: "none",
        overflow: "hidden",
        contain: "layout style",
      }}
    >
      {/* Primary cursor */}
      <div
        ref={primaryRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.3)",
          backdropFilter: "invert(100%)",
          WebkitBackdropFilter: "invert(100%)",
          willChange: "transform, width, height",
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0,
        }}
      >
        {/* Label text */}
        <span
          ref={labelRef}
          style={{
            fontSize: 11,
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            color: "black",
            textShadow: "0 0 10px rgba(255,255,255,0.8)",
            whiteSpace: "nowrap",
            transform: "scale(0.5)",
            opacity: 0,
            pointerEvents: "none",
            userSelect: "none",
          }}
        />
      </div>

      {/* Secondary ring */}
      <div
        ref={secondaryRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: "1.5px solid rgba(255,255,255,0.4)",
          background: "transparent",
          willChange: "transform, width, height",
          pointerEvents: "none",
          opacity: 0,
        }}
      />

    </div>
  );
}

const MagneticCursor = memo(MagneticCursorInner);
MagneticCursor.displayName = "MagneticCursor";

export default MagneticCursor;
