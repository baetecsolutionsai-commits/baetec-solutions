"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    console.log("[Contact] Submitting form:", {
      name: formData.name,
      email: formData.email,
      company: formData.company,
      service: formData.service,
    });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log("[Contact] API response:", res.status, data);

      if (!res.ok) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }

      console.log("[Contact] Submission successful");
      setSubmitted(true);
      setFormData(INITIAL_FORM);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      console.error("[Contact] Submission error:", msg);
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#b7ff00]/30 bg-[#b7ff00]/5 text-[#b7ff00] text-xs font-semibold tracking-widest uppercase mb-5">
              Get In Touch
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
              Let&apos;s build something{" "}
              <span className="gradient-text">great together</span>
            </h2>
            <p className="text-white/40 text-lg leading-relaxed mb-10">
              Tell us about your project, your current challenges, and what you&apos;re trying to automate. We&apos;ll get back to you with a clear plan and honest assessment.
            </p>

            {/* Contact details */}
            <div className="space-y-5 mb-10">
              {[
                {
                  icon: Mail,
                  label: "Email us",
                  value: "info@baetecsolutions.com",
                  href: "mailto:info@baetecsolutions.com",
                },
                {
                  icon: MapPin,
                  label: "Based in",
                  value: "United States",
                  href: null,
                },
                {
                  icon: Clock,
                  label: "Response time",
                  value: "Within 24 business hours",
                  href: null,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#b7ff00]/10 border border-[#b7ff00]/20 flex items-center justify-center flex-shrink-0">
                    <item.icon size={16} className="text-[#b7ff00]" />
                  </div>
                  <div>
                    <div className="text-xs text-white/30 mb-0.5">{item.label}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm text-white/70 hover:text-[#b7ff00] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-sm text-white/70">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-3">
              {["Free Consultation", "No Commitment", "NDA Available", "US-Based"].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-full bg-white/3 border border-white/5 text-xs text-white/40 font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-[#b7ff00]/30 to-transparent" />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center text-center py-8"
                >
                  {/* ── Confirmation header ── */}
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                    className="w-16 h-16 rounded-full bg-[#b7ff00]/15 border-2 border-[#b7ff00]/60 flex items-center justify-center mb-4 shadow-[0_0_32px_rgba(183,255,0,0.35)]"
                  >
                    <CheckCircle size={32} className="text-[#b7ff00]" />
                  </motion.div>

                  <h3 className="text-2xl font-bold text-white mb-1">Message Sent!</h3>
                  <p className="text-white/40 text-sm mb-6">
                    Your inquiry has been delivered to BaeTec Solutions.
                  </p>

                  {/* ── HIGH-VISIBILITY inbox warning ── */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.45 }}
                    className="w-full rounded-2xl border-2 border-[#b7ff00] bg-[#b7ff00]/8 shadow-[0_0_40px_rgba(183,255,0,0.22)] p-5 mb-5 text-left"
                  >
                    {/* warning header row */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#b7ff00]/20 border border-[#b7ff00]/50 flex items-center justify-center flex-shrink-0">
                        <Mail size={20} className="text-[#b7ff00]" />
                      </div>
                      <div>
                        <p className="text-[#b7ff00] text-xs font-black uppercase tracking-[.15em] leading-none mb-0.5">
                          Important
                        </p>
                        <p className="text-white font-black text-lg leading-tight">
                          Check ALL your inbox folders
                        </p>
                      </div>
                    </div>

                    {/* folder checklist */}
                    <div className="space-y-2.5 mb-4">
                      {[
                        { label: "Primary Inbox", note: "check here first" },
                        { label: "Promotions", note: "Gmail often filters here" },
                        { label: "Spam / Junk", note: "mark as Not Spam if found" },
                      ].map(({ label, note }) => (
                        <div key={label} className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-md bg-[#b7ff00]/20 border border-[#b7ff00]/40 flex items-center justify-center flex-shrink-0">
                            <div className="w-2 h-2 rounded-full bg-[#b7ff00]" />
                          </div>
                          <span className="text-white font-bold text-sm">{label}</span>
                          <span className="text-white/35 text-xs">— {note}</span>
                        </div>
                      ))}
                    </div>

                    {/* timing note */}
                    <p className="text-white/55 text-sm leading-relaxed border-t border-[#b7ff00]/15 pt-4">
                      If you do not see our confirmation email within{" "}
                      <span className="text-white font-semibold">1–2 minutes</span>, please
                      check the folders above before contacting us.
                    </p>
                  </motion.div>

                  {/* ── Follow-up promise ── */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                    className="w-full rounded-xl bg-white/3 border border-white/8 px-5 py-4 text-left mb-6"
                  >
                    <p className="text-white/70 text-sm leading-relaxed">
                      <span className="text-white font-semibold">Our team will contact you shortly</span>{" "}
                      using the email address you provided.
                    </p>
                  </motion.div>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-white/25 hover:text-white/50 transition-colors underline underline-offset-2"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-white/30 mb-2 font-medium uppercase tracking-wider">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white text-sm placeholder:text-white/15 focus:outline-none focus:border-[#b7ff00]/40 focus:bg-[#b7ff00]/3 transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/30 mb-2 font-medium uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white text-sm placeholder:text-white/15 focus:outline-none focus:border-[#b7ff00]/40 focus:bg-[#b7ff00]/3 transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-white/30 mb-2 font-medium uppercase tracking-wider">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your Company Inc."
                      className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white text-sm placeholder:text-white/15 focus:outline-none focus:border-[#b7ff00]/40 focus:bg-[#b7ff00]/3 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-white/30 mb-2 font-medium uppercase tracking-wider">
                      Service Needed
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white/70 text-sm focus:outline-none focus:border-[#b7ff00]/40 transition-all duration-200 appearance-none"
                    >
                      <option value="" className="bg-[#0d1117]">Select a service...</option>
                      <option className="bg-[#0d1117]">Workflow Automation</option>
                      <option className="bg-[#0d1117]">API Integrations</option>
                      <option className="bg-[#0d1117]">Dashboards &amp; Reporting</option>
                      <option className="bg-[#0d1117]">Web Scraping</option>
                      <option className="bg-[#0d1117]">CRM Automation</option>
                      <option className="bg-[#0d1117]">AI Chatbots</option>
                      <option className="bg-[#0d1117]">Internal Tools</option>
                      <option className="bg-[#0d1117]">Python Automation</option>
                      <option className="bg-[#0d1117]">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-white/30 mb-2 font-medium uppercase tracking-wider">
                      Project Details *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe what you're trying to automate, your current challenges, and any specific requirements..."
                      className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white text-sm placeholder:text-white/15 focus:outline-none focus:border-[#b7ff00]/40 focus:bg-[#b7ff00]/3 transition-all duration-200 resize-none"
                    />
                  </div>

                  {/* Error message */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-3 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl"
                    >
                      <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
                      <p className="text-red-400 text-sm">{error}</p>
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#b7ff00] text-[#030712] font-bold rounded-xl hover:bg-[#caff3d] hover:shadow-[0_0_30px_rgba(183,255,0,0.3)] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed text-sm"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#030712]/30 border-t-[#030712] rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
