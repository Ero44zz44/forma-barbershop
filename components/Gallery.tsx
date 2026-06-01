"use client";

import { motion, useReducedMotion } from "motion/react";
import { galleryImages } from "@/lib/content";

export default function Gallery() {
  const shouldReduce = useReducedMotion();

  return (
    <section id="gallery" className="py-32 md:py-40 px-6 md:px-10 max-w-7xl mx-auto">
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        className="mb-14"
      >
        <h2
          className="text-5xl md:text-7xl font-bold leading-none tracking-tight"
          style={{ fontFamily: "var(--font-syne)", fontWeight: 800, color: "#f0ede6" }}
        >
          Gallery
        </h2>
      </motion.div>

      {/* Masonry grid via CSS columns */}
      <motion.div
        initial={shouldReduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="columns-2 md:columns-4 gap-3 md:gap-4"
      >
        {galleryImages.map((img, i) => (
          <motion.div
            key={i}
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.6,
              delay: i * 0.06,
              ease: [0.16, 1, 0.3, 1] as const,
            }}
            className="mb-3 md:mb-4 break-inside-avoid group relative overflow-hidden rounded-xl"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full block transition-all duration-700 group-hover:scale-105 group-hover:brightness-90"
              style={{ filter: "brightness(0.9) contrast(1.05) saturate(0.8)" }}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
