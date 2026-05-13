"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ChefCircle from "@/components/hero-icons/ChefCircle";

gsap.registerPlugin(ScrollTrigger);

const parallaxElements = [
  // Top Left
  {
    id: 1,
    src: "01.webp",
    type: "image",
    top: "5%",
    left: "5%",
    width: "clamp(150px, 15vw, 250px)",
    height: "clamp(200px, 20vw, 320px)",
    speed: 0.9,
    rotate: -4,
    zIndex: 1,
    blur: 0,
  },
  {
    id: 2,
    src: "02.webp",
    type: "image",
    top: "12%",
    left: "22%",
    width: "clamp(100px, 10vw, 180px)",
    height: "clamp(120px, 12vw, 220px)",
    speed: 0.5,
    rotate: 2,
    zIndex: 0,
    blur: 2,
  },

  // Mid Left
  {
    id: 3,
    src: "03.webp",
    type: "image",
    top: "35%",
    left: "4%",
    width: "clamp(180px, 18vw, 280px)",
    height: "clamp(220px, 22vw, 350px)",
    speed: 1.2,
    rotate: 1.5,
    zIndex: 3,
    blur: 0,
  },
  {
    id: 4,
    src: "04.webp",
    type: "image",
    top: "48%",
    left: "25%",
    width: "clamp(120px, 12vw, 200px)",
    height: "clamp(120px, 12vw, 200px)",
    speed: 0.3,
    rotate: -3,
    zIndex: 0,
    blur: 4,
  },

  // Bottom Left
  {
    id: 5,
    src: "05.webp",
    type: "image",
    top: "70%",
    left: "8%",
    width: "clamp(140px, 14vw, 220px)",
    height: "clamp(180px, 18vw, 280px)",
    speed: 0.8,
    rotate: 3,
    zIndex: 2,
    blur: 1,
  },
  {
    id: 6,
    src: "13.webp",
    type: "image",
    top: "75%",
    left: "26%",
    width: "clamp(140px, 14vw, 200px)",
    height: "clamp(180px, 18vw, 240px)",
    speed: 1.4,
    rotate: -2,
    zIndex: 4,
    blur: 0,
  },

  // Top Right
  {
    id: 7,
    src: "06.webp",
    type: "image",
    top: "8%",
    left: "70%",
    width: "clamp(140px, 14vw, 240px)",
    height: "clamp(180px, 18vw, 300px)",
    speed: 0.7,
    rotate: 4,
    zIndex: 1,
    blur: 1,
  },
  {
    id: 8,
    src: "07.webp",
    type: "image",
    top: "18%",
    left: "85%",
    width: "clamp(100px, 10vw, 160px)",
    height: "clamp(140px, 14vw, 220px)",
    speed: 0.4,
    rotate: -1,
    zIndex: 0,
    blur: 3,
  },

  // Mid Right
  {
    id: 9,
    src: "08.webp",
    type: "image",
    top: "38%",
    left: "76%",
    width: "clamp(160px, 16vw, 260px)",
    height: "clamp(200px, 20vw, 320px)",
    speed: 1.1,
    rotate: -4.5,
    zIndex: 3,
    blur: 0,
  },
  {
    id: 10,
    src: "14.webp",
    type: "image",
    top: "45%",
    left: "62%",
    width: "clamp(140px, 14vw, 200px)",
    height: "clamp(180px, 18vw, 240px)",
    speed: 1.3,
    rotate: 2.5,
    zIndex: 4,
    blur: 0,
  },

  // Bottom Right
  {
    id: 11,
    src: "09.webp",
    type: "image",
    top: "68%",
    left: "68%",
    width: "clamp(120px, 12vw, 200px)",
    height: "clamp(160px, 16vw, 260px)",
    speed: 0.85,
    rotate: 5,
    zIndex: 2,
    blur: 0,
  },
  {
    id: 12,
    src: "10.webp",
    type: "image",
    top: "78%",
    left: "84%",
    width: "clamp(160px, 16vw, 260px)",
    height: "clamp(120px, 12vw, 180px)",
    speed: 0.55,
    rotate: -2,
    zIndex: 1,
    blur: 2,
  },

  // Center/Background filler
  {
    id: 13,
    src: "11.webp",
    type: "image",
    top: "25%",
    left: "55%",
    width: "clamp(100px, 10vw, 150px)",
    height: "clamp(100px, 10vw, 150px)",
    speed: 0.25,
    rotate: 1.5,
    zIndex: 0,
    blur: 5,
  },
  {
    id: 14,
    src: "12.webp",
    type: "image",
    top: "65%",
    left: "45%",
    width: "clamp(110px, 11vw, 170px)",
    height: "clamp(110px, 11vw, 170px)",
    speed: 0.2,
    rotate: -1,
    zIndex: 0,
    blur: 4,
  },
];

export default function WhyNomad() {
  const containerRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mouseElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const centerContentRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const bgBreathingActive = useRef<boolean>(true); // Track if ambient breathing is active

  useEffect(() => {
    if (!containerRef.current) return;

    // Ambient Breathing Animation
    const breathingAnimations: gsap.core.Tween[] = [];

    const startBreathing = () => {
      mouseElementsRef.current.forEach((el, index) => {
        if (!el) return;

        const speed = parallaxElements[index].speed;
        const randomDelay = Math.random() * 2;

        // Create an independent ambient bobbing animation
        const tween = gsap.to(el, {
          y: `-=${15 * speed}`,
          rotation: `+=${2 * speed}`,
          duration: 3 + Math.random() * 2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: randomDelay,
        });

        breathingAnimations.push(tween);
      });
    };

    startBreathing();

    // Mouse Parallax Effect (Organic & Deep)
    const handleMouseMove = (e: MouseEvent) => {
      // If breathing is active, stop it seamlessly
      if (bgBreathingActive.current) {
        bgBreathingActive.current = false;
        breathingAnimations.forEach((tween) => tween.kill());
      }

      const { innerWidth, innerHeight } = window;
      const targetX = (e.clientX / innerWidth - 0.5) * 2;
      const targetY = (e.clientY / innerHeight - 0.5) * 2;

      mouseElementsRef.current.forEach((el, index) => {
        if (el) {
          const speed = parallaxElements[index].speed;
          const zDepth = parallaxElements[index].zIndex;

          // Elements further back (lower zIndex) move less, creating parallax depth
          const depthMultiplier = 0.5 + zDepth * 0.2;

          gsap.to(el, {
            x: targetX * -60 * speed * depthMultiplier,
            y: targetY * -60 * speed * depthMultiplier,
            rotateX: targetY * -15 * speed, // 3D Tilt based on Y position
            rotateY: targetX * 15 * speed, // 3D Tilt based on X position
            rotation: targetX * 5 * speed, // 2D Rotation
            duration: 2.2, // Longer duration for a "fluid/weighty" lag
            ease: "power2.out", // Softer deceleration
            overwrite: "auto",
          });
        }
      });
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      elementsRef.current.forEach((el, index) => {
        if (el) {
          const speed = parallaxElements[index].speed;
          tl.to(el, { y: -250 * speed, ease: "none" }, 0);
        }
      });

      if (centerContentRef.current) {
        tl.to(centerContentRef.current, { y: -100, ease: "none" }, 0);
      }

      if (underlineRef.current) {
        gsap.to(underlineRef.current, {
          width: "100%",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: centerContentRef.current,
            start: "top center",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, containerRef);

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative z-10 w-full min-h-[150vh] overflow-hidden flex items-center justify-center bg-black"
      style={{ isolation: "isolate", perspective: "1500px" }}
    >
      {/* Floating Collage Elements */}
      {parallaxElements.map((item, i) => {
        return (
          <div
            key={item.id}
            ref={(el) => {
              elementsRef.current[i] = el;
            }}
            className="absolute will-change-transform shadow-sm"
            style={{
              top: item.top,
              left: item.left,
              width: item.width,
              height: item.height,
              zIndex: item.zIndex,
              transform: `translate3d(0, 0, 0) rotate(${item.rotate}deg)`,
              filter: `blur(${item.blur}px)`,
              opacity: item.blur > 2 ? 0.7 : 1, // Mute background items slightly
            }}
          >
            <div
              ref={(el) => {
                mouseElementsRef.current[i] = el;
              }}
              className="w-full h-full will-change-transform"
            >
              <div
                className="w-full h-full overflow-hidden relative shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-sm"
                style={{
                  backgroundColor: `hsl(${item.id * 25}, 20%, 80%)`, // Fallback color during load
                }}
              >
                <Image
                  src={`/images/s3/optimized/${item.src}`}
                  alt={`Collage Image ${item.id}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                  quality={85}
                  priority={item.id <= 4} // Load first few proactively
                />
              </div>
            </div>
          </div>
        );
      })}

      {/* Center Content */}
      <div
        ref={centerContentRef}
        className="relative z-10 flex flex-col items-center justify-center text-center max-w-4xl px-6 pt-[10vh]"
      >
        <div className="w-24 h-24 sm:w-32 sm:h-32 mb-8 select-none">
          <ChefCircle className="w-full h-full text-white" />
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-semibold text-white leading-[1.1] tracking-tight mb-12 flex flex-col items-center">
          <span className="italic font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-tight">
            Irresistable
          </span>
          <span className="font-medium tracking-wide -mt-2">
            Content Rooted
          </span>
          <span className="flex items-center gap-2 sm:gap-4 -mt-2">
            <span className="font-medium text-2xl sm:text-4xl md:text-5xl">
              in{" "}
            </span>
            <span className="relative italic font-serif font-normal text-3xl sm:text-5xl md:text-6xl">
              Culinery Experience.
              <span
                ref={underlineRef}
                className="absolute left-0 bottom-1 h-[3px] bg-red-600 rounded-full"
                style={{ width: "0%" }}
              ></span>
            </span>
          </span>
        </h2>

        <button className="group relative px-8 py-4 bg-transparent text-white overflow-hidden font-medium text-sm tracking-widest uppercase transition-all">
          <span className="absolute inset-0 w-full h-full border border-white/20 group-hover:border-white transition-colors duration-300"></span>
          <span className="relative z-10 flex items-center justify-center">
            HOW IT WORKS
          </span>
        </button>
      </div>
    </section>
  );
}
