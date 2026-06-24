"use client";

import { motion } from "framer-motion";
import { Calendar, Mail, ArrowRight } from "lucide-react";

const trust = [
  "30+ Years Experience",
  "100+ Organisations",
  "Confidential & Personalised",
  "Board-Level Expertise",
];

export default function ContactSection() {
  return (
    <section id="contact" className="section-py relative overflow-hidden" style={{ background: "#0A0A0A" }}>
      <div className="absolute inset-0 grid-bg-dark opacity-30 pointer-events-none" />

      {/* Glow */}
      <motion.div
        animate={{ opacity: [0.2, 0.45, 0.2], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 65%, rgba(255,26,26,0.28) 0%, transparent 70%)",
        }}
      />

      {/* Rotating borders */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-12 right-12 pointer-events-none"
        style={{ width: 140, height: 140, border: "1px solid rgba(255,26,26,0.1)", borderRadius: 28 }}
      />
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-12 left-12 pointer-events-none"
        style={{ width: 100, height: 100, border: "1px solid rgba(255,26,26,0.08)", borderRadius: 22 }}
      />

      <div className="container-xl relative z-10">
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          >
            {/* Label */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Get Started</span>
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
            </div>

            {/* Headline */}
            <h2
              className="font-black text-white tracking-tight mb-6"
              style={{
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
              }}
            >
              Ready to Transform
              <br />
              <span style={{ color: "#FF1A1A" }}>Your Organisation?</span>
            </h2>

            <p
              className="text-white/45"
              style={{ fontSize: 17, lineHeight: 1.75, maxWidth: 540, margin: "0 auto 48px" }}
            >
              Whether you are looking to improve quality, strengthen governance, secure your organisation
              or drive transformation — let&apos;s start with a conversation.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
              <motion.a
                href="mailto:contact@thecpicoach.com"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2.5 font-semibold"
                style={{
                  padding: "14px 28px",
                  borderRadius: 999,
                  background: "#FF1A1A",
                  color: "#fff",
                  fontSize: 15,
                  textDecoration: "none",
                  boxShadow: "0 8px 32px rgba(255,26,26,0.4)",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e01515"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
              >
                <Calendar size={17} />
                Schedule Consultation
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                href="mailto:contact@thecpicoach.com"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 font-semibold"
                style={{
                  padding: "14px 28px",
                  borderRadius: 999,
                  border: "1.5px solid rgba(255,255,255,0.12)",
                  color: "#fff",
                  fontSize: 15,
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.28)";
                  el.style.background = "rgba(255,255,255,0.05)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.12)";
                  el.style.background = "transparent";
                }}
              >
                <Mail size={17} />
                Email Us
              </motion.a>
            </div>

            {/* Trust signals */}
            <div
              className="flex flex-wrap items-center justify-center gap-6 pt-8"
              style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
            >
              {trust.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2"
                  style={{ fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,0.3)" }}
                >
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#FF1A1A", flexShrink: 0 }} />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
