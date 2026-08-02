"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Award, Users } from "lucide-react";

const creds = [
  { icon: BookOpen, label: "Published Author",      desc: "3 books on quality, governance and excellence" },
  { icon: Award,    label: "Corporate Director",    desc: "Certified independent director & board advisor" },
  { icon: Users,    label: "30+ Years Experience",  desc: "100+ organisations transformed worldwide" },
];

export default function FounderPreview() {
  return (
    <section className="section-py bg-white relative">
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right,transparent,rgba(10,10,10,0.07),transparent)" }} />

      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left: portrait */}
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
                width: 64, height: 64, borderRadius: 18, background: "#FF1A1A",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 8px 32px rgba(255,26,26,0.4)", position: "relative",
              }}>
                <span className="text-white font-black" style={{ fontSize: 26 }}>A</span>
              </div>
              <div className="text-center">
                <div className="text-white font-bold" style={{ fontSize: 17 }}>Arun Hariharan</div>
                <div className="text-white/40 font-medium" style={{ fontSize: 12, marginTop: 4 }}>
                  Founder, The CPi Coach
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-2 px-8">
                {["Author","Director","Advisor","Coach"].map((t) => (
                  <span key={t} style={{
                    padding: "4px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600,
                    border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)",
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
            <div className="font-semibold mb-6" style={{ fontSize: 16, color: "rgba(10,10,10,0.4)" }}>
              Founder · The CPi Coach
            </div>

            <p className="body-text mb-8" style={{ maxWidth: 500 }}>
              Globally recognised authority in business excellence, corporate governance
              and information security. For over 30 years, Arun has guided more than 100
              organisations to achieve transformational results through rigorous, human-centred
              leadership.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 36 }}>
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
                      padding: "14px 16px",
                      borderRadius: 14,
                      border: "1px solid rgba(10,10,10,0.06)",
                      transition: "all 0.18s",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "rgba(255,26,26,0.18)";
                      el.style.background = "rgba(255,26,26,0.025)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "rgba(10,10,10,0.06)";
                      el.style.background = "transparent";
                    }}
                  >
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                      background: "rgba(10,10,10,0.05)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "rgba(10,10,10,0.45)",
                    }}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#0A0A0A" }}>{c.label}</div>
                      <div style={{ fontSize: 12, color: "rgba(10,10,10,0.4)", marginTop: 2 }}>{c.desc}</div>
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
              <p className="font-bold text-[#0A0A0A]" style={{ fontSize: 18, lineHeight: 1.4, fontStyle: "italic" }}>
                &ldquo;Improvement is not an initiative.{" "}
                <span style={{ color: "#FF1A1A" }}>It is a culture.&rdquo;</span>
              </p>
            </blockquote>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-semibold group"
              style={{
                padding: "12px 24px", borderRadius: 999,
                background: "#0A0A0A", color: "#fff",
                fontSize: 14, textDecoration: "none",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#0A0A0A"; }}
            >
              Meet Arun
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
