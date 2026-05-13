"use client";

import dynamic from "next/dynamic";
import { CursorProvider } from "./cursor-provider";

const MagneticCursor = dynamic(() => import("./magnetic-cursor"), {
  ssr: false,
});

export default function CursorWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CursorProvider>
      <MagneticCursor />
      {children}
    </CursorProvider>
  );
}
