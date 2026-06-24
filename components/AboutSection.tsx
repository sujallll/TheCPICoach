"use client";

import { motion } from "framer-motion";
import { BookOpen, Award, Users, Target, Star, CheckCircle } from "lucide-react";

const credentials = [
  { icon: BookOpen,    label: "Published Author",             desc: "Author of books on quality, governance and excellence." },
  { icon: Award,       label: "Certified Corporate Director", desc: "Qualified independent director and board advisor." },
  { icon: Target,      label: "Business Excellence Expert",   desc: "30+ years driving organisational transformation." },
  { icon: Users,       label: "Strategic Advisor",            desc: "Trusted advisor to CEOs, boards and leadership teams." },
  { icon: Star,        label: "Transformation Coach",         desc: "Executive coaching for peak organisational performance." },
  { icon: CheckCircle, label: "Quality & GRC Authority",      desc: "ISO, Six Sigma, cybersecurity and risk management." },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-py bg-white relative">
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right,transparent,rgba(10,10,10,0.07),transparent)" }} />

      <div className="container-xl">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-14"
        >
          <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
          <span className="label-text text-[#FF1A1A]">The Founder</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* ── Left: Image placeholder + quote ── */}
          <div>
            {/* Professional image placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="founder-img"
              style={{
                width: "100%",
                borderRadius: 24,
                background: "linear-gradient(145deg, #0A0A0A 0%, #1a1a1a 100%)",
                position: "relative",
                overflow: "hidden",
                marginBottom: 32,
              }}
            >
              {/* Subtle grid on dark bg */}
              <div className="absolute inset-0 grid-bg-dark opacity-30" />

              {/* Centered content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div
                  style={{
                    width: 72, height: 72, borderRadius: 20,
                    background: "#FF1A1A",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 8px 32px rgba(255,26,26,0.4)",
                    marginBottom: 20,
                    position: "relative",
                  }}
                >
                  <span className="text-white font-black" style={{ fontSize: 28 }}>A</span>
                  <span
                    style={{
                      position: "absolute", inset: 6,
                      border: "1px solid rgba(255,255,255,0.3)",
                      borderRadius: 14, pointerEvents: "none",
                    }}
                  />
                </div>
                <div className="text-white font-bold text-center" style={{ fontSize: 18 }}>Arun Hariharan</div>
                <div className="text-center font-medium mt-1" style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
                  Founder, The CPi Coach
                </div>

                {/* Tags at bottom */}
                <div
                  className="absolute bottom-6 left-6 right-6 flex flex-wrap justify-center gap-2"
                >
                  {["Author","Director","Advisor","Coach"].map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "5px 12px", borderRadius: 999,
                        border: "1px solid rgba(255,255,255,0.12)",
                        color: "rgba(255,255,255,0.45)",
                        fontSize: 11, fontWeight: 600,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Red glow accent */}
              <div
                className="absolute -bottom-16 -right-16 rounded-full pointer-events-none"
                style={{
                  width: 200, height: 200,
                  background: "radial-gradient(circle, rgba(255,26,26,0.18) 0%, transparent 70%)",
                }}
              />
            </motion.div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                padding: "28px 32px",
                borderRadius: 20,
                border: "1px solid rgba(10,10,10,0.07)",
                background: "#F7F7F7",
                position: "relative",
              }}
            >
              <div
                className="absolute -top-3 left-6"
                style={{ fontSize: 56, fontWeight: 900, color: "rgba(255,26,26,0.12)", lineHeight: 1 }}
              >
                &ldquo;
              </div>
              <blockquote
                className="font-bold text-[#0A0A0A] tracking-tight"
                style={{ fontSize: 20, lineHeight: 1.35, position: "relative" }}
              >
                Improvement is not an initiative.
                <br />
                <span style={{ color: "#FF1A1A" }}>It is a culture.</span>
              </blockquote>
              <div className="flex items-center gap-2 mt-4">
                <div style={{ width: 24, height: 2, background: "#FF1A1A", borderRadius: 1 }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(10,10,10,0.45)" }}>
                  Arun Hariharan, Founder
                </span>
              </div>
            </motion.div>
          </div>

          {/* ── Right: Bio + credentials ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <h2 className="section-heading text-[#0A0A0A] mb-2">
                Arun <span style={{ color: "#FF1A1A" }}>Hariharan.</span>
              </h2>
              <div
                className="font-semibold mb-6"
                style={{ fontSize: 17, color: "rgba(10,10,10,0.45)" }}
              >
                Founder · The CPi Coach
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
                <p className="body-text">
                  Arun Hariharan is a globally recognised authority in business excellence,
                  corporate governance, and information security. With over 30 years of
                  experience, he has guided more than 100 organisations across industries
                  to achieve transformational results.
                </p>
                <p className="body-text">
                  A published author, certified corporate director, and sought-after board
                  advisor, Arun brings rare depth — combining strategic vision with
                  hands-on implementation expertise across quality, governance,
                  cybersecurity and innovation.
                </p>
              </div>

              {/* Stats row */}
              <div
                className="grid grid-cols-3 gap-px rounded-2xl overflow-hidden mb-8"
                style={{ background: "rgba(10,10,10,0.06)" }}
              >
                {[
                  { value: "30+", label: "Years" },
                  { value: "100+", label: "Clients" },
                  { value: "3", label: "Books" },
                ].map((s) => (
                  <div key={s.value} style={{ background: "#fff", padding: "20px 16px", textAlign: "center" }}>
                    <div className="font-black text-[#0A0A0A]" style={{ fontSize: 26, lineHeight: 1 }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: "rgba(10,10,10,0.4)", fontWeight: 600, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Credentials */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {credentials.map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.07 }}
                    className="group"
                    style={{
                      display: "flex", alignItems: "center", gap: 14,
                      padding: "14px 18px",
                      borderRadius: 14,
                      border: "1px solid rgba(10,10,10,0.06)",
                      transition: "all 0.18s ease",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "rgba(255,26,26,0.2)";
                      el.style.background = "rgba(255,26,26,0.025)";
                      el.style.transform = "translateX(4px)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "rgba(10,10,10,0.06)";
                      el.style.background = "transparent";
                      el.style.transform = "translateX(0)";
                    }}
                  >
                    <div
                      style={{
                        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                        background: "rgba(10,10,10,0.05)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "rgba(10,10,10,0.5)",
                        transition: "all 0.18s",
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#0A0A0A", lineHeight: 1.3 }}>
                        {c.label}
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(10,10,10,0.4)", marginTop: 2 }}>
                        {c.desc}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mt-8">
              <a
                href="#contact"
                style={{
                  padding: "12px 24px", borderRadius: 999,
                  background: "#0A0A0A", color: "#fff",
                  fontSize: 14, fontWeight: 600, textDecoration: "none",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#0A0A0A"; }}
              >
                Work with Arun
              </a>
              <a
                href="#insights"
                style={{
                  padding: "12px 24px", borderRadius: 999,
                  border: "1.5px solid rgba(10,10,10,0.12)", color: "#0A0A0A",
                  fontSize: 14, fontWeight: 600, textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(10,10,10,0.35)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(10,10,10,0.12)";
                }}
              >
                Read His Insights
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
