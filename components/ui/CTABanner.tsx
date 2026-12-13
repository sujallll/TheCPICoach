"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

interface CTABannerProps {
  heading?: string;
  sub?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTABanner({
  heading = "Ready to Transform Your Organisation?",
  sub = "Whether you're looking to strengthen cybersecurity, build robust corporate governance, or drive permanent continuous improvement — let's start with a conversation.",
  primaryLabel = "Schedule Consultation",
  primaryHref = "/contact",
  secondaryLabel = "Explore Services",
  secondaryHref = "/services",
}: CTABannerProps) {
  return (
    <section className="section-py relative overflow-hidden" style={{ background: "#0A0A0A" }}>
      <div className="absolute inset-0 grid-bg-dark opacity-30 pointer-events-none" />

      <motion.div
        animate={{ opacity: [0.18, 0.38, 0.18], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 65%, rgba(255,26,26,0.26) 0%, transparent 70%)",
        }}
      />

      <div className="container-xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
            <span className="label-text text-[#FF1A1A]">Executive Advisory</span>
            <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
          </div>

          <h2
            className="font-bold text-white tracking-tight mb-5"
            style={{
              fontFamily: "var(--font-serif), 'Times New Roman', serif",
              fontSize: "clamp(1.875rem, 4vw, 3.1rem)",
              lineHeight: 1.12,
              letterSpacing: "-0.015em",
            }}
          >
            {heading}
          </h2>

          <p
            className="text-white/60 mb-10"
            style={{
              fontSize: 18,
              lineHeight: 1.75,
              maxWidth: 540,
              margin: "0 auto 40px",
              fontFamily: "var(--font-serif), 'Times New Roman', serif",
            }}
          >
            {sub}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-2.5 font-semibold"
              style={{
                padding: "14px 30px", borderRadius: 999,
                background: "#FF1A1A", color: "#fff", fontSize: 15,
                textDecoration: "none",
                boxShadow: "0 8px 32px rgba(255,26,26,0.4)",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e01515"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
            >
              <Calendar size={17} />
              {primaryLabel}
              <ArrowRight size={15} />
            </Link>

            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 font-semibold"
              style={{
                padding: "14px 28px", borderRadius: 999,
                border: "1.5px solid rgba(255,255,255,0.2)", color: "#fff",
                fontSize: 15, textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(255,255,255,0.45)";
                el.style.background = "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(255,255,255,0.2)";
                el.style.background = "transparent";
              }}
            >
              {secondaryLabel}
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 pt-8"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            {["30+ Years Experience", "100+ Organisations Guided", "Confidential Board Advisory", "Bespoke Engagements"].map((t) => (
              <div key={t} className="flex items-center gap-2"
                style={{ fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,0.4)" }}>
                <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#FF1A1A", flexShrink: 0 }} />
                {t}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
