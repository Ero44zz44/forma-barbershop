"use client";

import { motion, useReducedMotion } from "motion/react";
import { MapPin, Phone, Envelope, InstagramLogo, FacebookLogo } from "@phosphor-icons/react";
import { site } from "@/lib/content";

export default function Contact() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="contact"
      className="py-32 md:py-40 px-6 md:px-10 max-w-7xl mx-auto"
    >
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
          Find Us
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
        {/* Left: info */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="space-y-8"
        >
          {/* Contact details */}
          <div className="space-y-5">
            {[
              { icon: <MapPin size={16} />, label: site.address },
              { icon: <Phone size={16} />, label: site.phone },
              { icon: <Envelope size={16} />, label: site.email },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-start gap-3">
                <span style={{ color: "#b8955a", marginTop: "2px" }}>{icon}</span>
                <span
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-jakarta)", color: "#9a9390" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Hours */}
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.2em] mb-5"
              style={{ fontFamily: "var(--font-jetbrains)", color: "#b8955a" }}
            >
              Hours
            </p>
            <div className="space-y-2">
              {site.hours.map((h) => (
                <div
                  key={h.day}
                  className="flex justify-between items-center py-2"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <span
                    className="text-sm"
                    style={{ fontFamily: "var(--font-jakarta)", color: "#9a9390" }}
                  >
                    {h.day}
                  </span>
                  <span
                    className="text-sm"
                    style={{
                      fontFamily: "var(--font-jetbrains)",
                      color: h.time === "Closed" ? "#5a5a5a" : "#f0ede6",
                      fontSize: "12px",
                    }}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Social + CTA */}
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href={site.bookingUrl}
              className="px-7 py-4 rounded-full font-medium tracking-wider uppercase text-sm transition-all duration-300 hover:opacity-90 active:scale-[0.97]"
              style={{ background: "#b8955a", color: "#0a0a0a", fontFamily: "var(--font-jakarta)" }}
            >
              Book Now
            </a>
            <div className="flex items-center gap-3">
              <a
                href={site.social.instagram}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 hover:border-[rgba(255,255,255,0.2)]"
                style={{
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#9a9390",
                }}
                aria-label="Instagram"
              >
                <InstagramLogo size={16} />
              </a>
              <a
                href={site.social.facebook}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 hover:border-[rgba(255,255,255,0.2)]"
                style={{
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#9a9390",
                }}
                aria-label="Facebook"
              >
                <FacebookLogo size={16} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: decorative map block */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <div
            className="relative rounded-[1.25rem] overflow-hidden w-full"
            style={{
              aspectRatio: "4/3",
              background: "#141414",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80&fit=crop"
              alt="Shop location area"
              className="w-full h-full object-cover"
              style={{ filter: "brightness(0.4) grayscale(0.6) contrast(1.1)" }}
            />
            {/* Location pin overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="flex flex-col items-center gap-3 px-6 py-4 rounded-2xl"
                style={{
                  background: "rgba(10,10,10,0.88)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(16px)",
                }}
              >
                <MapPin size={24} style={{ color: "#b8955a" }} weight="fill" />
                <p
                  className="text-xs text-center"
                  style={{
                    fontFamily: "var(--font-jakarta)",
                    color: "#f0ede6",
                    maxWidth: "180px",
                    lineHeight: 1.5,
                  }}
                >
                  {site.address}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
