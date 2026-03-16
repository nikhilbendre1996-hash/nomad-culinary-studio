"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      id="global-navbar"
      className="fixed left-0 right-0 top-0 z-50 bg-transparent px-6 py-6 md:px-10 md:py-6 opacity-0 pointer-events-none"
    >
      <div className="mx-auto flex w-full items-center justify-between text-black text-sm md:text-base font-semibold tracking-tight">
        <div className="flex flex-1 items-center gap-6 md:gap-10">
          <Link href="#home" className="hover:text-red-600 transition-colors">
            Home
          </Link>
          <Link href="#showcase" className="hover:text-red-600 transition-colors">
            Showcase
          </Link>
        </div>

        <div className="relative flex-shrink-0 w-[110px] h-[34px] md:w-[140px] md:h-[44px]">
          <Image
            src="/logo/wordmark.svg"
            alt="Nomad Culinary Studio"
            fill
            className="object-contain invert"
            priority
          />
        </div>

        <div className="flex flex-1 items-center justify-end gap-6 md:gap-10">
          <Link href="#contact" className="hover:text-red-600 transition-colors">
            Contact
          </Link>
          <Link href="#about" className="hover:text-red-600 transition-colors">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}
