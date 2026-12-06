"use client";

import { useEffect } from "react";
import { motion, useAnimationControls } from "framer-motion";

/**
 * Intro splash — plays once per session before the page is revealed.
 * The big "SH." appears in the middle: S and H fade up, then the dot
 * drops with real spring physics — it lands on the S and bounces ONCE,
 * hops onto the H and bounces ONCE, then drops into its place with
 * one small bounce. When the sequence finishes, onDone fires and the
 * logo (shared layoutId "site-logo") flies into the nav bar.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  const dot = useAnimationControls();

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      // Let S and H settle first.
      await new Promise((r) => setTimeout(r, 550));
      if (cancelled) return;
      // Fade the dot in as the fall starts.
      await dot.start({ opacity: 1, transition: { duration: 0.15 } });
      if (cancelled) return;
      // Drop onto the S — the spring overshoots once, then settles.
      await dot.start({
        x: -99,
        y: -70,
        transition: { type: "spring", stiffness: 700, damping: 15 },
      });
      if (cancelled) return;
      // Hop up and across to above the H.
      await dot.start({
        x: -42,
        y: -110,
        transition: { type: "spring", stiffness: 450, damping: 16 },
      });
      if (cancelled) return;
      // Land on the H — one bounce.
      await dot.start({
        y: -70,
        transition: { type: "spring", stiffness: 700, damping: 15 },
      });
      if (cancelled) return;
      // Drop into its place — one small bounce.
      await dot.start({
        x: 0,
        y: 0,
        transition: { type: "spring", stiffness: 700, damping: 21 },
      });
      if (cancelled) return;
      // Let the full logo sit for a beat, then hand over to the nav.
      await new Promise((r) => setTimeout(r, 550));
      if (cancelled) return;
      onDone();
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [dot, onDone]);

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
          animate={dot}
        >
          .
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
