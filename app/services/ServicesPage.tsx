"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp, Award, BarChart3, ClipboardCheck, Lightbulb,
  Users, Shield, FileCheck, Globe, Target, Cpu, BookOpen,
  ArrowRight, ShieldAlert, FileSearch, ListChecks, FileText, ScrollText, UserCheck,
} from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";

// Flow: a) Cybersecurity & GRC, b) Corporate Governance, c) Business Excellence
const pillars = [
  {
    no: "01",
    id: "cybersecurity",
    category: "Cybersecurity & GRC",
    description: "Protect your organisation with resilient security postures, compliance programmes and integrated governance, risk and compliance frameworks.",
    accent: "#FF1A1A",
    services: [
      { icon: ShieldAlert,    name: "Cybersecurity Audits",       desc: "Comprehensive information security audits assessing your organisation's security posture end-to-end." },
      { icon: Shield,         name: "ISO 27001 Advisory",         desc: "End-to-end implementation, gap assessment and certification support for ISO 27001 ISMS." },
      { icon: FileText,       name: "ISO 27701 Privacy",          desc: "Privacy information management implementation and certification aligned to ISO 27701." },
      { icon: ScrollText,     name: "DPDP 2023 Compliance",       desc: "Advisory and compliance support for India's Digital Personal Data Protection Act (DPDP 2023)." },
      { icon: FileCheck,      name: "SOC 2 Readiness",            desc: "Structured readiness programme for SOC 2 Type I and II attestation across trust service criteria." },
      { icon: UserCheck,      name: "Phishing & Human Risk Workshops", desc: "Interactive phishing simulations, social engineering defense and executive security awareness briefings." },
      { icon: ListChecks,     name: "Pre-Audit Checks & Gap Analysis", desc: "Thorough pre-audit readiness assessments measuring current controls against target frameworks." },
      { icon: BookOpen,       name: "InfoSec Policy & Governance",desc: "Design and implementation of information security policies, procedures and oversight documentation." },
    ],
  },
  {
    no: "02",
    id: "governance",
    category: "Corporate Governance",
    description: "Strengthen board effectiveness, governance structures and executive leadership to create accountable, high-performing oversight.",
    accent: "#0A0A0A",
    services: [
      { icon: Users,          name: "Board Advisory",                   desc: "Independent strategic guidance to corporate boards on governance, risk and transformation." },
      { icon: Award,          name: "Independent Directorship",         desc: "Experienced certified corporate director available to serve on boards across sectors." },
      { icon: Globe,          name: "Governance Framework Design",      desc: "Design and implementation of robust governance charters, board evaluations and oversight policies." },
      { icon: Target,         name: "Executive & CXO Coaching",         desc: "One-on-one, outcomes-focused leadership coaching for CEOs, CISOs and C-suite executives." },
    ],
  },
  {
    no: "03",
    id: "excellence",
    category: "Business Excellence",
    description: "Drive continuous improvement across operations, quality, knowledge and performance to build an enduring culture of sustained excellence.",
    accent: "#FF1A1A",
    services: [
      { icon: TrendingUp,     name: "Continuous Permanent Improvement", desc: "Build an institutional culture of ongoing improvement embedded into every process and team." },
      { icon: Award,          name: "Lean Six Sigma Programs",          desc: "Eliminate waste, streamline value streams and reduce operational variation systematically." },
      { icon: Cpu,            name: "Quality Leadership Development",   desc: "Develop quality-first mindset and operational excellence capabilities at every leadership tier." },
      { icon: ClipboardCheck, name: "ISO 9001 / 14001 Consulting",      desc: "Quality and environmental management advisory, gap assessments and audit support." },
      { icon: BarChart3,      name: "Balanced Scorecard Design",        desc: "Translate corporate strategy into measurable performance metrics, OKRs and operational dashboards." },
      { icon: Target,         name: "Performance Management Systems",   desc: "Robust KPI frameworks, accountability mechanisms and high-performance operating rhythms." },
      { icon: Lightbulb,      name: "Systematic Innovation Strategy",   desc: "Build structured, process-driven innovation capabilities across products and services." },
      { icon: Cpu,            name: "Knowledge Management Systems",     desc: "Capture, structure and leverage organisational intellectual capital as a competitive advantage." },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero relative bg-white overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
        <motion.div
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 right-0 pointer-events-none"
          style={{
            width: "50%", height: "70%",
            background: "radial-gradient(ellipse at 80% 20%, rgba(255,26,26,0.12) 0%, transparent 65%)",
          }}
        />

        <div className="container-xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            style={{ maxWidth: 740 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Practice Catalogue</span>
            </div>
            <h1 className="page-heading text-[#0A0A0A] mb-5">
              Services Built for{" "}
              <span style={{ color: "#FF1A1A" }}>Enduring Impact.</span>
            </h1>
            <p className="body-text" style={{ maxWidth: 600 }}>
              Three interconnected transformation pillars — Cybersecurity &amp; GRC,
              Corporate Governance, and Business Excellence — delivered through bespoke
              consulting, board advisory and executive coaching.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Catalogue */}
      <section className="section-py bg-white">
        <div className="container-xl">
          <div style={{ display: "flex", flexDirection: "column", gap: 96 }}>
            {pillars.map((pillar) => (
              <div key={pillar.category} id={pillar.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-wrap items-end justify-between gap-6 mb-10 pb-7"
                  style={{ borderBottom: `2px solid ${pillar.accent}15` }}
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span style={{
                        width: 8, height: 8, borderRadius: "50%",
                        background: pillar.accent, flexShrink: 0, display: "inline-block",
                      }} />
                      <span className="label-text" style={{ color: "rgba(10,10,10,0.4)" }}>Pillar {pillar.no}</span>
                    </div>
                    <h2
                      className="font-bold text-[#0A0A0A] tracking-tight"
                      style={{
                        fontFamily: "var(--font-serif), 'Times New Roman', serif",
                        fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
                        letterSpacing: "-0.015em",
                      }}
                    >
                      {pillar.category}
                    </h2>
                  </div>
                  <p className="body-text" style={{ maxWidth: 440, fontSize: 16 }}>{pillar.description}</p>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
                  style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(270px,100%), 1fr))", gap: 20 }}
                >
                  {pillar.services.map((svc) => {
                    const Icon = svc.icon;
                    return (
                      <motion.div
                        key={svc.name}
                        variants={{
                          hidden:  { opacity: 0, y: 20 },
                          visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22,1,0.36,1] as [number,number,number,number] } },
                        }}
                        className="group card-hover"
                        style={{
                          padding: 28, background: "#fff", borderRadius: 20,
                          border: "1px solid rgba(10,10,10,0.08)",
                          position: "relative", overflow: "hidden", cursor: "default",
                        }}
                      >
                        <div className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          style={{ height: 2, background: pillar.accent, borderRadius: "20px 20px 0 0" }} />
                        <div style={{
                          width: 46, height: 46, borderRadius: 12, marginBottom: 18,
                          background: `${pillar.accent}10`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          color: pillar.accent,
                        }}>
                          <Icon size={22} />
                        </div>
                        <div
                          className="font-bold text-[#0A0A0A] mb-2"
                          style={{
                            fontSize: 16,
                            fontFamily: "var(--font-serif), 'Times New Roman', serif",
                          }}
                        >
                          {svc.name}
                        </div>
                        <div
                          className="card-body"
                          style={{ fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
                        >
                          {svc.desc}
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Ready to Explore an Advisory Engagement?"
        sub="Every engagement is tailored to your organisation's strategic realities. Let's discuss your priorities."
        primaryLabel="Schedule a Consultation"
        primaryHref="/contact"
        secondaryLabel="Meet Arun Hariharan"
        secondaryHref="/about"
      />
    </>
  );
}
