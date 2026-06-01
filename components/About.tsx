"use client";

import { motion, useReducedMotion } from "motion/react";
import { site } from "@/lib/content";

export default function About() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="about"
      className="py-32 md:py-40 px-6 md:px-10 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Left: Image */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative"
        >
          <div className="relative rounded-[1.25rem] overflow-hidden" style={{ aspectRatio: "4/5" }}>
            <img
              src={site.aboutImage}
              alt="Inside Forma Barbershop"
              className="w-full h-full object-cover"
              style={{ filter: "brightness(0.85) contrast(1.05)" }}
            />
            {/* Year badge */}
            <div
              className="absolute bottom-6 right-6 px-5 py-3 rounded-full"
              style={{
                background: "rgba(10,10,10,0.85)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(12px)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-jetbrains)",
                  fontSize: "11px",
                  letterSpacing: "0.2em",
                  color: "#b8955a",
                }}
              >
                EST. 2018
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right: Text */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <p
            className="text-[11px] uppercase tracking-[0.22em] mb-7"
            style={{ fontFamily: "var(--font-jetbrains)", color: "#b8955a" }}
          >
            Our Story
          </p>

          <h2
            className="font-bold leading-tight tracking-tight mb-8"
            style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 800,
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              color: "#f0ede6",
            }}
          >
            Built for men who
            <br />
            take care.
          </h2>

          <div
            className="space-y-5 text-base leading-relaxed"
            style={{ fontFamily: "var(--font-jakarta)", color: "#9a9390" }}
          >
            <p>
              FORMA started with one idea: that a great haircut should feel earned. Not a factory
              floor. Not ten barbers working in silence. A place where the person cutting your hair
              knows your name, your head shape, and what you're going for.
            </p>
            <p>
              We keep the team small on purpose. Three barbers. Full attention. The kind of shop
              you used to find on every corner before it got replaced with something louder.
            </p>
          </div>

          <div
            className="mt-10 pt-10 grid grid-cols-3 gap-6"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            {[
              { number: "7+", label: "Years open" },
              { number: "3", label: "Barbers" },
              { number: "4k+", label: "Happy clients" },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  className="text-3xl font-bold"
                  style={{ fontFamily: "var(--font-syne)", fontWeight: 800, color: "#b8955a" }}
                >
                  {stat.number}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ fontFamily: "var(--font-jakarta)", color: "#5a5a5a" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
