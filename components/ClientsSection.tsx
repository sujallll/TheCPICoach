"use client";

import { motion } from "framer-motion";

/* ------------------------------------------------------------------ *
 *  Each "logo" = a small mark + wordmark, mimicking a real brand logo  *
 * ------------------------------------------------------------------ */

type Client = {
  name: string;
  abbr: string;
  shape: "rounded" | "circle" | "hex" | "sharp";
  nameStyle?: string;
};

const row1: Client[] = [
  { name: "Haldia Petrochemicals",      abbr: "HP", shape: "rounded" },
  { name: "GRP Ltd.",                   abbr: "GR", shape: "sharp"   },
  { name: "KFintech",                   abbr: "KF", shape: "circle"  },
  { name: "Nippon India Life Insurance",abbr: "NL", shape: "hex"     },
  { name: "Bharti AirTel",             abbr: "BA", shape: "rounded" },
];

const row2: Client[] = [
  { name: "NeGD, Govt. of India",       abbr: "NG", shape: "sharp"   },
  { name: "Nippon India Mutual Fund",   abbr: "NM", shape: "circle"  },
  { name: "RPG Industries",             abbr: "RP", shape: "hex"     },
  { name: "Nuclear Power Corp. India",  abbr: "NP", shape: "rounded" },
  { name: "Ernst & Young",              abbr: "EY", shape: "sharp"   },
];

/* Small brand mark */
function Mark({ abbr, shape }: { abbr: string; shape: Client["shape"] }) {
  const base = "w-9 h-9 flex items-center justify-center flex-shrink-0 bg-[#0A0A0A]/8";
  const radius =
    shape === "circle"  ? "rounded-full" :
    shape === "rounded" ? "rounded-lg" :
    shape === "hex"     ? "rounded-xl rotate-[15deg]" :
    "rounded-md";

  return (
    <div className={`${base} ${radius}`}>
      <span className={`text-[10px] font-black text-[#0A0A0A]/55 leading-none ${shape === "hex" ? "-rotate-[15deg]" : ""}`}>
        {abbr}
      </span>
    </div>
  );
}

/* Single logo pill */
function LogoItem({ client }: { client: Client }) {
  return (
    <span className="inline-flex items-center gap-2.5 flex-shrink-0 mx-6 group cursor-default">
      <Mark abbr={client.abbr} shape={client.shape} />
      <span
        className={`text-[15px] font-semibold text-[#0A0A0A]/32 whitespace-nowrap group-hover:text-[#0A0A0A]/65 transition-colors duration-300 ${client.nameStyle ?? ""}`}
      >
        {client.name}
      </span>
    </span>
  );
}

/* Vertical divider */
const Divider = () => (
  <span className="w-px h-7 bg-[#0A0A0A]/8 flex-shrink-0 mx-2 self-center" />
);

/* Marquee row */
function MarqueeRow({ items, direction, speed = 38 }: { items: Client[]; direction: "ltr" | "rtl"; speed?: number }) {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden w-full py-3">
      {/* Fade masks */}
      <div
        className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right,#fff 0%,transparent 100%)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left,#fff 0%,transparent 100%)" }}
      />

      <div
        className={direction === "ltr" ? "marquee-ltr" : "marquee-rtl"}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((client, i) => (
          <span key={i} className="inline-flex items-center">
            <LogoItem client={client} />
            <Divider />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export default function ClientsSection() {
  return (
    <section className="section-py bg-white border-y border-[#0A0A0A]/5 overflow-hidden">

      {/* Label */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center text-[10px] font-black tracking-[0.3em] uppercase text-[#0A0A0A]/28 mb-10"
      >
        Clients &amp; Organizations Worked With
      </motion.p>

      {/* Row 1 — LTR */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mb-2"
      >
        <MarqueeRow items={row1} direction="ltr" speed={42} />
      </motion.div>

      {/* Row 2 — RTL */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.18 }}
      >
        <MarqueeRow items={row2} direction="rtl" speed={34} />
      </motion.div>
    </section>
  );
}
