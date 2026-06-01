"use client";

import { motion, useReducedMotion } from "motion/react";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  const shouldReduce = useReducedMotion();

  return (
    <section className="py-32 md:py-40 px-6 md:px-10 max-w-7xl mx-auto">
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        className="mb-14"
      >
        <h2
          className="text-5xl md:text-7xl font-bold leading-none tracking-tight"
          style={{ fontFamily: "var(--font-syne)", fontWeight: 800, color: "#f0ede6" }}
        >
          Clients Say
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={shouldReduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: i * 0.1,
              ease: [0.16, 1, 0.3, 1] as const,
            }}
            className="flex flex-col justify-between p-8 rounded-[1.25rem]"
            style={{
              background: "#141414",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {/* Quote mark */}
            <div
              className="text-5xl leading-none mb-6 select-none"
              style={{ fontFamily: "var(--font-syne)", color: "#b8955a", opacity: 0.6 }}
            >
              &ldquo;
            </div>

            <p
              className="text-base leading-relaxed flex-1"
              style={{ fontFamily: "var(--font-jakarta)", color: "#c8c4bc" }}
            >
              {t.quote}
            </p>

            <div
              className="mt-8 pt-6"
              style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
            >
              <p
                className="font-semibold text-sm"
                style={{ fontFamily: "var(--font-syne)", color: "#f0ede6" }}
              >
                {t.name}
              </p>
              <p
                className="text-xs mt-0.5"
                style={{ fontFamily: "var(--font-jakarta)", color: "#5a5a5a" }}
              >
                {t.role}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
