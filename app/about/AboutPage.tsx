"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Award, Users, Target, Star, CheckCircle, ArrowRight } from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";

const timeline = [
  { year: "1990s", title: "Quality Pioneer",       desc: "Began career championing quality management and continuous improvement across Indian industry." },
  { year: "2000s", title: "Published Author",      desc: "Released landmark books on quality, knowledge management and business excellence adopted by organisations worldwide." },
  { year: "2008",  title: "Corporate Director",    desc: "Qualified as a certified corporate director and began serving on boards as an independent advisor." },
  { year: "2014",  title: "Cybersecurity Expert",  desc: "Expanded practice into information security, GRC and ISO 27001 as digital threats became a board-level concern." },
  { year: "2018",  title: "Board Advisor",         desc: "Became sought-after board advisor guiding organisations through governance, risk and compliance transformation." },
  { year: "2022",  title: "The CPi Coach Founded", desc: "Launched The CPi Coach to deliver integrated business excellence, governance and cybersecurity advisory at scale." },
];

const credentials = [
  { icon: BookOpen,    label: "Published Author",            desc: "Author of 3 books on quality, governance and excellence adopted globally." },
  { icon: Award,       label: "Certified Corporate Director",desc: "Qualified independent director serving on boards across sectors." },
  { icon: Target,      label: "Business Excellence Expert",  desc: "30+ years driving organisational transformation at the highest level." },
  { icon: Users,       label: "Strategic Board Advisor",     desc: "Trusted advisor to CEOs, boards and C-suite leadership teams." },
  { icon: Star,        label: "Transformation Coach",        desc: "Executive coaching for peak organisational and leadership performance." },
  { icon: CheckCircle, label: "Cybersecurity & GRC Authority", desc: "ISO 27001, Six Sigma, risk management and compliance expertise." },
];

const stats = [
  { value: "30+", label: "Years" },
  { value: "100+", label: "Organisations" },
  { value: "3", label: "Books" },
  { value: "50+", label: "Boards" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero relative bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 grid-bg-dark opacity-30 pointer-events-none" />
        <motion.div
          animate={{ opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 55% 60% at 70% 40%, rgba(255,26,26,0.22) 0%, transparent 65%)" }}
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
              <span className="label-text text-[#FF1A1A]">The Founder</span>
            </div>
            <h1 className="page-heading text-white mb-5">
              Arun{" "}
              <span style={{ color: "#FF1A1A" }}>Hariharan.</span>
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", maxWidth: 580 }}>
              Globally recognised authority in business excellence, corporate governance
              and cybersecurity. 30+ years, 100+ organisations transformed.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-10 pt-10"
              style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              {stats.map((s) => (
                <div key={s.value}>
                  <div className="text-white font-black" style={{ fontSize: 32, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 500, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bio + Portrait */}
      <section className="section-py bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <div
                className="founder-img relative overflow-hidden rounded-3xl"
                style={{ background: "linear-gradient(145deg, #0A0A0A 0%, #1a1a1a 100%)", marginBottom: 24 }}
              >
                <div className="absolute inset-0 grid-bg-dark opacity-25" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
                  <div style={{
                    width: 80, height: 80, borderRadius: 22, background: "#FF1A1A",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 8px 32px rgba(255,26,26,0.4)", position: "relative",
                  }}>
                    <span className="text-white font-black" style={{ fontSize: 32 }}>A</span>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-bold" style={{ fontSize: 20 }}>Arun Hariharan</div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", marginTop: 6 }}>Founder, The CPi Coach</div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 px-10">
                    {["Author","Director","Advisor","Coach","Speaker"].map((t) => (
                      <span key={t} style={{
                        padding: "5px 12px", borderRadius: 999, fontSize: 11, fontWeight: 600,
                        border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.38)",
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="absolute -bottom-12 -right-12 rounded-full pointer-events-none"
                  style={{ width: 200, height: 200, background: "radial-gradient(circle, rgba(255,26,26,0.16) 0%, transparent 70%)" }} />
              </div>

              {/* Quote card */}
              <div style={{
                padding: "28px 32px", borderRadius: 20,
                border: "1px solid rgba(10,10,10,0.07)", background: "#F7F7F7", position: "relative",
              }}>
                <div style={{ fontSize: 56, fontWeight: 900, color: "rgba(255,26,26,0.12)", lineHeight: 1, position: "absolute", top: -12, left: 24 }}>
                  &ldquo;
                </div>
                <blockquote className="font-bold text-[#0A0A0A] tracking-tight" style={{ fontSize: 20, lineHeight: 1.35 }}>
                  Improvement is not an initiative.
                  <br />
                  <span style={{ color: "#FF1A1A" }}>It is a culture.</span>
                </blockquote>
                <div className="flex items-center gap-2 mt-4">
                  <div style={{ width: 24, height: 2, background: "#FF1A1A", borderRadius: 1 }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(10,10,10,0.4)" }}>Arun Hariharan</span>
                </div>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
                <span className="label-text text-[#FF1A1A]">Biography</span>
              </div>
              <h2 className="section-heading text-[#0A0A0A] mb-6">
                Founder &amp; <span style={{ color: "#FF1A1A" }}>Visionary.</span>
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 40 }}>
                <p className="body-text">
                  Arun Hariharan is a globally recognised authority in business excellence, corporate
                  governance and information security. With over 30 years of hands-on experience, he has
                  guided more than 100 organisations across industries to achieve transformational,
                  measurable results.
                </p>
                <p className="body-text">
                  A published author, certified corporate director and sought-after board advisor, Arun
                  brings a rare depth that combines strategic vision with hands-on implementation
                  expertise across quality, governance, cybersecurity and innovation.
                </p>
                <p className="body-text">
                  His philosophy — that improvement is not an initiative but a culture — has shaped the
                  way hundreds of leaders think about excellence, accountability and long-term performance.
                </p>
              </div>

              {/* Credentials */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 36 }}>
                {credentials.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <motion.div
                      key={c.label}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                      style={{
                        display: "flex", alignItems: "center", gap: 14,
                        padding: "14px 18px", borderRadius: 14,
                        border: "1px solid rgba(10,10,10,0.06)",
                        transition: "all 0.18s",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget;
                        el.style.borderColor = "rgba(255,26,26,0.18)";
                        el.style.background = "rgba(255,26,26,0.025)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget;
                        el.style.borderColor = "rgba(10,10,10,0.06)";
                        el.style.background = "transparent";
                      }}
                    >
                      <div style={{
                        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                        background: "rgba(10,10,10,0.05)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "rgba(10,10,10,0.45)",
                      }}>
                        <Icon size={16} />
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#0A0A0A" }}>{c.label}</div>
                        <div style={{ fontSize: 12, color: "rgba(10,10,10,0.38)", marginTop: 2 }}>{c.desc}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <Link href="/contact"
                className="inline-flex items-center gap-2 font-semibold group"
                style={{
                  padding: "13px 26px", borderRadius: 999,
                  background: "#0A0A0A", color: "#fff", fontSize: 15,
                  textDecoration: "none", transition: "background 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#0A0A0A"; }}
              >
                Work with Arun
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="section-py" style={{ background: "#F7F7F7" }}>
        <div className="container-xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="text-center mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
              <span className="label-text text-[#FF1A1A]">Career Journey</span>
              <div style={{ width: 28, height: 1, background: "#FF1A1A" }} />
            </div>
            <h2 className="section-heading text-[#0A0A0A]">
              30 Years of <span style={{ color: "#FF1A1A" }}>Impact.</span>
            </h2>
          </motion.div>

          <div style={{ maxWidth: 760, margin: "0 auto", position: "relative" }}>
            <div className="hidden md:block absolute top-0 bottom-0"
              style={{ left: 100, width: 1, background: "rgba(10,10,10,0.07)" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="flex gap-8 md:gap-12 items-start"
                >
                  <div className="flex-shrink-0 text-right hidden md:block" style={{ width: 80 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: i % 2 === 0 ? "#FF1A1A" : "rgba(10,10,10,0.35)" }}>
                      {item.year}
                    </span>
                  </div>
                  <div className="hidden md:block relative">
                    <div style={{
                      width: 12, height: 12, borderRadius: "50%",
                      background: i % 2 === 0 ? "#FF1A1A" : "#0A0A0A",
                      border: "3px solid #F7F7F7",
                      boxShadow: `0 0 0 2px ${i % 2 === 0 ? "rgba(255,26,26,0.35)" : "rgba(10,10,10,0.2)"}`,
                      marginTop: 4,
                    }} />
                  </div>
                  <div style={{
                    flex: 1, background: "#fff", borderRadius: 20,
                    border: "1px solid rgba(10,10,10,0.07)",
                    borderLeft: `3px solid ${i % 2 === 0 ? "#FF1A1A" : "#0A0A0A"}`,
                    padding: "20px 24px",
                  }}>
                    <div className="md:hidden label-text mb-1" style={{ color: "#FF1A1A" }}>{item.year}</div>
                    <div className="font-black text-[#0A0A0A] mb-1" style={{ fontSize: 16 }}>{item.title}</div>
                    <p style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(10,10,10,0.45)" }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        heading="Work Directly with Arun Hariharan"
        sub="Engage Arun for board advisory, executive coaching, consulting engagements or keynote speaking."
        primaryLabel="Book a Consultation"
        primaryHref="/contact"
        secondaryLabel="View Services"
        secondaryHref="/services"
      />
    </>
  );
}
