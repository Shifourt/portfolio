"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

/**
 * Intro splash — plays once per session before the page is revealed.
 * The big "SH." appears in the middle: S and H fade up, then the dot
 * BOUNCES — it drops onto the S, bounces, hops onto the H, bounces,
 * then drops into its place. When the sequence finishes, onDone fires
 * and the logo (shared layoutId "site-logo") flies into the nav bar.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2700);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      onClick={onDone}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      role="button"
      aria-label="Skip intro"
    >
      <motion.div
        layoutId="site-logo"
        className="flex items-baseline font-display text-[88px] font-bold leading-none tracking-tight"
        aria-hidden
      >
        <motion.span
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          S
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
        >
          H
        </motion.span>
        <motion.span
          className="text-volt"
          initial={{ opacity: 0, x: -99, y: -140 }}
          animate={{
            opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            x: [-99, -99, -99, -99, -42, -42, -42, -42, 0, 0, 0],
            y: [-140, -70, -92, -70, -110, -70, -92, -70, 0, -14, 0],
          }}
          transition={{
            duration: 1.6,
            delay: 0.55,
            times: [0, 0.18, 0.26, 0.34, 0.5, 0.62, 0.7, 0.78, 0.92, 0.96, 1],
            ease: [
              "easeIn",
              "easeOut",
              "easeIn",
              "easeOut",
              "easeIn",
              "easeOut",
              "easeIn",
              "easeIn",
              "easeOut",
              "easeIn",
            ],
          }}
        >
          .
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
