"use client";

// prefers-reduced-motion global pour les composants animés Watermelon :
// dès qu'un composant animé est importé, motion respecte le réglage système
// (MotionGlobalConfig.skipAnimations désactive les animations JS si reduce).
import { MotionGlobalConfig } from "motion/react";

if (typeof window !== "undefined") {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const apply = () => {
    MotionGlobalConfig.skipAnimations = mq.matches;
  };
  apply();
  mq.addEventListener?.("change", apply);
}
