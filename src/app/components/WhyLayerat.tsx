import { motion } from "motion/react";
import { Zap, Shield, Code2, Rocket } from "lucide-react";

const spring = { type: "spring" as const, stiffness: 80, damping: 20, mass: 0.9 };

const features = [
  { icon: Rocket, label: "Production-Ready", title: "Ships to production, not just Figma", body: "Every kit is built with real implementations in mind. Components come with dev-ready specifications, code snippets, and handoff notes so nothing gets lost in translation.", accent: "#CAFF47" },
  { icon: Shield, label: "Enterprise-Grade", title: "Scalable from 5 to 500 people", body: "Our design systems are built for teams that grow. Token architecture, contribution guidelines, version control, and governance workflows included.", accent: "#7B68EE" },
  { icon: Code2, label: "Design + Dev", title: "Figma and code, always in sync", body: "We deliver in both design and code. Figma components, React/Next.js code, and Storybook documentation — all kept in sync throughout the project.", accent: "#4A90E2" },
  { icon: Zap, label: "Fast Delivery", title: "Go from brief to live in weeks", body: "Our studio-grade process means you get high-quality, decision-ready work without the months-long agency timelines. Most projects ship in 2–6 weeks.", accent: "#50C878" },
];

const bigStats = [
  { n: "7+", l: "Years of experience" },
  { n: "120+", l: "Happy clients" },
  { n: "$2M+", l: "Revenue driven for clients" },
  { n: "2–6wk", l: "Average delivery time" },
];

export function WhyLayerat() {
  return (
    <section id="why" className="py-28 lg:py-36" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={spring}
              className="flex items-center gap-3 mb-5"
            >
              <div className="w-6 h-px" style={{ background: "#CAFF47" }} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#CAFF47" }}>
                Why LAYERAT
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
                Design at the<br />speed of ambition
              </motion.h2>
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.18 }}
            className="flex items-end"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.0625rem", lineHeight: 1.75, color: "#888880" }}
          >
            We&apos;re not a typical design agency. We&apos;re a studio obsessed with the craft of systems —
            building the kind of work that makes engineering teams say &ldquo;finally&rdquo; and product teams say &ldquo;ship it.&rdquo;
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(255,255,255,0.05)" }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 80, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ ...spring, delay: i * 0.09 }}
                style={{ background: "#111111", padding: "2.5rem 2rem" }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: i * 0.09 + 0.2 }}
                  className="mb-6 inline-flex items-center justify-center"
                  style={{ width: "2.75rem", height: "2.75rem", background: f.accent + "15", border: `1px solid ${f.accent}25` }}
                >
                  <Icon size={18} color={f.accent} />
                </motion.div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.58rem", letterSpacing: "0.2em", textTransform: "uppercase", color: f.accent, marginBottom: "0.75rem" }}>
                  {f.label}
                </div>
                <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "1.25rem", fontWeight: 700, lineHeight: 1.2, color: "#F0EDE6", marginBottom: "1rem" }}>
                  {f.title}
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", lineHeight: 1.7, color: "#888880" }}>
                  {f.body}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Big number strip */}
        <div className="mt-px grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(255,255,255,0.05)" }}>
          {bigStats.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: i * 0.08 }}
              style={{ background: "#0e0e0e", padding: "2rem" }}
            >
              <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2rem, 4vw, 3.25rem)", fontWeight: 800, lineHeight: 1, color: "#CAFF47", marginBottom: "0.5rem" }}>
                {s.n}
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "#888880" }}>
                {s.l}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
