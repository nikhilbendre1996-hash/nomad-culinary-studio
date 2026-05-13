"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export type CursorType =
  | "default"
  | "text"
  | "view"
  | "read"
  | "open"
  | "drag"
  | "cta";

interface CursorContextType {
  cursorType: CursorType;
  setCursorType: (type: CursorType) => void;
  cursorText: string;
  setCursorText: (text: string) => void;
  stickyElement: HTMLElement | null;
  setStickyElement: (element: HTMLElement | null) => void;
}

const CursorContext = createContext<CursorContextType | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [cursorType, setCursorTypeState] = useState<CursorType>("default");
  const [cursorText, setCursorTextState] = useState("");
  const [stickyElement, setStickyElementState] = useState<HTMLElement | null>(
    null,
  );

  const setCursorType = useCallback((type: CursorType) => {
    setCursorTypeState(type);
  }, []);

  const setCursorText = useCallback((text: string) => {
    setCursorTextState(text);
  }, []);

  const setStickyElement = useCallback((element: HTMLElement | null) => {
    setStickyElementState(element);
  }, []);

  return (
    <CursorContext.Provider
      value={{
        cursorType,
        setCursorType,
        cursorText,
        setCursorText,
        stickyElement,
        setStickyElement,
      }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor(): CursorContextType {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error("useCursor must be used within a CursorProvider");
  }
  return context;
}
