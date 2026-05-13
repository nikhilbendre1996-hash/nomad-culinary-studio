"use client";

import Navbar from "@/components/layout/Navbar";
import dynamic from "next/dynamic";

const Hero = dynamic(() => import("@/components/sections/Hero"), {
  ssr: false,
});
const CampaignsSection = dynamic(() => import("@/components/sections/CampaignsSection"), {
  ssr: false,
});
const WhyNomad = dynamic(() => import("@/components/sections/WhyNomad"), {
  ssr: false,
});
const MiseEnPlace = dynamic(() => import("@/components/sections/MiseEnPlace"), {
  ssr: false,
});
const Reservation = dynamic(() => import("@/components/sections/Reservation"), {
  ssr: false,
});
const Footer = dynamic(() => import("@/components/sections/Footer"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CampaignsSection />
        <WhyNomad />
        <MiseEnPlace />
        <Reservation />
        <Footer />
      </main>
    </>
  );
}
