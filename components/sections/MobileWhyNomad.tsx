"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";

const mobileImages = [
  { id: 1, src: "01.webp", speed: 0.6, top: "5%", left: "5%", width: "120px", height: "160px" },
  { id: 2, src: "03.webp", speed: 0.9, top: "25%", left: "60%", width: "140px", height: "190px" },
  { id: 3, src: "06.webp", speed: 0.5, top: "50%", left: "10%", width: "110px", height: "150px" },
  { id: 4, src: "09.webp", speed: 0.8, top: "68%", left: "55%", width: "130px", height: "180px" },
  { id: 5, src: "05.webp", speed: 0.7, top: "85%", left: "15%", width: "120px", height: "160px" },
];

export default function MobileWhyNomad() {
  const containerRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const centerContentRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Ambient floating/breathing animation for cards
    elementsRef.current.forEach((el, index) => {
      if (!el) return;
      const speed = mobileImages[index].speed;
      gsap.to(el, {
        y: `-=${10 * speed}`,
        rotation: `+=${1.5 * speed}`,
        duration: 3 + index,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    });

    const ctx = gsap.context(() => {
      // Horizontal underline draw trigger
      if (underlineRef.current) {
        gsap.to(underlineRef.current, {
          width: "100%",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: centerContentRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative z-10 w-full min-h-[120vh] bg-black overflow-hidden flex flex-col justify-between py-24"
    >
      {/* Floating images */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {mobileImages.map((item, i) => (
          <div
            key={item.id}
            ref={(el) => {
              elementsRef.current[i] = el;
            }}
            className="absolute shadow-xl border border-white/5 bg-[#111] overflow-hidden"
            style={{
              top: item.top,
              left: item.left,
              width: item.width,
              height: item.height,
              zIndex: i,
            }}
          >
            <div className="relative w-full h-full">
              <Image
                src={`/images/hero-mid/optimized/${item.src}`}
                alt={`Collage ${item.id}`}
                fill
                sizes="33vw"
                className="object-cover opacity-75"
                quality={75}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Center text content */}
      <div
        ref={centerContentRef}
        className="relative z-10 flex flex-col items-center justify-center text-center max-w-sm mx-auto px-6 mt-[20vh] mb-[10vh]"
      >
        <h2 className="text-3xl sm:text-4xl font-semibold text-white leading-[1.2] tracking-tight mb-8 flex flex-col items-center">
          <span className="italic font-serif text-2xl font-normal text-white/80">
            Where your
          </span>
          <span className="font-medium tracking-wide">
            product finds
          </span>
          <span className="relative italic font-serif font-normal text-2xl mt-1">
            its story.
            <span
              ref={underlineRef}
              className="absolute left-0 bottom-0 h-[2.5px] bg-red-600"
              style={{ width: "0%" }}
            ></span>
          </span>
        </h2>

        <button 
          type="button"
          className="px-6 py-3.5 border border-white/20 text-white font-sans text-xs font-bold tracking-widest uppercase bg-transparent transition-all active:bg-white/5 focus:outline-none"
        >
          HOW IT WORKS
        </button>
      </div>

      <style jsx>{`
        button {
          -webkit-tap-highlight-color: transparent;
        }
      `}</style>
    </section>
  );
}
