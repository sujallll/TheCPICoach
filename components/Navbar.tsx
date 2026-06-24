"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home",      href: "#home" },
  { label: "About",     href: "#about" },
  { label: "Services",  href: "#services" },
  { label: "Expertise", href: "#expertise" },
  { label: "Insights",  href: "#insights" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active,   setActive]   = useState("home");
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const ids = ["home","about","services","expertise","insights","contact"];
      let cur = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goto = (href: string) => {
    setOpen(false);
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center"
      style={{ paddingTop: "20px", paddingLeft: "20px", paddingRight: "20px" }}
    >
      {/*
        Spec:
          width 85%  |  max-width 1300px  |  height 72px
          border-radius 999px  |  logo left  |  nav center  |  cta right
          40px gap between nav items
      */}
      <div
        className="relative flex items-center justify-between transition-all duration-500"
        style={{
          width: "85%",
          maxWidth: "1300px",
          height: "72px",
          borderRadius: "999px",
          paddingLeft: "24px",
          paddingRight: "24px",
          background: scrolled ? "rgba(13,13,13,0.98)" : "rgba(13,13,13,0.94)",
          border: "1px solid rgba(255,255,255,0.07)",
          backdropFilter: "blur(16px)",
          boxShadow: scrolled ? "0 8px 40px rgba(0,0,0,0.35)" : "none",
        }}
      >
        {/* ── Logo ── */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); goto("#home"); }}
          className="flex items-center gap-3 flex-shrink-0 group"
        >
          <div
            className="flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200"
            style={{
              width: 36, height: 36,
              borderRadius: "10px",
              background: "#FF1A1A",
              boxShadow: "0 4px 12px rgba(255,26,26,0.4)",
              position: "relative",
            }}
          >
            <span className="text-white font-black text-sm leading-none">C</span>
            <span
              style={{
                position: "absolute", inset: 4,
                border: "1px solid rgba(255,255,255,0.35)",
                borderRadius: 6,
                pointerEvents: "none",
              }}
            />
          </div>
          <div className="hidden sm:block">
            <div className="text-white font-bold text-[14px] leading-none mb-0.5">The CPi Coach</div>
            <div className="text-white/35 font-medium" style={{ fontSize: 10, letterSpacing: "0.1em" }}>
              CONTINUOUS IMPROVEMENT
            </div>
          </div>
        </a>

        {/* ── Nav — absolutely centered ── */}
        <nav
          className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2"
          style={{ gap: "4px" }}
        >
          {navItems.map((item) => {
            const isActive = active === item.href.replace("#", "");
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => { e.preventDefault(); goto(item.href); }}
                style={{
                  padding: "8px 20px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: isActive ? "#fff" : "rgba(255,255,255,0.5)",
                  border: isActive
                    ? "1.5px solid rgba(255,255,255,0.32)"
                    : "1.5px solid transparent",
                  background: isActive ? "rgba(255,255,255,0.06)" : "transparent",
                  transition: "all 0.18s ease",
                  whiteSpace: "nowrap",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) (e.currentTarget as HTMLElement).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  if (!isActive) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)";
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* ── CTA + Mobile toggle ── */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); goto("#contact"); }}
            className="hidden md:inline-flex items-center font-bold whitespace-nowrap"
            style={{
              padding: "10px 24px",
              borderRadius: "999px",
              fontSize: "13.5px",
              background: "#FF1A1A",
              color: "#fff",
              boxShadow: "0 4px 16px rgba(255,26,26,0.35)",
              transition: "all 0.18s ease",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e01515"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
          >
            Book Consultation
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{   opacity: 0, y: -8,  scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute left-5 right-5 bg-[#0d0d0d]/98 backdrop-blur-xl border border-white/8 rounded-2xl p-3 shadow-2xl"
            style={{ top: "88px" }}
          >
            {[...navItems, { label: "Contact", href: "#contact" }].map((item, i) => (
              <motion.a
                key={item.label}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.035 }}
                href={item.href}
                onClick={(e) => { e.preventDefault(); goto(item.href); }}
                className="flex items-center py-3 px-4 text-white/60 hover:text-white hover:bg-white/6 rounded-xl transition-all text-sm font-medium"
                style={{ textDecoration: "none" }}
              >
                {item.label}
              </motion.a>
            ))}
            <div className="h-px bg-white/8 my-2" />
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); goto("#contact"); }}
              className="flex items-center justify-center py-3 rounded-xl text-sm font-bold text-white"
              style={{ background: "#FF1A1A", textDecoration: "none" }}
            >
              Book Consultation
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
