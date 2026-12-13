"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home",          href: "/"             },
  { label: "Cybersecurity", href: "/cybersecurity"},
  { label: "Services",       href: "/services"     },
  { label: "About",         href: "/about"        },
  { label: "Articles",      href: "/articles"     },
  { label: "Contact",       href: "/contact"      },
];

export default function Navbar() {
  const pathname  = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center"
      style={{ paddingTop: 14, paddingLeft: 14, paddingRight: 14 }}
    >
      <div
        className="relative flex items-center justify-between transition-all duration-500"
        style={{
          width: "92%",
          maxWidth: 1320,
          height: 66,
          borderRadius: 999,
          paddingLeft: 20,
          paddingRight: 20,
          background: scrolled ? "rgba(10,10,10,0.98)" : "rgba(10,10,10,0.92)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: scrolled ? "0 8px 40px rgba(0,0,0,0.4)" : "none",
        }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center flex-shrink-0 group" style={{ textDecoration: "none" }}>
          <img
            src="/cpi_coach_logo.png"
            alt="The CPi Coach"
            style={{
              height: 40,
              width: "auto",
              objectFit: "contain",
              display: "block",
              transition: "opacity 0.2s",
            }}
            className="group-hover:opacity-85"
          />
        </Link>

        {/* Desktop nav — absolutely centered */}
        <nav
          className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2"
          style={{ gap: 4 }}
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                style={{
                  padding: "7px 16px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: active ? 600 : 500,
                  color: active ? "#fff" : "rgba(255,255,255,0.55)",
                  border: active ? "1.5px solid rgba(255,255,255,0.28)" : "1.5px solid transparent",
                  background: active ? "rgba(255,255,255,0.08)" : "transparent",
                  transition: "all 0.18s ease",
                  whiteSpace: "nowrap",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  if (!active) (e.currentTarget as HTMLElement).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  if (!active) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)";
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center font-bold whitespace-nowrap"
            style={{
              padding: "9px 22px",
              borderRadius: 999,
              fontSize: 13,
              background: "#FF1A1A",
              color: "#fff",
              textDecoration: "none",
              boxShadow: "0 4px 16px rgba(255,26,26,0.35)",
              transition: "background 0.18s ease",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e01515"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#FF1A1A"; }}
          >
            Book Consultation
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white p-2 rounded-full"
            style={{ transition: "background 0.15s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{   opacity: 0, y: -8,  scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute left-4 right-4 shadow-2xl"
            style={{
              top: 86,
              background: "rgba(10,10,10,0.98)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 20,
              padding: 12,
            }}
          >
            {navItems.map((item, i) => {
              const active = isActive(item.href);
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={item.href}
                    style={{
                      display: "flex", alignItems: "center",
                      padding: "12px 16px",
                      borderRadius: 12,
                      fontSize: 15, fontWeight: active ? 700 : 500,
                      color: active ? "#fff" : "rgba(255,255,255,0.65)",
                      background: active ? "rgba(255,255,255,0.08)" : "transparent",
                      textDecoration: "none",
                      transition: "all 0.15s",
                    }}
                  >
                    {item.label}
                    {active && (
                      <span style={{
                        marginLeft: "auto",
                        width: 6, height: 6, borderRadius: "50%",
                        background: "#FF1A1A",
                      }} />
                    )}
                  </Link>
                </motion.div>
              );
            })}
            <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "8px 0" }} />
            <Link
              href="/contact"
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: "12px 16px",
                borderRadius: 12,
                fontSize: 14, fontWeight: 700,
                color: "#fff",
                background: "#FF1A1A",
                textDecoration: "none",
              }}
            >
              Book Consultation
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
