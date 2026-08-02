"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const pillars = [
  { name: "Business Excellence",  progress: 92, color: "#FF1A1A" },
  { name: "Corporate Governance", progress: 88, color: "#0A0A0A" },
  { name: "Cybersecurity & GRC",  progress: 95, color: "#FF1A1A" },
];

const metrics = [
  { value: "30+",   label: "Years Experience" },
  { value: "100+",  label: "Organizations" },
  { value: "Board", label: "Advisory" },
];

function HeroDashboard() {
  return (
    <div className="relative flex items-center justify-center lg:justify-end">
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-8 right-8 z-20 hidden lg:flex items-center gap-2 bg-[#0A0A0A] text-white rounded-xl shadow-xl"
        style={{ padding: "10px 16px", fontSize: 12, fontWeight: 700 }}
      >
        <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
        ISO 27001 Ready
      </motion.div>

      <motion.div
        animate={{ y: [5, -5, 5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-6 left-4 z-20 hidden lg:flex items-center gap-2 bg-[#FF1A1A] text-white rounded-xl shadow-xl"
        style={{ padding: "10px 16px", fontSize: 12, fontWeight: 700 }}
      >
        ✓ Board Advisory
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        className="w-full max-w-[420px] bg-white rounded-2xl relative"
        style={{
          border: "1px solid rgba(10,10,10,0.08)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)",
        }}
      >
        <div className="flex items-center gap-3"
          style={{ padding: "20px 24px 16px", borderBottom: "1px solid rgba(10,10,10,0.06)" }}>
          <div className="flex items-center justify-center flex-shrink-0"
            style={{ width: 36, height: 36, borderRadius: 10, background: "#FF1A1A", boxShadow: "0 4px 12px rgba(255,26,26,0.35)" }}>
            <span className="text-white font-black text-sm leading-none">C</span>
          </div>
          <div>
            <div className="font-bold text-[#0A0A0A]" style={{ fontSize: 13, lineHeight: 1 }}>The CPi Coach</div>
            <div className="text-[#0A0A0A]/40 font-medium mt-0.5" style={{ fontSize: 11 }}>Transformation Partner</div>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
            <span style={{ fontSize: 11, color: "#22c55e", fontWeight: 600 }}>Active</span>
          </div>
        </div>

        <div style={{ padding: "20px 24px" }}>
          <div className="label-text text-[#0A0A0A]/35 mb-4">Performance Overview</div>
          <div className="space-y-4">
            {pillars.map((p, i) => (
              <div key={p.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[#0A0A0A] font-semibold" style={{ fontSize: 13 }}>{p.name}</span>
                  <span className="text-[#0A0A0A]/40 font-medium" style={{ fontSize: 12 }}>{p.progress}%</span>
                </div>
                <div className="rounded-full overflow-hidden" style={{ height: 6, background: "rgba(10,10,10,0.06)" }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: p.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${p.progress}%` }}
                    transition={{ duration: 1.2, delay: 0.8 + i * 0.15, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3"
          style={{ borderTop: "1px solid rgba(10,10,10,0.06)", padding: "16px 24px" }}>
          {metrics.map((m, i) => (
            <div key={m.value} className="text-center"
              style={{ borderRight: i < metrics.length - 1 ? "1px solid rgba(10,10,10,0.06)" : "none" }}>
              <div className="font-black text-[#0A0A0A]" style={{ fontSize: 18 }}>{m.value}</div>
              <div className="text-[#0A0A0A]/38 font-medium mt-0.5" style={{ fontSize: 10 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function MobileDashCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      className="lg:hidden rounded-2xl bg-white overflow-hidden mb-8"
      style={{ border: "1px solid rgba(10,10,10,0.07)", boxShadow: "0 8px 32px rgba(0,0,0,0.06)" }}
    >
      <div className="flex items-center gap-2.5"
        style={{ padding: "14px 16px", borderBottom: "1px solid rgba(10,10,10,0.05)" }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0, background: "#FF1A1A",
          display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 3px 8px rgba(255,26,26,0.35)" }}>
          <span className="text-white text-xs font-black leading-none">C</span>
        </div>
        <span className="font-bold text-[#0A0A0A]" style={{ fontSize: 13 }}>The CPi Coach</span>
        <div className="ml-auto flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
          <span style={{ fontSize: 10, color: "#22c55e", fontWeight: 600 }}>Active</span>
        </div>
      </div>

      <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {pillars.map((p, i) => (
          <div key={p.name}>
            <div className="flex items-center justify-between mb-1">
              <span style={{ fontSize: 12, fontWeight: 600, color: "#0A0A0A" }}>{p.name}</span>
              <span style={{ fontSize: 11, color: "rgba(10,10,10,0.38)", fontWeight: 500 }}>{p.progress}%</span>
            </div>
            <div style={{ height: 5, borderRadius: 999, background: "rgba(10,10,10,0.06)", overflow: "hidden" }}>
              <motion.div
                style={{ height: "100%", borderRadius: 999, background: p.color }}
                initial={{ width: 0 }}
                animate={{ width: `${p.progress}%` }}
                transition={{ duration: 1.1, delay: 0.65 + i * 0.12, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3"
        style={{ borderTop: "1px solid rgba(10,10,10,0.05)", padding: "10px 16px" }}>
        {metrics.map((m, i) => (
          <div key={m.value} className="text-center"
            style={{ borderRight: i < 2 ? "1px solid rgba(10,10,10,0.05)" : "none" }}>
            <div className="font-black text-[#0A0A0A]" style={{ fontSize: 16 }}>{m.value}</div>
            <div style={{ fontSize: 9, color: "rgba(10,10,10,0.38)", fontWeight: 500, marginTop: 2 }}>{m.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="hero-section relative bg-white overflow-hidden lg:flex lg:flex-col lg:justify-center"
    >
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      <motion.div
        animate={{ opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: "55%", height: "70%",
          background: "radial-gradient(ellipse at 80% 20%, rgba(255,26,26,0.18) 0%, transparent 65%)",
        }}
      />

      <div className="container-xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center lg:py-20">

          {/* Left: Text */}
          <div className="w-full lg:max-w-[600px]">

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="inline-flex items-center gap-2.5 mb-6"
              style={{
                padding: "7px 14px", borderRadius: "999px",
                border: "1px solid rgba(255,26,26,0.2)",
                background: "rgba(255,26,26,0.04)",
              }}
            >
              <motion.span
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="flex-shrink-0"
                style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF1A1A" }}
              />
              <span className="label-text text-[#0A0A0A]/55">Continuous Permanent Improvement</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="hero-heading text-[#0A0A0A] mb-5"
            >
              Continuous
              <br />
              Improvement,
              <br />
              Governance &amp;
              <br />
              Cybersecurity
              <br />
              <span style={{ color: "#FF1A1A" }}>Transformation.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="body-text mb-7"
              style={{ maxWidth: 520 }}
            >
              Helping organizations achieve operational excellence, stronger governance,
              regulatory compliance, cybersecurity resilience and sustainable growth.
            </motion.p>

            {/* Mobile dashboard — shows between text and buttons */}
            <MobileDashCard />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.52 }}
              className="hero-cta-group flex flex-wrap gap-3 mb-10"
            >
              <a
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 font-semibold"
                style={{
                  padding: "13px 26px", borderRadius: "999px",
                  background: "#0A0A0A", color: "#fff", fontSize: 15,
                  textDecoration: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#0A0A0A"; }}
              >
                Book Consultation
                <ArrowRight size={16} />
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center font-semibold"
                style={{
                  padding: "13px 26px", borderRadius: "999px",
                  border: "1.5px solid rgba(10,10,10,0.15)", color: "#0A0A0A",
                  fontSize: 15, textDecoration: "none", transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(10,10,10,0.4)";
                  el.style.background = "rgba(10,10,10,0.03)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(10,10,10,0.15)";
                  el.style.background = "transparent";
                }}
              >
                Explore Services
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="flex flex-wrap items-center gap-5 pt-6"
              style={{ borderTop: "1px solid rgba(10,10,10,0.07)" }}
            >
              {[
                { value: "30+", label: "Years Experience" },
                { value: "100+", label: "Organizations Guided" },
                { value: "3", label: "Published Books" },
              ].map((m, i, arr) => (
                <div key={m.value} className="flex items-center gap-5">
                  <div>
                    <div className="font-black text-[#0A0A0A]" style={{ fontSize: 24, lineHeight: 1 }}>{m.value}</div>
                    <div className="text-[#0A0A0A]/40 font-medium mt-1" style={{ fontSize: 11 }}>{m.label}</div>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="hidden sm:block" style={{ width: 1, height: 28, background: "rgba(10,10,10,0.08)" }} />
                  )}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Dashboard — desktop only */}
          <div className="hidden lg:block">
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  );
}
