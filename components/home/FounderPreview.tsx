"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Award, Users } from "lucide-react";

const creds = [
  { icon: BookOpen, label: "Published Author",      desc: "3 books on quality, governance and business excellence" },
  { icon: Award,    label: "Corporate Director",    desc: "Certified independent director & strategic board advisor" },
  { icon: Users,    label: "30+ Years Experience",  desc: "100+ organisations transformed worldwide" },
];

export default function FounderPreview() {
  return (
    <section className="section-py bg-white relative">
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right,transparent,rgba(10,10,10,0.07),transparent)" }} />

      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left: portrait / emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="founder-img relative overflow-hidden rounded-3xl"
            style={{ background: "linear-gradient(145deg, #0A0A0A 0%, #1a1a1a 100%)" }}
          >
            <div className="absolute inset-0 grid-bg-dark opacity-25" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div style={{
                width: 68, height: 68, borderRadius: 18, background: "#FF1A1A",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 8px 32px rgba(255,26,26,0.4)", position: "relative",
              }}>
                <span className="text-white font-bold" style={{ fontSize: 28, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>A</span>
              </div>
              <div className="text-center">
                <div
                  className="text-white font-bold"
                  style={{ fontSize: 20, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
                >
                  Arun Hariharan
                </div>
                <div className="text-white/45 font-medium mt-1" style={{ fontSize: 13 }}>
                  Founder, The CPi Coach
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-2 px-8">
                {["Author", "Corporate Director", "Board Advisor", "Executive Coach"].map((t) => (
                  <span key={t} style={{
                    padding: "4px 12px", borderRadius: 999, fontSize: 11, fontWeight: 600,
                    border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.55)",
                  }}>{t}</span>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-12 -right-12 rounded-full pointer-events-none"
              style={{ width: 180, height: 180, background: "radial-gradient(circle, rgba(255,26,26,0.16) 0%, transparent 70%)" }} />
          </motion.div>

          {/* Right: bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">The Founder</span>
            </div>

            <h2 className="section-heading text-[#0A0A0A] mb-2">
              Arun <span style={{ color: "#FF1A1A" }}>Hariharan.</span>
            </h2>
            <div className="font-semibold mb-6" style={{ fontSize: 16, color: "rgba(10,10,10,0.45)" }}>
              Founder · The CPi Coach
            </div>

            <p className="body-text mb-8" style={{ maxWidth: 500 }}>
              Globally recognised authority in business excellence, corporate governance
              and cybersecurity. For over 30 years, Arun has guided more than 100
              organisations to achieve transformational results through rigorous, human-centred
              leadership and strategic governance.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
              {creds.map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      display: "flex", alignItems: "center", gap: 14,
                      padding: "14px 18px",
                      borderRadius: 14,
                      border: "1px solid rgba(10,10,10,0.07)",
                      transition: "all 0.18s",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "rgba(255,26,26,0.22)";
                      el.style.background = "rgba(255,26,26,0.02)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "rgba(10,10,10,0.07)";
                      el.style.background = "transparent";
                    }}
                  >
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                      background: "rgba(10,10,10,0.05)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "rgba(10,10,10,0.5)",
                    }}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <div style={{
                        fontSize: 15, fontWeight: 700, color: "#0A0A0A",
                        fontFamily: "var(--font-serif), 'Times New Roman', serif",
                      }}>{c.label}</div>
                      <div style={{ fontSize: 13, color: "rgba(10,10,10,0.5)", marginTop: 2 }}>{c.desc}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <blockquote
              style={{
                padding: "20px 24px",
                borderRadius: 16,
                background: "#F7F7F7",
                borderLeft: "3px solid #FF1A1A",
                marginBottom: 28,
              }}
            >
              <p className="font-bold text-[#0A0A0A]" style={{
                fontSize: 19, lineHeight: 1.45, fontStyle: "italic",
                fontFamily: "var(--font-serif), 'Times New Roman', serif",
              }}>
                &ldquo;Improvement is not an initiative.{" "}
                <span style={{ color: "#FF1A1A" }}>It is a culture.&rdquo;</span>
              </p>
            </blockquote>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-semibold group"
              style={{
                padding: "13px 26px", borderRadius: 999,
                background: "#0A0A0A", color: "#fff",
                fontSize: 14, textDecoration: "none",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#0A0A0A"; }}
            >
              Read Full Founder Profile &amp; Career Journey
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
