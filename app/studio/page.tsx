"use client";

import Navbar from "@/components/layout/Navbar";
import MobileNavbar from "@/components/layout/MobileNavbar";
import Footer from "@/components/sections/Footer";
import MobileFooter from "@/components/sections/MobileFooter";
import { useIsMobile } from "@/hooks/useIsMobile";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ServiceImage = ({ images, alt }: { images: string[], alt: string }) => {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isHovered && images.length > 1) {
      interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % images.length);
      }, 1000); // Cycle every 1 second
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isHovered, images.length]);

  return (
    <div 
      className="relative w-full h-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIndex(0);
      }}
    >
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          className={`object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100 scale-105" : "opacity-0 scale-100"
          }`}
          priority={i === 0}
        />
      ))}
      {/* Overlay indicator */}
      <div className={`absolute bottom-6 right-6 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex gap-1.5">
          {images.map((_, i) => (
            <div 
              key={i} 
              className={`w-1.5 h-1.5 rounded-full border border-white/50 transition-all duration-300 ${
                i === index ? 'bg-white scale-110' : 'bg-transparent'
              }`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default function StudioPage() {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  const eComImages = [
    "/images/e-com/optimized/DSC03113-Edit 1x1.webp",
    "/images/e-com/optimized/DSC03333-Edit (2).webp",
    "/images/e-com/optimized/NCS06653.webp",
    "/images/e-com/optimized/_NCS4225-Edit-2.webp",
    "/images/e-com/optimized/_NCS6025.webp",
  ];

  const productImages = [
    "/images/product photography/optimized/DSC03756-Edit Golden Cap.webp",
    "/images/product photography/optimized/DSC04873.webp",
    "/images/product photography/optimized/NCS07384-2.webp",
    "/images/product photography/optimized/_NCS5393.webp",
    "/images/product photography/optimized/_NCS5910.webp",
  ];

  const recipeImages = [
    "/images/resturant content/optimized/DSC04099.webp",
    "/images/resturant content/optimized/DSC04121.webp",
    "/images/resturant content/optimized/DSC04132.webp",
  ];

  const fbImages = [
    "/images/resturant content/optimized/NCS08974.webp",
    "/images/resturant content/optimized/NCS09002.webp",
    "/images/resturant content/optimized/DSC04132.webp",
  ];

  useEffect(() => {
    if (!containerRef.current || !overlayRef.current || !servicesRef.current) return;

    // Darken the background hero image as we scroll down instead of moving it
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom top",
      animation: gsap.to(overlayRef.current, {
        opacity: 0.8,
        ease: "none",
      }),
      scrub: true,
    });

    // Word reveal and image focus-pull animation for philosophy section
    const revealWords = gsap.utils.toArray(".reveal-word");
    const philosophyTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".philosophy-section",
        start: "top top",
        end: "+=150%",
        scrub: true,
        pin: true,
        anticipatePin: 1
      }
    });

    philosophyTimeline.fromTo(revealWords, 
      { 
        opacity: 0, 
        filter: "blur(15px)",
        y: 10
      },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        stagger: 0.3,
        ease: "power2.out"
      }
    );

    // Focus-pull reveal for the image, synchronized with the text reveal duration
    philosophyTimeline.fromTo(".philosophy-image",
      {
        filter: "blur(30px) grayscale(100%)",
        opacity: 0,
        scale: 0.95
      },
      {
        filter: "blur(0px) grayscale(0%)",
        opacity: 1,
        scale: 1,
        duration: 9, // Match the approximate total stagger duration of the words
        ease: "power1.out"
      },
      "<"
    );

    // Minimal fade-up wow factor for service items
    const serviceItems = gsap.utils.toArray<HTMLElement>(".service-item");
    serviceItems.forEach((item) => {
      gsap.fromTo(item, 
        { opacity: 0, y: 50 }, 
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      {isMobile ? <MobileNavbar /> : <Navbar />}
      <main className="bg-black text-white selection:bg-white selection:text-black font-sans relative">
        {/* Exact Showcase Guiding Lines Overlay (Global Camera Grid) */}
        <div className="fixed inset-0 pointer-events-none z-[100]">
          <div
            className="absolute inset-0"
            style={{
              opacity: 0.52,
              background: `repeating-linear-gradient(
                90deg,
                rgba(245, 236, 227, 0.12) 0,
                rgba(245, 236, 227, 0.12) 1px,
                transparent 1px,
                transparent 36px
              )`,
            }}
          />
        </div>

        {/* Sticky container wrapping the parallax background and content */}
        <div ref={containerRef} className="relative">
          {/* Pinned background element (Perfectly fixed) */}
          <div className="sticky top-0 h-screen w-full overflow-hidden z-0 bg-black">
            {/* The Image */}
            <Image
              src="/images/horizontal images/studio-hero.webp"
              alt="Studio Hero"
              fill
              className="object-cover opacity-60 filter grayscale"
              priority
            />
            {/* Scroll-driven Dark Overlay */}
            <div ref={overlayRef} className="absolute inset-0 bg-black opacity-0 z-10" />
          </div>

          {/* Content Wrapper for first 2 sections */}
          <div className="relative -mt-[100vh] z-10 pointer-events-none">
            {/* --- First Section (Hero) --- */}
            <section className="h-screen relative w-full flex flex-col justify-end p-6 md:p-12 pointer-events-auto">
              <div className="pb-10 w-full flex justify-center">
                <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[4vw] font-medium leading-tight tracking-tight text-center text-neutral-100 whitespace-nowrap">
                  Taste. Design. Strategy. One cohesive experience.
                </h1>
              </div>
            </section>

            {/* --- Second Section (Editorial Staggered Layout) --- */}
            <section className="min-h-[110vh] md:min-h-[130vh] w-full flex flex-col justify-between px-6 md:px-12 py-16 md:py-24 pointer-events-auto gap-16 md:gap-20">
              
              {/* Top Left Area */}
              <div className="flex justify-start w-full mt-10 md:mt-20">
                <div className="flex flex-col md:flex-row items-end gap-8 md:gap-12 w-full md:w-auto">
                  
                  {/* Image on the left */}
                  <div className="w-[75vw] md:w-[28vw] lg:w-[24vw] aspect-[4/5] relative flex-shrink-0 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                    <Image
                      src="/images/s3/optimized/atom-eats.webp"
                      alt="Atom Eats Campaign"
                      fill
                      className="object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                    />
                  </div>

                  {/* Text Block to the right of the image on the left */}
                  <div className="text-left pb-4 md:pb-6 max-w-[16rem] md:max-w-xs xl:max-w-[18rem]">
                    <p className="text-sm md:text-base text-neutral-300 font-light leading-relaxed">
                      <span className="text-white font-medium block mb-2 text-lg">Visual authority for ambitious F&B brands.</span>
                      Every frame is engineered to elevate your culinary identity, 
                      turning casual viewers into loyal customers through intentional, 
                      high-production design.
                    </p>
                  </div>

                </div>
              </div>

              {/* Bottom Right Area */}
              <div className="flex justify-end w-full pb-10 md:pb-20 mt-10 md:mt-12">
                <div className="flex flex-col md:flex-row items-end gap-8 md:gap-12 w-full md:w-auto">
                  
                  {/* Text Block to the left of the image on the right */}
                  <div className="text-left md:text-right pb-4 md:pb-6 max-w-[16rem] md:max-w-xs xl:max-w-[18rem]">
                    <p className="text-sm md:text-base text-neutral-300 font-light leading-relaxed">
                      <span className="text-white font-medium block mb-2 text-lg">A new perspective on culinary design.</span>
                      Scroll down to discover how we transform concepts into
                      immersive physical and digital spaces that define modern
                      gastronomy.
                    </p>
                  </div>
                  
                  {/* Image on the right */}
                  <div className="w-[75vw] md:w-[26vw] lg:w-[22vw] aspect-[4/5] relative flex-shrink-0 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                    <Image
                      src="/images/s3/optimized/bombucha.webp"
                      alt="Bombucha Campaign"
                      fill
                      className="object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  
                </div>
              </div>
            </section>

            {/* --- Gradient Transition from Sticky Hero to Services --- */}
            {/* Placed INSIDE the content wrapper so it overlays the sticky image properly */}
            <div className="relative z-20 w-full h-[25vh] md:h-[40vh] bg-gradient-to-b from-transparent to-[#0a0a0a] pointer-events-none"></div>
          </div>
        </div>

        {/* --- Philosophy / Narrative Section (Pinned Reveal) --- */}
        <section className="philosophy-section relative z-20 bg-[#0a0a0a] w-full h-screen flex items-center px-6 md:px-12">
          <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
            <div className="w-full md:w-[55%]">
              <h2 className="text-2xl md:text-4xl lg:text-[2.8vw] font-light leading-[1.2] tracking-tight text-neutral-200">
                {"We engineer food storytelling with the same rigor as a Michelin kitchen — structured, intentional, and uncompromising. For ambitious F&B brands, we don’t just create content; we build visual authority.".split(" ").map((word, i) => (
                  <span key={i} className="reveal-word inline-block mr-[0.25em] mb-[0.1em]">
                    {word}
                  </span>
                ))}
              </h2>
            </div>
            
            {/* Focus-pull image revealed on scroll */}
            <div className="hidden md:block w-full md:w-[38%] aspect-[4/5] relative shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden">
              <Image
                src="/images/s3/optimized/02.webp"
                alt="Studio culinary narrative"
                fill
                className="object-cover philosophy-image filter grayscale"
              />
            </div>
          </div>
        </section>

        {/* --- Services Section --- */}
        <section ref={servicesRef} className="relative z-20 bg-[#0a0a0a] w-full flex flex-col items-center pb-32 pt-10 md:pt-20 px-6 md:px-12 scroll-mt-20">
          <div className="w-full max-w-7xl mx-auto flex flex-col gap-32">
            
            {/* Service 1: Product Story-Telling */}
            <div className="service-item flex flex-col md:flex-row gap-12 md:gap-20 items-center">
              <div className="flex-1 w-full order-2 md:order-1 space-y-6">
                <div className="text-neutral-500 font-mono text-sm">01</div>
                <h3 className="text-3xl md:text-4xl font-medium tracking-tight">Product Story-Telling</h3>
                <p className="text-lg text-neutral-400 font-light leading-relaxed">
                  Object-led narratives where texture, light, and styling do the selling. We specialize in conceptual framing that highlights premium details and visual storytelling.
                </p>
                <ul className="pt-4 space-y-2 text-neutral-300 font-light text-sm tracking-wide">
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Texture & Finish Control</li>
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Conceptual Studio Framing</li>
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Premium Cinematic Lighting</li>
                </ul>
              </div>
              <div className="flex-1 w-full order-1 md:order-2 aspect-[4/5] relative overflow-hidden bg-neutral-900 group" data-cursor="view" data-cursor-text="Explore">
                 <ServiceImage 
                    images={productImages}
                    alt="Product Story-Telling"
                  />
              </div>
            </div>

            {/* Service 2: Digital Ads */}
            <div className="service-item flex flex-col md:flex-row gap-12 md:gap-20 items-center">
              <div className="flex-1 w-full aspect-[4/5] relative overflow-hidden bg-neutral-900 group" data-cursor="view" data-cursor-text="Explore">
                  <ServiceImage 
                    images={eComImages}
                    alt="Digital Ads"
                  />
              </div>
              <div className="flex-1 w-full space-y-6">
                <div className="text-neutral-500 font-mono text-sm">02</div>
                <h3 className="text-3xl md:text-4xl font-medium tracking-tight">Digital Ads</h3>
                <p className="text-lg text-neutral-400 font-light leading-relaxed">
                  High-performance campaign assets engineered for scroll-stop impact. We create launch-focused assets for storefronts, paid media, and conversion-optimised social flows.
                </p>
                <ul className="pt-4 space-y-2 text-neutral-300 font-light text-sm tracking-wide">
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Launch-Focused Campaigns</li>
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Paid Social Asset Production</li>
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Conversion-Led Compositions</li>
                </ul>
              </div>
            </div>

            {/* Service 3: Recipe Content */}
            <div className="service-item flex flex-col md:flex-row gap-12 md:gap-20 items-center">
              <div className="flex-1 w-full order-2 md:order-1 space-y-6">
                <div className="text-neutral-500 font-mono text-sm">03</div>
                <h3 className="text-3xl md:text-4xl font-medium tracking-tight">Recipe Content</h3>
                <p className="text-lg text-neutral-400 font-light leading-relaxed">
                  Step-by-step culinary visual captures focused on ingredient clarity. We document the transition from raw materials to plated art, building trust and step-by-step recall.
                </p>
                <ul className="pt-4 space-y-2 text-neutral-300 font-light text-sm tracking-wide">
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Step-by-Step Culinary Captures</li>
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Modern Ingredient Styling</li>
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Preparation Clarity & Recall</li>
                </ul>
              </div>
              <div className="flex-1 w-full order-1 md:order-2 aspect-[4/5] relative overflow-hidden bg-neutral-900 group" data-cursor="view" data-cursor-text="Explore">
                  <ServiceImage 
                    images={recipeImages}
                    alt="Recipe Content"
                  />
              </div>
            </div>

            {/* Service 4: F&B Content */}
            <div className="service-item flex flex-col md:flex-row gap-12 md:gap-20 items-center">
              <div className="flex-1 w-full aspect-[4/5] relative overflow-hidden bg-neutral-900 group" data-cursor="view" data-cursor-text="Explore">
                  <ServiceImage 
                    images={fbImages}
                    alt="F&B Content"
                  />
              </div>
              <div className="flex-1 w-full space-y-6">
                <div className="text-neutral-500 font-mono text-sm">04</div>
                <h3 className="text-3xl md:text-4xl font-medium tracking-tight">F&B Content</h3>
                <p className="text-lg text-neutral-400 font-light leading-relaxed">
                  Cinematic editorial coverage for ambitious food and beverage brands. We capture atmosphere, character, and kitchen discipline through structured and intentional styling.
                </p>
                <ul className="pt-4 space-y-2 text-neutral-300 font-light text-sm tracking-wide">
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Editorial Brand Storytelling</li>
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Flavor-Focused Compositions</li>
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Michelin-Level Visual Rigor</li>
                </ul>
              </div>
            </div>

            {/* Service 5: Stop-Motion Animations */}
            <div className="service-item flex flex-col md:flex-row gap-12 md:gap-20 items-center">
              <div className="flex-1 w-full order-2 md:order-1 space-y-6">
                <div className="text-neutral-500 font-mono text-sm">05</div>
                <h3 className="text-3xl md:text-4xl font-medium tracking-tight">Stop-Motion Animations</h3>
                <p className="text-lg text-neutral-400 font-light leading-relaxed">
                  Rhythmic motion systems built for retention. We engineer seamless loops, cutdowns, and ingredient reveals that build brand character in social-first environments.
                </p>
                <ul className="pt-4 space-y-2 text-neutral-300 font-light text-sm tracking-wide">
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Seamless Ingredient Reveals</li>
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Playful Rhythmic Pacing</li>
                  <li className="flex items-center gap-3"><span className="w-8 h-[1px] bg-neutral-700"></span> Social-First Loop Systems</li>
                </ul>
              </div>
              <div className="flex-1 w-full order-1 md:order-2 aspect-[4/5] relative overflow-hidden bg-neutral-900 group" data-cursor="view" data-cursor-text="Explore">
                  <video
                    src="/images/stop-motion animation/brawny-bear.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-80 filter transition-all duration-1000 group-hover:scale-105 group-hover:opacity-100"
                  />
              </div>
            </div>

          </div>
        </section>
      </main>
      {isMobile ? <MobileFooter /> : <Footer />}
    </>
  );
}
