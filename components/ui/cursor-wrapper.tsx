"use client";

import dynamic from "next/dynamic";
import { CursorProvider } from "./cursor-provider";
import { useIsMobile } from "@/hooks/useIsMobile";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const MagneticCursor = dynamic(() => import("./magnetic-cursor"), {
  ssr: false,
});

export default function CursorWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    if (isAdmin) {
      document.body.classList.add("admin-mode");
    } else {
      document.body.classList.remove("admin-mode");
    }
  }, [isAdmin]);

  return (
    <CursorProvider>
      {!isMobile && !isAdmin && <MagneticCursor />}
      {children}
    </CursorProvider>
  );
}
