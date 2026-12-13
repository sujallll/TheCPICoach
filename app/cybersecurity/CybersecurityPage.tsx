"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Shield, Lock, FileSearch, AlertTriangle, CheckCircle,
  Network, Eye, Server, Users, Globe, ArrowRight, ChevronDown, UserCheck,
} from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";

const services = [
  { icon: Shield,        label: "ISO 27001 ISMS Advisory",   desc: "End-to-end implementation, gap assessment, control mapping and certification advisory for ISO 27001." },
  { icon: UserCheck,     label: "Phishing & Human Risk Workshops", desc: "Interactive phishing simulations, employee defense drills and executive spear-phishing risk briefings." },
  { icon: FileSearch,    label: "SOC 2 Readiness",           desc: "Structured readiness program covering trust service criteria, control design and evidence preparation for Type I & II attestation." },
  { icon: AlertTriangle, label: "Enterprise Risk Assessments", desc: "Identify, evaluate and prioritise cybersecurity and information risks with quantitative risk matrices." },
  { icon: CheckCircle,   label: "DPDP & Regulatory Compliance", desc: "Compliance programmes aligned to India's DPDP Act 2023, GDPR, HIPAA, PCI DSS and regulatory mandates." },
  { icon: Lock,          label: "Independent Security Audits", desc: "Thorough, objective information security audits evaluating control effectiveness with actionable remediation." },
  { icon: Eye,           label: "Security Governance & Policies", desc: "Board-level cyber risk governance, InfoSec charters, policies, procedures and security committee oversight." },
  { icon: Network,       label: "Cyber Maturity Benchmarking", desc: "Maturity assessments against NIST, CIS Controls and ISO frameworks with phased improvement roadmaps." },
  { icon: Server,        label: "Third-Party Vendor Risk",    desc: "Supplier cybersecurity risk assessments, due diligence questionnaires and vendor assurance programs." },
  { icon: Users,         label: "Board-Level Cyber Advisory", desc: "Translating technical cyber risk into board-level business language for non-executive directors and committees." },
];

const faqs = [
  {
    q: "What makes The CPi Coach's cybersecurity approach different?",
    a: "We combine 30 years of business excellence and board governance expertise with deep cybersecurity knowledge. This means we don't just implement technical controls — we embed security into the operational culture, executive accountability and governance DNA of your organisation.",
  },
  {
    q: "Do you help with ISO 27001 certification from scratch?",
    a: "Yes. We guide organisations through the complete ISO 27001 journey — from initial gap assessment and scoping through ISMS design, mandatory policy documentation, control implementation, internal audit and external certification audit preparation.",
  },
  {
    q: "Can you deliver Phishing Awareness Workshops for our staff and leadership?",
    a: "Yes. We provide bespoke security awareness programs ranging from employee phishing simulation drills to high-impact 'Executive Spear-Phishing & Social Engineering Briefings' designed specifically for board members and CXOs.",
  },
  {
    q: "Can you help our board oversee cyber risk and regulatory obligations?",
    a: "Absolutely. We offer board advisory and tailored executive workshops that translate technical vulnerabilities into business impact, enabling directors to govern cyber risk and meet fiduciary and regulatory expectations with confidence.",
  },
  {
    q: "What sectors have you advised?",
    a: "Our clients span financial services, healthcare, pharmaceuticals, manufacturing, technology, logistics and professional services across India and internationally.",
  },
  {
    q: "Do you offer ongoing advisory or project-based engagements?",
    a: "Both. We offer milestone-based projects (e.g. ISO 27001 implementation, DPDP compliance, SOC 2 readiness) as well as retained ongoing board advisory and Virtual CISO governance roles.",
  },
];

export default function CybersecurityPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Dark Hero */}
      <section className="page-hero relative overflow-hidden" style={{ background: "#0A0A0A" }}>
        <div className="absolute inset-0 grid-bg-dark opacity-35 pointer-events-none" />
        <motion.div
          animate={{ opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 65% at 75% 35%, rgba(255,26,26,0.24) 0%, transparent 65%)" }}
        />
        <div className="container-xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            style={{ maxWidth: 760 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Core Specialisation · Main Practice</span>
            </div>
            <h1
              className="page-heading text-white mb-5"
              style={{ fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
            >
              Cybersecurity is
              <br />
              <span style={{ color: "#FF1A1A" }}>Business Resilience.</span>
            </h1>
            <p style={{
              fontSize: 20,
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.6)",
              maxWidth: 620,
              marginBottom: 40,
              fontFamily: "var(--font-serif), 'Times New Roman', serif",
            }}>
              In today&apos;s threat environment, security is not an IT problem — it is a board-level
              business imperative. We help organisations build resilient security postures
              that protect enterprise value, satisfy regulators and earn customer trust.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "13px 28px", borderRadius: 999,
                  background: "#FF1A1A", color: "#fff", fontSize: 15, fontWeight: 600,
                  textDecoration: "none", boxShadow: "0 8px 32px rgba(255,26,26,0.4)",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e01515"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
              >
                Schedule a Security Assessment <ArrowRight size={16} />
              </Link>
              <Link href="/services"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "13px 26px", borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.2)", color: "#fff", fontSize: 15, fontWeight: 600,
                  textDecoration: "none", transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.45)";
                  el.style.background = "rgba(255,255,255,0.06)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.2)";
                  el.style.background = "transparent";
                }}
              >
                View All Practice Areas
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-py" style={{ background: "#0A0A0A" }}>
        <div className="container-xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Capabilities</span>
            </div>
            <h2
              className="section-heading text-white"
              style={{ fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
            >
              Cybersecurity &amp; GRC <span style={{ color: "#FF1A1A" }}>Offerings.</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(290px,100%), 1fr))", gap: 18 }}
          >
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <motion.div
                  key={svc.label}
                  variants={{
                    hidden:  { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22,1,0.36,1] as [number,number,number,number] } },
                  }}
                  style={{
                    padding: "26px", borderRadius: 20,
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.02)",
                    transition: "all 0.2s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "rgba(255,26,26,0.35)";
                    el.style.background = "rgba(255,26,26,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "rgba(255,255,255,0.08)";
                    el.style.background = "rgba(255,255,255,0.02)";
                  }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, marginBottom: 16,
                    background: "rgba(255,26,26,0.12)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#FF1A1A",
                  }}>
                    <Icon size={20} />
                  </div>
                  <div
                    className="font-bold text-white mb-2"
                    style={{ fontSize: 16, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
                  >
                    {svc.label}
                  </div>
                  <div style={{
                    fontSize: 14,
                    lineHeight: 1.65,
                    color: "rgba(255,255,255,0.48)",
                    fontFamily: "var(--font-serif), 'Times New Roman', serif",
                  }}>
                    {svc.desc}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Why Security Matters */}
      <section className="section-py bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
                <span className="label-text text-[#FF1A1A]">Strategic Advantage</span>
              </div>
              <h2
                className="section-heading text-[#0A0A0A] mb-6"
                style={{ fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
              >
                Security That <span style={{ color: "#FF1A1A" }}>Enables Enterprise Growth.</span>
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 36 }}>
                <p className="body-text">
                  Organisations with mature cybersecurity and GRC postures outperform their competitors — they win larger
                  enterprise contracts, retain stakeholder trust, satisfy stringent regulatory audits and prevent the catastrophic
                  costs of reputational breaches.
                </p>
                <p className="body-text">
                  Our practice treats cybersecurity as a governance and business discipline, not just an isolated IT checklist.
                  We embed accountability into executive leadership, operating procedures and workforce behavior.
                </p>
              </div>
              {[
                "ISO 27001 advisory delivered by experienced lead auditors and board advisors",
                "Phishing awareness and human risk drills designed to reduce social engineering risk",
                "Full alignment with India DPDP 2023, SOC 2, and international regulatory standards",
                "Direct board and audit committee reporting frameworks for cyber resilience",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3 mb-3">
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF1A1A", flexShrink: 0, marginTop: 10 }} />
                  <span style={{ fontSize: 16, color: "rgba(10,10,10,0.7)", lineHeight: 1.6, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>
                    {point}
                  </span>
                </div>
              ))}
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { metric: "ISO 27001", sub: "Advisory, Gap Assessment & Audit" },
                { metric: "DPDP 2023", sub: "Data Protection & Privacy Programs" },
                { metric: "SOC 2",     sub: "Type I & II Trust Criteria Readiness" },
                { metric: "Human Risk",sub: "Phishing Simulations & Workshops" },
              ].map((card, i) => (
                <motion.div
                  key={card.metric}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    padding: "28px 24px", borderRadius: 20,
                    border: "1px solid rgba(10,10,10,0.08)",
                    background: i % 2 === 0 ? "#F7F7F7" : "#fff",
                  }}
                >
                  <div
                    className="font-bold text-[#0A0A0A]"
                    style={{ fontSize: 24, letterSpacing: "-0.02em", marginBottom: 6, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
                  >
                    {card.metric}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(10,10,10,0.5)", fontWeight: 500 }}>{card.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-py" style={{ background: "#F7F7F7" }}>
        <div className="container-xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Frequently Asked Questions</span>
            </div>
            <h2
              className="section-heading text-[#0A0A0A]"
              style={{ fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
            >
              Common <span style={{ color: "#FF1A1A" }}>Questions.</span>
            </h2>
          </motion.div>

          <div style={{ maxWidth: 780, display: "flex", flexDirection: "column", gap: 8 }}>
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                style={{
                  borderRadius: 16, border: "1px solid rgba(10,10,10,0.08)", background: "#fff", overflow: "hidden",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                  style={{ padding: "20px 24px", background: "transparent", border: "none", cursor: "pointer" }}
                >
                  <span style={{
                    fontSize: 16, fontWeight: 700, color: "#0A0A0A", lineHeight: 1.4,
                    fontFamily: "var(--font-serif), 'Times New Roman', serif",
                  }}>
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.22 }}
                    style={{ flexShrink: 0 }}
                  >
                    <ChevronDown size={18} color={openFaq === i ? "#FF1A1A" : "rgba(10,10,10,0.4)"} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{ padding: "0 24px 20px", borderTop: "1px solid rgba(10,10,10,0.05)" }}>
                        <p style={{
                          fontSize: 15, lineHeight: 1.75, color: "rgba(10,10,10,0.6)", paddingTop: 16,
                          fontFamily: "var(--font-serif), 'Times New Roman', serif",
                        }}>
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Start Your Security &amp; GRC Transformation"
        sub="Whether you require ISO 27001 advisory, DPDP compliance, SOC 2 readiness, phishing awareness workshops or board oversight — let's begin with a consultation."
        primaryLabel="Schedule a Security Assessment"
        primaryHref="/contact"
        secondaryLabel="View Full Practice Areas"
        secondaryHref="/services"
      />
    </>
  );
}
