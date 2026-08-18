import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const spring = { type: "spring" as const, stiffness: 80, damping: 20, mass: 0.9 };

const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Work", href: "#showcase" },
  { label: "Why Us", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const kitLinks = [
  { label: "Mobile UI Kit", slug: "mobile-ui-kit" },
  { label: "Web Dashboard", slug: "web-dashboard" },
  { label: "Design System", slug: "design-system" },
  { label: "Component Library", slug: "component-library" },
  { label: "UI Flows", slug: "ui-flows" },
  { label: "Prototype Kit", slug: "prototype-kit" },
];

const socialLinks = ["Twitter", "Dribbble", "LinkedIn", "Behance"];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "#080808" }}>
      {/* CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ ...spring }}
        className="border-b"
        style={{
          borderColor: "rgba(255,255,255,0.06)",
          padding: "5rem 2rem",
          textAlign: "center",
          background: "linear-gradient(180deg,rgba(202,255,71,0.03) 0%,transparent 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.1 }}
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#CAFF47", marginBottom: "1.5rem" }}
          >
            Ready to get started?
          </motion.div>
          <div style={{ overflow: "hidden", marginBottom: "2rem" }}>
            <motion.h2
              initial={{ clipPath: "inset(0 0 100% 0)", y: 50 }}
              whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.12 }}
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.03em", color: "#F0EDE6" }}
            >
              Great design is<br />a competitive advantage.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.24 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <a
              href="#products"
              onClick={(e) => { e.preventDefault(); scrollTo("products"); }}
              className="group inline-flex items-center gap-2 hover:bg-[#d8ff6a] transition-colors duration-200"
              style={{ background: "#CAFF47", color: "#080808", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9375rem", fontWeight: 700, padding: "1rem 2rem" }}
            >
              Browse Kits
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}
              className="inline-flex items-center gap-2 hover:border-white/20 hover:bg-white/[0.03] transition-all duration-200"
              style={{ border: "1px solid rgba(255,255,255,0.1)", color: "#F0EDE6", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9375rem", fontWeight: 600, padding: "1rem 2rem" }}
            >
              Custom Project
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="lg:col-span-1"
          >
            <Link
              to="/"
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.875rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#F0EDE6", display: "block", marginBottom: "1rem" }}
            >
              LAYER<span style={{ color: "#CAFF47" }}>AT</span>
            </Link>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", lineHeight: 1.7, color: "#888880", marginBottom: "1.5rem" }}>
              Design systems and UI kits for ambitious teams. Remote studio working worldwide.
            </p>
            <div className="flex gap-4 flex-wrap">
              {socialLinks.map((s) => (
                <a key={s} href="#" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.58rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#888880" }}
                  className="hover:text-[#F0EDE6] transition-colors duration-200">
                  {s}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Studio links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.06 }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#888880", marginBottom: "1.25rem" }}>
              Studio
            </div>
            <div className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <a key={l.label} href={l.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(l.href.replace("#", "")); }}
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9375rem", color: "#888880", fontWeight: 500 }}
                  className="hover:text-[#F0EDE6] transition-colors duration-200 cursor-pointer">
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Kits links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.12 }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#888880", marginBottom: "1.25rem" }}>
              Kits &amp; Products
            </div>
            <div className="flex flex-col gap-3">
              {kitLinks.map((l) => (
                <Link key={l.label} to={`/products/${l.slug}`}
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9375rem", color: "#888880", fontWeight: 500 }}
                  className="hover:text-[#F0EDE6] transition-colors duration-200">
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.18 }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#888880", marginBottom: "1.25rem" }}>
              Stay in the loop
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", lineHeight: 1.65, color: "#888880", marginBottom: "1rem" }}>
              New kits, design insights, and studio updates — no noise.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="your@email.com"
                style={{ flex: 1, background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)", borderRight: "none", color: "#F0EDE6", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", padding: "0.75rem 1rem", outline: "none", minWidth: 0 }}
              />
              <button
                className="hover:bg-[#d8ff6a] transition-colors duration-200 shrink-0"
                style={{ background: "#CAFF47", color: "#080808", fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 700, padding: "0.75rem 1rem", border: "none", cursor: "pointer" }}
              >
                Go
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-16 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#888880" }}>
            © 2026 LAYERAT Design Studio. All rights reserved.
          </span>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <a key={l} href="#" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#888880" }}
                className="hover:text-[#F0EDE6] transition-colors duration-200">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
