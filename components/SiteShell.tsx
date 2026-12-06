"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";

/**
 * Wraps the whole site so the intro splash can hand the logo over to
 * the navigation bar. The intro plays once per browser session and is
 * skipped entirely for reduced-motion users and repeat visits.
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState(true);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("sh-intro") === "1";
    if (reduced || seen) {
      setShowIntro(false);
      setIntroDone(true);
    }
  }, []);

  // Stable identity so the intro's animation sequence never restarts.
  const handleIntroDone = useCallback(() => {
    sessionStorage.setItem("sh-intro", "1");
    setShowIntro(false);
    setIntroDone(true);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showIntro && <Intro onDone={handleIntroDone} />}
      </AnimatePresence>
      <Nav introDone={introDone} />
      <motion.main
        initial={false}
        animate={{ opacity: introDone ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.main>
      <Footer />
    </>
  );
}
