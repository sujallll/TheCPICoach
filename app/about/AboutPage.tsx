"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Award, Users, Target, Star, CheckCircle, ArrowRight } from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";

const timeline = [
  { year: "1990s", title: "Quality & Excellence Pioneer", desc: "Began career championing quality management, Lean thinking and continuous improvement across Indian and multinational industry." },
  { year: "2000s", title: "Published Author & Thought Leader", desc: "Authored landmark books on quality, knowledge management and business excellence adopted by universities and corporations worldwide." },
  { year: "2008",  title: "Certified Corporate Director", desc: "Qualified as a certified corporate director and began serving on corporate boards as an independent director and board advisor." },
  { year: "2014",  title: "Cybersecurity & GRC Authority", desc: "Expanded practice into information security, ISO 27001 and GRC as digital threats and compliance became board-level imperatives." },
  { year: "2018",  title: "Strategic Board & CXO Advisor", desc: "Sought-after board advisor guiding leadership teams through high-stakes governance, risk, compliance and operational transformations." },
  { year: "2022",  title: "The CPi Coach Founded", desc: "Formalised The CPi Coach practice to deliver integrated Cybersecurity & GRC, Corporate Governance, and Continuous Permanent Improvement at scale." },
];

const credentials = [
  { icon: BookOpen,    label: "Published Author",             desc: "Author of 3 authoritative books on quality, governance and business excellence adopted globally." },
  { icon: Award,       label: "Certified Corporate Director", desc: "Qualified independent director serving on corporate boards across multiple industries." },
  { icon: CheckCircle, label: "Cybersecurity & GRC Authority",desc: "ISO 27001, SOC 2, DPDP 2023, risk assessments and enterprise information security advisory." },
  { icon: Users,       label: "Strategic Board Advisor",      desc: "Trusted advisor to CEOs, audit committees, and C-suite leadership teams on governance and risk." },
  { icon: Target,      label: "Business Excellence Expert",   desc: "30+ years leading institutional continuous improvement and operational quality transformations." },
  { icon: Star,        label: "Executive & CXO Coach",        desc: "High-impact coaching for directors, CISOs and senior executives navigating complex transitions." },
];

const stats = [
  { value: "30+",  label: "Years Experience" },
  { value: "100+", label: "Organisations Guided" },
  { value: "3",    label: "Published Books" },
  { value: "50+",  label: "Boards & Committees" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero relative bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 grid-bg-dark opacity-30 pointer-events-none" />
        <motion.div
          animate={{ opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 55% 60% at 70% 40%, rgba(255,26,26,0.22) 0%, transparent 65%)" }}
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
              <span className="label-text text-[#FF1A1A]">Founder &amp; Principal Advisor</span>
            </div>
            <h1
              className="page-heading text-white mb-5"
              style={{ fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
            >
              Arun{" "}
              <span style={{ color: "#FF1A1A" }}>Hariharan.</span>
            </h1>
            <p style={{
              fontSize: 20,
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.6)",
              maxWidth: 600,
              fontFamily: "var(--font-serif), 'Times New Roman', serif",
            }}>
              Author, Certified Corporate Director, and globally recognised authority in Cybersecurity,
              Corporate Governance, and Business Excellence. 30+ years, 100+ organisations transformed.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-10 pt-10"
              style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-white font-bold" style={{ fontSize: 32, lineHeight: 1, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", fontWeight: 500, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bio + Portrait */}
      <section className="section-py bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* Portrait / Quote Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <div
                className="founder-img relative overflow-hidden rounded-3xl"
                style={{ background: "linear-gradient(145deg, #0A0A0A 0%, #1a1a1a 100%)", marginBottom: 24 }}
              >
                <div className="absolute inset-0 grid-bg-dark opacity-25" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
                  <div style={{
                    width: 80, height: 80, borderRadius: 22, background: "#FF1A1A",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 8px 32px rgba(255,26,26,0.4)", position: "relative",
                  }}>
                    <span className="text-white font-bold" style={{ fontSize: 32, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>A</span>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-bold" style={{ fontSize: 22, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>
                      Arun Hariharan
                    </div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginTop: 6 }}>
                      Founder, The CPi Coach
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 px-10">
                    {["Author", "Corporate Director", "Board Advisor", "Executive Coach", "Keynote Speaker"].map((t) => (
                      <span key={t} style={{
                        padding: "5px 12px", borderRadius: 999, fontSize: 11, fontWeight: 600,
                        border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.5)",
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="absolute -bottom-12 -right-12 rounded-full pointer-events-none"
                  style={{ width: 200, height: 200, background: "radial-gradient(circle, rgba(255,26,26,0.16) 0%, transparent 70%)" }} />
              </div>

              {/* Quote card */}
              <div style={{
                padding: "28px 32px", borderRadius: 20,
                border: "1px solid rgba(10,10,10,0.07)", background: "#F7F7F7", position: "relative",
              }}>
                <div style={{ fontSize: 56, fontWeight: 900, color: "rgba(255,26,26,0.12)", lineHeight: 1, position: "absolute", top: -12, left: 24 }}>
                  &ldquo;
                </div>
                <blockquote
                  className="font-bold text-[#0A0A0A] tracking-tight"
                  style={{ fontSize: 21, lineHeight: 1.4, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
                >
                  Improvement is not an initiative.
                  <br />
                  <span style={{ color: "#FF1A1A" }}>It is a culture.</span>
                </blockquote>
                <div className="flex items-center gap-2 mt-4">
                  <div style={{ width: 24, height: 2, background: "#FF1A1A", borderRadius: 1 }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(10,10,10,0.5)" }}>Arun Hariharan</span>
                </div>
              </div>
            </motion.div>

            {/* Biography Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
                <span className="label-text text-[#FF1A1A]">Biography</span>
              </div>
              <h2
                className="section-heading text-[#0A0A0A] mb-6"
                style={{ fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
              >
                Founder &amp; <span style={{ color: "#FF1A1A" }}>Visionary.</span>
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 36 }}>
                <p className="body-text">
                  Arun Hariharan is a globally recognised authority in cybersecurity, corporate
                  governance and business excellence. Over a distinguished 30-year career, he has
                  advised more than 100 organisations across multiple continents, enabling them to build
                  resilient operating cultures and achieve measurable, lasting performance improvements.
                </p>
                <p className="body-text">
                  A published author of three acclaimed books, a certified corporate director, and a
                  sought-after board advisor, Arun combines rare breadth — strategic board-level governance
                  with deep, technical implementation expertise across cybersecurity, ISO standards, and quality management.
                </p>
                <p className="body-text">
                  His guiding philosophy — that continuous improvement is not a temporary initiative but an enduring
                  organisational culture — has shaped how boards and executives approach governance, risk, and excellence.
                </p>
              </div>

              {/* Credentials */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
                {credentials.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <motion.div
                      key={c.label}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                      style={{
                        display: "flex", alignItems: "center", gap: 14,
                        padding: "14px 18px", borderRadius: 14,
                        border: "1px solid rgba(10,10,10,0.07)",
                        transition: "all 0.18s",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget;
                        el.style.borderColor = "rgba(255,26,26,0.22)";
                        el.style.background = "rgba(255,26,26,0.025)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget;
                        el.style.borderColor = "rgba(10,10,10,0.07)";
                        el.style.background = "transparent";
                      }}
                    >
                      <div style={{
                        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                        background: "rgba(10,10,10,0.05)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "rgba(10,10,10,0.5)",
                      }}>
                        <Icon size={16} />
                      </div>
                      <div>
                        <div style={{
                          fontSize: 15, fontWeight: 700, color: "#0A0A0A",
                          fontFamily: "var(--font-serif), 'Times New Roman', serif",
                        }}>{c.label}</div>
                        <div style={{ fontSize: 13, color: "rgba(10,10,10,0.5)", marginTop: 2 }}>{c.desc}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/contact"
                  className="inline-flex items-center gap-2 font-semibold group"
                  style={{
                    padding: "13px 28px", borderRadius: 999,
                    background: "#0A0A0A", color: "#fff", fontSize: 15,
                    textDecoration: "none", transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#0A0A0A"; }}
                >
                  Engage Arun for Advisory
                  <ArrowRight size={16} />
                </Link>
                <Link href="/articles"
                  className="inline-flex items-center gap-2 font-semibold"
                  style={{
                    padding: "13px 26px", borderRadius: 999,
                    border: "1.5px solid rgba(10,10,10,0.15)", color: "#0A0A0A", fontSize: 15,
                    textDecoration: "none", transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "#FF1A1A";
                    el.style.color = "#FF1A1A";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(10,10,10,0.15)";
                    el.style.color = "#0A0A0A";
                  }}
                >
                  Read His Published Articles
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="section-py" style={{ background: "#F7F7F7" }}>
        <div className="container-xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="text-center mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Career Milestones</span>
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
            </div>
            <h2
              className="section-heading text-[#0A0A0A]"
              style={{ fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
            >
              30 Years of <span style={{ color: "#FF1A1A" }}>Impact.</span>
            </h2>
          </motion.div>

          <div style={{ maxWidth: 780, margin: "0 auto", position: "relative" }}>
            <div className="hidden md:block absolute top-0 bottom-0"
              style={{ left: 100, width: 1, background: "rgba(10,10,10,0.08)" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="flex gap-8 md:gap-12 items-start"
                >
                  <div className="flex-shrink-0 text-right hidden md:block" style={{ width: 80 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: i % 2 === 0 ? "#FF1A1A" : "rgba(10,10,10,0.45)" }}>
                      {item.year}
                    </span>
                  </div>
                  <div className="hidden md:block relative">
                    <div style={{
                      width: 12, height: 12, borderRadius: "50%",
                      background: i % 2 === 0 ? "#FF1A1A" : "#0A0A0A",
                      border: "3px solid #F7F7F7",
                      boxShadow: `0 0 0 2px ${i % 2 === 0 ? "rgba(255,26,26,0.35)" : "rgba(10,10,10,0.2)"}`,
                      marginTop: 6,
                    }} />
                  </div>
                  <div style={{
                    flex: 1, background: "#fff", borderRadius: 20,
                    border: "1px solid rgba(10,10,10,0.07)",
                    borderLeft: `3px solid ${i % 2 === 0 ? "#FF1A1A" : "#0A0A0A"}`,
                    padding: "22px 26px",
                  }}>
                    <div className="md:hidden label-text mb-1" style={{ color: "#FF1A1A" }}>{item.year}</div>
                    <div
                      className="font-bold text-[#0A0A0A] mb-1"
                      style={{ fontSize: 17, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
                    >
                      {item.title}
                    </div>
                    <p style={{
                      fontSize: 15,
                      lineHeight: 1.65,
                      color: "rgba(10,10,10,0.55)",
                      fontFamily: "var(--font-serif), 'Times New Roman', serif",
                    }}>
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        heading="Work Directly with Arun Hariharan"
        sub="Engage Arun for board advisory, executive coaching, cybersecurity governance or keynote speaking."
        primaryLabel="Schedule a Consultation"
        primaryHref="/contact"
        secondaryLabel="Explore Practice Areas"
        secondaryHref="/services"
      />
    </>
  );
}
