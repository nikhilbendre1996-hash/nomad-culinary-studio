"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import TransitionLink from "@/components/layout/TransitionLink";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const video1WrapperRef = useRef<HTMLDivElement>(null);
  const video2WrapperRef = useRef<HTMLDivElement>(null);
  const video3WrapperRef = useRef<HTMLDivElement>(null);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const video3Ref = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    // Pause/play videos when section is in/out of viewport to conserve resources
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.05,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        const isVisible = entry.isIntersecting;
        
        if (videoRef.current) {
          if (isVisible) {
            videoRef.current.play().catch(() => {});
          } else {
            videoRef.current.pause();
          }
        }

        if (video1Ref.current) {
          if (isVisible) {
            video1Ref.current.play().catch(() => {});
          } else {
            video1Ref.current.pause();
          }
        }

        if (video2Ref.current) {
          if (isVisible) {
            video2Ref.current.play().catch(() => {});
          } else {
            video2Ref.current.pause();
          }
        }

        if (video3Ref.current) {
          if (isVisible) {
            video3Ref.current.play().catch(() => {});
          } else {
            video3Ref.current.pause();
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    observer.observe(containerRef.current);

    const ctx = gsap.context(() => {
      const globalNavbar = document.getElementById("global-navbar");

      // Setup initial states
      gsap.set(videoRef.current, { scale: 1, yPercent: 0 });
      gsap.set(navRef.current, { opacity: 1, y: 0, color: "#000000" });
      gsap.set(titleRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        transformOrigin: "50% 0%",
      });
      gsap.set(marqueeRef.current, { opacity: 1, y: 0 });
      gsap.set(textBlockRef.current, {
        opacity: 0,
        y: 120,
      });

      // Setup initial states for left-side videos
      if (video1WrapperRef.current) {
        gsap.set(video1WrapperRef.current, {
          opacity: 0,
          y: 120,
        });
      }
      if (video3WrapperRef.current) {
        gsap.set(video3WrapperRef.current, {
          opacity: 0,
          y: 160,
        });
      }
      if (video2WrapperRef.current) {
        gsap.set(video2WrapperRef.current, {
          opacity: 0,
          y: 200,
        });
      }

      if (globalNavbar) {
        gsap.set(globalNavbar, { opacity: 0, pointerEvents: "none" });
      }

      // The Scroll Sequence
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=100%",
          scrub: 0.9,
          pin: true,
        },
      });

      // Frame 1: Card expands — WHITE → BLACK transition
      tl.to(
        titleContainerRef.current,
        {
          width: "100%",
          height: "100vh",
          backgroundColor: "#000000",
          borderRadius: "0px",
          boxShadow: "none",
          duration: 35,
          ease: "power2.inOut",
        },
        0,
      )
        // Nav text turns from black → white as box goes dark
        .to(
          navRef.current,
          {
            color: "#ffffff",
            duration: 35,
            ease: "power2.inOut",
          },
          0,
        )
        // Wordmark: remove invert (it starts white on dark SVG, so no invert in expanded black state)
        .to(
          ".wordmark-logo",
          {
            filter: "invert(0)",
            duration: 35,
            ease: "power2.inOut",
          },
          0,
        )
        // Wordmark scales down and moves to header position
        .to(
          titleRef.current,
          {
            scale: () => (window.innerWidth >= 768 ? 140 / 400 : 110 / 200),
            y: () => -(window.innerHeight / 2 - 46),
            duration: 35,
            ease: "power2.inOut",
          },
          0,
        )
        // Chef icon fades out
        .to(
          ".chef-icon",
          {
            opacity: 0,
            scale: 0.6,
            duration: 20,
            ease: "power2.out",
          },
          0,
        )
        // Marquee fades
        .to(
          marqueeRef.current,
          {
            opacity: 0,
            duration: 20,
            ease: "power2.inOut",
          },
          8,
        )
        // Text block rises from below into position after expansion completes
        .to(
          textBlockRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 15,
            ease: "power3.out",
          },
          22,
        )
        // Left-side videos fade in and rise with a cascading delay
        .to(
          video1WrapperRef.current,
          {
            opacity: 1,
            y: -40, // Editorial offset (slightly higher)
            duration: 15,
            ease: "power3.out",
          },
          22,
        )
        .to(
          video3WrapperRef.current,
          {
            opacity: 1,
            y: 0, // Editorial offset (centered)
            duration: 15,
            ease: "power3.out",
          },
          23, // Cascade delay
        )
        .to(
          video2WrapperRef.current,
          {
            opacity: 1,
            y: 40, // Editorial offset (slightly lower)
            duration: 15,
            ease: "power3.out",
          },
          24, // Cascade delay
        );

      tl.addLabel("heroEnd", 35);

      if (globalNavbar) {
        tl.to(
          globalNavbar,
          {
            opacity: 1,
            pointerEvents: "auto",
            duration: 8,
            ease: "power2.out",
          },
          "heroEnd",
        )
          .to(
            navRef.current,
            {
              opacity: 0,
              duration: 8,
              ease: "power2.out",
            },
            "heroEnd",
          )
          .to(
            titleRef.current,
            {
              opacity: 0,
              duration: 8,
              ease: "power2.out",
            },
            "heroEnd",
          );
      }

      // Background video continues playing, mapped to scroll for subtle parallax
      gsap.to(videoRef.current, {
        scale: 1.05,
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=100%",
          scrub: true,
        },
      });

      // Opposing parallax effect on left-side videos
      if (video1WrapperRef.current) {
        gsap.to(video1WrapperRef.current, {
          yPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=100%",
            scrub: true,
          },
        });
      }
      if (video3WrapperRef.current) {
        gsap.to(video3WrapperRef.current, {
          yPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=100%",
            scrub: true,
          },
        });
      }
      if (video2WrapperRef.current) {
        gsap.to(video2WrapperRef.current, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=100%",
            scrub: true,
          },
        });
      }
    }, containerRef);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="hero-container relative z-0 h-screen w-full overflow-hidden bg-black font-sans flex items-center justify-center scroll-mt-24"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/hero/frame1.svg"
        className="hero-video absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>

      {/* Main Content Box — starts WHITE, expands into BLACK */}
      <div
        ref={titleContainerRef}
        className="relative z-10 w-[60vw] h-[65vh] bg-white flex flex-col justify-between overflow-hidden shadow-2xl rounded-none"
      >
        {/* Navigation bar at top */}
        <nav
          ref={navRef}
          className="w-full flex items-center justify-between px-6 py-6 md:px-10 md:py-6 text-black text-sm md:text-base font-semibold tracking-tight relative z-20"
        >
          <div className="flex flex-1 items-center gap-6 md:gap-10">
            <TransitionLink
              href="/studio"
              className="hover:text-red-600 transition-colors"
            >
              Studio
            </TransitionLink>
            <TransitionLink
              href="/showcase"
              className="hover:text-red-600 transition-colors"
            >
              Showcase
            </TransitionLink>
          </div>

          {/* Center invisible spacer matching wordmark width */}
          <div className="relative flex-shrink-0 w-[110px] h-[34px] md:w-[140px] md:h-[44px] pointer-events-none opacity-0"></div>

          <div className="flex flex-1 items-center justify-end gap-6 md:gap-10">
            <TransitionLink
              href="/contact"
              className="hover:text-red-600 transition-colors"
            >
              Contact
            </TransitionLink>
            <TransitionLink
              href="/about"
              className="hover:text-red-600 transition-colors"
            >
              About
            </TransitionLink>
          </div>
        </nav>

        {/* Center Content — Logos */}
        <div className="flex-1 flex flex-col items-center justify-center w-full px-6 pb-12 relative overflow-hidden">
          <div
            ref={titleRef}
            className="flex flex-col items-center justify-center gap-6 will-change-transform z-20"
          >
            {/* Logo Mark */}
            <img
              src="/logo/chef_with_shutter.png"
              alt="Chef Logo"
              className="chef-icon w-24 h-24 md:w-32 md:h-32 object-contain"
            />
            {/* Wordmark — starts inverted (black on white bg), transitions to normal (white on black bg) */}
            <img
              src="/logo/wordmark.svg"
              alt="Nomad Culinary Studio"
              className="wordmark-logo h-12 md:h-20 object-contain w-full max-w-[400px]"
              style={{ filter: "invert(1)" }}
            />
          </div>

          {/* Left-Side Videos Container */}
          <div className="hidden lg:flex absolute left-10 xl:left-20 top-1/2 -translate-y-1/2 items-center gap-6 xl:gap-8 z-20 pointer-events-none">
            {/* Video 1: Theobroma Reel */}
            <div
              ref={video1WrapperRef}
              className="relative w-[140px] xl:w-[180px] aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
            >
              <video
                ref={video1Ref}
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              >
                <source src="/videos/hero videos/theobroma_reel.mp4" type="video/mp4" />
              </video>
            </div>

            {/* Video 3: CC Reel */}
            <div
              ref={video3WrapperRef}
              className="relative w-[140px] xl:w-[180px] aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
            >
              <video
                ref={video3Ref}
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              >
                <source src="/videos/hero videos/cc_reel_compressed.mp4" type="video/mp4" />
              </video>
            </div>

            {/* Video 2: Salted Caramel Teaser */}
            <div
              ref={video2WrapperRef}
              className="relative w-[140px] xl:w-[180px] aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
            >
              <video
                ref={video2Ref}
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              >
                <source src="/videos/hero videos/salted_caramel_teaser.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

          {/* Text Block — rises from below into position */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 md:bottom-14 lg:left-auto lg:translate-x-0 lg:right-20 lg:top-1/2 lg:-translate-y-1/2 lg:bottom-auto z-30 w-[calc(100%-48px)] md:w-auto max-w-[520px] lg:max-w-[600px] xl:max-w-[640px]">
            <div
              ref={textBlockRef}
              className="text-center lg:text-left"
            >
              <p
                className="text-white text-xl md:text-2xl lg:text-[28px] leading-[1.45] mb-8"
                style={{ fontFamily: "'Rethink Sans', sans-serif" }}
              >
                <span className="font-bold">Nomad Culinary Studio</span> is a
                chef-founded food content studio built on{" "}
                <span
                  className="italic"
                  style={{ fontFamily: "'DM Serif Display', serif" }}
                >
                  culinary discipline and digital precision.
                </span>
              </p>
              <p
                className="text-white text-xl md:text-2xl lg:text-[28px] leading-[1.45] mb-8"
                style={{ fontFamily: "'Rethink Sans', sans-serif" }}
              >
                We engineer food storytelling with the{" "}
                <span
                  className="italic"
                  style={{ fontFamily: "'DM Serif Display', serif" }}
                >
                  same rigor as a Michelin kitchen
                </span>{" "}
                — structured, intentional, and uncompromising.
              </p>
              <p
                className="text-white text-xl md:text-2xl lg:text-[28px] leading-[1.45]"
                style={{ fontFamily: "'Rethink Sans', sans-serif" }}
              >
                For ambitious F&amp;B brands, we don&apos;t just create content;
                we build <span className="font-bold">visual authority.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator Bar */}
        <div
          ref={marqueeRef}
          className="w-full flex justify-center py-4 overflow-hidden absolute bottom-0 left-0"
        >
          <div className="flex gap-2 text-[10px] tracking-[0.3em] font-medium text-black/30 uppercase whitespace-nowrap px-4 w-full opacity-90">
            <div className="inline-block animate-[scrollMarquee_30s_linear_infinite]">
              {Array.from({ length: 40 }).map((_, i) => (
                <span key={i}>scroll to explore &nbsp;&nbsp;&nbsp;</span>
              ))}
            </div>
            <div
              className="inline-block animate-[scrollMarquee_30s_linear_infinite]"
              aria-hidden="true"
            >
              {Array.from({ length: 40 }).map((_, i) => (
                <span key={i}>scroll to explore &nbsp;&nbsp;&nbsp;</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Global styles for the marquee */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes scrollMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `,
        }}
      />
    </section>
  );
}
