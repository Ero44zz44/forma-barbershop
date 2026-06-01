"use client";

import { motion, useReducedMotion } from "motion/react";
import { Clock } from "@phosphor-icons/react";
import { services } from "@/lib/content";

function ServiceCard({
  service,
  featured,
}: {
  service: (typeof services)[number];
  featured?: boolean;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
      className="relative overflow-hidden rounded-[1.25rem] group w-full h-full"
      style={{ border: "1px solid rgba(255,255,255,0.07)", minHeight: "260px" }}
    >
      <div className="absolute inset-0 z-0">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ filter: "brightness(0.42) contrast(1.05)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.45) 55%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col justify-end h-full p-6 md:p-7">
        <span
          className="text-[10px] uppercase tracking-[0.2em] mb-3 block"
          style={{ fontFamily: "var(--font-jetbrains)", color: "#b8955a" }}
        >
          {service.duration}
        </span>
        <h3
          className="font-bold mb-2 leading-tight"
          style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 700,
            fontSize: featured ? "clamp(1.4rem, 2.2vw, 2rem)" : "1.2rem",
            color: "#f0ede6",
          }}
        >
          {service.name}
        </h3>
        {featured && (
          <p
            className="text-sm leading-relaxed mb-4 max-w-xs hidden lg:block"
            style={{ fontFamily: "var(--font-jakarta)", color: "#9a9390" }}
          >
            {service.description}
          </p>
        )}
        <div
          className="flex items-center justify-between mt-3 pt-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <span
            className="font-semibold text-lg"
            style={{ fontFamily: "var(--font-syne)", color: "#b8955a" }}
          >
            {service.price}
          </span>
          <Clock size={14} style={{ color: "#5a5a5a" }} />
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const shouldReduce = useReducedMotion();

  return (
    <section id="services" className="py-32 md:py-40 px-6 md:px-10 max-w-7xl mx-auto">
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
          Services
        </h2>
        <p
          className="mt-4 text-base max-w-sm"
          style={{ fontFamily: "var(--font-jakarta)", color: "#5a5a5a" }}
        >
          Each service delivered with the same attention. No rush. No compromise.
        </p>
      </motion.div>

      {/* Mobile: 2-column grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
        {services.map((service) => (
          <motion.div
            key={service.id}
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            style={{ height: "280px" }}
          >
            <ServiceCard service={service} />
          </motion.div>
        ))}
      </div>

      {/* Desktop: asymmetric bento — 5 cols, 2 rows, zero empty cells */}
      <motion.div
        initial={shouldReduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="hidden md:grid gap-3"
        style={{
          gridTemplateColumns: "repeat(5, 1fr)",
          gridAutoRows: "1fr",
        }}
      >
        {/* Haircut: col 1-3, row 1 */}
        <div style={{ gridColumn: "1 / 4", gridRow: "1 / 2", height: "360px" }}>
          <ServiceCard service={services[0]} featured />
        </div>
        {/* Beard Trim: col 4-5, row 1-2 (tall) */}
        <div style={{ gridColumn: "4 / 6", gridRow: "1 / 3" }}>
          <ServiceCard service={services[1]} />
        </div>
        {/* Hot Towel Shave: col 1-3, row 2 */}
        <div style={{ gridColumn: "1 / 3", gridRow: "2 / 3", height: "310px" }}>
          <ServiceCard service={services[2]} />
        </div>
        {/* Hair Color: col 3, row 2 */}
        <div style={{ gridColumn: "3 / 4", gridRow: "2 / 3", height: "310px" }}>
          <ServiceCard service={services[3]} />
        </div>
      </motion.div>
    </section>
  );
}
