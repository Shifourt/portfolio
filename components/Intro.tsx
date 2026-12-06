"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

/**
 * Intro splash — plays once per session before the page is revealed
 * (click the "SH." logo in the nav to replay it any time).
 * The big "SH." appears in the middle: S and H fade up, then the dot
 * travels one continuous bouncing arc, like a real ball. The dot is
 * two nested elements so the motion stays clean: the outer one carries
 * it right at a steady speed, the inner one bounces it up and down
 * under gravity. It falls onto the S, bounces up, arcs over and lands
 * on the H, bounces up smaller, then drops into its place with one
 * small bounce. When the sequence finishes, onDone fires and the logo
 * (shared layoutId "site-logo") flies into the nav bar.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2900);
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
        {/* Outer: steady speed to the right. Inner: gravity bounce up/down. */}
        <motion.span
          className="inline-block"
          initial={{ x: -130, opacity: 0 }}
          animate={{
            x: [-130, -99, -70, -42, -21, 0, 0, 0],
            opacity: [0, 1, 1, 1, 1, 1, 1, 1],
          }}
          transition={{
            duration: 1.8,
            delay: 0.55,
            times: [0, 0.2, 0.39, 0.58, 0.71, 0.85, 0.93, 1],
            ease: "linear",
          }}
        >
          <motion.span
            className="inline-block text-volt"
            initial={{ y: -140 }}
            animate={{ y: [-140, -70, -112, -70, -95, 0, -12, 0] }}
            transition={{
              duration: 1.8,
              delay: 0.55,
              times: [0, 0.2, 0.39, 0.58, 0.71, 0.85, 0.93, 1],
              ease: [
                "easeIn",
                "easeOut",
                "easeIn",
                "easeOut",
                "easeIn",
                "easeOut",
                "easeIn",
              ],
            }}
          >
            .
          </motion.span>
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
