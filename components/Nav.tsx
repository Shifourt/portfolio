"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Nav({
  introDone,
  onReplayIntro,
}: {
  introDone: boolean;
  onReplayIntro: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Scroll progress — thin volt line that fills as you read */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-volt"
      />
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"
        aria-label="Main"
      >
        <motion.a
          href="#top"
          layoutId="site-logo"
          onClick={onReplayIntro}
          className="font-display text-xl font-bold tracking-tight"
          aria-label="Shifat Hossain — back to top (click to replay the intro)"
          initial={false}
          animate={{ opacity: introDone ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          SH<span className="text-volt">.</span>
        </motion.a>
        <ul className="hidden items-center gap-7 text-sm text-muted md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-paper">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full bg-volt px-4 py-2 text-sm font-semibold text-ink transition-transform duration-200 hover:scale-105"
        >
          Let&rsquo;s talk
        </a>
      </nav>
    </header>
  );
}
