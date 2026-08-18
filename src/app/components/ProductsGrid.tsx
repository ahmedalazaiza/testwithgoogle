import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { products } from "../data/products";

const spring = { type: "spring" as const, stiffness: 80, damping: 20, mass: 0.85 };

function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 80, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ ...spring, delay: index * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        to={`/products/${product.slug}`}
        className="flex flex-col h-full group cursor-pointer"
        style={{
          background: "#111111",
          border: `1px solid ${hovered ? product.accent + "35" : "rgba(255,255,255,0.07)"}`,
          padding: "2rem",
          transition: "border-color 0.3s ease",
          textDecoration: "none",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top row */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                color: "#888880",
              }}
            >
              {product.id}
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.58rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: product.accent,
                background: product.accent + "15",
                padding: "3px 8px",
              }}
            >
              {product.category}
            </span>
          </div>
          <div
            className="transition-transform duration-300"
            style={{ transform: hovered ? "translate(3px,-3px)" : "none" }}
          >
            <ArrowUpRight size={16} color={hovered ? product.accent : "#888880"} />
          </div>
        </div>

        {/* Accent bar — expands on hover */}
        <div
          style={{
            width: hovered ? "100%" : "2.5rem",
            height: "2px",
            background: product.accent,
            transition: "width 0.45s cubic-bezier(0.16,1,0.3,1)",
            marginBottom: "1.25rem",
          }}
        />

        {/* Name */}
        <h3
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "1.5rem",
            fontWeight: 700,
            lineHeight: 1.15,
            color: "#F0EDE6",
            marginBottom: "0.75rem",
          }}
        >
          {product.name}
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.875rem",
            lineHeight: 1.7,
            color: "#888880",
            flex: 1,
          }}
        >
          {product.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-5">
          {product.tags.slice(0,3).map((t) => (
            <span
              key={t}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.58rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#888880",
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "3px 8px",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Bottom row */}
        <div
          className="flex items-center justify-between mt-5 pt-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.62rem",
              letterSpacing: "0.1em",
              color: "#888880",
            }}
          >
            {product.components} {product.componentLabel}
          </span>
          <span
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "1.1rem",
              fontWeight: 700,
              color: product.accent,
            }}
          >
            {product.price}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function ProductsGrid() {
  return (
    <section id="products" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring }}
              className="flex items-center gap-3 mb-5"
            >
              <div className="w-6 h-px" style={{ background: "#CAFF47" }} />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.62rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#CAFF47",
                }}
              >
                Products &amp; Kits
              </span>
            </motion.div>
            <div style={{ overflow: "hidden" }}>
              <motion.h2
                initial={{ clipPath: "inset(0 0 100% 0)", y: 50 }}
                whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring, delay: 0.08 }}
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  fontWeight: 800,
                  lineHeight: 1.0,
                  letterSpacing: "-0.03em",
                  color: "#F0EDE6",
                }}
              >
                Ready-to-ship<br />design kits
              </motion.h2>
            </div>
          </div>
          <motion.a
            href="#contact"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.2 }}
            className="hidden lg:flex items-center gap-2 group"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#888880",
              marginBottom: "0.5rem",
            }}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Need something custom?
            <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#CAFF47]" />
          </motion.a>
        </div>

        {/* Grid */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ background: "rgba(255,255,255,0.05)" }}
        >
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-14 pt-14"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#888880" }}>
            Need a custom solution for your enterprise?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 group hover:bg-[#d8ff6a] transition-colors duration-200"
            style={{
              background: "#CAFF47",
              color: "#080808",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.875rem",
              fontWeight: 700,
              padding: "0.9rem 1.8rem",
            }}
          >
            Talk to us
            <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
