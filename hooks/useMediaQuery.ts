"use client";

import { useSyncExternalStore } from "react";

export function useMediaQuery(query: string) {
  const subscribe = (onStoreChange: () => void) => {
    if (typeof window === "undefined") {
      return () => {};
    }

    const media = window.matchMedia(query);
    const onChange = () => onStoreChange();

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  };

  const getSnapshot = () =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false;

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
