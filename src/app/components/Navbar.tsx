import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Menu } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";

const links = [
  { label: "Home", href: "#hero" },
  { label: "Products", href: "#products" },
  { label: "Work", href: "#showcase" },
  { label: "Studio", href: "#why" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isProductPage = location.pathname.startsWith("/products/");

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  function handleNavClick(href: string) {
    setOpen(false);
    if (isProductPage) {
      // Navigate home first then scroll
      navigate("/");
      setTimeout(() => {
        const id = href.replace("#", "");
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      const id = href.replace("#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#080808]/90 backdrop-blur-md border-b border-white/[0.05]"
          : "bg-transparent"
      }`}
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[68px] flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-sm tracking-[0.25em] uppercase hover:opacity-80 transition-opacity"
          style={{ color: "#F0EDE6" }}
        >
          LAYER<span style={{ color: "#CAFF47" }}>AT</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => handleNavClick(l.href)}
              className="text-[11px] tracking-[0.2em] uppercase transition-colors duration-200 hover:text-[#F0EDE6]"
              style={{ color: "#888880", background: "none", border: "none", cursor: "pointer", fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => handleNavClick("#contact")}
            className="inline-flex items-center gap-2 hover:bg-[#d8ff6a] transition-colors duration-200"
            style={{
              background: "#CAFF47",
              color: "#080808",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.8125rem",
              fontWeight: 700,
              letterSpacing: "0.04em",
              padding: "0.65rem 1.4rem",
              border: "none",
              cursor: "pointer",
            }}
          >
            Start a Project
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-1"
          style={{ color: "#F0EDE6", background: "none", border: "none", cursor: "pointer" }}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: "hidden", background: "#0a0a0a", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div className="px-6 py-8 flex flex-col gap-5">
              {links.map((l) => (
                <button
                  key={l.label}
                  onClick={() => handleNavClick(l.href)}
                  className="text-left text-xs tracking-[0.2em] uppercase transition-colors hover:text-[#F0EDE6]"
                  style={{ color: "#888880", background: "none", border: "none", cursor: "pointer", fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick("#contact")}
                className="mt-2 hover:bg-[#d8ff6a] transition-colors duration-200"
                style={{
                  background: "#CAFF47",
                  color: "#080808",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  padding: "0.9rem",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "center",
                }}
              >
                Start a Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
