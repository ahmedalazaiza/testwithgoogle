import { motion } from "motion/react";

const spring = { type: "spring" as const, stiffness: 80, damping: 20, mass: 0.9 };

const testimonials = [
  {
    quote: "LAYERAT delivered a design system that our engineering team actually wanted to use. The token architecture was flawless and the Figma-to-code consistency was unlike anything we'd seen from previous vendors.",
    name: "Sarah Chen",
    role: "VP of Product",
    company: "FinanceOS",
    avatar: "SC",
    accent: "#CAFF47",
  },
  {
    quote: "We went from no design system to a fully documented, production-deployed component library in five weeks. The process was transparent, fast, and the output was genuinely world-class.",
    name: "Marcus Webb",
    role: "Head of Design",
    company: "Vantage Analytics",
    avatar: "MW",
    accent: "#7B68EE",
  },
  {
    quote: "The mobile UI kit we purchased saved our startup three months of design work. The quality was exceptional and the support during implementation was above and beyond.",
    name: "Priya Nair",
    role: "Co-founder & CEO",
    company: "Arkade Studio",
    avatar: "PN",
    accent: "#4A90E2",
  },
];

const brands = ["FinanceOS", "Vantage", "Arkade Studio", "Meridian Labs", "Orbit Health", "ClearPath"];

export function Testimonials() {
  return (
    <section className="py-28 lg:py-36" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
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
              Client Feedback
            </span>
          </motion.div>
          <div style={{ overflow: "hidden" }}>
            <motion.h2
              initial={{ clipPath: "inset(0 0 100% 0)", y: 50 }}
              whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.08 }}
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.03em", color: "#F0EDE6" }}
            >
              Words from<br />our clients
            </motion.h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-px" style={{ background: "rgba(255,255,255,0.05)" }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 80, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ ...spring, delay: i * 0.1 }}
              style={{
                background: "#111111",
                padding: "2.5rem 2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "4rem", lineHeight: 1, color: t.accent, opacity: 0.4, marginBottom: "-0.5rem" }}>
                &ldquo;
              </div>

              <blockquote style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", lineHeight: 1.75, color: "#C8C5BE", flex: 1 }}>
                {t.quote}
              </blockquote>

              <div style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

              <div className="flex items-center gap-3">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: i * 0.1 + 0.3 }}
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: "2.5rem",
                    height: "2.5rem",
                    background: t.accent + "20",
                    border: `1px solid ${t.accent}30`,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.65rem",
                    letterSpacing: "0.05em",
                    color: t.accent,
                  }}
                >
                  {t.avatar}
                </motion.div>
                <div>
                  <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "0.9375rem", fontWeight: 600, color: "#F0EDE6" }}>
                    {t.name}
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#888880" }}>
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand logos */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.1 }}
          className="mt-20"
        >
          <p className="text-center mb-10" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#888880" }}>
            Trusted by teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {brands.map((co, i) => (
              <motion.span
                key={co}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring, delay: i * 0.06 }}
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "1.125rem", fontWeight: 700, color: "rgba(255,255,255,0.15)", letterSpacing: "-0.02em" }}
              >
                {co}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
