"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Expertise", href: "#expertise" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Business Excellence",
  "Corporate Governance",
  "Cybersecurity Audits",
  "ISO 27001",
  "GRC Consulting",
  "Executive Coaching",
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/6 relative overflow-hidden">
      {/* Top glow line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#FF1A1A]/40 to-transparent" />

      <div className="container-xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Logo */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl bg-[#FF1A1A] flex items-center justify-center shadow-lg shadow-[#FF1A1A]/30">
                  <span className="text-white text-sm font-black">C</span>
                </div>
                <div>
                  <div className="text-white font-black text-base tracking-tight">The CPi Coach</div>
                  <div className="text-white/30 text-[10px] font-medium tracking-widest uppercase">Continuous Permanent Improvement</div>
                </div>
              </div>

              <p className="text-white/35 text-sm leading-relaxed max-w-xs mb-8">
                Helping organisations achieve operational excellence, stronger governance, cybersecurity resilience and sustainable growth.
              </p>

              {/* Social links */}
              <div className="flex items-center gap-3">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/8 hover:border-white/20 hover:bg-white/5 transition-all duration-200 text-white/50 hover:text-white text-xs font-medium"
                >
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  LinkedIn
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href="mailto:contact@thecpicoach.com"
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/8 hover:border-white/20 hover:bg-white/5 transition-all duration-200 text-white/50 hover:text-white text-xs font-medium"
                >
                  <Mail size={14} />
                  Email
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-white/60 text-xs font-bold tracking-[0.2em] uppercase mb-6">Navigation</h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-white/40 hover:text-white text-sm transition-colors duration-150 hover:translate-x-1 transform"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white/60 text-xs font-bold tracking-[0.2em] uppercase mb-6">Services</h4>
            <div className="space-y-3">
              {services.map((service) => (
                <div
                  key={service}
                  className="text-white/40 text-sm"
                >
                  {service}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} The CPi Coach. All rights reserved. Founded by Arun Hariharan.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-white/25 hover:text-white text-xs transition-colors duration-200"
          >
            Back to top
            <div className="w-6 h-6 rounded-full border border-white/10 group-hover:border-white/30 flex items-center justify-center transition-colors">
              <ArrowUpRight size={10} className="-rotate-45" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
