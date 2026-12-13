"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { label: "Home",                href: "/"              },
  { label: "Cybersecurity & GRC", href: "/cybersecurity" },
  { label: "Services",            href: "/services"      },
  { label: "About",               href: "/about"         },
  { label: "Articles",            href: "/articles"      },
  { label: "Contact",             href: "/contact"       },
];

// Flow: a) Cybersecurity & GRC, b) Corporate Governance, c) Business Excellence
const servicesList = [
  "Cybersecurity & GRC Advisory",
  "ISO 27001 & SOC 2 Readiness",
  "DPDP 2023 & Compliance Programs",
  "Phishing & Human Risk Workshops",
  "Board Advisory & Corporate Governance",
  "Continuous Permanent Improvement",
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer style={{ background: "#0A0A0A", borderTop: "1px solid rgba(255,255,255,0.06)" }} className="relative overflow-hidden">
      <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(255,26,26,0.4), transparent)" }} />

      <div className="container-xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link href="/" className="inline-flex mb-6 group" style={{ textDecoration: "none" }}>
                <img
                  src="/cpi_coach_logo.png"
                  alt="The CPi Coach"
                  style={{
                    height: 44,
                    width: "auto",
                    objectFit: "contain",
                    display: "block",
                    transition: "opacity 0.2s",
                  }}
                  className="group-hover:opacity-75"
                />
              </Link>

              <p style={{
                fontSize: 15,
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.45)",
                maxWidth: 380,
                marginBottom: 28,
                fontFamily: "var(--font-serif), 'Times New Roman', serif",
              }}>
                Helping organisations build cybersecurity resilience, world-class corporate governance,
                regulatory compliance and continuous permanent improvement.
              </p>

              <div className="flex items-center gap-3">
                <a
                  href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 group"
                  style={{
                    padding: "8px 16px", borderRadius: 10,
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.6)", fontSize: 13, fontWeight: 600,
                    textDecoration: "none", transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(255,255,255,0.3)";
                    el.style.color = "#fff";
                    el.style.background = "rgba(255,255,255,0.06)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(255,255,255,0.1)";
                    el.style.color = "rgba(255,255,255,0.6)";
                    el.style.background = "transparent";
                  }}
                >
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                  </svg>
                  LinkedIn
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href="mailto:contact@thecpicoach.com"
                  className="flex items-center gap-2 group"
                  style={{
                    padding: "8px 16px", borderRadius: 10,
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.6)", fontSize: 13, fontWeight: 600,
                    textDecoration: "none", transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(255,255,255,0.3)";
                    el.style.color = "#fff";
                    el.style.background = "rgba(255,255,255,0.06)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(255,255,255,0.1)";
                    el.style.color = "rgba(255,255,255,0.6)";
                    el.style.background = "transparent";
                  }}
                >
                  <Mail size={13} />
                  Email
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 20 }}>
              Navigation
            </h4>
            <nav style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {quickLinks.map((link) => (
                <Link
                  key={link.label} href={link.href}
                  style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#fff"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.45)"; }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Practice Areas */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 20 }}>
              Practice Areas
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {servicesList.map((s) => (
                <span key={s} style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>{s}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom */}
        <div style={{ marginTop: 56, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.06)" }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>
            © 2025 The CPi Coach. All rights reserved. Founded by Arun Hariharan.
          </p>
          <button onClick={scrollToTop}
            className="flex items-center gap-2 group"
            style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", background: "none", border: "none", cursor: "pointer", transition: "color 0.2s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#fff"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.35)"; }}
          >
            Back to top
            <div style={{
              width: 24, height: 24, borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "border-color 0.2s",
            }}>
              <ArrowUpRight size={10} style={{ transform: "rotate(-45deg)" }} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
