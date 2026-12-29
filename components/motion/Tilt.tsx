"use client";

import { motion, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const spring = { stiffness: 160, damping: 18 };

/** Leans towards the mouse. Touch and reduced-motion users get a still frame. */
export default function Tilt({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 11);
        rotateX.set(((e.clientY - box.top) / box.height - 0.5) * -9);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
