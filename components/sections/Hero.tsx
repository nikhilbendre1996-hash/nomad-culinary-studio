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
  const marqueeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const globalNavbar = document.getElementById("global-navbar");

      // Setup initial states
      gsap.set(navRef.current, { opacity: 1, y: 0 });
      gsap.set(titleRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        transformOrigin: "50% 0%",
      });
      gsap.set(marqueeRef.current, { opacity: 1, y: 0 });

      if (globalNavbar) {
        gsap.set(globalNavbar, { opacity: 0, y: -10, pointerEvents: "none" });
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
        maxWidth: "100%",
        width: "100%",
        height: "100vh",
        maxHeight: "100vh",
        aspectRatio: "auto",
        borderRadius: "0px",
        boxShadow: "none",
        x: 0,
        y: 0,
        duration: 35,
        ease: "power2.inOut",
      }, 0)
        .to(titleContainerRef.current, {
          margin: 0,
          duration: 35,
          ease: "power2.inOut",
        }, 0)
        .to(titleRef.current, {
          scale: 0.6,
          y: "-32vh",
          duration: 35,
          ease: "power2.inOut",
        }, 0)
        .to(".chef-icon", {
          opacity: 0,
          scale: 0.6,
          duration: 20,
          ease: "power2.out",
        }, 0)
        .to(marqueeRef.current, {
          opacity: 0,
          yPercent: 100,
          duration: 20,
          ease: "power2.inOut",
        }, 8);

      tl.addLabel("heroEnd", 35);

      if (globalNavbar) {
        tl.to(globalNavbar, {
          opacity: 1,
          y: 0,
          pointerEvents: "auto",
          duration: 8,
          ease: "power2.out",
        }, "heroEnd")
          .to(navRef.current, {
            opacity: 0,
            y: -10,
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
        yPercent: 15, // Subtle parallax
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
        className="hero-video absolute top-0 left-0 w-full h-[115%] object-cover opacity-50"
        style={{ zIndex: 0 }}
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>

      {/* Main Content Box - Constrained box that expands on scroll */}
      <div 
        ref={titleContainerRef}
        className="relative z-10 w-full max-w-6xl aspect-[2/1] max-h-[80vh] bg-black flex flex-col justify-between overflow-hidden shadow-2xl rounded-[28px] m-4 md:m-12"
      >
        {/* Navigation bar at top (Split into left and right targets) */}
        <nav 
          ref={navRef} 
          className="w-full flex justify-between items-center py-7 px-10 text-[#0a37ff] font-semibold text-sm tracking-tight relative z-20"
        >
          {/* Left Nav Group */}
          <div className="nav-left flex gap-8 whitespace-nowrap">
            <Link href="#home" className="hover:opacity-70 transition-opacity">Home</Link>
            <Link href="#showcase" className="hover:opacity-70 transition-opacity">Showcase</Link>
          </div>
          
          {/* Right Nav Group */}
          <div className="nav-right flex gap-8 whitespace-nowrap">
            <Link href="#contact" className="hover:opacity-70 transition-opacity">Contact</Link>
            <Link href="#about" className="hover:opacity-70 transition-opacity">About</Link>
          </div>
        </nav>

        {/* Center Content - NKD CITY Logos */}
        <div className="flex-1 flex items-center justify-center w-full px-6 pb-12">
           <div ref={titleRef} className="flex flex-col items-center justify-center gap-6 will-change-transform">
             {/* Logo Mark */}
             <img 
               src="/logo/chefcomplete.svg" 
               alt="Chef Logo" 
               className="chef-icon w-24 h-24 md:w-32 md:h-32 object-contain" 
             />
             {/* Wordmark */}
             <img 
               src="/logo/wordmark.svg" 
               alt="NKD CITY" 
               className="h-12 md:h-20 object-contain w-full max-w-[400px]" 
             />
           </div>
        </div>

        {/* Bottom Scroll Indicator Bar */}
        <div ref={marqueeRef} className="w-full bg-[#0a37ff] text-white flex justify-center py-1.5 overflow-hidden">
          <div className="flex gap-2 text-[10px] uppercase whitespace-nowrap px-4 w-full opacity-90">
            <div className="inline-block animate-[scrollMarquee_20s_linear_infinite]">
              {Array.from({ length: 40 }).map((_, i) => (
                <span key={i}>scroll down - </span>
              ))}
            </div>
            <div className="inline-block animate-[scrollMarquee_20s_linear_infinite]" aria-hidden="true">
              {Array.from({ length: 40 }).map((_, i) => (
                <span key={i}>scroll down - </span>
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
