"use client";

import dynamic from "next/dynamic";
import { CursorProvider } from "./cursor-provider";
import { useIsMobile } from "@/hooks/useIsMobile";

const MagneticCursor = dynamic(() => import("./magnetic-cursor"), {
  ssr: false,
});

export default function CursorWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useIsMobile();

  return (
    <CursorProvider>
      {!isMobile && <MagneticCursor />}
      {children}
    </CursorProvider>
  );
}
