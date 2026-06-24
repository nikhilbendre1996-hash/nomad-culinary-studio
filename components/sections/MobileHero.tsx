"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";

export default function MobileHero() {
  const containerRef = useRef<HTMLElement>(null);
  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const reel1Ref = useRef<HTMLVideoElement>(null);
  const reel2Ref = useRef<HTMLVideoElement>(null);
  const reel3Ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Autoplay intersection observer for videos
    const videos = [mainVideoRef.current, reel1Ref.current, reel2Ref.current, reel3Ref.current];
    const observerOptions = {
      root: null,
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, observerOptions);

    videos.forEach((video) => {
      if (video) observer.observe(video);
    });

    // Fade-in animations for hero content
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-logo-group",
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out", delay: 0.3 }
      );

      gsap.fromTo(
        ".hero-scroll-indicator",
        { opacity: 0 },
        { opacity: 0.6, duration: 1, delay: 1.5, ease: "power2.out" }
      );

      // Scroll-triggered animations for editorial content
      const copyBlocks = gsap.utils.toArray(".editorial-block");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      copyBlocks.forEach((block: any) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, containerRef);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative w-full bg-[#060606] text-[#f3ede4] overflow-hidden"
    >
      {/* Fullscreen Video Cover */}
      <div className="relative w-full h-[100svh] flex flex-col items-center justify-center">
        {/* Background Video */}
        <video
          ref={mainVideoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        >
          <source src="/videos/hero-background.mp4" type="video/mp4" />
        </video>

        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-[#060606]/30 to-black/50" />

        {/* Central Logo Group */}
        <div className="hero-logo-group relative z-10 flex flex-col items-center gap-6 px-6 text-center max-w-[280px]">
          <Image
            src="/logo/chef_with_shutter.png"
            alt="Chef Logo"
            width={88}
            height={88}
            className="object-contain"
          />
          <Image
            src="/logo/wordmark.svg"
            alt="Nomad Culinary Studio"
            width={240}
            height={48}
            className="object-contain"
          />
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#f3ede4]/60">
            Digital Culinary Authority
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="hero-scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0">
          <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-[#f3ede4]/50">
            Scroll
          </span>
          <div className="w-[1px] h-10 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-white/80 animate-scroll-line" />
          </div>
        </div>
      </div>

      {/* Editorial Content Stream */}
      <div className="px-6 py-28 flex flex-col gap-20 max-w-lg mx-auto relative z-10">
        
        {/* Copy 1 */}
        <div className="editorial-block flex flex-col gap-6">
          <span className="font-sans text-[11px] font-bold tracking-[0.2em] text-red-600 uppercase">
            01 / Identity
          </span>
          <p className="font-sans text-2xl md:text-3xl leading-[1.4] text-[#f3ede4]/90">
            <strong className="text-white font-semibold">Nomad Culinary Studio</strong> is a chef-founded food content studio built on{" "}
            <span className="italic font-serif text-[#f3ede4] block mt-1">
              culinary discipline and digital precision.
            </span>
          </p>
        </div>

        {/* Loop Video 1 */}
        <div className="editorial-block relative w-full aspect-[9/16] overflow-hidden border border-white/10 rounded-sm bg-[#111] shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
          <video
            ref={reel1Ref}
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          >
            <source src="/videos/hero videos/theobroma_reel.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Copy 2 */}
        <div className="editorial-block flex flex-col gap-6">
          <span className="font-sans text-[11px] font-bold tracking-[0.2em] text-red-600 uppercase">
            02 / Method
          </span>
          <p className="font-sans text-2xl md:text-3xl leading-[1.4] text-[#f3ede4]/90">
            We engineer food storytelling with the{" "}
            <span className="italic font-serif text-[#f3ede4] block mt-1">
              same rigor as a Michelin kitchen
            </span>{" "}
            — structured, intentional, and uncompromising.
          </p>
        </div>

        {/* Loop Video 2 */}
        <div className="editorial-block relative w-full aspect-[9/16] overflow-hidden border border-white/10 rounded-sm bg-[#111] shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
          <video
            ref={reel2Ref}
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          >
            <source src="/videos/hero videos/salted_caramel_teaser.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Copy 3 */}
        <div className="editorial-block flex flex-col gap-6">
          <span className="font-sans text-[11px] font-bold tracking-[0.2em] text-red-600 uppercase">
            03 / Purpose
          </span>
          <p className="font-sans text-2xl md:text-3xl leading-[1.4] text-[#f3ede4]/90">
            For ambitious F&amp;B brands, we don&apos;t just create content; we build{" "}
            <strong className="text-white font-semibold block mt-1">visual authority.</strong>
          </p>
        </div>

        {/* Loop Video 3 */}
        <div className="editorial-block flex flex-col gap-6 border-b border-white/10 pb-16">
          <div className="relative w-full aspect-[9/16] overflow-hidden border border-white/10 rounded-sm bg-[#111] shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
            <video
              ref={reel3Ref}
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            >
              <source src="/videos/hero videos/cc_reel_compressed.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollLine {
          0% {
            transform: translateY(-100%);
          }
          50%, 100% {
            transform: translateY(100%);
          }
        }
        .animate-scroll-line {
          animation: scrollLine 2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
      `}</style>
    </section>
  );
}
