"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Amacia a roda do rato na página inicial, onde o scroll conduz a cena 3D.
 * No toque e com "menos movimento" fica o scroll do sistema.
 */
export function ScrollSuave() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
