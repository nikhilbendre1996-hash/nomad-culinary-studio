"use client";

import Navbar from "@/components/layout/Navbar";
import dynamic from "next/dynamic";

const Hero = dynamic(() => import("@/components/sections/Hero"), { ssr: false });
const ThePass = dynamic(() => import("@/components/sections/ThePass"), { ssr: false });
const WhyNomad = dynamic(() => import("@/components/sections/WhyNomad"), { ssr: false });
const MiseEnPlace = dynamic(() => import("@/components/sections/MiseEnPlace"), {
  ssr: false,
});
const Reservation = dynamic(() => import("@/components/sections/Reservation"), {
  ssr: false,
});
const Footer = dynamic(() => import("@/components/sections/Footer"), { ssr: false });

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ThePass />
        <WhyNomad />
        <MiseEnPlace />
        <Reservation />
        <Footer />
      </main>
    </>
  );
}
