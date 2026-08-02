"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { Clock, ArrowRight, Send } from "lucide-react";
import { articles, categories } from "@/lib/data/insights";

export default function InsightsPage() {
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
            style={{ maxWidth: 640 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Knowledge Hub</span>
            </div>
            <h1 className="page-heading text-[#0A0A0A] mb-5">
              Insights &amp; <span style={{ color: "#FF1A1A" }}>Perspectives.</span>
            </h1>
            <p className="body-text" style={{ maxWidth: 520 }}>
              Practical guidance on business excellence, corporate governance and
              cybersecurity — written from 30 years of hands-on experience.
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
                  color: activeCategory === cat ? "#fff" : "rgba(10,10,10,0.5)",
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
                  href={`/insights/${article.slug}`}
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
                    <div style={{ padding: "24px 24px 20px" }}>
                      <div className="flex items-center justify-between mb-4">
                        <span style={{
                          padding: "4px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700,
                          background: `${article.accent}12`, color: article.accent,
                          textTransform: "uppercase", letterSpacing: "0.07em",
                        }}>
                          {article.category}
                        </span>
                        <div className="flex items-center gap-1.5" style={{ color: "rgba(10,10,10,0.35)" }}>
                          <Clock size={12} />
                          <span style={{ fontSize: 12, fontWeight: 500 }}>{article.readTime}</span>
                        </div>
                      </div>

                      <h3 className="font-bold text-[#0A0A0A] mb-3 leading-snug" style={{ fontSize: 17 }}>
                        {article.title}
                      </h3>
                      <p style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(10,10,10,0.45)", marginBottom: 20 }}>
                        {article.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <span style={{ fontSize: 12, color: "rgba(10,10,10,0.3)", fontWeight: 500 }}>
                          {article.date}
                        </span>
                        <div className="flex items-center gap-1.5" style={{ color: article.accent, fontWeight: 700, fontSize: 13 }}>
                          Read More <ArrowRight size={13} />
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

      {/* Newsletter CTA */}
      <section className="section-py" style={{ background: "#F7F7F7" }}>
        <div className="container-xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Newsletter</span>
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
            </div>
            <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", fontWeight: 900, letterSpacing: "-0.02em", color: "#0A0A0A", marginBottom: 12 }}>
              Stay Ahead of the Curve.
            </h2>
            <p className="body-text mb-8" style={{ maxWidth: 420, margin: "0 auto 32px" }}>
              Monthly insights on business excellence, governance and cybersecurity — straight from Arun Hariharan.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  padding: "20px 28px", borderRadius: 16, background: "rgba(255,26,26,0.06)",
                  border: "1px solid rgba(255,26,26,0.2)", display: "inline-block",
                }}
              >
                <p style={{ fontSize: 15, fontWeight: 600, color: "#FF1A1A" }}>
                  You&apos;re in. Watch your inbox.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}
                style={{ display: "flex", gap: 8, maxWidth: 420, margin: "0 auto" }}
                className="flex-col sm:flex-row"
              >
                <input
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  style={{
                    flex: 1, padding: "13px 16px", borderRadius: 999, fontSize: 15,
                    border: "1px solid rgba(10,10,10,0.12)", background: "#fff", color: "#0A0A0A",
                    outline: "none", fontFamily: "inherit",
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "#FF1A1A"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(10,10,10,0.12)"; }}
                />
                <button
                  type="submit"
                  style={{
                    padding: "13px 22px", borderRadius: 999, border: "none",
                    background: "#FF1A1A", color: "#fff", fontSize: 14, fontWeight: 600,
                    cursor: "pointer", display: "flex", alignItems: "center", gap: 6, flexShrink: 0,
                    boxShadow: "0 4px 20px rgba(255,26,26,0.3)", transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e01515"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
                >
                  Subscribe <Send size={14} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
