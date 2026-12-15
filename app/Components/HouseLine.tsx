"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * One continuous line that traces the whole house (roofline, chimney, garage, windows)
 * and ends in the ground line, drawn on load. The wide viewBox lets the ground line run
 * past the house on both sides.
 */
const HOUSE_PATH =
  "M-323 448 L157 448 L157 282 L107 282 L250 137 L385 137 L496 20 L613 135 L667 135 " +
  "L667 78 L648 78 L648 47 L724 47 L724 78 L710 78 L710 132 L752 132 L888 268 L684 267 " +
  "L496 88 L318 278 L172 278 L172 448 L443 448 L443 327 L218 327 L218 412 L280 412 " +
  "L280 317 L835 317 L835 290 L850 290 L850 448 L457 448 L457 331 L566 331 L566 438 " +
  "L586 438 L586 410 L676 410 L676 331 L766 331 L766 410 L693 410 L693 398 L838 398 " +
  "L838 440 L1318 440";

const EASE = [0.65, 0, 0.35, 1] as const;

export default function HeroHouseLine({
  className = "",
  onDrawn,
}: {
  className?: string;
  /** Fires once the line has finished drawing, so the offer can appear after it. */
  onDrawn?: () => void;
}) {
  const reduce = useReducedMotion();

  // With reduced motion the house is already drawn, so there is nothing to wait for.
  useEffect(() => {
    if (reduce) onDrawn?.();
  }, [reduce, onDrawn]);

  return (
    <svg
      viewBox="-323 0 1641 480"
      fill="none"
      role="img"
      aria-label="Line drawing of a house"
      className={`text-fg ${className}`}
    >
      {/* Accent window tint, revealed once the line has been drawn */}
      <motion.g
        className="fill-accent"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 3.4 }}
      >
        <rect x="222" y="331" width="54" height="77" rx="2" opacity="0.4" />
        <rect x="680" y="335" width="82" height="71" rx="2" opacity="0.4" />
      </motion.g>

      <motion.path
        d={HOUSE_PATH}
        stroke="currentColor"
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3.4, delay: 0.5, ease: EASE }}
        onAnimationComplete={() => onDrawn?.()}
      />
    </svg>
  );
}
