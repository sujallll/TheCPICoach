"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Globe, ArrowRight, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";

// Flow: a) Cybersecurity & GRC, b) Corporate Governance, c) Business Excellence
const advisoryScopes = [
  "Cybersecurity & GRC Advisory",
  "ISO 27001 Implementation & Audit Advisory",
  "DPDP 2023 & Privacy Compliance Program",
  "SOC 2 Readiness (Type I & II)",
  "Phishing & Human Cyber Risk Workshops",
  "Cybersecurity Posture & Risk Assessment",
  "Corporate Governance Consulting",
  "Board Advisory & Independent Directorship",
  "Executive & CXO Transformation Coaching",
  "Business Excellence & Continuous Improvement",
  "Lean Six Sigma Process Transformation",
  "ISO 9001 / 14001 Quality Advisory",
  "Comprehensive Multi-Pillar Engagement",
  "Other / Exploratory Conversation",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", company: "", designation: "", email: "", phone: "", message: "", service: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "13px 16px", borderRadius: 12, fontSize: 15,
    border: "1px solid rgba(10,10,10,0.12)", background: "#fff", color: "#0A0A0A",
    outline: "none", fontFamily: "var(--font-serif), 'Times New Roman', serif", transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero relative bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 grid-bg-dark opacity-30 pointer-events-none" />
        <motion.div
          animate={{ opacity: [0.15, 0.28, 0.15] }}
          transition={{ duration: 9, repeat: Infinity }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 55% 60% at 30% 50%, rgba(255,26,26,0.2) 0%, transparent 65%)" }}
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
              <span className="label-text text-[#FF1A1A]">Executive Consultation</span>
            </div>
            <h1
              className="page-heading text-white mb-5"
              style={{ fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
            >
              Schedule a{" "}
              <span style={{ color: "#FF1A1A" }}>Consultation.</span>
            </h1>
            <p style={{
              fontSize: 20,
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.6)",
              fontFamily: "var(--font-serif), 'Times New Roman', serif",
            }}>
              Every engagement starts with a confidential conversation. Share your organisation&apos;s
              priorities — we&apos;ll design an advisory programme tailored to deliver measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Split Layout */}
      <section className="section-py bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">

            {/* Left — Contact info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
              >
                <h2
                  className="section-heading text-[#0A0A0A] mb-4"
                  style={{
                    fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                    fontFamily: "var(--font-serif), 'Times New Roman', serif",
                  }}
                >
                  Connect with <span style={{ color: "#FF1A1A" }}>The Practice.</span>
                </h2>
                <p className="body-text mb-8">
                  Whether you require cybersecurity advisory, ISO 27001 certification support, board-level governance consulting, or continuous improvement transformation — Arun Hariharan and our practice advisors are ready to assist.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 14,
                    padding: "16px 20px", borderRadius: 14,
                    border: "1px solid rgba(10,10,10,0.07)", background: "#F7F7F7",
                  }}>
                    <Mail size={18} color="#FF1A1A" />
                    <div>
                      <div style={{ fontSize: 11, color: "rgba(10,10,10,0.4)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>Direct Advisory Email</div>
                      <a href="mailto:contact@thecpicoach.com" style={{ fontSize: 15, fontWeight: 700, color: "#0A0A0A", textDecoration: "none" }}>
                        contact@thecpicoach.com
                      </a>
                    </div>
                  </div>

                  <div style={{
                    display: "flex", alignItems: "center", gap: 14,
                    padding: "16px 20px", borderRadius: 14,
                    border: "1px solid rgba(10,10,10,0.07)", background: "#F7F7F7",
                  }}>
                    <Globe size={18} color="#FF1A1A" />
                    <div>
                      <div style={{ fontSize: 11, color: "rgba(10,10,10,0.4)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>Geographic Practice</div>
                      <span style={{ fontSize: 15, fontWeight: 700, color: "#0A0A0A" }}>
                        India &amp; Global Engagements
                      </span>
                    </div>
                  </div>
                </div>

                <div style={{
                  padding: "24px 28px", borderRadius: 20,
                  border: "1px solid rgba(255,26,26,0.18)", background: "rgba(255,26,26,0.025)",
                }}>
                  <div className="font-bold text-[#0A0A0A] mb-2" style={{ fontSize: 16, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>
                    Executive Confidentiality
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(10,10,10,0.6)", fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>
                    All exploratory consultations, board governance discussions, and cybersecurity posture reviews are conducted under standard non-disclosure confidentiality.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right — Inquiry Form */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.15 }}
                style={{
                  padding: "36px 36px", borderRadius: 24,
                  border: "1px solid rgba(10,10,10,0.08)", background: "#fff",
                  boxShadow: "0 16px 48px rgba(0,0,0,0.04)",
                }}
              >
                {submitted ? (
                  <div style={{ textAlign: "center", padding: "48px 24px" }}>
                    <div style={{
                      width: 64, height: 64, borderRadius: "50%", background: "rgba(34,197,94,0.1)",
                      display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px",
                      color: "#22c55e",
                    }}>
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 style={{
                      fontSize: 24, fontWeight: 700, color: "#0A0A0A", marginBottom: 12,
                      fontFamily: "var(--font-serif), 'Times New Roman', serif",
                    }}>
                      Consultation Request Received
                    </h3>
                    <p style={{
                      fontSize: 16, color: "rgba(10,10,10,0.6)", maxWidth: 440, margin: "0 auto",
                      fontFamily: "var(--font-serif), 'Times New Roman', serif", lineHeight: 1.6,
                    }}>
                      Thank you for reaching out. Arun Hariharan or our practice team will review your inquiry and connect with you within one business day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <h3
                      className="font-bold text-[#0A0A0A]"
                      style={{ fontSize: 22, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
                    >
                      Inquire About Advisory Services
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#0A0A0A", marginBottom: 6 }}>
                          Full Name *
                        </label>
                        <input
                          type="text" required name="name" value={form.name} onChange={handleChange}
                          placeholder="e.g. Rajesh Sharma" style={inputStyle}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#0A0A0A", marginBottom: 6 }}>
                          Organisation Name *
                        </label>
                        <input
                          type="text" required name="company" value={form.company} onChange={handleChange}
                          placeholder="e.g. Apex Enterprises" style={inputStyle}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#0A0A0A", marginBottom: 6 }}>
                          Designation / Role
                        </label>
                        <input
                          type="text" name="designation" value={form.designation} onChange={handleChange}
                          placeholder="e.g. Managing Director / CISO" style={inputStyle}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#0A0A0A", marginBottom: 6 }}>
                          Work Email *
                        </label>
                        <input
                          type="email" required name="email" value={form.email} onChange={handleChange}
                          placeholder="name@company.com" style={inputStyle}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#0A0A0A", marginBottom: 6 }}>
                        Primary Advisory Area of Interest *
                      </label>
                      <select
                        name="service" required value={form.service} onChange={handleChange}
                        style={{ ...inputStyle, cursor: "pointer" }}
                      >
                        <option value="">Select practice area...</option>
                        {advisoryScopes.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#0A0A0A", marginBottom: 6 }}>
                        Brief Context / Specific Objectives
                      </label>
                      <textarea
                        rows={4} name="message" value={form.message} onChange={handleChange}
                        placeholder="Please share current timelines, certification targets, governance requirements or operational objectives..."
                        style={{ ...inputStyle, resize: "vertical" }}
                      />
                    </div>

                    <button
                      type="submit"
                      style={{
                        padding: "14px 28px", borderRadius: 999, border: "none",
                        background: "#FF1A1A", color: "#fff", fontSize: 15, fontWeight: 700,
                        cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
                        boxShadow: "0 4px 20px rgba(255,26,26,0.35)", transition: "background 0.2s",
                      }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e01515"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
                    >
                      Submit Consultation Request <Send size={15} />
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
