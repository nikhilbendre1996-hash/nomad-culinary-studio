"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useIsMobile } from "@/hooks/useIsMobile";

import Image from "next/image";

// Desktop Components
const Navbar = dynamic(() => import("@/components/layout/Navbar"), {
  ssr: false,
});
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

// Mobile Components
const MobileNavbar = dynamic(() => import("@/components/layout/MobileNavbar"), {
  ssr: false,
});
const MobileHero = dynamic(() => import("@/components/sections/MobileHero"), {
  ssr: false,
});
const MobileCampaignsSection = dynamic(() => import("@/components/sections/MobileCampaignsSection"), {
  ssr: false,
});
const MobileWhyNomad = dynamic(() => import("@/components/sections/MobileWhyNomad"), {
  ssr: false,
});
const MobileMiseEnPlace = dynamic(() => import("@/components/sections/MobileMiseEnPlace"), {
  ssr: false,
});
const MobileReservation = dynamic(() => import("@/components/sections/MobileReservation"), {
  ssr: false,
});
const MobileFooter = dynamic(() => import("@/components/sections/MobileFooter"), {
  ssr: false,
});

export default function Home() {
  const isMobile = useIsMobile();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  // Cinematic initial splash state to avoid hydration layout shifts
  if (!isMounted) {
    return (
      <div className="h-screen w-full bg-black flex items-center justify-center">
        <div className="animate-pulse">
          <Image
            src="/logo/chef_with_shutter.png"
            alt="Nomad Logo"
            width={64}
            height={64}
            className="object-contain opacity-50"
            priority
          />
        </div>
      </div>
    );
  }

  if (isMobile) {
    return (
      <>
        <MobileNavbar />
        <main>
          <MobileHero />
          <MobileCampaignsSection />
          <MobileWhyNomad />
          <MobileMiseEnPlace />
          <MobileReservation />
          <MobileFooter />
        </main>
      </>
    );
  }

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
