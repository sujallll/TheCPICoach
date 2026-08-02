"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp, Award, BarChart3, ClipboardCheck, Lightbulb,
  Users, Shield, FileCheck, Globe, Target, Cpu, BookOpen,
  ArrowRight, ShieldAlert, FileSearch, ListChecks, FileText, ScrollText,
} from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";

const pillars = [
  {
    no: "01",
    category: "Cybersecurity & GRC",
    description: "Protect your organisation with resilient security postures, compliance programmes and integrated governance, risk and compliance frameworks.",
    accent: "#FF1A1A",
    services: [
      { icon: ShieldAlert,    name: "Cybersecurity Audits",       desc: "Comprehensive information security audits assessing your organisation's security posture end-to-end." },
      { icon: Shield,         name: "ISO 27001",                  desc: "End-to-end implementation, gap assessment and certification support for ISO 27001 ISMS." },
      { icon: FileText,       name: "ISO 27701",                  desc: "Privacy information management implementation and certification aligned to ISO 27701." },
      { icon: ScrollText,     name: "DPDP",                       desc: "Advisory and compliance support for India's Digital Personal Data Protection Act (DPDP 2023)." },
      { icon: FileCheck,      name: "SOC 2",                      desc: "Structured readiness programme for SOC 2 Type I and II attestation across trust service criteria." },
      { icon: ListChecks,     name: "Pre Audit Checks",           desc: "Thorough pre-audit readiness assessments to ensure you are fully prepared before the formal audit." },
      { icon: FileSearch,     name: "Gap Analysis",               desc: "Detailed gap assessments measuring your current controls against target frameworks and standards." },
      { icon: BookOpen,       name: "Info Sec Policy Making",     desc: "Design and implementation of information security policies, procedures and governance documentation." },
    ],
  },
  {
    no: "02",
    category: "Business Excellence",
    description: "Drive continuous improvement across operations, quality, knowledge and performance to build a culture of sustained excellence.",
    accent: "#0A0A0A",
    services: [
      { icon: TrendingUp,     name: "Continuous Permanent Improvement", desc: "Build a culture of ongoing improvement embedded into every process and person." },
      { icon: Award,          name: "Lean Six Sigma",                   desc: "Eliminate waste and reduce variation systematically across operations." },
      { icon: Cpu,            name: "Quality Leadership",               desc: "Develop quality-first thinking at every leadership level in the organisation." },
      { icon: ClipboardCheck, name: "ISO 9001 Consulting & Audits",     desc: "ISO 9001 and 14001 advisory, gap assessment and third-party audit support." },
      { icon: BarChart3,      name: "Balanced Scorecard",               desc: "Translate strategy into measurable performance metrics and dashboards." },
      { icon: Target,         name: "Performance Management",           desc: "KPI frameworks, OKRs and performance culture aligned to organisational goals." },
      { icon: Lightbulb,      name: "Innovation Strategy",              desc: "Build systematic, process-driven innovation capabilities across the enterprise." },
      { icon: Cpu,            name: "Knowledge Management",             desc: "Capture, structure and leverage organisational knowledge as a strategic asset." },
    ],
  },
  {
    no: "03",
    category: "Corporate Governance",
    description: "Strengthen board effectiveness, governance structures and executive performance to create accountable, high-performing leadership.",
    accent: "#FF1A1A",
    services: [
      { icon: Users,          name: "Board Advisory",                   desc: "Independent strategic guidance to boards on governance, risk and transformation." },
      { icon: Award,          name: "Independent Directorship",         desc: "Experienced independent director available to serve on boards across sectors." },
      { icon: Globe,          name: "Governance Consulting",            desc: "Design and implement robust governance frameworks, charters and policies." },
      { icon: Target,         name: "Executive Coaching",               desc: "One-on-one, outcomes-focused coaching for C-suite and senior leaders." },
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
            style={{ maxWidth: 720 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">What We Do</span>
            </div>
            <h1 className="page-heading text-[#0A0A0A] mb-5">
              Services Built for{" "}
              <span style={{ color: "#FF1A1A" }}>Excellence.</span>
            </h1>
            <p className="body-text" style={{ maxWidth: 560 }}>
              Three transformation pillars — Cybersecurity & GRC, Business Excellence
              and Corporate Governance — each with a comprehensive range of consulting,
              advisory and coaching services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Catalogue */}
      <section className="section-py bg-white">
        <div className="container-xl">
          <div style={{ display: "flex", flexDirection: "column", gap: 96 }}>
            {pillars.map((pillar, pi) => (
              <div key={pillar.category}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-wrap items-end justify-between gap-6 mb-10 pb-7"
                  style={{ borderBottom: `2px solid ${pillar.accent}10` }}
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span style={{
                        width: 8, height: 8, borderRadius: "50%",
                        background: pillar.accent, flexShrink: 0, display: "inline-block",
                      }} />
                      <span className="label-text" style={{ color: "rgba(10,10,10,0.35)" }}>{pillar.no}</span>
                    </div>
                    <h2 className="font-black text-[#0A0A0A] tracking-tight"
                      style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
                      {pillar.category}
                    </h2>
                  </div>
                  <p className="body-text" style={{ maxWidth: 400, fontSize: 15 }}>{pillar.description}</p>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
                  style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(260px,100%), 1fr))", gap: 20 }}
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
                          padding: 28, background: "#fff", borderRadius: 24,
                          border: "1px solid rgba(10,10,10,0.07)",
                          position: "relative", overflow: "hidden", cursor: "default",
                        }}
                      >
                        <div className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          style={{ height: 2, background: pillar.accent, borderRadius: "24px 24px 0 0" }} />
                        <div style={{
                          width: 48, height: 48, borderRadius: 14, marginBottom: 18,
                          background: `${pillar.accent}10`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          color: pillar.accent,
                        }}>
                          <Icon size={22} />
                        </div>
                        <div className="font-bold text-[#0A0A0A] mb-2" style={{ fontSize: 15 }}>{svc.name}</div>
                        <div className="card-body">{svc.desc}</div>
                        <div className="flex items-center gap-1.5 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <span style={{ fontSize: 12, fontWeight: 600, color: pillar.accent }}>Learn More</span>
                          <ArrowRight size={12} color={pillar.accent} />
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
        heading="Ready to Explore the Right Service?"
        sub="Every engagement is bespoke. Let's discuss your specific goals and design a programme that delivers measurable results."
        primaryLabel="Book a Consultation"
        primaryHref="/contact"
        secondaryLabel="Meet the Founder"
        secondaryHref="/about"
      />
    </>
  );
}
