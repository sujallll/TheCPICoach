"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Users, TrendingUp, Award, FileSearch, ArrowRight, BookOpen, ShieldAlert } from "lucide-react";

// Flow: a) Cybersecurity & GRC, b) Corporate Governance, c) Business Excellence
const servicePillars = [
  {
    no: "01",
    icon: ShieldAlert,
    category: "Cybersecurity & GRC",
    subtitle: "Core Practice · Board-Level Resilience",
    desc: "Protecting business value with ISO 27001 advisory, SOC 2 readiness, DPDP 2023 compliance, independent audits and GRC frameworks.",
    href: "/cybersecurity",
    featured: true,
  },
  {
    no: "02",
    icon: Users,
    category: "Corporate Governance",
    subtitle: "Board Advisory & C-Suite Coaching",
    desc: "Elevating board effectiveness, independent directorship, governance committee design, and one-on-one executive transformation coaching.",
    href: "/services#governance",
    featured: false,
  },
  {
    no: "03",
    icon: TrendingUp,
    category: "Business Excellence",
    subtitle: "Continuous Permanent Improvement",
    desc: "Embedding a permanent culture of quality, Lean Six Sigma, Balanced Scorecards, systematic innovation and organizational knowledge management.",
    href: "/services#excellence",
    featured: false,
  },
];

export default function ServicesPreview() {
  return (
    <section className="section-py bg-white relative">
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right,transparent,rgba(10,10,10,0.07),transparent)" }} />

      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Three Practice Pillars</span>
            </div>
            <h2 className="section-heading text-[#0A0A0A]">
              Transformation Across <span style={{ color: "#FF1A1A" }}>Three Pillars.</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 font-semibold flex-shrink-0"
            style={{ fontSize: 14, color: "#0A0A0A", textDecoration: "none" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#FF1A1A"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#0A0A0A"; }}
          >
            View Full Services Catalogue
            <ArrowRight size={15} />
          </Link>
        </motion.div>

        {/* 3 Pillars in strict order: Cybersecurity GRC -> Governance -> Business Excellence */}
        <div className="grid md:grid-cols-3 gap-6">
          {servicePillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group card-hover"
                style={{
                  padding: "32px 28px",
                  borderRadius: 24,
                  border: pillar.featured ? "1.5px solid rgba(255,26,26,0.3)" : "1px solid rgba(10,10,10,0.08)",
                  background: pillar.featured ? "rgba(255,26,26,0.015)" : "#fff",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0"
                  style={{
                    height: 3,
                    background: pillar.featured ? "#FF1A1A" : "transparent",
                    transition: "background 0.2s",
                  }}
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div style={{
                      width: 48, height: 48, borderRadius: 14,
                      background: pillar.featured ? "rgba(255,26,26,0.1)" : "rgba(10,10,10,0.05)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: pillar.featured ? "#FF1A1A" : "#0A0A0A",
                    }}>
                      <Icon size={22} />
                    </div>
                    <span className="label-text text-[#0A0A0A]/35">Pillar {pillar.no}</span>
                  </div>

                  <div className="text-xs font-bold text-[#FF1A1A] uppercase tracking-wider mb-1">
                    {pillar.subtitle}
                  </div>
                  <h3
                    className="font-bold text-[#0A0A0A] mb-3"
                    style={{
                      fontFamily: "var(--font-serif), 'Times New Roman', Times, serif",
                      fontSize: 22,
                      lineHeight: 1.25,
                    }}
                  >
                    {pillar.category}
                  </h3>
                  <p
                    className="body-text mb-6"
                    style={{ fontSize: 15, lineHeight: 1.7 }}
                  >
                    {pillar.desc}
                  </p>
                </div>

                <Link
                  href={pillar.href}
                  className="inline-flex items-center gap-2 font-bold group-hover:translate-x-1 transition-transform"
                  style={{
                    fontSize: 14,
                    color: pillar.featured ? "#FF1A1A" : "#0A0A0A",
                    textDecoration: "none",
                  }}
                >
                  Explore Pillar Details
                  <ArrowRight size={14} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
