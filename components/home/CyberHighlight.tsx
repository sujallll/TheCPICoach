"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield, FileSearch, AlertTriangle, CheckCircle,
  Lock, Eye, ArrowRight, Network, Server, UserCheck,
} from "lucide-react";

const services = [
  { icon: Shield,        label: "GRC Consulting",          desc: "Integrated governance, risk and compliance frameworks aligned to business goals." },
  { icon: FileSearch,    label: "ISO 27001 Advisory",       desc: "End-to-end ISMS implementation, gap assessment and certification support." },
  { icon: AlertTriangle, label: "Risk Assessments",         desc: "Identify, evaluate and mitigate technical and operational security risks." },
  { icon: CheckCircle,   label: "Compliance Programs",      desc: "Regulatory compliance for DPDP 2023, SOC 2, HIPAA and sector mandates." },
  { icon: UserCheck,     label: "Phishing & Human Risk",    desc: "Interactive phishing simulations, executive briefings and security awareness workshops." },
  { icon: Lock,          label: "Internal Audits",          desc: "Independent, rigorous information security audits and remediation roadmaps." },
  { icon: Eye,           label: "Security Governance",      desc: "Board-level security oversight, policies, procedures and risk committee design." },
  { icon: Server,        label: "Third Party Risk",         desc: "Comprehensive vendor and supplier cybersecurity due diligence programs." },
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
    <section id="cyber-usp" className="section-py relative overflow-hidden" style={{ background: "#0A0A0A" }}>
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
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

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
                <span className="label-text text-[#FF1A1A]">Core Specialisation · Main USP</span>
              </div>

              <h2
                className="text-white font-bold tracking-tight mb-5"
                style={{
                  fontFamily: "var(--font-serif), 'Times New Roman', Times, serif",
                  fontSize: "clamp(2rem, 4.2vw, 3.6rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.015em",
                }}
              >
                Cybersecurity is
                <br />
                <span style={{ color: "#FF1A1A" }}>Business Resilience.</span>
              </h2>

              <p
                className="mb-8"
                style={{
                  fontFamily: "var(--font-serif), 'Times New Roman', Times, serif",
                  fontSize: 18,
                  lineHeight: 1.75,
                  color: "rgba(255,255,255,0.65)",
                  maxWidth: 520,
                }}
              >
                In today&apos;s threat landscape, security is not an IT problem — it is a
                board-level business imperative. We help organisations build resilient
                security postures that protect operations, satisfy regulators and enable sustainable growth.
              </p>
            </motion.div>

            {/* Services grid (8 core capabilities) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(220px, 100%), 1fr))",
                gap: 10,
                marginBottom: 32,
              }}
            >
              {services.map((svc) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={svc.label}
                    variants={{
                      hidden:  { opacity: 0, x: -10 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
                    }}
                    style={{
                      display: "flex", alignItems: "flex-start", gap: 12,
                      padding: "13px 15px",
                      borderRadius: 12,
                      border: "1px solid rgba(255,255,255,0.08)",
                      background: "rgba(255,255,255,0.02)",
                      transition: "all 0.18s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "rgba(255,26,26,0.35)";
                      el.style.background = "rgba(255,26,26,0.06)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "rgba(255,255,255,0.08)";
                      el.style.background = "rgba(255,255,255,0.02)";
                    }}
                  >
                    <div style={{
                      width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                      background: "rgba(255,26,26,0.12)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#FF1A1A",
                    }}>
                      <Icon size={15} />
                    </div>
                    <div>
                      <div style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: "#fff",
                        fontFamily: "var(--font-serif), 'Times New Roman', Times, serif",
                      }}>
                        {svc.label}
                      </div>
                      <div style={{
                        fontSize: 12,
                        color: "rgba(255,255,255,0.45)",
                        marginTop: 2,
                        lineHeight: 1.45,
                        fontFamily: "var(--font-serif), 'Times New Roman', Times, serif",
                      }}>
                        {svc.desc}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/cybersecurity"
                className="inline-flex items-center gap-2 font-semibold group"
                style={{
                  padding: "13px 26px",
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
                View Cybersecurity &amp; GRC Page
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-semibold"
                style={{
                  padding: "12px 22px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "#fff",
                  fontSize: 14,
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.45)";
                  el.style.background = "rgba(255,255,255,0.05)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.2)";
                  el.style.background = "transparent";
                }}
              >
                Book Security Assessment
              </Link>
            </div>
          </div>

          {/* Right: Network SVG Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full" style={{ maxWidth: 460 }}>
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
                    stroke="#FF1A1A" strokeOpacity="0.18" strokeWidth="1"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.08 }}
                  />
                ))}
                {edges.slice(0, 5).map(([a, b], i) => (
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
                    width: 56, height: 56, borderRadius: 16,
                    background: "rgba(255,26,26,0.12)",
                    border: "1px solid rgba(255,26,26,0.35)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 0 44px rgba(255,26,26,0.25)",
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
