"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Link from "next/link";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const leftSpacerRef = useRef<HTMLDivElement>(null);
  const centerSpacerRef = useRef<HTMLDivElement>(null);
  const rightSpacerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const globalNavbar = document.getElementById("global-navbar");

      // Setup initial states
      gsap.set(videoRef.current, { scale: 1, yPercent: 0 });
      gsap.set(navRef.current, { opacity: 1, y: 0, color: "#ffffff" });
      gsap.set(titleRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        transformOrigin: "50% 0%",
      });
      gsap.set(marqueeRef.current, { opacity: 1, y: 0 });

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
        }
      });

      // Frame 1: Card expands and the wordmark migrates to the header position.
      tl.to(titleContainerRef.current, {
        width: "100%",
        height: "100vh",
        backgroundColor: "#f7f7f7",
        borderRadius: "0px",
        boxShadow: "none",
        duration: 35,
        ease: "power2.inOut",
      }, 0)
        .to(navRef.current, {
          color: "#000000",
          duration: 35,
          ease: "power2.inOut",
        }, 0)
        .to(".wordmark-logo", {
          filter: "invert(1)",
          duration: 35,
          ease: "power2.inOut",
        }, 0)
        .to(titleRef.current, {
          scale: () => window.innerWidth >= 768 ? (140 / 400) : (110 / 200),
          y: () => -(window.innerHeight / 2 - 46),
          duration: 35,
          ease: "power2.inOut",
        }, 0)
        .to(".chef-icon", {
          opacity: 0,
          scale: 0.6,
          duration: 20,
          ease: "power2.out",
        }, 0)
        .to(".hero-text-content", {
          opacity: 1,
          y: 0,
          duration: 15,
          stagger: 0.2,
          ease: "power2.out",
        }, 20)
        .to(marqueeRef.current, {
          opacity: 0,
          duration: 20,
          ease: "power2.inOut",
        }, 8);

      tl.addLabel("heroEnd", 35);

      if (globalNavbar) {
        tl.to(globalNavbar, {
          opacity: 1,
          pointerEvents: "auto",
          duration: 8,
          ease: "power2.out",
        }, "heroEnd")
          .to(navRef.current, {
            opacity: 0,
            duration: 8,
            ease: "power2.out",
          }, "heroEnd")
          .to(titleRef.current, {
            opacity: 0,
            duration: 8,
            ease: "power2.out",
          }, "heroEnd");
      }

      // Background video continues playing, mapped to scroll for subtle parallax
      gsap.to(videoRef.current, {
        scale: 1.05,
        yPercent: 5, // Subtle parallax
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=100%",
          scrub: true,
        },
      });

    }, containerRef);

    // Re-calculate ScrollTrigger on resize to ensure smoothness
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      id="home"
      className="hero-container relative h-screen w-full overflow-hidden bg-[#e8e9e8] font-sans flex items-center justify-center scroll-mt-24"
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
        className="hero-video absolute top-0 left-0 w-full h-[115%] object-cover"
        style={{ zIndex: 0 }}
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>

      {/* Main Content Box - Constrained box that expands on scroll */}
      <div 
        ref={titleContainerRef}
        className="relative z-10 w-[60vw] h-[65vh] bg-black flex flex-col justify-between overflow-hidden shadow-2xl rounded-none"
      >
        {/* Navigation bar at top (Identical to global nav layout) */}
        <nav 
          ref={navRef} 
          className="w-full flex items-center justify-between px-6 py-6 md:px-10 md:py-6 text-white text-sm md:text-base font-semibold tracking-tight relative z-20"
        >
          {/* Left Nav Group */}
          <div className="flex flex-1 items-center gap-6 md:gap-10">
            <Link href="#home" className="hover:text-red-600 transition-colors">Home</Link>
            <Link href="#showcase" className="hover:text-red-600 transition-colors">Showcase</Link>
          </div>
          
          {/* Center Invisible spacer matching wordmark width to keep symmetry */}
          <div className="relative flex-shrink-0 w-[110px] h-[34px] md:w-[140px] md:h-[44px] pointer-events-none opacity-0"></div>

          {/* Right Nav Group */}
          <div className="flex flex-1 items-center justify-end gap-6 md:gap-10">
            <Link href="#contact" className="hover:text-red-600 transition-colors">Contact</Link>
            <Link href="#about" className="hover:text-red-600 transition-colors">About</Link>
          </div>
        </nav>

        {/* Center Content - NKD CITY Logos */}
        <div className="flex-1 flex flex-col items-center justify-center w-full px-6 pb-12 relative overflow-hidden">
           <div ref={titleRef} className="flex flex-col items-center justify-center gap-6 will-change-transform z-20">
             {/* Logo Mark */}
             <img 
               src="/logo/chefcomplete.svg" 
               alt="Chef Logo" 
               className="chef-icon w-24 h-24 md:w-32 md:h-32 object-contain" 
             />
             {/* Wordmark */}
             <img 
               src="/logo/wordmark.svg" 
               alt="Nomad Culinary Studio" 
               className="wordmark-logo h-12 md:h-20 object-contain w-full max-w-[400px]" 
             />
           </div>

           {/* Hero Copy (Revealed during scroll) */}
           <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-16 md:mt-24 z-10 px-6">
             <h1 className="hero-text-content opacity-0 translate-y-8 text-4xl md:text-6xl lg:text-7xl font-bold text-black tracking-tight text-center max-w-4xl leading-[1.1]">
               We are Nomad <br/> Culinary Studio.
             </h1>
             <p className="hero-text-content opacity-0 translate-y-8 mt-6 text-sm md:text-lg text-black/70 max-w-2xl text-center font-medium">
               A new kind of culinary experience designed for the modern palate. We blend tradition with radical innovation to craft unforgettable moments.
             </p>
           </div>
        </div>

        {/* Bottom Scroll Indicator Bar */}
        <div ref={marqueeRef} className="w-full flex justify-center py-4 overflow-hidden absolute bottom-0 left-0">
          <div className="flex gap-2 text-[10px] tracking-[0.3em] font-medium text-white/40 uppercase whitespace-nowrap px-4 w-full opacity-90">
            <div className="inline-block animate-[scrollMarquee_30s_linear_infinite]">
              {Array.from({ length: 40 }).map((_, i) => (
                <span key={i}>scroll to explore &nbsp;&nbsp;&nbsp;</span>
              ))}
            </div>
            <div className="inline-block animate-[scrollMarquee_30s_linear_infinite]" aria-hidden="true">
              {Array.from({ length: 40 }).map((_, i) => (
                <span key={i}>scroll to explore &nbsp;&nbsp;&nbsp;</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Global styles for the marquee */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scrollMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}} />
    </section>
  );
}
