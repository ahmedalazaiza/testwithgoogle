import { motion } from "motion/react";

const spring = { type: "spring" as const, stiffness: 80, damping: 20, mass: 0.9 };

const steps = [
  { n: "01", title: "Discovery", body: "We start by deeply understanding your product, users, and team. A sharp brief saves weeks downstream — we ask the questions most studios skip." },
  { n: "02", title: "Strategy", body: "Architecture before aesthetics. We map out the component hierarchy, token system, and design principles before touching a single frame." },
  { n: "03", title: "Design", body: "Every component, every state, every edge case — crafted with intent. We work in Figma with live review sessions so you're never in the dark." },
  { n: "04", title: "Handoff & Ship", body: "Clean, annotated, code-ready files. We walk your engineering team through the system and stay available during implementation." },
];

export function Process() {
  return (
    <section
      id="process"
      className="py-28 lg:py-36"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "#0a0a0a" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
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
                How We Work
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
                A process built<br />for clarity
              </motion.h2>
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.2 }}
            className="flex items-end"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.0625rem", lineHeight: 1.75, color: "#888880" }}
          >
            No endless revision loops. No ambiguity. Our four-step process is designed to get you from
            brief to launch with the confidence that what you&apos;re building is right the first time.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(255,255,255,0.05)" }}>
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 90, scale: 0.93 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ ...spring, delay: i * 0.1 }}
              style={{ background: "#111111", padding: "2.5rem 2rem", position: "relative", overflow: "hidden" }}
            >
              {/* Big ghost number */}
              <div
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "7rem",
                  fontWeight: 800,
                  lineHeight: 1,
                  color: "rgba(255,255,255,0.03)",
                  position: "absolute",
                  top: "0.5rem",
                  right: "0.75rem",
                  userSelect: "none",
                  letterSpacing: "-0.04em",
                }}
              >
                {step.n}
              </div>

              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#CAFF47", marginBottom: "1.5rem" }}>
                Step {step.n}
              </div>

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "2rem" }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.3 }}
                style={{ height: "2px", background: "#CAFF47", marginBottom: "1.5rem" }}
              />

              <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.15, color: "#F0EDE6", marginBottom: "1rem" }}>
                {step.title}
              </h3>

              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", lineHeight: 1.75, color: "#888880" }}>
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
