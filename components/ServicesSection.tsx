"use client";

import { motion } from "framer-motion";
import {
  TrendingUp, Award, BarChart3, ClipboardCheck, Lightbulb,
  Users, Shield, FileCheck, Globe, Target, Cpu, BookOpen,
} from "lucide-react";

const pillars = [
  {
    no: "01",
    category: "Business Excellence",
    description: "Drive continuous improvement across operations, quality and performance.",
    accent: "#FF1A1A",
    services: [
      { icon: TrendingUp,    name: "Continuous Permanent Improvement", desc: "Build a culture of ongoing improvement in every process." },
      { icon: Award,         name: "Lean Six Sigma",                    desc: "Eliminate waste and reduce variation systematically." },
      { icon: BookOpen,      name: "Quality Leadership",                desc: "Develop quality-first thinking at every leadership level." },
      { icon: ClipboardCheck,name: "ISO Consulting & Audits",           desc: "ISO 9001, 14001 advisory and audit support." },
      { icon: BarChart3,     name: "Balanced Scorecard",                desc: "Translate strategy into performance metrics." },
      { icon: Target,        name: "Performance Management",            desc: "KPI frameworks aligned to organisational goals." },
      { icon: Lightbulb,     name: "Innovation Strategy",               desc: "Build systematic innovation capabilities." },
      { icon: Cpu,           name: "Knowledge Management",              desc: "Capture organisational knowledge for advantage." },
    ],
  },
  {
    no: "02",
    category: "Corporate Governance",
    description: "Strengthen governance structures, board effectiveness and strategic direction.",
    accent: "#0A0A0A",
    services: [
      { icon: Users,         name: "Board Advisory",                    desc: "Independent strategic guidance to boards." },
      { icon: Award,         name: "Independent Directorship",          desc: "Experienced independent director for boards." },
      { icon: Globe,         name: "Governance Consulting",             desc: "Design robust governance frameworks." },
      { icon: Target,        name: "Executive Coaching",                desc: "One-on-one coaching for C-suite leaders." },
    ],
  },
  {
    no: "03",
    category: "Cybersecurity & GRC",
    description: "Protect your organisation with resilient security, compliance and risk frameworks.",
    accent: "#FF1A1A",
    services: [
      { icon: Shield,        name: "Cybersecurity Audits",              desc: "Comprehensive security posture assessment." },
      { icon: FileCheck,     name: "ISO 27001 Advisory",                desc: "End-to-end implementation and certification." },
      { icon: ClipboardCheck,name: "Risk Management",                   desc: "Enterprise risk frameworks and programs." },
      { icon: Globe,         name: "Compliance & GRC",                  desc: "Governance, risk and compliance programs." },
      { icon: Shield,        name: "SOC 2 Readiness",                   desc: "Prepare for SOC 2 Type I and II attestation." },
      { icon: Users,         name: "Third Party Risk",                  desc: "Vendor and supplier risk assessment." },
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-py bg-white relative">
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right,transparent,rgba(10,10,10,0.07),transparent)" }} />

      <div className="container-xl">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
            <span className="label-text text-[#FF1A1A]">What We Do</span>
          </div>
          <h2 className="section-heading text-[#0A0A0A] mb-4">
            Services Built for <span style={{ color: "#FF1A1A" }}>Excellence.</span>
          </h2>
          <p className="body-text" style={{ maxWidth: 560 }}>
            Three transformation pillars — Business Excellence, Corporate Governance,
            and Cybersecurity & GRC.
          </p>
        </motion.div>

        {/* Pillars */}
        <div style={{ display: "flex", flexDirection: "column", gap: "80px" }}>
          {pillars.map((pillar) => (
            <div key={pillar.category}>

              {/* Pillar header */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="flex flex-wrap items-end justify-between gap-6 mb-8 pb-6"
                style={{ borderBottom: "1px solid rgba(10,10,10,0.07)" }}
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span
                      style={{
                        width: 8, height: 8, borderRadius: "50%",
                        background: pillar.accent, flexShrink: 0,
                        display: "inline-block",
                      }}
                    />
                    <span className="label-text text-[#0A0A0A]/35">{pillar.no}</span>
                  </div>
                  <h3 className="font-black text-[#0A0A0A] tracking-tight" style={{ fontSize: "clamp(1.25rem, 4vw, 1.75rem)" }}>
                    {pillar.category}
                  </h3>
                </div>
                <p className="body-text" style={{ maxWidth: 360, fontSize: 15 }}>
                  {pillar.description}
                </p>
              </motion.div>

              {/* Service cards — 4 col desktop, 2 tablet, 1 mobile, 32px gap */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(min(220px, 100%), 1fr))",
                  gap: "20px",
                }}
              >
                {pillar.services.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <motion.div
                      key={svc.name}
                      variants={{
                        hidden:   { opacity: 0, y: 20 },
                        visible:  { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22,1,0.36,1] } },
                      }}
                      className="group card-hover"
                      style={{
                        padding: "24px",
                        background: "#fff",
                        borderRadius: "16px",
                        border: "1px solid rgba(10,10,10,0.07)",
                        cursor: "default",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      {/* Red top bar on hover */}
                      <div
                        className="absolute top-0 left-0 right-0 group-hover:opacity-100 opacity-0 transition-opacity duration-200"
                        style={{ height: 2, background: pillar.accent, borderRadius: "16px 16px 0 0" }}
                      />

                      {/* Icon */}
                      <div
                        className="mb-4"
                        style={{
                          width: 40, height: 40, borderRadius: 12,
                          background: `${pillar.accent}10`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          color: pillar.accent,
                          transition: "background 0.2s",
                        }}
                      >
                        <Icon size={18} />
                      </div>

                      {/* Text */}
                      <div className="card-title text-[#0A0A0A] mb-1.5">{svc.name}</div>
                      <div className="card-body">{svc.desc}</div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
