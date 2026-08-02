"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Globe, Calendar, ArrowRight, Send } from "lucide-react";
import { useState } from "react";

const services = [
  "Business Excellence Consulting",
  "Lean Six Sigma",
  "ISO 9001 / 14001",
  "Balanced Scorecard",
  "Performance Management",
  "Board Advisory",
  "Independent Directorship",
  "Executive Coaching",
  "ISO 27001 Advisory",
  "SOC 2 Readiness",
  "GRC Programs",
  "Cybersecurity Audit",
  "Other / Not sure yet",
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
    outline: "none", fontFamily: "inherit", transition: "border-color 0.2s",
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
            style={{ maxWidth: 640 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Get in Touch</span>
            </div>
            <h1 className="page-heading text-white mb-5">
              Let&apos;s Build{" "}
              <span style={{ color: "#FF1A1A" }}>Something.</span>
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.7, color: "rgba(255,255,255,0.4)" }}>
              Every engagement starts with a conversation. Tell us about your challenge — we&apos;ll
              design a programme that delivers measurable, lasting results.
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
                <h2 className="section-heading text-[#0A0A0A] mb-4" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}>
                  Reach <span style={{ color: "#FF1A1A" }}>Arun.</span>
                </h2>
                <p className="body-text mb-10">
                  Whether you need board advisory, executive coaching, ISO 27001 implementation
                  or an integrated excellence programme — we&apos;re ready to help.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
                  {[
                    { icon: Phone,    label: "Phone",     value: "+91 98765 43210",          href: "tel:+919876543210" },
                    { icon: Mail,     label: "Email",     value: "arun@thecpicoach.com",     href: "mailto:arun@thecpicoach.com" },
                    { icon: MapPin,   label: "Location",  value: "Mumbai, India (Worldwide)", href: null },
                    { icon: Globe,    label: "LinkedIn",  value: "Arun Hariharan",           href: "#" },
                    { icon: Calendar, label: "Calendar",  value: "Book a 30-min call",       href: "#" },
                  ].map((item) => {
                    const Icon = item.icon;
                    const content = (
                      <div
                        style={{
                          display: "flex", alignItems: "center", gap: 14,
                          padding: "16px 18px", borderRadius: 14,
                          border: "1px solid rgba(10,10,10,0.07)",
                          transition: "all 0.2s",
                          background: "#fff",
                          textDecoration: "none",
                          cursor: item.href ? "pointer" : "default",
                        }}
                        onMouseEnter={(e) => {
                          if (item.href) {
                            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,26,26,0.25)";
                            (e.currentTarget as HTMLElement).style.background = "rgba(255,26,26,0.02)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = "rgba(10,10,10,0.07)";
                          (e.currentTarget as HTMLElement).style.background = "#fff";
                        }}
                      >
                        <div style={{
                          width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                          background: "rgba(255,26,26,0.07)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          color: "#FF1A1A",
                        }}>
                          <Icon size={16} />
                        </div>
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(10,10,10,0.35)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>
                            {item.label}
                          </div>
                          <div style={{ fontSize: 14, fontWeight: 600, color: "#0A0A0A" }}>{item.value}</div>
                        </div>
                        {item.href && <ArrowRight size={14} color="rgba(10,10,10,0.2)" style={{ marginLeft: "auto" }} />}
                      </div>
                    );
                    return item.href ? (
                      <a key={item.label} href={item.href} style={{ textDecoration: "none", display: "block" }}>{content}</a>
                    ) : (
                      <div key={item.label}>{content}</div>
                    );
                  })}
                </div>

                {/* Availability note */}
                <div style={{
                  padding: "20px 22px", borderRadius: 16, background: "#F7F7F7",
                  borderLeft: "3px solid #FF1A1A",
                }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#0A0A0A", marginBottom: 6 }}>
                    Typical Response Time
                  </div>
                  <p style={{ fontSize: 13, color: "rgba(10,10,10,0.5)", lineHeight: 1.6 }}>
                    We respond to all enquiries within 24 business hours. For urgent board or security
                    matters, please call directly.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.1 }}
                style={{
                  padding: "40px", borderRadius: 24,
                  border: "1px solid rgba(10,10,10,0.07)",
                  background: "#fff",
                  boxShadow: "0 4px 40px rgba(0,0,0,0.05)",
                }}
              >
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-12 gap-5"
                  >
                    <div style={{
                      width: 64, height: 64, borderRadius: "50%",
                      background: "rgba(255,26,26,0.1)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Send size={28} color="#FF1A1A" />
                    </div>
                    <div>
                      <h3 className="font-black text-[#0A0A0A] mb-2" style={{ fontSize: 22 }}>Thank You!</h3>
                      <p style={{ fontSize: 15, color: "rgba(10,10,10,0.5)", lineHeight: 1.7 }}>
                        Your message has been received. Arun&apos;s team will be in touch within 24 hours.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="font-black text-[#0A0A0A] mb-6" style={{ fontSize: 20, letterSpacing: "-0.02em" }}>
                      Book a Consultation
                    </h3>
                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(10,10,10,0.4)", textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 6 }}>
                            Full Name *
                          </label>
                          <input
                            required name="name" value={form.name} onChange={handleChange}
                            placeholder="Arun Hariharan" style={inputStyle}
                            onFocus={(e) => { e.currentTarget.style.borderColor = "#FF1A1A"; }}
                            onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(10,10,10,0.12)"; }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(10,10,10,0.4)", textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 6 }}>
                            Company *
                          </label>
                          <input
                            required name="company" value={form.company} onChange={handleChange}
                            placeholder="Your Organisation" style={inputStyle}
                            onFocus={(e) => { e.currentTarget.style.borderColor = "#FF1A1A"; }}
                            onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(10,10,10,0.12)"; }}
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(10,10,10,0.4)", textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 6 }}>
                            Designation
                          </label>
                          <input
                            name="designation" value={form.designation} onChange={handleChange}
                            placeholder="CEO / CISO / Director" style={inputStyle}
                            onFocus={(e) => { e.currentTarget.style.borderColor = "#FF1A1A"; }}
                            onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(10,10,10,0.12)"; }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(10,10,10,0.4)", textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 6 }}>
                            Email *
                          </label>
                          <input
                            required type="email" name="email" value={form.email} onChange={handleChange}
                            placeholder="you@company.com" style={inputStyle}
                            onFocus={(e) => { e.currentTarget.style.borderColor = "#FF1A1A"; }}
                            onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(10,10,10,0.12)"; }}
                          />
                        </div>
                      </div>

                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(10,10,10,0.4)", textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 6 }}>
                          Phone
                        </label>
                        <input
                          type="tel" name="phone" value={form.phone} onChange={handleChange}
                          placeholder="+91 98765 43210" style={inputStyle}
                          onFocus={(e) => { e.currentTarget.style.borderColor = "#FF1A1A"; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(10,10,10,0.12)"; }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(10,10,10,0.4)", textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 6 }}>
                          Service Interested In
                        </label>
                        <select
                          name="service" value={form.service} onChange={handleChange}
                          style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
                          onFocus={(e) => { e.currentTarget.style.borderColor = "#FF1A1A"; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(10,10,10,0.12)"; }}
                        >
                          <option value="">Select a service...</option>
                          {services.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>

                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(10,10,10,0.4)", textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 6 }}>
                          Tell Us About Your Challenge *
                        </label>
                        <textarea
                          required name="message" value={form.message} onChange={handleChange}
                          rows={4} placeholder="Describe your goals, current challenges or what you'd like to achieve..."
                          style={{ ...inputStyle, resize: "vertical", minHeight: 110 }}
                          onFocus={(e) => { e.currentTarget.style.borderColor = "#FF1A1A"; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(10,10,10,0.12)"; }}
                        />
                      </div>

                      <button
                        type="submit"
                        className="flex items-center justify-center gap-2 font-semibold"
                        style={{
                          padding: "14px 28px", borderRadius: 999, border: "none",
                          background: "#FF1A1A", color: "#fff", fontSize: 15,
                          cursor: "pointer", transition: "background 0.2s, transform 0.15s",
                          boxShadow: "0 8px 32px rgba(255,26,26,0.35)",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.background = "#e01515";
                          (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.background = "#FF1A1A";
                          (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                        }}
                      >
                        Book Consultation <Send size={15} />
                      </button>

                      <p style={{ fontSize: 12, color: "rgba(10,10,10,0.3)", textAlign: "center", lineHeight: 1.6 }}>
                        By submitting, you agree to be contacted by The CPi Coach regarding your enquiry.
                        We never share your information with third parties.
                      </p>
                    </form>
                  </>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
