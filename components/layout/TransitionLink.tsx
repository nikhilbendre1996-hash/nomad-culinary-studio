"use client";

import Link from "next/link";
import React from "react";
import { useTransition } from "./TransitionContext";

interface TransitionLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function TransitionLink({ href, children, className, ...props }: TransitionLinkProps) {
  const { triggerTransition } = useTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    // If user holds cmd or ctrl to open in new tab, let browser handle normally
    if (e.ctrlKey || e.metaKey) return;
    
    e.preventDefault();

    // Determine the label for the curtain overlay
    let label = "home";
    if (href.includes("showcase")) label = "showcase";
    else if (href.includes("studio")) label = "studio";
    else if (href.includes("contact")) label = "contact";
    else if (href.includes("about")) label = "about";
    else if (href === "/") label = "home";

    triggerTransition(href, label);
  };

  return (
    <a href={href} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
}
