"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "@phosphor-icons/react";
import { site } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

export default function Hero() {
  const shouldReduce = useReducedMotion();
  const animate = !shouldReduce;

  return (
    <section
      className="relative flex flex-col justify-end min-h-[100dvh] overflow-hidden"
      style={{ paddingTop: "6rem" }}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={site.heroImage}
          alt=""
          aria-hidden="true"
          className="hero-bg w-full h-full object-cover"
          style={{ filter: "brightness(0.38) contrast(1.1)", transformOrigin: "center center" }}
        />
        {/* Bottom gradient fade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 60% 40%, rgba(184,149,90,0.08) 0%, transparent 60%), linear-gradient(to bottom, rgba(10,10,10,0.2) 0%, rgba(10,10,10,0.85) 70%, #0a0a0a 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-24 md:pb-32">
        <div className="max-w-5xl">
          {/* Eyebrow */}
          {animate ? (
            <motion.p
              {...fadeUp(0.3)}
              className="mb-6 text-[11px] uppercase tracking-[0.25em]"
              style={{ fontFamily: "var(--font-jetbrains)", color: "#b8955a" }}
            >
              Est. 2018 &nbsp;/&nbsp; New York
            </motion.p>
          ) : (
            <p
              className="mb-6 text-[11px] uppercase tracking-[0.25em]"
              style={{ fontFamily: "var(--font-jetbrains)", color: "#b8955a" }}
            >
              Est. 2018 &nbsp;/&nbsp; New York
            </p>
          )}

          {/* Headline */}
          {animate ? (
            <motion.h1
              {...fadeUp(0.45)}
              style={{
                fontFamily: "var(--font-syne)",
                fontWeight: 800,
                fontSize: "clamp(2.4rem, 5.5vw, 6rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "#f0ede6",
                overflowWrap: "break-word",
              }}
            >
              {site.tagline}
            </motion.h1>
          ) : (
            <h1
              style={{
                fontFamily: "var(--font-syne)",
                fontWeight: 800,
                fontSize: "clamp(2.4rem, 5.5vw, 6rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "#f0ede6",
                overflowWrap: "break-word",
              }}
            >
              {site.tagline}
            </h1>
          )}

          {/* Subtext */}
          {animate ? (
            <motion.p
              {...fadeUp(0.6)}
              className="mt-6 max-w-md text-base leading-relaxed"
              style={{ fontFamily: "var(--font-jakarta)", color: "#9a9390" }}
            >
              {site.description}
            </motion.p>
          ) : (
            <p
              className="mt-6 max-w-md text-base leading-relaxed"
              style={{ fontFamily: "var(--font-jakarta)", color: "#9a9390" }}
            >
              {site.description}
            </p>
          )}

          {/* CTAs */}
          {animate ? (
            <motion.div {...fadeUp(0.75)} className="mt-10 flex items-center gap-4 flex-wrap">
              <a
                href={site.bookingUrl}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full font-medium tracking-wider uppercase text-sm transition-all duration-300 hover:opacity-90 active:scale-[0.97]"
                style={{ background: "#b8955a", color: "#0a0a0a", fontFamily: "var(--font-jakarta)" }}
              >
                Book Now
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(10,10,10,0.15)" }}
                >
                  <ArrowDown size={14} weight="bold" style={{ transform: "rotate(-45deg)" }} />
                </span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm tracking-wider uppercase transition-all duration-300 hover:border-[rgba(255,255,255,0.2)]"
                style={{
                  fontFamily: "var(--font-jakarta)",
                  color: "#f0ede6",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                Our Services
              </a>
            </motion.div>
          ) : (
            <div className="mt-10 flex items-center gap-4 flex-wrap">
              <a
                href={site.bookingUrl}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full font-medium tracking-wider uppercase text-sm"
                style={{ background: "#b8955a", color: "#0a0a0a", fontFamily: "var(--font-jakarta)" }}
              >
                Book Now
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm tracking-wider uppercase"
                style={{
                  fontFamily: "var(--font-jakarta)",
                  color: "#f0ede6",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                Our Services
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
