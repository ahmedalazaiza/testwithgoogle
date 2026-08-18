import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const spring = { type: "spring" as const, stiffness: 80, damping: 20, mass: 0.9 };

const works = [
  {
    id: "01",
    client: "FinanceOS",
    type: "Enterprise Design System",
    description:
      "Built a full-scale design system for a leading fintech platform — 400+ components, design tokens, accessibility standards, and developer handoff documentation across 12 product teams.",
    tags: ["Design System", "Fintech", "Enterprise"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop&auto=format",
    year: "2024",
    accent: "#CAFF47",
  },
  {
    id: "02",
    client: "Arkade Studio",
    type: "Mobile App UI Kit",
    description:
      "Comprehensive mobile UI kit for a B2C gaming platform — 100+ screens including onboarding, marketplace, leaderboards, and social feeds. Delivered in 3 weeks.",
    tags: ["Mobile", "Gaming", "B2C"],
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=1200&h=800&fit=crop&auto=format",
    year: "2024",
    accent: "#7B68EE",
  },
  {
    id: "03",
    client: "Vantage Analytics",
    type: "Web Dashboard System",
    description:
      "End-to-end dashboard design for an enterprise analytics platform — 60+ template screens, complex data visualization components, and a full dark-mode first approach.",
    tags: ["Dashboard", "Analytics", "SaaS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&auto=format",
    year: "2025",
    accent: "#4A90E2",
  },
];

function ShowcaseItem({ work, index }: { work: typeof works[0]; index: number }) {
  const reverse = index % 2 !== 0;
  return (
    <div className={`grid lg:grid-cols-2 gap-0 items-stretch ${reverse ? "lg:[direction:rtl]" : ""}`}>
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? 80 : -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ ...spring, delay: 0.05 }}
        className="relative overflow-hidden"
        style={{ minHeight: "440px", direction: "ltr" }}
      >
        <img
          src={work.image}
          alt={`${work.client} project`}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
          style={{ filter: "grayscale(40%) brightness(0.65)" }}
          onMouseEnter={(e) => (e.currentTarget.style.filter = "grayscale(0%) brightness(0.82)")}
          onMouseLeave={(e) => (e.currentTarget.style.filter = "grayscale(40%) brightness(0.65)")}
        />
        <div
          className="absolute top-6 right-6"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: work.accent,
            background: "#080808",
            border: `1px solid ${work.accent}30`,
            padding: "4px 10px",
          }}
        >
          {work.year}
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? -80 : 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ ...spring, delay: 0.12 }}
        className="flex flex-col justify-center"
        style={{
          background: "#111111",
          border: "1px solid rgba(255,255,255,0.07)",
          padding: "3rem",
          direction: "ltr",
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.2em", color: "#888880" }}>
            {work.id}
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.58rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: work.accent,
              background: work.accent + "15",
              padding: "3px 8px",
            }}
          >
            {work.type}
          </span>
        </div>

        {/* Clip-path reveal on client name */}
        <div style={{ overflow: "hidden", marginBottom: "1rem" }}>
          <motion.h3
            initial={{ clipPath: "inset(0 0 100% 0)", y: 40 }}
            whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.2 }}
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.75rem)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#F0EDE6",
            }}
          >
            {work.client}
          </motion.h3>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.28 }}
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.9375rem",
            lineHeight: 1.75,
            color: "#888880",
            marginBottom: "2rem",
          }}
        >
          {work.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.34 }}
          className="flex flex-wrap gap-2 mb-6"
        >
          {work.tags.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.58rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#888880",
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "3px 10px",
              }}
            >
              {t}
            </span>
          ))}
        </motion.div>

        <motion.a
          href="#contact"
          onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.42 }}
          className="inline-flex items-center gap-2 group w-fit"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: work.accent,
            paddingTop: "1rem",
            borderTop: `1px solid ${work.accent}20`,
          }}
        >
          Start a Similar Project
          <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </motion.a>
      </motion.div>
    </div>
  );
}

export function Showcase() {
  return (
    <section id="showcase" className="py-28 lg:py-36" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="flex items-center gap-3 mb-5"
          >
            <div className="w-6 h-px" style={{ background: "#CAFF47" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#CAFF47" }}>
              Selected Work
            </span>
          </motion.div>
          <div style={{ overflow: "hidden" }}>
            <motion.h2
              initial={{ clipPath: "inset(0 0 100% 0)", y: 50 }}
              whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.1 }}
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                fontWeight: 800,
                lineHeight: 1.0,
                letterSpacing: "-0.03em",
                color: "#F0EDE6",
              }}
            >
              Enterprise work<br />that moves fast
            </motion.h2>
          </div>
        </div>

        <div className="flex flex-col gap-px" style={{ background: "rgba(255,255,255,0.05)" }}>
          {works.map((w, i) => (
            <ShowcaseItem key={w.id} work={w} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
