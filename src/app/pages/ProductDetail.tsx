import { useParams, Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ArrowUpRight } from "lucide-react";
import { getProductBySlug, products } from "../data/products";
import { Footer } from "../components/Footer";

const spring = { type: "spring" as const, stiffness: 90, damping: 22, mass: 0.9 };

const clipReveal = {
  initial: { clipPath: "inset(0 0 100% 0)", y: 32 },
  animate: { clipPath: "inset(0 0 0% 0)", y: 0 },
};

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = getProductBySlug(slug ?? "");

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 pt-20">
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#888880" }}>
          Product not found
        </p>
        <Link
          to="/"
          style={{ color: "#CAFF47", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase" }}
        >
          ← Back to Studio
        </Link>
      </div>
    );
  }

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <main>
        {/* ── Hero ── */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {/* Grid bg */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
          {/* Accent glow */}
          <div
            className="absolute -top-32 right-0 w-[800px] h-[800px] rounded-full pointer-events-none"
            style={{ background: `radial-gradient(circle, ${product.accent}08 0%, transparent 70%)` }}
          />

          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            {/* Back */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...spring, delay: 0 }}
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 mb-14 group"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.62rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#888880",
              }}
            >
              <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform duration-200" />
              All Products
            </motion.button>

            <div className="grid lg:grid-cols-[1fr_380px] gap-16 items-start">
              {/* Left */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.05 }}
                  className="flex items-center gap-3 mb-6"
                >
                  <div className="w-6 h-px" style={{ background: product.accent }} />
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.62rem",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                      color: product.accent,
                    }}
                  >
                    {product.id} — {product.category}
                  </span>
                </motion.div>

                <div style={{ overflow: "hidden" }}>
                  <motion.h1
                    {...clipReveal}
                    animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
                    transition={{ ...spring, delay: 0.1 }}
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontSize: "clamp(3rem, 8vw, 7rem)",
                      fontWeight: 800,
                      lineHeight: 0.93,
                      letterSpacing: "-0.03em",
                      color: "#F0EDE6",
                      marginBottom: "1.25rem",
                    }}
                  >
                    {product.name}
                  </motion.h1>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.18 }}
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)",
                    fontWeight: 600,
                    color: product.accent,
                    marginBottom: "1.5rem",
                    lineHeight: 1.3,
                  }}
                >
                  {product.tagline}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.24 }}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "1.0625rem",
                    lineHeight: 1.75,
                    color: "#888880",
                    maxWidth: "42rem",
                    marginBottom: "2.5rem",
                  }}
                >
                  {product.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.3 }}
                  className="flex flex-wrap gap-4"
                >
                  <a
                    href="#pricing"
                    className="group inline-flex items-center gap-2.5 hover:bg-[#d8ff6a] transition-colors duration-200"
                    style={{
                      background: product.accent,
                      color: "#080808",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                      padding: "1rem 2rem",
                    }}
                  >
                    Buy this Kit
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                  </a>
                  <Link
                    to="/#contact"
                    className="inline-flex items-center gap-2 hover:border-white/20 hover:bg-white/[0.03] transition-all duration-200"
                    style={{
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#F0EDE6",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      padding: "1rem 2rem",
                    }}
                  >
                    Custom Version
                  </Link>
                </motion.div>

                {/* Tags */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.42 }}
                  className="flex flex-wrap gap-2 mt-8"
                >
                  {product.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.6rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "#888880",
                        border: "1px solid rgba(255,255,255,0.08)",
                        padding: "4px 10px",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </motion.div>
              </div>

              {/* Right — Specs card */}
              <motion.div
                initial={{ opacity: 0, x: 50, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ ...spring, delay: 0.2 }}
                style={{
                  background: "#111111",
                  border: `1px solid ${product.accent}20`,
                  padding: "2rem",
                  position: "sticky",
                  top: "6rem",
                }}
              >
                {/* Big stat */}
                <div
                  style={{
                    borderBottom: "1px solid rgba(255,255,255,0.07)",
                    paddingBottom: "1.5rem",
                    marginBottom: "1.5rem",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontSize: "5rem",
                      fontWeight: 800,
                      lineHeight: 1,
                      color: product.accent,
                    }}
                  >
                    {product.components}
                  </div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.62rem",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#888880",
                      marginTop: "6px",
                    }}
                  >
                    {product.componentLabel}
                  </div>
                </div>

                {/* Specs */}
                <div className="flex flex-col gap-3">
                  {product.specs.map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between"
                      style={{ paddingBottom: "0.75rem", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                    >
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.6rem",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "#888880",
                        }}
                      >
                        {s.label}
                      </span>
                      <span
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.875rem",
                          fontWeight: 600,
                          color: "#F0EDE6",
                        }}
                      >
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="#pricing"
                  className="flex items-center justify-center gap-2 mt-6 group hover:bg-[#d8ff6a] transition-colors duration-200"
                  style={{
                    background: product.accent,
                    color: "#080808",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    padding: "0.9rem",
                    width: "100%",
                  }}
                >
                  <span>{product.price}</span>
                  <span style={{ opacity: 0.6, fontSize: "0.75rem", fontWeight: 400 }}>— See pricing</span>
                  <ArrowRight size={14} className="ml-auto group-hover:translate-x-1 transition-transform" />
                </a>

                <p
                  className="text-center mt-3"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.58rem",
                    letterSpacing: "0.1em",
                    color: "#888880",
                  }}
                >
                  {product.priceNote}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Hero Image ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ ...spring }}
          className="max-w-7xl mx-auto px-6 lg:px-10 mb-0"
        >
          <div className="relative overflow-hidden" style={{ height: "480px" }}>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              style={{ filter: "brightness(0.6) grayscale(20%)" }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to right, ${product.accent}15 0%, transparent 60%)`,
              }}
            />
            <div className="absolute bottom-8 left-8">
              <span
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(2rem, 5vw, 4rem)",
                  fontWeight: 800,
                  color: "#F0EDE6",
                  opacity: 0.15,
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                {product.name}
              </span>
            </div>
          </div>
        </motion.div>

        {/* ── What's Included ── */}
        <section
          className="py-24 lg:py-32"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-[360px_1fr] gap-16 items-start">
              <div style={{ position: "sticky", top: "6rem" }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...spring }}
                  className="flex items-center gap-3 mb-5"
                >
                  <div className="w-6 h-px" style={{ background: product.accent }} />
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.62rem",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                      color: product.accent,
                    }}
                  >
                    What's Included
                  </span>
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: 0.08 }}
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: "clamp(2rem, 4vw, 3.25rem)",
                    fontWeight: 800,
                    lineHeight: 1.0,
                    letterSpacing: "-0.03em",
                    color: "#F0EDE6",
                  }}
                >
                  Everything<br />you need<br />to ship.
                </motion.h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-px" style={{ background: "rgba(255,255,255,0.04)" }}>
                {product.includes.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 40, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ ...spring, delay: i * 0.055 }}
                    style={{
                      background: "#111111",
                      padding: "1.75rem",
                    }}
                  >
                    <div
                      className="flex items-start gap-3"
                      style={{ marginBottom: "0.625rem" }}
                    >
                      <div
                        className="shrink-0 mt-0.5 flex items-center justify-center"
                        style={{
                          width: "1.25rem",
                          height: "1.25rem",
                          background: product.accent + "20",
                          border: `1px solid ${product.accent}30`,
                        }}
                      >
                        <Check size={10} color={product.accent} strokeWidth={2.5} />
                      </div>
                      <span
                        style={{
                          fontFamily: "'Bricolage Grotesque', sans-serif",
                          fontSize: "0.9375rem",
                          fontWeight: 700,
                          color: "#F0EDE6",
                          lineHeight: 1.3,
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.8125rem",
                        lineHeight: 1.65,
                        color: "#888880",
                        paddingLeft: "1.75rem",
                      }}
                    >
                      {item.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Features ── */}
        <section
          className="py-24"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            background: "#0a0a0a",
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-2 gap-16">
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-6 h-px" style={{ background: product.accent }} />
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.62rem",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                      color: product.accent,
                    }}
                  >
                    Features
                  </span>
                </div>
                <h2
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: "clamp(2rem, 4vw, 3.25rem)",
                    fontWeight: 800,
                    lineHeight: 1.0,
                    letterSpacing: "-0.03em",
                    color: "#F0EDE6",
                    marginBottom: "1.5rem",
                  }}
                >
                  Built with craft,<br />shipped with confidence.
                </h2>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "1rem",
                    lineHeight: 1.75,
                    color: "#888880",
                  }}
                >
                  Every detail in this kit is intentional — from token naming to component structure. It's designed to integrate into your real product, not just look good in a screenshot.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 gap-0" style={{ background: "rgba(255,255,255,0.04)" }}>
                {product.features.map((feat, i) => (
                  <motion.div
                    key={feat}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ ...spring, delay: i * 0.045 }}
                    className="flex items-center gap-4"
                    style={{
                      background: "#111111",
                      padding: "1.25rem 1.5rem",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.58rem",
                        letterSpacing: "0.1em",
                        color: product.accent,
                        opacity: 0.6,
                        minWidth: "2rem",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.9375rem",
                        fontWeight: 500,
                        color: "#F0EDE6",
                      }}
                    >
                      {feat}
                    </span>
                    <div className="ml-auto">
                      <Check size={14} color={product.accent} strokeWidth={2} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Pricing ── */}
        <section
          id="pricing"
          className="py-24 lg:py-32"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={spring}
                className="flex items-center gap-3 justify-center mb-5"
              >
                <div className="w-6 h-px" style={{ background: product.accent }} />
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.62rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: product.accent,
                  }}
                >
                  Pricing
                </span>
                <div className="w-6 h-px" style={{ background: product.accent }} />
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring, delay: 0.08 }}
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  fontWeight: 800,
                  lineHeight: 1.0,
                  letterSpacing: "-0.03em",
                  color: "#F0EDE6",
                }}
              >
                Simple, transparent pricing.
              </motion.h2>
            </div>

            <div className="grid md:grid-cols-2 gap-px max-w-3xl mx-auto" style={{ background: "rgba(255,255,255,0.04)" }}>
              {product.pricingTiers.map((tier, i) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 60, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: i * 0.1 }}
                  style={{
                    background: tier.highlighted ? "#111111" : "#0e0e0e",
                    border: tier.highlighted ? `1px solid ${product.accent}30` : "none",
                    padding: "2.5rem 2rem",
                    position: "relative",
                  }}
                >
                  {tier.highlighted && (
                    <div
                      style={{
                        position: "absolute",
                        top: "-1px",
                        left: "2rem",
                        right: "2rem",
                        height: "2px",
                        background: product.accent,
                      }}
                    />
                  )}

                  {tier.highlighted && (
                    <div
                      style={{
                        position: "absolute",
                        top: "1.5rem",
                        right: "1.5rem",
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.55rem",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "#080808",
                        background: product.accent,
                        padding: "3px 8px",
                      }}
                    >
                      Best value
                    </div>
                  )}

                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.62rem",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: tier.highlighted ? product.accent : "#888880",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {tier.name}
                  </div>

                  <div
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontSize: "3.5rem",
                      fontWeight: 800,
                      lineHeight: 1,
                      color: "#F0EDE6",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {tier.price}
                  </div>

                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      color: "#888880",
                      marginBottom: "2rem",
                    }}
                  >
                    {tier.description}
                  </p>

                  <div
                    className="flex flex-col gap-3 mb-8"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem" }}
                  >
                    {tier.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-3">
                        <Check size={12} color={product.accent} strokeWidth={2.5} />
                        <span
                          style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: "0.875rem",
                            color: "#C8C5BE",
                          }}
                        >
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/#contact"
                    className="group flex items-center justify-center gap-2 w-full transition-colors duration-200"
                    style={{
                      background: tier.highlighted ? product.accent : "transparent",
                      border: tier.highlighted ? "none" : "1px solid rgba(255,255,255,0.12)",
                      color: tier.highlighted ? "#080808" : "#F0EDE6",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      fontWeight: 700,
                      padding: "1rem",
                    }}
                  >
                    Get {tier.name}
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Related Products ── */}
        <section
          className="py-24"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            background: "#0a0a0a",
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={spring}
              className="flex items-center justify-between mb-10"
            >
              <h2
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "#F0EDE6",
                }}
              >
                Explore more kits
              </h2>
              <Link
                to="/#products"
                className="flex items-center gap-2 group"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.62rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#888880",
                }}
              >
                View all
                <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#CAFF47]" />
              </Link>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-px" style={{ background: "rgba(255,255,255,0.04)" }}>
              {related.map((p, i) => (
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 50, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: i * 0.08 }}
                >
                  <Link
                    to={`/products/${p.slug}`}
                    className="group block h-full"
                    style={{
                      background: "#111111",
                      padding: "2rem",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.58rem",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          color: p.accent,
                          background: p.accent + "15",
                          padding: "3px 8px",
                        }}
                      >
                        {p.category}
                      </span>
                      <ArrowUpRight
                        size={14}
                        color="#888880"
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </div>
                    <h3
                      style={{
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: "#F0EDE6",
                        lineHeight: 1.2,
                      }}
                    >
                      {p.name}
                    </h3>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.8125rem",
                        color: "#888880",
                        lineHeight: 1.6,
                        flex: 1,
                      }}
                    >
                      {p.tagline}
                    </p>
                    <div
                      style={{
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: p.accent,
                      }}
                    >
                      {p.price}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
