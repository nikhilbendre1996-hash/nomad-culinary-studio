"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { animationConfig } from "@/config/animation";

gsap.registerPlugin(ScrollTrigger);

import {
  ChefCircle,
  ShutterTopLeft,
  ShutterTopRight,
  ShutterBottomLeft,
  ShutterBottomRight,
  ChefComplete,
  Wordmark
} from "@/components/hero-icons";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  // Element Refs
  const lockupScaleRef = useRef<HTMLDivElement>(null);
  const completeRef = useRef<HTMLDivElement>(null);
  const markGroupRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const slideshowRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLImageElement>(null);
  const tlRef = useRef<SVGSVGElement>(null);
  const trRef = useRef<SVGSVGElement>(null);
  const blRef = useRef<SVGSVGElement>(null);
  const brRef = useRef<SVGSVGElement>(null);

  const isMobile = useMediaQuery(`(max-width: ${animationConfig.mobileBreakpoint - 1}px)`);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    // Hide navbar initially
    gsap.set("#mainNavbar", { opacity: 0, pointerEvents: "none", y: -8 });

    const ctx = gsap.context(() => {
      // Calculate responsive scale based on viewport to ensure lockup fits
      const calculateScale = () => {
        const baseWidth = 800; // Expected width that accommodates the full lockup when shifted
        return window.innerWidth < baseWidth ? (window.innerWidth - 40) / baseWidth : 1;
      };

      gsap.set(lockupScaleRef.current, { scale: calculateScale() });

      // 1. Initial State Setup (Matches Frame 1)
      // Frame 1 is the perfectly assembled logo in the center.
      // Since SVG components naturally align when centered, gap is 0.
      gsap.set([tlRef.current, trRef.current, blRef.current, brRef.current], { x: 0, y: 0, opacity: 1 });
      gsap.set(circleRef.current, { opacity: 1 });
      gsap.set(completeRef.current, { opacity: 0 });

      // Wordmark is initially invisible
      gsap.set(wordmarkRef.current, { opacity: 0 });
      gsap.set(markGroupRef.current, { x: 0 });

      // Slideshow hidden
      gsap.set(slideshowRef.current, { opacity: 0 });

      // Main Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=120%", // 120vh scroll length
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      // --- SCROLL PHASE 1: FRAME 1 -> FRAME 2 (EXPAND) ---
      // Extracted gap from Figma Frame 2 (corners expand by ~17px)
      const expandGap = 17;

      tl.to(tlRef.current, { x: -expandGap, y: -expandGap, ease: "power1.inOut", duration: 0.3 }, 0);
      tl.to(trRef.current, { x: expandGap, y: -expandGap, ease: "power1.inOut", duration: 0.3 }, 0);
      tl.to(blRef.current, { x: -expandGap, y: expandGap, ease: "power1.inOut", duration: 0.3 }, 0);
      tl.to(brRef.current, { x: expandGap, y: expandGap, ease: "power1.inOut", duration: 0.3 }, 0);

      // --- SCROLL PHASE 2: FRAME 2 -> FRAME 3 (SNAP SHIFT + ASSEMBLE + WORDMARK) ---
      // Extracted shift from Figma Frame 3 (Logo shifts left by -215px)
      const shiftX = -215;
      const shiftStart = 0.35; // Slight pause after expansion
      const shiftDuration = 0.4;

      // Snap the corners back together (Frame 3 Assembled state)
      tl.to([tlRef.current, trRef.current, blRef.current, brRef.current], {
        x: 0,
        y: 0,
        ease: "power2.inOut",
        duration: shiftDuration
      }, shiftStart);

      // CROSS-FADE to Master Asset at point of convergence for perfect crispness
      tl.to([tlRef.current, trRef.current, blRef.current, brRef.current, circleRef.current], {
        opacity: 0,
        duration: 0.05,
        ease: "none"
      }, shiftStart + shiftDuration - 0.05);

      tl.to(completeRef.current, {
        opacity: 1,
        duration: 0.05,
        ease: "none"
      }, shiftStart + shiftDuration - 0.05);

      // Shift the entire lockup left
      tl.to(markGroupRef.current, {
        x: shiftX,
        ease: "power2.inOut",
        duration: shiftDuration
      }, shiftStart);

      // Reveal the wordmark seamlessly
      tl.to(wordmarkRef.current, {
        opacity: 1,
        ease: "power2.inOut",
        duration: shiftDuration
      }, shiftStart);

      // --- SCROLL PHASE 3: SLIDESHOW FADE IN ---
      const fadeStart = shiftStart + shiftDuration;
      const fadeDuration = 0.25;

      tl.to(slideshowRef.current, {
        opacity: 1,
        ease: "none",
        duration: fadeDuration
      }, fadeStart);

      // Reveal navbar at the very end
      tl.to("#mainNavbar", {
        opacity: 1,
        y: 0,
        pointerEvents: "auto",
        duration: 0.1
      }, fadeStart + fadeDuration - 0.1);

    }, containerRef);

    // Re-calculate scale on window resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, [isMobile]);

  return (
    <section ref={containerRef} className="hero-build relative h-screen w-full overflow-hidden bg-[#000000] text-white">

      {/* Slideshow Container (Phase 3) */}
      <div
        ref={slideshowRef}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-black/60 z-10 mix-blend-multiply" />
        {/* Placeholder for Slideshow image */}
        <div className="absolute inset-0 bg-neutral-900" />
      </div>

      {/* Main Assembly Wrapper - Centered and Scale-Responsive */}
      <div className="absolute left-1/2 top-1/2 z-20 flex items-center justify-center">

        {/* Scaling Context */}
        <div ref={lockupScaleRef} className="absolute flex items-center justify-center">

          {/* The Mark Group that shifts left in Phase 2 */}
          <div ref={markGroupRef} className="absolute flex items-center justify-center">

            {/* Wordmark (Phase 2 reveal) - Positioned 76px from center exactly as Frame 3 */}
            <div
              ref={wordmarkRef}
              className="absolute origin-left flex items-center z-10"
              style={{ left: '76px', width: '406px', height: '122px' }}
            >
              <Wordmark className="w-full h-full object-contain" />
            </div>

            {/* Master Asset (The "Ground Truth" final state) */}
            <div ref={completeRef} className="absolute z-40 w-32 h-32 opacity-0 pointer-events-none">
              <ChefComplete className="w-full h-full object-contain" />
            </div>

            {/* Individual Components (Used only for Phase 1/2 assembly) */}
            {/* Static Center Circle */}
            <ChefCircle
              ref={circleRef}
              className="absolute z-30 w-16 h-16 object-contain"
            />

            {/* 4 Corner Shutters */}
            <ShutterTopLeft
              ref={tlRef}
              className="absolute z-20 w-28 h-28 object-contain"
            />
            <ShutterTopRight
              ref={trRef}
              className="absolute z-20 w-28 h-28 object-contain"
            />
            <ShutterBottomLeft
              ref={blRef}
              className="absolute z-20 w-28 h-28 object-contain"
            />
            <ShutterBottomRight
              ref={brRef}
              className="absolute z-20 w-28 h-28 object-contain"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

