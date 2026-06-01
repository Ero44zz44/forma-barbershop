"use client";

import { motion, useReducedMotion } from "motion/react";
import { team, site } from "@/lib/content";

export default function Team() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="team"
      className="py-32 md:py-40 px-6 md:px-10 max-w-7xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
      >
        <h2
          className="text-5xl md:text-7xl font-bold leading-none tracking-tight"
          style={{ fontFamily: "var(--font-syne)", fontWeight: 800, color: "#f0ede6" }}
        >
          The Team
        </h2>
        <a
          href={site.bookingUrl}
          className="self-start md:self-auto px-6 py-3 rounded-full text-sm font-medium tracking-wider uppercase transition-all duration-300 hover:opacity-80"
          style={{
            fontFamily: "var(--font-jakarta)",
            border: "1px solid rgba(255,255,255,0.12)",
            color: "#f0ede6",
          }}
        >
          Book Now
        </a>
      </motion.div>

      {/* Barber cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {team.map((barber, i) => (
          <motion.div
            key={barber.name}
            initial={shouldReduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: i * 0.1,
              ease: [0.16, 1, 0.3, 1] as const,
            }}
            className="group"
          >
            <div
              className="rounded-[1.25rem] overflow-hidden"
              style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {/* Photo */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <img
                  src={barber.image}
                  alt={barber.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: "brightness(0.88) contrast(1.05) saturate(0.85)" }}
                />
              </div>

              {/* Info */}
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3
                      className="font-bold text-lg"
                      style={{ fontFamily: "var(--font-syne)", fontWeight: 700, color: "#f0ede6" }}
                    >
                      {barber.name}
                    </h3>
                    <p
                      className="text-sm mt-0.5"
                      style={{ fontFamily: "var(--font-jakarta)", color: "#7a7a7a" }}
                    >
                      {barber.title}
                    </p>
                  </div>
                  <span
                    className="text-[10px] uppercase tracking-[0.15em] mt-1"
                    style={{ fontFamily: "var(--font-jetbrains)", color: "#b8955a" }}
                  >
                    {barber.years}
                  </span>
                </div>
                <div
                  className="mt-4 pt-4 flex items-center justify-between"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <p
                    className="text-xs uppercase tracking-[0.15em]"
                    style={{ fontFamily: "var(--font-jetbrains)", color: "#b8955a" }}
                  >
                    {barber.specialty}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
