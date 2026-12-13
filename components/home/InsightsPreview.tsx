"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/lib/data/insights";

export default function InsightsPreview() {
  const preview = articles.slice(0, 3);

  return (
    <section className="section-py relative" style={{ background: "#F7F7F7" }}>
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
              <span className="label-text text-[#FF1A1A]">Articles &amp; Thought Leadership</span>
            </div>
            <h2 className="section-heading text-[#0A0A0A]">
              Articles by <span style={{ color: "#FF1A1A" }}>Arun Hariharan.</span>
            </h2>
          </div>
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 font-semibold flex-shrink-0"
            style={{ fontSize: 14, color: "#0A0A0A", textDecoration: "none" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#FF1A1A"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#0A0A0A"; }}
          >
            View All Articles
            <ArrowUpRight size={15} />
          </Link>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(300px,100%), 1fr))", gap: 20 }}>
          {preview.map((article, i) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="group"
              style={{
                background: "#fff",
                borderRadius: 20,
                border: "1px solid rgba(10,10,10,0.07)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "all 0.22s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(-4px)";
                el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              <div className="h-0.5 w-0 group-hover:w-full transition-all duration-300"
                style={{ background: article.accent }} />
              <div style={{ padding: 24, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                <span style={{
                  display: "inline-flex", alignItems: "center",
                  fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase",
                  padding: "5px 10px", borderRadius: 999, marginBottom: 14,
                  color: article.accent, background: `${article.accent}10`,
                  border: `1px solid ${article.accent}25`,
                }}>
                  {article.category}
                </span>
                <h3
                  className="font-bold text-[#0A0A0A] leading-snug mb-3"
                  style={{
                    fontSize: 17,
                    fontFamily: "var(--font-serif), 'Times New Roman', serif",
                    flexGrow: 1,
                  }}
                >
                  {article.title}
                </h3>
                <p style={{
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: "rgba(10,10,10,0.5)",
                  marginBottom: 20,
                  fontFamily: "var(--font-serif), 'Times New Roman', serif",
                }}>
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: 12, color: "rgba(10,10,10,0.4)", fontWeight: 500 }}>
                    {article.readTime} · {article.date}
                  </span>
                  <Link href={`/articles/${article.slug}`}
                    style={{
                      width: 32, height: 32, borderRadius: "50%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: `${article.accent}12`, color: article.accent,
                      textDecoration: "none",
                    }}>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
