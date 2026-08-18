import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

const spring = { type: "spring" as const, stiffness: 80, damping: 20, mass: 0.9 };

const projectTypes = ["Design System", "Mobile UI Kit", "Web Dashboard", "Component Library", "UI Flows", "Custom Product", "Other"];
const budgets = ["Under $5,000", "$5,000 – $15,000", "$15,000 – $40,000", "$40,000 – $100,000", "$100,000+"];

const baseInput: React.CSSProperties = {
  background: "#1A1A1A",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "#F0EDE6",
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "0.9375rem",
  width: "100%",
  padding: "0.875rem 1rem",
  outline: "none",
  transition: "border-color 0.2s ease",
};

const labelStyle: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: "0.6rem",
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "#888880",
  display: "block",
  marginBottom: "0.5rem",
};

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => { console.log(data); setSubmitted(true); };
  const inp = (field: string): React.CSSProperties => ({
    ...baseInput,
    borderColor: focused === field ? "#CAFF47" : errors[field as keyof FormData] ? "#FF6B6B40" : "rgba(255,255,255,0.08)",
  });

  return (
    <section
      id="contact"
      className="py-28 lg:py-36"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "#0a0a0a" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24">
          {/* Left */}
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
                Custom Projects
              </span>
            </motion.div>

            <div style={{ overflow: "hidden", marginBottom: "1.5rem" }}>
              <motion.h2
                initial={{ clipPath: "inset(0 0 100% 0)", y: 60 }}
                whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring, delay: 0.08 }}
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.03em", color: "#F0EDE6" }}
              >
                Let&apos;s build<br />something<br /><em style={{ fontStyle: "normal", color: "#CAFF47" }}>great.</em>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.2 }}
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", lineHeight: 1.75, color: "#888880", maxWidth: "26rem", marginBottom: "3rem" }}
            >
              Looking for a custom design system, a full product UI, or a component library tailored to your brand?
              Tell us about your project — we respond within 24 hours.
            </motion.p>

            <div className="flex flex-col gap-0">
              {[
                { label: "Email", value: "hello@layerat.studio" },
                { label: "Location", value: "Remote — Worldwide" },
                { label: "Response time", value: "Within 24 hours" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: 0.28 + i * 0.07 }}
                  className="flex items-center gap-4"
                  style={{ padding: "1.25rem 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#888880", minWidth: "6.5rem" }}>
                    {item.label}
                  </span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9375rem", color: "#F0EDE6", fontWeight: 500 }}>
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.15 }}
          >
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center text-center h-full"
                style={{ background: "#111111", border: "1px solid rgba(255,255,255,0.07)", padding: "4rem 2rem", minHeight: "480px" }}
              >
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring }}>
                  <CheckCircle2 size={48} color="#CAFF47" strokeWidth={1.5} />
                </motion.div>
                <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "2rem", fontWeight: 800, color: "#F0EDE6", marginTop: "1.5rem", marginBottom: "0.75rem" }}>
                  Message received.
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#888880", maxWidth: "20rem" }}>
                  We&apos;ll review your project brief and get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                style={{ background: "#111111", border: "1px solid rgba(255,255,255,0.07)", padding: "2.5rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label style={labelStyle}>Full Name *</label>
                    <input {...register("name", { required: true })} placeholder="Jane Smith" style={inp("name")} onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} />
                    {errors.name && <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.55rem", color:"#FF6B6B", letterSpacing:"0.1em", marginTop:"4px", display:"block" }}>Required</span>}
                  </div>
                  <div>
                    <label style={labelStyle}>Email *</label>
                    <input {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })} placeholder="jane@company.com" type="email" style={inp("email")} onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} />
                    {errors.email && <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.55rem", color:"#FF6B6B", letterSpacing:"0.1em", marginTop:"4px", display:"block" }}>Valid email required</span>}
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Company / Organisation</label>
                  <input {...register("company")} placeholder="Acme Corp" style={inp("company")} onFocus={() => setFocused("company")} onBlur={() => setFocused(null)} />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label style={labelStyle}>Project Type *</label>
                    <select {...register("projectType", { required: true })} style={{ ...inp("projectType"), appearance: "none" }} onFocus={() => setFocused("projectType")} onBlur={() => setFocused(null)}>
                      <option value="" style={{ background: "#1A1A1A" }}>Select type…</option>
                      {projectTypes.map((t) => <option key={t} value={t} style={{ background: "#1A1A1A" }}>{t}</option>)}
                    </select>
                    {errors.projectType && <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.55rem", color:"#FF6B6B", letterSpacing:"0.1em", marginTop:"4px", display:"block" }}>Required</span>}
                  </div>
                  <div>
                    <label style={labelStyle}>Budget Range</label>
                    <select {...register("budget")} style={{ ...inp("budget"), appearance: "none" }} onFocus={() => setFocused("budget")} onBlur={() => setFocused(null)}>
                      <option value="" style={{ background: "#1A1A1A" }}>Select range…</option>
                      {budgets.map((b) => <option key={b} value={b} style={{ background: "#1A1A1A" }}>{b}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Project Brief *</label>
                  <textarea {...register("message", { required: true })} placeholder="Tell us about your project, timeline, and any specific requirements…" rows={5} style={{ ...inp("message"), resize: "vertical" }} onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} />
                  {errors.message && <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.55rem", color:"#FF6B6B", letterSpacing:"0.1em", marginTop:"4px", display:"block" }}>Please describe your project</span>}
                </div>

                <button
                  type="submit"
                  className="group flex items-center gap-3 w-full justify-center hover:bg-[#d8ff6a] transition-colors duration-200"
                  style={{
                    background: "#CAFF47",
                    color: "#080808",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.9375rem",
                    fontWeight: 700,
                    letterSpacing: "0.02em",
                    padding: "1.1rem 2rem",
                    marginTop: "0.5rem",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Send Project Brief
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
                </button>

                <p className="text-center" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.58rem", letterSpacing: "0.1em", color: "#888880" }}>
                  We respond within 24 hours · No spam, ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
