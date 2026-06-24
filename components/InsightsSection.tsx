"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    category: "Business Excellence",
    title: "Why Continuous Improvement Must Be a Culture, Not a Program",
    excerpt: "Organisations that treat improvement as a one-time initiative consistently underperform those that embed it into their DNA. Here is how to make it permanent.",
    readTime: "6 min read",
    accent: "#FF1A1A",
  },
  {
    category: "Corporate Governance",
    title: "The Board's Role in Driving Organisational Transformation",
    excerpt: "Boards that go beyond compliance and actively champion transformation create significantly more value. A look at what effective board governance looks like in 2024.",
    readTime: "8 min read",
    accent: "#0A0A0A",
  },
  {
    category: "Cybersecurity",
    title: "ISO 27001 is Not Just a Certificate — It is a Strategic Capability",
    excerpt: "Too many organisations treat ISO 27001 as a box-ticking exercise. Those who truly embed it gain a durable competitive and regulatory advantage.",
    readTime: "5 min read",
    accent: "#FF1A1A",
  },
  {
    category: "Leadership",
    title: "How CEOs Can Lead Quality Without Being Quality Experts",
    excerpt: "Quality is a leadership discipline, not a technical one. The most effective quality transformations are always led from the top — by people who ask the right questions.",
    readTime: "7 min read",
    accent: "#0A0A0A",
  },
  {
    category: "Innovation",
    title: "Structured Innovation: How to Move Beyond the Ideation Workshop",
    excerpt: "Innovation programs fail when they stop at ideas. Building a systematic innovation capability requires process, governance and a culture that tolerates intelligent risk.",
    readTime: "9 min read",
    accent: "#FF1A1A",
  },
  {
    category: "Quality Management",
    title: "Lean Six Sigma in the Age of Digital Transformation",
    excerpt: "Traditional Lean Six Sigma principles remain as powerful as ever — but applying them to digital processes and data pipelines requires updated thinking.",
    readTime: "6 min read",
    accent: "#0A0A0A",
  },
];

export default function InsightsSection() {
  return (
    <section id="insights" className="section-py relative overflow-hidden" style={{ background: "#F7F7F7" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right,transparent,rgba(10,10,10,0.07),transparent)" }} />

      <div className="container-xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Insights</span>
            </div>
            <h2 className="section-heading text-[#0A0A0A]">
              Thinking for <span style={{ color: "#FF1A1A" }}>Leaders.</span>
            </h2>
          </div>
          <p className="body-text sm:text-right" style={{ maxWidth: 280 }}>
            Perspectives on excellence, governance, cybersecurity and transformation from Arun Hariharan.
          </p>
        </motion.div>

        {/* Articles grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="group"
              style={{
                background: "#fff",
                borderRadius: 20,
                border: "1px solid rgba(10,10,10,0.07)",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.22s ease",
                display: "flex",
                flexDirection: "column",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(-4px)";
                el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.08)";
                el.style.borderColor = "rgba(10,10,10,0.12)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
                el.style.borderColor = "rgba(10,10,10,0.07)";
              }}
            >
              {/* Top accent bar */}
              <div
                className="h-0.5 w-0 group-hover:w-full transition-all duration-300"
                style={{ background: article.accent }}
              />

              <div style={{ padding: "24px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                {/* Category */}
                <div style={{ marginBottom: 14 }}>
                  <span
                    style={{
                      display: "inline-flex", alignItems: "center",
                      fontSize: 10, fontWeight: 700,
                      letterSpacing: "0.14em", textTransform: "uppercase",
                      padding: "5px 10px", borderRadius: 999,
                      color: article.accent,
                      background: `${article.accent}10`,
                      border: `1px solid ${article.accent}25`,
                    }}
                  >
                    {article.category}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="font-black text-[#0A0A0A] leading-snug mb-3"
                  style={{ fontSize: 15, transition: "color 0.2s" }}
                >
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(10,10,10,0.4)", flexGrow: 1, marginBottom: 20 }}>
                  {article.excerpt}
                </p>

                {/* Footer */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 11, color: "rgba(10,10,10,0.3)", fontWeight: 500 }}>
                    {article.readTime}
                  </span>
                  <div
                    style={{
                      width: 30, height: 30, borderRadius: "50%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: `${article.accent}12`,
                      color: article.accent,
                      opacity: 0,
                      transform: "translateX(-6px)",
                      transition: "all 0.22s ease",
                    }}
                    className="group-hover:opacity-100 group-hover:translate-x-0"
                  >
                    <ArrowUpRight size={13} />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.25 }}
          style={{ textAlign: "center", marginTop: 40 }}
        >
          <button
            style={{
              padding: "12px 28px",
              border: "1.5px solid rgba(10,10,10,0.12)",
              borderRadius: 999,
              background: "transparent",
              color: "#0A0A0A",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(10,10,10,0.35)";
              el.style.background = "rgba(10,10,10,0.03)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(10,10,10,0.12)";
              el.style.background = "transparent";
            }}
          >
            View All Insights
          </button>
        </motion.div>
      </div>
    </section>
  );
}
