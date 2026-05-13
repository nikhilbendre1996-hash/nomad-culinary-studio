"use client";

import React, { createContext, useContext, useState, useRef, ReactNode, useEffect } from "react";
import gsap from "gsap";
import { useRouter, usePathname } from "next/navigation";

interface TransitionContextType {
  triggerTransition: (href: string, label: string) => void;
}

const TransitionContext = createContext<TransitionContextType | undefined>(undefined);

export const useTransition = () => {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error("useTransition must be used within a TransitionProvider");
  }
  return context;
};

export const TransitionProvider = ({ children }: { children: ReactNode }) => {
  const [label, setLabel] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const isTransitioning = useRef(false);
  const targetHref = useRef<string | null>(null);

  useEffect(() => {
    // When the path changes and we were waiting for it, slide out
    if (isTransitioning.current && targetHref.current) {
      const targetBase = targetHref.current.split("#")[0] || "/";
      if (targetBase === pathname) {
        gsap.to(overlayRef.current, {
          y: "-100%",
          duration: 0.6,
          ease: "power3.inOut",
          onComplete: () => {
            isTransitioning.current = false;
            targetHref.current = null;
            gsap.set(overlayRef.current, { y: "100%" });
          },
        });
      }
    }
  }, [pathname]);

  const triggerTransition = (href: string, newLabel: string) => {
    if (isTransitioning.current) return;
    
    isTransitioning.current = true;
    targetHref.current = href;
    setLabel(newLabel);

    // Slide up the curtain from bottom (100%) to fully covering (0%)
    gsap.fromTo(
      overlayRef.current,
      { y: "100%" },
      {
        y: "0%",
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => {
          // Pause for fraction of a second to let them read the label
          setTimeout(() => {
            router.push(href);
            
            // Check if we are staying on the same base path (e.g. hash anchor links)
            const currentPathBase = pathname;
            const targetPathBase = href.split("#")[0] || "/";
            
            if (currentPathBase === targetPathBase) {
              // Pathname hook won't trigger since we are on same page, so animate out manually
              setTimeout(() => {
                gsap.to(overlayRef.current, {
                  y: "-100%",
                  duration: 0.6,
                  ease: "power3.inOut",
                  onComplete: () => {
                    isTransitioning.current = false;
                    targetHref.current = null;
                    gsap.set(overlayRef.current, { y: "100%" });
                  },
                });
              }, 100);
            }
          }, 400); // the fraction of a second hold
        },
      }
    );
  };

  return (
    <TransitionContext.Provider value={{ triggerTransition }}>
      {children}
      
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black pointer-events-none"
        style={{ transform: "translateY(100%)" }}
      >
        <span className="text-white text-3xl md:text-5xl font-sans font-medium tracking-tight opacity-100">
          /{label}
        </span>
      </div>
    </TransitionContext.Provider>
  );
};
