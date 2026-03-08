"use client";

import Lenis from "@studio-freight/lenis";
import { useEffect, useRef, useSyncExternalStore } from "react";

export function useLenis(enabled = false) {
  const storeRef = useRef<{
    instance: Lenis | null;
    listeners: Set<() => void>;
  }>({
    instance: null,
    listeners: new Set(),
  });

  const subscribe = (listener: () => void) => {
    storeRef.current.listeners.add(listener);
    return () => {
      storeRef.current.listeners.delete(listener);
    };
  };

  const getSnapshot = () => storeRef.current.instance;
  const getServerSnapshot = () => null;

  const notify = () => {
    storeRef.current.listeners.forEach((listener) => listener());
  };

  useEffect(() => {
    const store = storeRef.current;

    if (!enabled) {
      if (store.instance) {
        store.instance.destroy();
        store.instance = null;
        notify();
      }
      return;
    }

    const instance = new Lenis();
    store.instance = instance;
    notify();

    let frameId = 0;
    const raf = (time: number) => {
      instance.raf(time);
      frameId = requestAnimationFrame(raf);
    };

    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      instance.destroy();
      if (store.instance === instance) {
        store.instance = null;
        notify();
      }
    };
  }, [enabled]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
