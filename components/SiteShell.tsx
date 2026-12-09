"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import AmbientSnake from "@/components/AmbientSnake";

/**
 * Wraps the whole site so the intro splash can play and be replayed.
 * The intro plays once per browser session and is skipped entirely
 * for reduced-motion users and repeat visits. Clicking the "SH."
 * logo in the nav replays it any time. When the intro finishes, the
 * overlay simply fades out — the page is already there underneath,
 * with no fly-to-nav and no page fade-in.
 *
 * Also mounts the ambient snake: it roams the whole page behind the
 * content (the content sits in a relative z-10 layer above it, and
 * the sections have transparent backgrounds, so the snake shows
 * through everywhere).
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState(true);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("sh-intro") === "1";
    if (reduced || seen) {
      setShowIntro(false);
    }
  }, []);

  // Stable identity so the intro's animation sequence never restarts.
  const handleIntroDone = useCallback(() => {
    sessionStorage.setItem("sh-intro", "1");
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setReplayKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  return (
    <div className="relative">
      <AmbientSnake />
      <div className="relative z-10">
        <AnimatePresence>
          {showIntro && <Intro key={replayKey} onDone={handleIntroDone} />}
        </AnimatePresence>
        <Nav onReplayIntro={handleReplayIntro} />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
