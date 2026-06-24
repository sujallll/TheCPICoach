"use client";

import { motion } from "framer-motion";
import { Shield, Lock, FileSearch, AlertTriangle, CheckCircle, Network, Eye, Server } from "lucide-react";

const services = [
  { icon: Shield,        label: "GRC Consulting",          desc: "Integrated governance, risk and compliance frameworks." },
  { icon: FileSearch,    label: "ISO 27001",                desc: "Certification advisory and implementation support." },
  { icon: AlertTriangle, label: "Risk Assessments",         desc: "Identify, evaluate and mitigate security risks." },
  { icon: CheckCircle,   label: "Compliance Programs",      desc: "Regulatory compliance and audit readiness." },
  { icon: Lock,          label: "Internal Audits",          desc: "Independent information security audits." },
  { icon: Eye,           label: "Security Governance",      desc: "Policies, procedures and oversight frameworks." },
  { icon: Network,       label: "Maturity Assessments",     desc: "Cybersecurity maturity benchmarking." },
  { icon: Server,        label: "Third Party Risk",         desc: "Vendor and supplier security risk programs." },
];

const nodes = [
  { cx: 220, cy: 160, r: 8,  delay: 0   },
  { cx: 400, cy: 100, r: 6,  delay: 0.3 },
  { cx: 560, cy: 190, r: 10, delay: 0.7 },
  { cx: 460, cy: 300, r: 7,  delay: 0.2 },
  { cx: 280, cy: 320, r: 9,  delay: 0.5 },
  { cx: 640, cy: 320, r: 5,  delay: 0.9 },
  { cx: 120, cy: 280, r: 7,  delay: 1.1 },
  { cx: 500, cy: 420, r: 6,  delay: 0.8 },
];

const edges = [[0,1],[1,2],[2,3],[3,4],[4,0],[1,3],[2,5],[3,7],[4,6],[0,6]];

export default function CybersecuritySection() {
  return (
    <section id="expertise" className="section-py relative overflow-hidden" style={{ background: "#0A0A0A" }}>
      <div className="absolute inset-0 grid-bg-dark opacity-40 pointer-events-none" />

      {/* Glow */}
      <motion.div
        animate={{ opacity: [0.12, 0.24, 0.12] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: "50%", height: "60%",
          background: "radial-gradient(ellipse at 85% 15%, rgba(255,26,26,0.22) 0%, transparent 65%)",
        }}
      />

      <div className="container-xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Left: Content ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
                <span className="label-text text-[#FF1A1A]">Cybersecurity</span>
              </div>

              <h2
                className="text-white font-black tracking-tight mb-5"
                style={{ fontSize: "clamp(2rem,3.5vw,3.5rem)", lineHeight: 1.05, letterSpacing: "-0.025em" }}
              >
                Cybersecurity is
                <br />
                <span style={{ color: "#FF1A1A" }}>Business Resilience.</span>
              </h2>

              <p className="mb-10" style={{ fontSize: 17, lineHeight: 1.75, color: "rgba(255,255,255,0.45)", maxWidth: 520 }}>
                In today&apos;s threat landscape, security is not an IT problem — it is a
                board-level business imperative. We help organisations build resilient
                security postures that protect and enable growth.
              </p>
            </motion.div>

            {/* Service grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "10px" }}
            >
              {services.map((svc) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={svc.label}
                    variants={{
                      hidden:  { opacity: 0, x: -12 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.45 } },
                    }}
                    className="group"
                    style={{
                      display: "flex", alignItems: "flex-start", gap: 12,
                      padding: "14px 16px",
                      borderRadius: 12,
                      border: "1px solid rgba(255,255,255,0.06)",
                      transition: "all 0.18s ease",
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
                    <div
                      style={{
                        width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                        background: "rgba(255,26,26,0.1)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#FF1A1A",
                      }}
                    >
                      <Icon size={15} />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>
                        {svc.label}
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.32)", lineHeight: 1.5, marginTop: 2 }}>
                        {svc.desc}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* ── Right: Network visualization ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative" style={{ width: "100%", maxWidth: 460 }}>
              {/* Rings */}
              {[1, 0.6, 0.3].map((op, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [op * 0.4, op * 0.8, op * 0.4] }}
                  transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8 }}
                  className="absolute inset-0 rounded-full"
                  style={{ border: `1px solid rgba(255,26,26,${op * 0.2})`, margin: `${i * 24}px` }}
                />
              ))}

              {/* SVG */}
              <svg viewBox="0 0 760 540" className="w-full h-full" style={{ overflow: "visible" }}>
                {edges.map(([a, b], i) => (
                  <motion.line
                    key={i}
                    x1={nodes[a].cx} y1={nodes[a].cy}
                    x2={nodes[b].cx} y2={nodes[b].cy}
                    stroke="#FF1A1A" strokeOpacity="0.18" strokeWidth="1"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.08 }}
                  />
                ))}

                {/* Packets */}
                {edges.slice(0, 5).map(([a, b], i) => (
                  <motion.circle
                    key={`p${i}`}
                    r="2.5" fill="#FF1A1A"
                    animate={{
                      cx: [nodes[a].cx, nodes[b].cx, nodes[a].cx],
                      cy: [nodes[a].cy, nodes[b].cy, nodes[a].cy],
                      opacity: [0, 0.9, 0],
                    }}
                    transition={{ duration: 3 + i * 0.6, repeat: Infinity, delay: i * 0.9, ease: "easeInOut" }}
                  />
                ))}

                {/* Nodes */}
                {nodes.map((n, i) => (
                  <g key={i}>
                    <motion.circle
                      cx={n.cx} cy={n.cy} r={n.r + 10}
                      fill="none" stroke="#FF1A1A" strokeOpacity="0.25"
                      animate={{ r: [n.r + 8, n.r + 18], opacity: [0.5, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, delay: n.delay }}
                    />
                    <circle cx={n.cx} cy={n.cy} r={n.r + 5}
                      fill="#0A0A0A" stroke="#FF1A1A" strokeOpacity="0.18" strokeWidth="1" />
                    <motion.circle
                      cx={n.cx} cy={n.cy} r={n.r}
                      fill="#FF1A1A"
                      animate={{ opacity: [0.5, 1, 0.5], r: [n.r - 1, n.r + 1, n.r - 1] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: n.delay }}
                    />
                  </g>
                ))}
              </svg>

              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{
                    width: 56, height: 56, borderRadius: 16,
                    background: "rgba(255,26,26,0.1)",
                    border: "1px solid rgba(255,26,26,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 0 40px rgba(255,26,26,0.2)",
                  }}
                >
                  <Shield size={24} color="#FF1A1A" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
