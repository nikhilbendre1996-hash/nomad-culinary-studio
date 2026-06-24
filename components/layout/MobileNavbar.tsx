"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import TransitionLink from "./TransitionLink";
import { usePathname } from "next/navigation";

export default function MobileNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { href: isHome ? "/#home" : "/", label: "Studio", num: "01" },
    { href: "/showcase", label: "Showcase", num: "02" },
    { href: "/about", label: "About", num: "03" },
    { href: isHome ? "/#contact" : "/contact", label: "Contact", num: "04" },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-5 bg-[#060606]/85 backdrop-blur-md border-b border-white/5"
        id="mobile-navbar"
      >
        {/* Top-Left: Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-white font-sans text-xs font-bold tracking-[0.2em] uppercase focus:outline-none z-50"
          aria-label="Toggle Menu"
        >
          <div className="relative w-5 h-4 flex flex-col justify-between">
            <span
              className={`w-full h-[1.5px] bg-white transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`w-full h-[1.5px] bg-white transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-full h-[1.5px] bg-white transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </div>
          <span>{isOpen ? "Close" : "Menu"}</span>
        </button>

        {/* Top-Right: Logo */}
        <TransitionLink href="/" onClick={handleLinkClick} className="relative z-50 block">
          <div className="relative w-[110px] h-[34px]">
            <Image
              src="/logo/wordmark.svg"
              alt="Nomad Culinary Studio"
              fill
              className="object-contain"
              priority
            />
          </div>
        </TransitionLink>
      </nav>

      {/* Fullscreen Overlay Menu */}
      <div
        className={`fixed inset-0 bg-[#060606] z-40 flex flex-col justify-between px-8 pt-32 pb-16 transition-all duration-500 ease-in-out ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-6 pointer-events-none"
        }`}
      >
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

        {/* Menu Links */}
        <div className="flex flex-col gap-6 relative z-10">
          <p className="text-white/40 font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Navigation
          </p>
          {navLinks.map((link, i) => (
            <TransitionLink
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className={`flex items-baseline gap-4 group transition-all duration-300 ${
                isOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{
                transitionDelay: isOpen ? `${i * 100}ms` : "0ms",
              }}
            >
              <span className="font-serif italic text-white/30 text-lg md:text-xl font-normal">
                {link.num}
              </span>
              <span className="font-sans text-3xl md:text-4xl font-bold text-[#f3ede4] group-hover:text-red-500 transition-colors uppercase tracking-tight">
                {link.label}
              </span>
            </TransitionLink>
          ))}
        </div>

        {/* Footer info inside menu */}
        <div
          className={`flex flex-col gap-4 relative z-10 border-t border-white/10 pt-8 transition-all duration-500 ${
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: isOpen ? "400ms" : "0ms" }}
        >
          <p className="text-white/40 font-sans text-xs font-semibold tracking-[0.2em] uppercase">
            Nomad Culinary Studio
          </p>
          <div className="flex flex-col gap-1 text-sm text-[#f3ede4]/75">
            <p>Chef-founded food content studio.</p>
            <p className="font-semibold text-white/90">Based in Mumbai, India</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-grid-pattern {
          background-image: linear-gradient(rgba(243, 237, 228, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(243, 237, 228, 0.04) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
    </>
  );
}
