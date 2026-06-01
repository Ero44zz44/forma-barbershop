"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { List, X, InstagramLogo } from "@phosphor-icons/react";
import { site, navLinks } from "@/lib/content";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.nav
        initial={shouldReduce ? false : { y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4"
      >
        <div
          className="flex items-center justify-between px-5 py-3 rounded-full transition-all duration-500"
          style={{
            background: scrolled
              ? "rgba(10,10,10,0.92)"
              : "rgba(10,10,10,0.6)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
        >
          {/* Logo */}
          <a
            href="/"
            className="font-display font-800 text-[15px] tracking-[0.22em] uppercase text-[#f0ede6]"
            style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
          >
            {site.name}
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] tracking-wide text-[#5a5a5a] hover:text-[#f0ede6] transition-colors duration-300"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href={site.bookingUrl}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-medium tracking-wider uppercase transition-all duration-300 hover:opacity-90 active:scale-[0.97]"
              style={{
                background: "#b8955a",
                color: "#0a0a0a",
                fontFamily: "var(--font-jakarta)",
              }}
            >
              Book Now
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200"
              style={{
                background: "rgba(255,255,255,0.06)",
                color: "#f0ede6",
              }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={16} weight="bold" /> : <List size={16} weight="bold" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center md:hidden"
            style={{
              background: "rgba(10,10,10,0.97)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  initial={shouldReduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.07 + 0.1,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  className="text-4xl font-display font-bold tracking-tight hover:text-[#b8955a] transition-colors duration-300"
                  style={{ fontFamily: "var(--font-syne)", color: "#f0ede6" }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={site.bookingUrl}
                onClick={closeMenu}
                initial={shouldReduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
                className="mt-4 px-8 py-4 rounded-full text-sm font-medium tracking-widest uppercase"
                style={{ background: "#b8955a", color: "#0a0a0a", fontFamily: "var(--font-jakarta)" }}
              >
                Book Now
              </motion.a>
            </nav>

            <motion.div
              initial={shouldReduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="absolute bottom-12 flex items-center gap-1 text-[#5a5a5a]"
              style={{ fontFamily: "var(--font-jetbrains)", fontSize: "11px", letterSpacing: "0.15em" }}
            >
              <InstagramLogo size={14} />
              <span className="ml-1">@formabarbershop</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
