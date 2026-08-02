"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TrendingUp, Award, Shield, Users, BookOpen, Lightbulb, ArrowRight } from "lucide-react";

const services = [
  { icon: TrendingUp, label: "Business Excellence",    desc: "Drive continuous improvement across operations, quality and performance." },
  { icon: Award,      label: "Lean Six Sigma",         desc: "Eliminate waste and reduce variation with proven methodology." },
  { icon: Users,      label: "Corporate Governance",   desc: "Strengthen board effectiveness and strategic governance structures." },
  { icon: Shield,     label: "Executive Coaching",     desc: "One-on-one coaching for C-suite and senior leaders." },
  { icon: BookOpen,   label: "ISO Consulting",         desc: "ISO 9001, 14001, 27001 advisory and audit support." },
  { icon: Lightbulb,  label: "Knowledge Management",   desc: "Capture and leverage organisational knowledge for competitive advantage." },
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
              <span className="label-text text-[#FF1A1A]">What We Do</span>
            </div>
            <h2 className="section-heading text-[#0A0A0A]">
              Services Built for <span style={{ color: "#FF1A1A" }}>Excellence.</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 font-semibold flex-shrink-0"
            style={{ fontSize: 14, color: "#0A0A0A", textDecoration: "none" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#FF1A1A"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#0A0A0A"; }}
          >
            View All Services
            <ArrowRight size={15} />
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(240px,100%), 1fr))", gap: 20 }}
        >
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.label}
                variants={{
                  hidden:  { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
                }}
                className="group card-hover"
                style={{
                  padding: 24, borderRadius: 20,
                  border: "1px solid rgba(10,10,10,0.07)",
                  background: "#fff", position: "relative", overflow: "hidden",
                  cursor: "default",
                }}
              >
                <div className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ height: 2, background: "#FF1A1A", borderRadius: "20px 20px 0 0" }} />
                <div style={{
                  width: 44, height: 44, borderRadius: 12, marginBottom: 16,
                  background: "rgba(255,26,26,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#FF1A1A",
                }}>
                  <Icon size={20} />
                </div>
                <div className="card-title text-[#0A0A0A] mb-2">{svc.label}</div>
                <div className="card-body">{svc.desc}</div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-semibold"
            style={{
              padding: "13px 28px", borderRadius: 999,
              border: "1.5px solid rgba(10,10,10,0.12)",
              color: "#0A0A0A", fontSize: 15, textDecoration: "none",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(10,10,10,0.35)";
              el.style.background = "rgba(10,10,10,0.03)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(10,10,10,0.12)";
              el.style.background = "transparent";
            }}
          >
            View All Services
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
