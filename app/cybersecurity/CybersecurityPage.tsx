"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Shield, Lock, FileSearch, AlertTriangle, CheckCircle,
  Network, Eye, Server, Users, Globe, ArrowRight, ChevronDown,
} from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";

const services = [
  { icon: Shield,        label: "ISO 27001 Advisory",        desc: "End-to-end implementation, gap assessment and certification support for ISO 27001 — the global standard for information security management." },
  { icon: FileSearch,    label: "SOC 2 Readiness",           desc: "Structured readiness program covering trust service criteria, control design and evidence preparation for Type I and II attestation." },
  { icon: AlertTriangle, label: "Risk Assessments",          desc: "Identify, evaluate and prioritise information security risks with quantitative and qualitative assessment frameworks." },
  { icon: CheckCircle,   label: "Compliance Programs",       desc: "Design and implement regulatory compliance programs aligned to GDPR, PCI DSS, HIPAA and other frameworks relevant to your sector." },
  { icon: Lock,          label: "Internal Audits",           desc: "Independent information security audits that evaluate control effectiveness and provide actionable remediation roadmaps." },
  { icon: Eye,           label: "Security Governance",       desc: "Policies, procedures, oversight frameworks and security committee structures that embed governance across the organisation." },
  { icon: Network,       label: "Maturity Assessments",      desc: "Cybersecurity maturity benchmarking against NIST, CIS and ISO frameworks with structured improvement roadmaps." },
  { icon: Server,        label: "Third Party Risk",          desc: "Vendor and supplier security risk programs including due diligence questionnaires, assessments and continuous monitoring." },
  { icon: Users,         label: "Board Cybersecurity",       desc: "Board-level cybersecurity advisory and training — helping directors understand, oversee and govern cyber risk effectively." },
  { icon: Globe,         label: "GRC Programs",              desc: "Integrated governance, risk and compliance frameworks that align security with business objectives and regulatory requirements." },
];

const faqs = [
  {
    q: "What makes The CPi Coach's cybersecurity approach different?",
    a: "We combine 30 years of business excellence expertise with deep cybersecurity knowledge. This means we don't just implement controls — we embed security into the culture, governance and operational DNA of your organisation.",
  },
  {
    q: "Do you help with ISO 27001 certification from scratch?",
    a: "Yes. We guide organisations through the complete ISO 27001 journey — from initial gap assessment and scoping through ISMS design, control implementation, internal audit and external certification audit support.",
  },
  {
    q: "Can you help our board understand cyber risk?",
    a: "Absolutely. We offer board-level cybersecurity advisory and tailored workshops that translate technical risk into business language, enabling directors to govern cyber risk with confidence.",
  },
  {
    q: "What sectors have you worked in?",
    a: "Our clients span financial services, healthcare, manufacturing, technology, pharmaceuticals, and professional services across India and internationally.",
  },
  {
    q: "Do you offer ongoing advisory or one-time engagements?",
    a: "Both. We offer project-based engagements (e.g. ISO 27001 implementation), retained advisory arrangements, and board advisory roles depending on your needs.",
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
            style={{ maxWidth: 720 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Cybersecurity & GRC</span>
            </div>
            <h1 className="page-heading text-white mb-5">
              Cybersecurity is
              <br />
              <span style={{ color: "#FF1A1A" }}>Business Resilience.</span>
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.7, color: "rgba(255,255,255,0.42)", maxWidth: 580, marginBottom: 40 }}>
              In today&apos;s threat landscape, security is not an IT problem — it is a board-level
              business imperative. We help organisations build resilient security postures
              that protect operations, enable trust and drive competitive advantage.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "13px 26px", borderRadius: 999,
                  background: "#FF1A1A", color: "#fff", fontSize: 15, fontWeight: 600,
                  textDecoration: "none", boxShadow: "0 8px 32px rgba(255,26,26,0.4)",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e01515"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
              >
                Get a Security Assessment <ArrowRight size={16} />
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
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Our Services</span>
            </div>
            <h2 className="section-heading text-white">
              What We <span style={{ color: "#FF1A1A" }}>Deliver.</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(280px,100%), 1fr))", gap: 16 }}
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
                    padding: "24px", borderRadius: 20,
                    border: "1px solid rgba(255,255,255,0.07)",
                    transition: "all 0.2s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "rgba(255,26,26,0.3)";
                    el.style.background = "rgba(255,26,26,0.04)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "rgba(255,255,255,0.07)";
                    el.style.background = "transparent";
                  }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, marginBottom: 16,
                    background: "rgba(255,26,26,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#FF1A1A",
                  }}>
                    <Icon size={20} />
                  </div>
                  <div className="font-bold text-white mb-2" style={{ fontSize: 15 }}>{svc.label}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.35)" }}>{svc.desc}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Why it matters */}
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
                <span className="label-text text-[#FF1A1A]">Why It Matters</span>
              </div>
              <h2 className="section-heading text-[#0A0A0A] mb-6">
                Security That <span style={{ color: "#FF1A1A" }}>Enables Growth.</span>
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 36 }}>
                <p className="body-text">
                  Organisations with mature security postures outperform their peers — they win more
                  contracts, retain customer trust, satisfy regulators and avoid the catastrophic costs
                  of breaches that destroy value and reputation.
                </p>
                <p className="body-text">
                  Our approach treats cybersecurity as a business discipline, not a technical function.
                  We embed security into governance, culture and operational processes — not just tools
                  and technology.
                </p>
              </div>
              {["ISO 27001 certified clients experience 40% fewer security incidents",
                "Board-level oversight reduces breach response time by 3×",
                "GRC maturity is now a key criterion in enterprise procurement"].map((point) => (
                <div key={point} className="flex items-start gap-3 mb-3">
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF1A1A", flexShrink: 0, marginTop: 8 }} />
                  <span style={{ fontSize: 15, color: "rgba(10,10,10,0.65)", lineHeight: 1.6 }}>{point}</span>
                </div>
              ))}
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { metric: "ISO 27001", sub: "Advisory & Certification" },
                { metric: "SOC 2",     sub: "Type I & II Readiness" },
                { metric: "GRC",       sub: "Integrated Frameworks" },
                { metric: "Board",     sub: "Cybersecurity Advisory" },
              ].map((card, i) => (
                <motion.div
                  key={card.metric}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    padding: "28px 24px", borderRadius: 20,
                    border: "1px solid rgba(10,10,10,0.07)",
                    background: i % 2 === 0 ? "#F7F7F7" : "#fff",
                  }}
                >
                  <div className="font-black text-[#0A0A0A]" style={{ fontSize: 26, letterSpacing: "-0.02em", marginBottom: 6 }}>
                    {card.metric}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(10,10,10,0.4)", fontWeight: 500 }}>{card.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials placeholder */}
      <section className="section-py" style={{ background: "#F7F7F7" }}>
        <div className="container-xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Client Outcomes</span>
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
            </div>
            <h2 className="section-heading text-[#0A0A0A]">
              Real Results. <span style={{ color: "#FF1A1A" }}>Real Impact.</span>
            </h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(300px,100%), 1fr))", gap: 20 }}>
            {[
              { quote: "Arun transformed how our board thinks about cybersecurity. We now have a governance framework that gives us confidence and clarity.", author: "CISO, Financial Services Firm" },
              { quote: "The ISO 27001 journey with The CPi Coach was thorough, practical and led to first-attempt certification. Exceptional expertise.", author: "VP Technology, Pharmaceutical Company" },
              { quote: "Our GRC maturity moved from ad hoc to defined within 12 months. The structured approach made all the difference.", author: "CRO, Technology Company" },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  padding: "28px 28px", borderRadius: 20, background: "#fff",
                  border: "1px solid rgba(10,10,10,0.07)",
                  borderLeft: "3px solid #FF1A1A",
                }}
              >
                <div style={{ fontSize: 32, color: "rgba(255,26,26,0.12)", fontWeight: 900, lineHeight: 1, marginBottom: 8 }}>&ldquo;</div>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(10,10,10,0.65)", marginBottom: 20, fontStyle: "italic" }}>{t.quote}</p>
                <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(10,10,10,0.35)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  — {t.author}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-py bg-white">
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
              <span className="label-text text-[#FF1A1A]">FAQ</span>
            </div>
            <h2 className="section-heading text-[#0A0A0A]">
              Common <span style={{ color: "#FF1A1A" }}>Questions.</span>
            </h2>
          </motion.div>

          <div style={{ maxWidth: 760, display: "flex", flexDirection: "column", gap: 4 }}>
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                style={{
                  borderRadius: 16, border: "1px solid rgba(10,10,10,0.07)", overflow: "hidden",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                  style={{ padding: "20px 24px", background: "transparent", border: "none", cursor: "pointer" }}
                >
                  <span style={{ fontSize: 16, fontWeight: 700, color: "#0A0A0A", lineHeight: 1.4 }}>{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.22 }}
                    style={{ flexShrink: 0 }}
                  >
                    <ChevronDown size={18} color={openFaq === i ? "#FF1A1A" : "rgba(10,10,10,0.35)"} />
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
                        <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(10,10,10,0.55)", paddingTop: 16 }}>{faq.a}</p>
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
        heading="Start Your Security Transformation"
        sub="Whether you need ISO 27001 certification, SOC 2 readiness, board advisory or a complete GRC programme — let's build it together."
        primaryLabel="Book a Security Assessment"
        primaryHref="/contact"
        secondaryLabel="View All Services"
        secondaryHref="/services"
      />
    </>
  );
}
