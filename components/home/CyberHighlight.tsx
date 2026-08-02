"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, FileSearch, AlertTriangle, CheckCircle, Lock, Eye, ArrowRight } from "lucide-react";

const services = [
  { icon: Shield,        label: "ISO 27001",       desc: "End-to-end advisory and certification." },
  { icon: FileSearch,    label: "SOC 2",           desc: "Type I & II readiness and attestation." },
  { icon: AlertTriangle, label: "Risk Management", desc: "Enterprise risk frameworks and programs." },
  { icon: CheckCircle,   label: "Compliance",      desc: "Regulatory compliance and audit readiness." },
  { icon: Lock,          label: "Internal Audits", desc: "Independent information security audits." },
  { icon: Eye,           label: "GRC",             desc: "Integrated governance, risk & compliance." },
];

const nodes = [
  { cx: 180, cy: 140, r: 7,  delay: 0   },
  { cx: 340, cy: 90,  r: 5,  delay: 0.3 },
  { cx: 480, cy: 170, r: 9,  delay: 0.7 },
  { cx: 400, cy: 280, r: 6,  delay: 0.2 },
  { cx: 240, cy: 290, r: 8,  delay: 0.5 },
  { cx: 560, cy: 300, r: 5,  delay: 0.9 },
  { cx: 100, cy: 255, r: 7,  delay: 1.1 },
  { cx: 440, cy: 380, r: 5,  delay: 0.8 },
];
const edges = [[0,1],[1,2],[2,3],[3,4],[4,0],[1,3],[2,5],[3,7],[4,6],[0,6]];

export default function CyberHighlight() {
  return (
    <section className="section-py relative overflow-hidden" style={{ background: "#0A0A0A" }}>
      <div className="absolute inset-0 grid-bg-dark opacity-40 pointer-events-none" />

      <motion.div
        animate={{ opacity: [0.12, 0.24, 0.12] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: "55%", height: "70%",
          background: "radial-gradient(ellipse at 85% 15%, rgba(255,26,26,0.22) 0%, transparent 65%)",
        }}
      />

      <div className="container-xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">

          {/* Left: Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
                <span className="label-text text-[#FF1A1A]">Cybersecurity & GRC</span>
              </div>

              <h2
                className="text-white font-black tracking-tight mb-5"
                style={{ fontSize: "clamp(1.875rem, 4vw, 3.5rem)", lineHeight: 1.05, letterSpacing: "-0.025em" }}
              >
                Cybersecurity is
                <br />
                <span style={{ color: "#FF1A1A" }}>Business Resilience.</span>
              </h2>

              <p className="mb-10" style={{ fontSize: 17, lineHeight: 1.75, color: "rgba(255,255,255,0.42)", maxWidth: 480 }}>
                In today&apos;s threat landscape, security is a board-level business
                imperative. We help organisations build resilient security postures
                that protect operations and enable growth.
              </p>
            </motion.div>

            {/* Services grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10, marginBottom: 36 }}
            >
              {services.map((svc) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={svc.label}
                    variants={{
                      hidden:  { opacity: 0, x: -12 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
                    }}
                    style={{
                      display: "flex", alignItems: "flex-start", gap: 12,
                      padding: "14px 16px",
                      borderRadius: 12,
                      border: "1px solid rgba(255,255,255,0.06)",
                      transition: "all 0.18s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "rgba(255,26,26,0.28)";
                      el.style.background = "rgba(255,26,26,0.04)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "rgba(255,255,255,0.06)";
                      el.style.background = "transparent";
                    }}
                  >
                    <div style={{
                      width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                      background: "rgba(255,26,26,0.1)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#FF1A1A",
                    }}>
                      <Icon size={14} />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{svc.label}</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>{svc.desc}</div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-semibold group"
              style={{
                padding: "12px 24px",
                borderRadius: 999,
                background: "#FF1A1A",
                color: "#fff",
                fontSize: 14,
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(255,26,26,0.35)",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e01515"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
            >
              Explore Cybersecurity
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Right: Network SVG */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full" style={{ maxWidth: 440 }}>
              {[1, 0.6, 0.3].map((op, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [op * 0.4, op * 0.8, op * 0.4] }}
                  transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8 }}
                  className="absolute inset-0 rounded-full"
                  style={{ border: `1px solid rgba(255,26,26,${op * 0.18})`, margin: `${i * 24}px` }}
                />
              ))}
              <svg viewBox="0 0 660 480" className="w-full" style={{ overflow: "visible" }}>
                {edges.map(([a, b], i) => (
                  <motion.line key={i}
                    x1={nodes[a].cx} y1={nodes[a].cy} x2={nodes[b].cx} y2={nodes[b].cy}
                    stroke="#FF1A1A" strokeOpacity="0.15" strokeWidth="1"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.08 }}
                  />
                ))}
                {edges.slice(0, 4).map(([a, b], i) => (
                  <motion.circle key={`p${i}`} r="2.5" fill="#FF1A1A"
                    animate={{ cx: [nodes[a].cx, nodes[b].cx, nodes[a].cx], cy: [nodes[a].cy, nodes[b].cy, nodes[a].cy], opacity: [0, 0.9, 0] }}
                    transition={{ duration: 3 + i * 0.6, repeat: Infinity, delay: i * 0.9 }}
                  />
                ))}
                {nodes.map((n, i) => (
                  <g key={i}>
                    <motion.circle cx={n.cx} cy={n.cy} r={n.r + 10} fill="none" stroke="#FF1A1A" strokeOpacity="0.2"
                      animate={{ r: [n.r + 8, n.r + 18], opacity: [0.5, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, delay: n.delay }}
                    />
                    <circle cx={n.cx} cy={n.cy} r={n.r + 5} fill="#0A0A0A" stroke="#FF1A1A" strokeOpacity="0.15" strokeWidth="1" />
                    <motion.circle cx={n.cx} cy={n.cy} r={n.r} fill="#FF1A1A"
                      animate={{ opacity: [0.5, 1, 0.5], r: [n.r - 1, n.r + 1, n.r - 1] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: n.delay }}
                    />
                  </g>
                ))}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{
                    width: 52, height: 52, borderRadius: 14,
                    background: "rgba(255,26,26,0.1)",
                    border: "1px solid rgba(255,26,26,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 0 40px rgba(255,26,26,0.2)",
                  }}
                >
                  <Shield size={22} color="#FF1A1A" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
