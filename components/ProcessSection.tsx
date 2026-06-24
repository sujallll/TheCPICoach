"use client";

import { motion } from "framer-motion";
import { Search, Lightbulb, Rocket, TrendingUp, Shield, BarChart3 } from "lucide-react";

const steps = [
  { no: "01", title: "Assess",     icon: Search,    color: "#FF1A1A", desc: "Conduct a thorough diagnostic of your organisation's current state — processes, culture, governance, risks and performance gaps." },
  { no: "02", title: "Strategize", icon: Lightbulb, color: "#0A0A0A", desc: "Co-create a transformation roadmap aligned to your vision, goals and constraints. Prioritise initiatives for maximum impact." },
  { no: "03", title: "Implement",  icon: Rocket,    color: "#FF1A1A", desc: "Execute with precision — deploying proven methodologies, tools and change management practices to drive adoption." },
  { no: "04", title: "Improve",    icon: TrendingUp,color: "#0A0A0A", desc: "Use data-driven feedback loops to continuously refine, optimise and elevate performance across all dimensions." },
  { no: "05", title: "Govern",     icon: Shield,    color: "#FF1A1A", desc: "Embed governance mechanisms that ensure accountability, transparency and sustainable control over outcomes." },
  { no: "06", title: "Scale",      icon: BarChart3, color: "#0A0A0A", desc: "Amplify what works — scaling best practices, capabilities and excellence across the entire organisation." },
];

export default function ProcessSection() {
  return (
    <section className="section-py relative" style={{ background: "#F7F7F7" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right,transparent,rgba(10,10,10,0.07),transparent)" }} />

      <div className="container-xl">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-12 lg:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
            <span className="label-text text-[#FF1A1A]">How We Work</span>
            <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
          </div>
          <h2 className="section-heading text-[#0A0A0A] mb-4">
            The CPi <span style={{ color: "#FF1A1A" }}>Method.</span>
          </h2>
          <p className="body-text mx-auto" style={{ maxWidth: 520 }}>
            A six-stage transformation framework that turns strategy into sustainable competitive advantage.
          </p>
        </motion.div>

        {/* ── Mobile: stacked cards with left accent bar ── */}
        <div className="flex flex-col gap-3 lg:hidden">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.no}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  border: "1px solid rgba(10,10,10,0.07)",
                  borderLeft: `3px solid ${step.color}`,
                  padding: "18px 20px",
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                }}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                  background: `${step.color}10`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: step.color,
                }}>
                  <Icon size={18} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="flex items-center gap-2 mb-1">
                    <span style={{ fontSize: 10, fontWeight: 700, color: `${step.color}80`, letterSpacing: "0.1em" }}>
                      {step.no}
                    </span>
                    <h3 className="font-black text-[#0A0A0A] tracking-tight" style={{ fontSize: 16 }}>
                      {step.title}
                    </h3>
                  </div>
                  <p style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(10,10,10,0.45)" }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Desktop: alternating timeline ── */}
        <div className="relative hidden lg:block" style={{ maxWidth: 900, margin: "0 auto" }}>

          <div className="absolute top-0 bottom-0"
            style={{ left: "50%", transform: "translateX(-50%)", width: 1, background: "rgba(10,10,10,0.07)" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.no}
                  initial={{ opacity: 0, x: isLeft ? -32 : 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                  className="flex items-center"
                  style={{ justifyContent: isLeft ? "flex-start" : "flex-end" }}
                >
                  <div
                    className="group timeline-card"
                    style={{
                      background: "#fff",
                      borderRadius: 20,
                      border: "1px solid rgba(10,10,10,0.07)",
                      padding: "28px 32px",
                      position: "relative",
                      transition: "all 0.22s ease",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.08)";
                      el.style.borderColor = `${step.color}30`;
                      el.style.transform = "translateY(-3px)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.boxShadow = "none";
                      el.style.borderColor = "rgba(10,10,10,0.07)";
                      el.style.transform = "translateY(0)";
                    }}
                  >
                    <div className="flex items-start justify-between mb-5">
                      <span className="font-black"
                        style={{ fontSize: 40, lineHeight: 1, color: `${step.color}20`, letterSpacing: "-0.04em" }}>
                        {step.no}
                      </span>
                      <div style={{
                        width: 44, height: 44, borderRadius: 12,
                        background: `${step.color}10`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: step.color, flexShrink: 0,
                      }}>
                        <Icon size={20} />
                      </div>
                    </div>
                    <h3 className="text-[#0A0A0A] font-black tracking-tight mb-2" style={{ fontSize: 22 }}>
                      {step.title}
                    </h3>
                    <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(10,10,10,0.45)" }}>
                      {step.desc}
                    </p>
                    <div
                      className="absolute bottom-0 left-0 right-0 rounded-b-[20px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                      style={{ height: 2, background: step.color }}
                    />
                    <div className="absolute top-1/2 -translate-y-1/2"
                      style={{
                        [isLeft ? "right" : "left"]: "-44px",
                        width: 12, height: 12, borderRadius: "50%",
                        background: step.color, border: "3px solid #F7F7F7",
                        boxShadow: `0 0 0 2px ${step.color}40`,
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
