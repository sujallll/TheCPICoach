"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { Clock, ArrowRight, Send, BookOpen } from "lucide-react";
import { articles, categories } from "@/lib/data/insights";

export default function ArticlesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filtered = activeCategory === "All"
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero relative bg-white overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
        <motion.div
          animate={{ opacity: [0.08, 0.18, 0.08] }}
          transition={{ duration: 9, repeat: Infinity }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 55% 60% at 80% 30%, rgba(255,26,26,0.12) 0%, transparent 65%)" }}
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
              <span className="label-text text-[#FF1A1A]">Articles &amp; Publications</span>
            </div>
            <h1 className="page-heading text-[#0A0A0A] mb-5">
              Articles by <span style={{ color: "#FF1A1A" }}>Arun Hariharan.</span>
            </h1>
            <p className="body-text" style={{ maxWidth: 580 }}>
              Practical frameworks, advisory insights and published papers across Cybersecurity &amp; GRC,
              Corporate Governance, and Continuous Permanent Improvement — distilled from 30+ years
              of hands-on board and executive advisory experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-py bg-white">
        <div className="container-xl">

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-2 mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "8px 18px", borderRadius: 999, fontSize: 13, fontWeight: 600,
                  border: "1px solid",
                  borderColor: activeCategory === cat ? "#FF1A1A" : "rgba(10,10,10,0.12)",
                  background: activeCategory === cat ? "#FF1A1A" : "transparent",
                  color: activeCategory === cat ? "#fff" : "rgba(10,10,10,0.55)",
                  cursor: "pointer", transition: "all 0.2s",
                }}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Articles Grid */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(320px,100%), 1fr))", gap: 24 }}
          >
            {filtered.map((article, i) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={`/articles/${article.slug}`}
                  style={{ textDecoration: "none", display: "block" }}
                >
                  <div
                    style={{
                      borderRadius: 24, border: "1px solid rgba(10,10,10,0.07)",
                      overflow: "hidden", background: "#fff", height: "100%",
                      transition: "all 0.25s", cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.transform = "translateY(-4px)";
                      el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.1)";
                      el.style.borderColor = "rgba(10,10,10,0.12)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.transform = "translateY(0)";
                      el.style.boxShadow = "none";
                      el.style.borderColor = "rgba(10,10,10,0.07)";
                    }}
                  >
                    {/* Accent bar */}
                    <div style={{ height: 3, background: article.accent }} />

                    {/* Card content */}
                    <div style={{ padding: "26px 26px 22px" }}>
                      <div className="flex items-center justify-between mb-4">
                        <span style={{
                          padding: "4px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700,
                          background: `${article.accent}12`, color: article.accent,
                          textTransform: "uppercase", letterSpacing: "0.07em",
                        }}>
                          {article.category}
                        </span>
                        <div className="flex items-center gap-1.5" style={{ color: "rgba(10,10,10,0.4)" }}>
                          <Clock size={12} />
                          <span style={{ fontSize: 12, fontWeight: 500 }}>{article.readTime}</span>
                        </div>
                      </div>

                      <h3
                        className="font-bold text-[#0A0A0A] mb-3 leading-snug"
                        style={{
                          fontSize: 18,
                          fontFamily: "var(--font-serif), 'Times New Roman', serif",
                        }}
                      >
                        {article.title}
                      </h3>
                      <p
                        style={{
                          fontSize: 14,
                          lineHeight: 1.7,
                          color: "rgba(10,10,10,0.5)",
                          marginBottom: 20,
                          fontFamily: "var(--font-serif), 'Times New Roman', serif",
                        }}
                      >
                        {article.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-2" style={{ borderTop: "1px solid rgba(10,10,10,0.05)" }}>
                        <span style={{ fontSize: 12, color: "rgba(10,10,10,0.4)", fontWeight: 500 }}>
                          {article.date} · By Arun Hariharan
                        </span>
                        <div className="flex items-center gap-1.5" style={{ color: article.accent, fontWeight: 700, fontSize: 13 }}>
                          Read Article <ArrowRight size={13} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Author note */}
      <section className="section-py" style={{ background: "#F7F7F7" }}>
        <div className="container-xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Author &amp; Publisher</span>
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
            </div>
            <h2 style={{
              fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
              fontWeight: 700,
              fontFamily: "var(--font-serif), 'Times New Roman', serif",
              color: "#0A0A0A",
              marginBottom: 12,
            }}>
              Published Author of 3 Books
            </h2>
            <p className="body-text mb-8" style={{ maxWidth: 540, margin: "0 auto 32px" }}>
              Arun Hariharan has authored three seminal books on business excellence,
              knowledge management and corporate governance adopted by organisations globally.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-semibold"
              style={{
                padding: "12px 24px", borderRadius: 999,
                background: "#0A0A0A", color: "#fff", fontSize: 14, textDecoration: "none",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#0A0A0A"; }}
            >
              Learn More in About Section
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
