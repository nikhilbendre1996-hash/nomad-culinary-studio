"use client";

import Navbar from "@/components/layout/Navbar";
import MobileNavbar from "@/components/layout/MobileNavbar";
import Footer from "@/components/sections/Footer";
import { useIsMobile } from "@/hooks/useIsMobile";

export default function AboutPage() {
  const isMobile = useIsMobile();

  return (
    <>
      {isMobile ? <MobileNavbar /> : <Navbar />}
      <main className="about-root bg-black text-white selection:bg-white selection:text-black min-h-screen relative font-sans">
        {/* Exact Showcase/Studio Guiding Lines Overlay (Global Camera Grid) */}
        <div className="fixed inset-0 pointer-events-none z-[100]">
          <div
            className="absolute inset-0"
            style={{
              opacity: 0.42,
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

        {/* --- Hero Section --- */}
        <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 md:px-12 pt-32 pb-20 border-b border-neutral-900">
          <div className="w-full max-w-5xl mx-auto text-center space-y-4">
            <span className="text-neutral-500 font-mono text-xs uppercase tracking-[0.25em] block mb-6 animate-pulse">
              [ Nomad Culinary Studio — About ]
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[6vw] font-bold leading-[0.95] tracking-tighter text-neutral-100 max-w-4xl mx-auto uppercase">
              Built in the Kitchen. <br />
              <span className="italic font-light text-neutral-400 block mt-2" style={{ fontFamily: "'DM Serif Display', serif", textTransform: "none" }}>
                Made for the Screen.
              </span>
            </h1>
          </div>
        </section>

        {/* --- Founder Bio Section --- */}
        <section className="relative px-6 md:px-12 py-24 md:py-36 border-b border-neutral-900">
          <div className="w-full max-w-3xl mx-auto space-y-10">
            <div className="text-neutral-500 font-mono text-sm tracking-[0.2em] uppercase">
              01 // The Origin
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-tight">
              Chef Nikhil Bendre spent a decade inside professional kitchens before something started to bother him.
            </h2>
            <div className="text-neutral-400 font-light text-lg md:text-xl leading-relaxed space-y-6">
              <p>
                The food industry was telling its stories badly. Most content felt rushed, generic, and made by people who had clearly never cooked a meal in their lives.
              </p>
              <p className="text-white font-medium pl-6 border-l-2 border-white/40 italic" style={{ fontFamily: "'DM Serif Display', serif" }}>
                &ldquo;So he did what any chef would do: he fixed the recipe.&rdquo;
              </p>
              <p>
                In 2022, he founded Nomad Culinary Studio with one clear goal — give new and growing F&B brands the kind of content that actually does justice to what they have built.
              </p>
            </div>
          </div>
        </section>

        {/* --- The Team Section --- */}
        <section className="relative px-6 md:px-12 py-24 md:py-36 border-b border-neutral-900">
          <div className="w-full max-w-3xl mx-auto space-y-10">
            <div className="text-neutral-500 font-mono text-sm tracking-[0.2em] uppercase">
              02 // The Team
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-tight">
              An unusual collective, structured entirely by design.
            </h2>
            <div className="text-neutral-400 font-light text-lg md:text-xl leading-relaxed space-y-6">
              <p>
                Chefs who have crossed over into food styling bring an instinctive understanding of how food behaves — how it moves, how it sits, how it falls apart at exactly the wrong moment.
              </p>
              <p>
                Cinematographers with years of dedicated food content experience know precisely what light, angle, and timing can do to a plate.
              </p>
              <p className="text-white font-normal text-xl md:text-2xl pt-2">
                When these two worlds work together, the result is content that looks as good as the food tastes.
              </p>
            </div>
          </div>
        </section>

        {/* --- Studio Ethos Section --- */}
        <section className="relative px-6 md:px-12 py-24 md:py-36">
          <div className="w-full max-w-3xl mx-auto space-y-10">
            <div className="text-neutral-500 font-mono text-sm tracking-[0.2em] uppercase">
              03 // Studio Ethos
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-tight">
              Every agency has a camera. Not every agency has spent a decade understanding what makes food content actually work.
            </h2>
            <div className="text-neutral-400 font-light text-lg md:text-xl leading-relaxed space-y-6">
              <p>
                At Nomad, culinary expertise and technical craft are not two separate things — they are the same thing, and that distinction shows in every frame.
              </p>
              <p>
                The studio functions as a full-service creative partner: involved from the first brief, invested in your brand&apos;s story, and committed to one standard across recipe development, food styling, photography, videography, stop-motion, and e-commerce content.
              </p>
              <p className="text-white font-medium text-2xl md:text-3xl tracking-tight pt-6 border-t border-neutral-800">
                That standard is simple — <span className="italic" style={{ fontFamily: "'DM Serif Display', serif" }}>perfect, or we go again.</span>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
