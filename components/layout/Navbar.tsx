"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <nav
      id="global-navbar"
      className="fixed left-0 right-0 top-0 z-40 bg-transparent px-6 py-7 md:px-9 md:py-7 opacity-0 pointer-events-none"
    >
      <div className="mx-auto flex w-full items-center justify-between">
        <div className="hidden flex-1 items-center gap-10 text-base font-semibold text-black md:flex">
          <span className="cursor-pointer hover:underline inline-block">Home</span>
          <span className="cursor-pointer hover:underline inline-block">Showcase</span>
        </div>

        <div className="relative flex-shrink-0 w-[85px] h-[60px] md:w-[110px] md:h-[78px]">
          <Image
            src="/images/logo.svg"
            alt="Nomad Culinary Studio Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        <div className="hidden flex-1 items-center justify-end gap-10 text-base font-semibold text-black md:flex">
          <span className="cursor-pointer hover:underline inline-block">Contact</span>
          <span className="cursor-pointer hover:underline inline-block">About</span>
        </div>
      </div>
    </nav>
  );
}
