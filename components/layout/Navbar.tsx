"use client";

import Image from "next/image";
import TransitionLink from "./TransitionLink";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <nav
      id="global-navbar"
      className={`fixed left-0 right-0 top-0 z-50 bg-transparent px-6 py-6 md:px-10 md:py-6 ${
        isHome ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
      }`}
    >
      <div className="mx-auto flex w-full items-center justify-between text-white text-sm md:text-base font-semibold tracking-tight">
        <div className="flex flex-1 items-center gap-6 md:gap-10">
          <TransitionLink href="/studio" className="hover:text-red-600 transition-colors">
            Studio
          </TransitionLink>
          <TransitionLink
            href="/showcase"
            className="hover:text-red-600 transition-colors"
          >
            Showcase
          </TransitionLink>
        </div>

        <div className="relative flex-shrink-0 w-[110px] h-[34px] md:w-[140px] md:h-[44px]">
          <Image
            src="/logo/wordmark.svg"
            alt="Nomad Culinary Studio"
            fill
            className="object-contain"
            priority
          />
        </div>

        <div className="flex flex-1 items-center justify-end gap-6 md:gap-10">
          <TransitionLink
            href="/#contact"
            className="hover:text-red-600 transition-colors"
          >
            Contact
          </TransitionLink>
          <TransitionLink href="/#about" className="hover:text-red-600 transition-colors">
            About
          </TransitionLink>
        </div>
      </div>
    </nav>
  );
}
