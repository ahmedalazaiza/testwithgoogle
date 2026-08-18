import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Layers } from "lucide-react";

const stats = [
  { value: "300+", label: "UI Components" },
  { value: "50+", label: "Enterprise Projects" },
  { value: "12+", label: "Industries" },
  { value: "4.9★", label: "Client Rating" },
];

const swatches = ["#CAFF47","#F0EDE6","#080808","#1A1A1A","#888880","#4A90E2","#7B68EE","#50C878","#FF6B6B","#F5A623"];

const spring = { type: "spring" as const, stiffness: 90, damping: 22, mass: 0.9 };

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  // Parallax transforms for floating cards
  const cardY1 = useTransform(scrollY, [0, 600], [0, -100]);
  const cardY2 = useTransform(scrollY, [0, 600], [0, -55]);
  const cardY3 = useTransform(scrollY, [0, 600], [0, -80]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 500], [0, 80]);

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex flex-col justify-center pt-28 pb-20 overflow-hidden">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      {/* Lime glow */}
      <div
        className="absolute -top-20 right-[10%] w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(202,255,71,0.06) 0%,transparent 70%)" }}
      />

      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full"
      >
        <div className="grid lg:grid-cols-[1fr_440px] gap-16 xl:gap-24 items-center">
          {/* ── LEFT ── */}
          <div>
            {/* Eyebrow — slides in from left */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...spring, delay: 0.05 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-8 h-px" style={{ background: "#CAFF47" }} />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.65rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#CAFF47",
                }}
              >
                LAYERAT Design Studio — Est. 2024
              </span>
            </motion.div>

            {/* Headline — clip-path reveal per line */}
            <div style={{ overflow: "hidden", marginBottom: "0.1rem" }}>
              <motion.div
                initial={{ clipPath: "inset(0 0 100% 0)", y: 48 }}
                animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
                transition={{ ...spring, delay: 0.12 }}
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(3.5rem, 9vw, 8rem)",
                  fontWeight: 800,
                  lineHeight: 0.93,
                  letterSpacing: "-0.03em",
                  color: "#F0EDE6",
                }}
              >
                Design
              </motion.div>
            </div>
            <div style={{ overflow: "hidden", marginBottom: "0.1rem" }}>
              <motion.div
                initial={{ clipPath: "inset(0 0 100% 0)", y: 48 }}
                animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
                transition={{ ...spring, delay: 0.2 }}
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(3.5rem, 9vw, 8rem)",
                  fontWeight: 800,
                  lineHeight: 0.93,
                  letterSpacing: "-0.03em",
                  color: "#CAFF47",
                }}
              >
                Systems
              </motion.div>
            </div>
            <div style={{ overflow: "hidden", marginBottom: "2rem" }}>
              <motion.div
                initial={{ clipPath: "inset(0 0 100% 0)", y: 48 }}
                animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
                transition={{ ...spring, delay: 0.28 }}
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(3.5rem, 9vw, 8rem)",
                  fontWeight: 800,
                  lineHeight: 0.93,
                  letterSpacing: "-0.03em",
                  color: "#F0EDE6",
                }}
              >
                That Ship.
              </motion.div>
            </div>

            {/* Sub — slides up */}
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.38 }}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1.125rem",
                lineHeight: 1.75,
                color: "#888880",
                maxWidth: "32rem",
                marginBottom: "2.5rem",
              }}
            >
              We craft premium UI design systems, component libraries, and digital products
              for ambitious teams — from ready-to-ship kits to full enterprise systems.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.48 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2.5 hover:bg-[#d8ff6a] transition-colors duration-200"
                style={{
                  background: "#CAFF47",
                  color: "#080808",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  letterSpacing: "0.03em",
                  padding: "1rem 2rem",
                }}
              >
                Browse Kits
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 hover:border-white/20 hover:bg-white/[0.03] transition-all duration-200"
                style={{
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#F0EDE6",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  padding: "1rem 2rem",
                }}
              >
                Custom Project
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.6 }}
              className="grid grid-cols-4 gap-6 mt-16 pt-8"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)", maxWidth: "36rem" }}
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.65 + i * 0.07 }}
                >
                  <div
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontSize: "1.9rem",
                      fontWeight: 800,
                      color: "#F0EDE6",
                      lineHeight: 1,
                    }}
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.58rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#888880",
                      marginTop: "6px",
                    }}
                  >
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT — parallax floating cards ── */}
          <div className="hidden lg:block relative" style={{ height: "520px" }}>
            {/* Badge */}
            <motion.div
              style={{ y: cardY1 }}
              initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: 12 }}
              transition={{ ...spring, delay: 0.55 }}
              className="absolute -top-5 -right-5 w-16 h-16 flex items-center justify-center z-10"
              style={{ background: "#CAFF47" }}
            >
              <Layers size={22} color="#080808" />
            </motion.div>

            {/* Card 1 — Color Tokens */}
            <motion.div
              style={{ y: cardY1 }}
              initial={{ opacity: 0, x: 80, rotate: 0 }}
              animate={{ opacity: 1, x: 0, rotate: -2 }}
              transition={{ ...spring, delay: 0.45 }}
              className="absolute top-0 left-0 right-8"
              style={{
                background: "#111111",
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "1.5rem",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#CAFF47",
                  marginBottom: "1rem",
                }}
              >
                DS — Color Tokens
              </div>
              <div className="grid grid-cols-5 gap-2 mb-4">
                {swatches.map((c) => (
                  <div key={c} style={{ aspectRatio: "1", background: c, borderRadius: "2px" }} />
                ))}
              </div>
              <div className="flex gap-2">
                {[["PRIMARY","#CAFF47","#080808"],["NEUTRAL","#F0EDE6","#080808"]].map(([l,bg,fg]) => (
                  <div
                    key={l}
                    className="flex-1 flex items-center justify-center"
                    style={{ height:"2rem", background: bg, fontFamily:"'JetBrains Mono',monospace", fontSize:"0.55rem", letterSpacing:"0.15em", color: fg }}
                  >
                    {l}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Card 2 — Typography */}
            <motion.div
              style={{ y: cardY2 }}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0, rotate: 1.5 }}
              transition={{ ...spring, delay: 0.55 }}
              className="absolute left-8 right-0"
              style={{
                top: "210px",
                background: "#0e0e0e",
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "1.25rem 1.5rem",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#888880",
                  marginBottom: "0.75rem",
                }}
              >
                Typography System
              </div>
              <div style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontSize:"3.5rem", fontWeight:800, lineHeight:1, color:"#F0EDE6" }}>
                Aa
              </div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.8rem", color:"#888880", marginTop:"4px" }}>DM Sans — Body 16px</div>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.7rem", color:"#CAFF47", marginTop:"3px" }}>01 — Mono Labels</div>
            </motion.div>

            {/* Card 3 — Components */}
            <motion.div
              style={{ y: cardY3 }}
              initial={{ opacity: 0, x: 70 }}
              animate={{ opacity: 1, x: 0, rotate: -1 }}
              transition={{ ...spring, delay: 0.65 }}
              className="absolute left-0 right-4"
              style={{
                top: "370px",
                background: "#111111",
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "1.25rem",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#888880",
                  marginBottom: "0.75rem",
                }}
              >
                Component Library
              </div>
              <div className="flex gap-2 mb-3">
                {[{ l:"BTN", bg:"#CAFF47", color:"#080808" }, { l:"GHOST", bg:"transparent", color:"#F0EDE6", border:"rgba(255,255,255,0.2)" }, { l:"OUTLINE", bg:"transparent", color:"#CAFF47", border:"rgba(202,255,71,0.4)" }].map((b) => (
                  <div
                    key={b.l}
                    style={{ height:"2rem", padding:"0 0.75rem", background:b.bg, border:b.border ? `1px solid ${b.border}` : "none", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.6rem", letterSpacing:"0.1em", color:b.color, display:"flex", alignItems:"center" }}
                  >
                    {b.l}
                  </div>
                ))}
              </div>
              <div style={{ height:"6px", background:"#1A1A1A", borderRadius:"3px", overflow:"hidden", marginBottom:"8px" }}>
                <div style={{ width:"70%", height:"100%", background:"#CAFF47", borderRadius:"3px" }} />
              </div>
              <div className="flex items-center gap-2">
                <div style={{ width:"10px", height:"10px", borderRadius:"50%", background:"#CAFF47" }} />
                <div style={{ flex:1, height:"22px", background:"#1A1A1A", borderRadius:"2px" }} />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scrolling ticker */}
      <div
        className="mt-24 border-t border-b overflow-hidden"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap py-4"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#888880",
                padding: "0 2rem",
              }}
            >
              UI Design Systems &nbsp;·&nbsp; Component Libraries &nbsp;·&nbsp; Mobile Apps &nbsp;·&nbsp; Web Dashboards &nbsp;·&nbsp; Prototypes &nbsp;·&nbsp; Enterprise Products &nbsp;·&nbsp;
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
