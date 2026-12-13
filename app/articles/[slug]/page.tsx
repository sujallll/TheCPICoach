"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { use } from "react";
import { Clock, ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { getArticleBySlug, articles } from "@/lib/data/insights";
import CTABanner from "@/components/ui/CTABanner";
import { notFound } from "next/navigation";

const articleContent: Record<string, string[]> = {
  default: [
    "In today's rapidly evolving business landscape, organisations that master the fundamentals of their discipline consistently outperform those that chase the latest trends. The principles that drive sustainable excellence have remained remarkably constant over three decades of practice.",
    "The most common mistake leaders make is treating improvement as a project rather than a culture. Projects have start and end dates; culture is perpetual. When improvement becomes embedded in how people think, act and make decisions, the results compound in ways that no single initiative ever could.",
    "This requires a fundamental shift in leadership philosophy — from directing to enabling, from controlling to coaching, from measuring outputs to building capabilities. The leader's job is to create the conditions in which excellence naturally emerges.",
    "The organisations I have worked with that achieved lasting transformation share three characteristics: clear strategic intent, disciplined execution systems, and a genuine commitment to developing their people. These are not complex concepts, but they are difficult to sustain without consistent leadership focus.",
    "Excellence is not a destination. It is a direction. The goal is not to achieve a perfect state but to build an organisation that gets measurably better every single year — in quality, efficiency, customer satisfaction, employee capability and competitive position.",
    "Start with a clear baseline. You cannot improve what you do not measure. Define the metrics that matter most for your organisation's strategic success and establish an honest picture of where you are today. Only then can you chart a credible path forward.",
    "Build small wins. Transformation fatigue is real. Large, ambitious programmes often collapse under their own weight. Instead, identify the highest-leverage changes you can make in the next 90 days and execute them with discipline. Small wins build momentum and credibility — the essential fuel for sustained change.",
    "The organisations that will thrive in the next decade are those building the capability for continuous improvement today. Not as a programme, but as a way of being.",
  ],
};

function getContent(slug: string): string[] {
  return articleContent[slug] || articleContent["default"];
}

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== slug && a.category === article.category).slice(0, 2);
  const otherRelated = articles.filter((a) => a.slug !== slug && a.category !== article.category).slice(0, 2 - related.length);
  const relatedArticles = [...related, ...otherRelated].slice(0, 2);

  const content = getContent(slug);

  return (
    <>
      {/* Article Hero */}
      <section className="page-hero relative bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 grid-bg-dark opacity-30 pointer-events-none" />
        <motion.div
          animate={{ opacity: [0.12, 0.25, 0.12] }}
          transition={{ duration: 9, repeat: Infinity }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 60% 65% at 70% 35%, ${article.accent}30 0%, transparent 65%)` }}
        />
        <div className="container-xl relative z-10">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-8"
          >
            <Link href="/articles" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.45)", fontSize: 13, fontWeight: 500, transition: "color 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.45)"; }}
            >
              <ArrowLeft size={14} /> Articles
            </Link>
            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 13 }}>/</span>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{article.category}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            style={{ maxWidth: 780 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span style={{
                padding: "5px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700,
                background: `${article.accent}22`, color: article.accent,
                textTransform: "uppercase", letterSpacing: "0.07em", border: `1px solid ${article.accent}40`,
              }}>
                {article.category}
              </span>
            </div>
            <h1
              className="page-heading text-white mb-6"
              style={{ fontFamily: "var(--font-serif), 'Times New Roman', serif" }}
            >
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2" style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
                <Calendar size={13} /> <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2" style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
                <Clock size={13} /> <span>{article.readTime}</span>
              </div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
                By Arun Hariharan
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Body */}
      <section className="section-py bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-3 gap-16">

            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
              >
                <p style={{
                  fontSize: 20,
                  lineHeight: 1.75,
                  color: "rgba(10,10,10,0.75)",
                  fontWeight: 500,
                  marginBottom: 32,
                  borderLeft: `3px solid ${article.accent}`,
                  paddingLeft: 20,
                  fontFamily: "var(--font-serif), 'Times New Roman', serif",
                }}>
                  {article.excerpt}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  {content.map((para, i) => (
                    <p key={i} style={{
                      fontSize: 18,
                      lineHeight: 1.8,
                      color: "rgba(10,10,10,0.65)",
                      fontFamily: "var(--font-serif), 'Times New Roman', serif",
                    }}>
                      {para}
                    </p>
                  ))}
                </div>

                {/* Author bio */}
                <div style={{
                  marginTop: 52, padding: "28px 32px", borderRadius: 20,
                  background: "#F7F7F7", border: "1px solid rgba(10,10,10,0.07)",
                  display: "flex", gap: 16, alignItems: "flex-start",
                }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14, background: "#FF1A1A", flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 4px 16px rgba(255,26,26,0.3)",
                  }}>
                    <span className="text-white font-bold" style={{ fontSize: 22, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>A</span>
                  </div>
                  <div>
                    <div className="font-bold text-[#0A0A0A]" style={{ fontSize: 17, marginBottom: 4, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>
                      Arun Hariharan
                    </div>
                    <div style={{ fontSize: 13, color: "rgba(10,10,10,0.45)", marginBottom: 10 }}>
                      Founder, The CPi Coach — Published Author, Certified Corporate Director, Board Advisor
                    </div>
                    <p style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(10,10,10,0.55)", fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>
                      Arun has spent 30+ years guiding organisations across cybersecurity &amp; GRC, corporate governance and business excellence.
                      His insights are drawn from hands-on work with 100+ organisations across industries worldwide.
                    </p>
                    <Link href="/about" style={{ display: "inline-flex", alignItems: "center", gap: 5, marginTop: 12, color: "#FF1A1A", fontSize: 13, fontWeight: 700, textDecoration: "none" }}>
                      View Full Profile <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                style={{ position: "sticky", top: 100 }}
              >
                {/* Related Articles */}
                {relatedArticles.length > 0 && (
                  <div style={{ marginBottom: 32 }}>
                    <div className="flex items-center gap-2 mb-5">
                      <div style={{ width: 20, height: 1, background: "#FF1A1A" }} />
                      <span className="label-text text-[#FF1A1A]">Related Articles</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {relatedArticles.map((rel) => (
                        <Link key={rel.slug} href={`/articles/${rel.slug}`} style={{ textDecoration: "none" }}>
                          <div style={{
                            padding: "16px 18px", borderRadius: 16,
                            border: "1px solid rgba(10,10,10,0.07)",
                            transition: "all 0.2s", background: "#fff",
                          }}
                            onMouseEnter={(e) => {
                              (e.currentTarget as HTMLElement).style.borderColor = "rgba(10,10,10,0.15)";
                              (e.currentTarget as HTMLElement).style.transform = "translateX(3px)";
                            }}
                            onMouseLeave={(e) => {
                              (e.currentTarget as HTMLElement).style.borderColor = "rgba(10,10,10,0.07)";
                              (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
                            }}
                          >
                            <div style={{ height: 2, background: rel.accent, borderRadius: 1, marginBottom: 10, width: 32 }} />
                            <div className="font-bold text-[#0A0A0A] leading-snug" style={{ fontSize: 14, marginBottom: 6, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>{rel.title}</div>
                            <div className="flex items-center gap-1.5" style={{ color: "rgba(10,10,10,0.4)", fontSize: 12 }}>
                              <Clock size={11} /> {rel.readTime}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Consultation Card */}
                <div style={{
                  padding: "28px", borderRadius: 20, background: "#0A0A0A",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}>
                  <div className="text-white font-bold mb-2" style={{ fontSize: 18, lineHeight: 1.25, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>
                    Discuss with Arun Hariharan
                  </div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, marginBottom: 20, fontFamily: "var(--font-serif), 'Times New Roman', serif" }}>
                    Get hands-on advisory tailored to your organisation's specific governance, cybersecurity or excellence challenges.
                  </p>
                  <Link href="/contact"
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                      padding: "12px 20px", borderRadius: 999, fontSize: 13, fontWeight: 600,
                      background: "#FF1A1A", color: "#fff", textDecoration: "none",
                      boxShadow: "0 4px 20px rgba(255,26,26,0.4)",
                    }}
                  >
                    Book a Consultation <ArrowRight size={13} />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        heading="Apply These Insights to Your Organisation"
        sub="Engage Arun Hariharan for board advisory, cybersecurity governance or business excellence transformation."
        primaryLabel="Schedule a Consultation"
        primaryHref="/contact"
        secondaryLabel="View All Articles"
        secondaryHref="/articles"
      />
    </>
  );
}
