"use client";

import Navbar from "@/components/layout/Navbar";
import dynamic from "next/dynamic";

const Hero = dynamic(() => import("@/components/sections/Hero"), { ssr: false });
const Slideshow = dynamic(() => import("@/components/sections/Slideshow"), { ssr: false });
const WhyNomad = dynamic(() => import("@/components/sections/WhyNomad"), { ssr: false });
const Footer = dynamic(() => import("@/components/sections/Footer"), { ssr: false });

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Slideshow />
        <WhyNomad />
        <section
          id="contact"
          className="min-h-screen bg-black flex items-center justify-center scroll-mt-24"
        >
          <div className="max-w-2xl px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-semibold text-white">
              Contact
            </h2>
            <p className="mt-4 text-base md:text-lg text-white/70">
              Contact section placeholder. Replace with the final form and studio
              details.
            </p>
          </div>
        </section>
        <section
          id="about"
          className="min-h-screen bg-black flex items-center justify-center scroll-mt-24"
        >
          <div className="max-w-2xl px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-semibold text-white">
              About
            </h2>
            <p className="mt-4 text-base md:text-lg text-white/70">
              About section placeholder. Replace with the studio story and
              mission.
            </p>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
