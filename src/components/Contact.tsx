"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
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
              Let's build something{" "}
              <span className="gradient-text">great together</span>
            </h2>
            <p className="text-white/40 text-lg leading-relaxed mb-10">
              Tell us about your project, your current challenges, and what you're trying to automate. We'll get back to you with a clear plan and honest assessment.
            </p>

            {/* Contact details */}
            <div className="space-y-5 mb-10">
              {[
                {
                  icon: Mail,
                  label: "Email us",
                  value: "hello@baetecsolutions.com",
                  href: "mailto:hello@baetecsolutions.com",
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
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-12"
                >
                  <CheckCircle size={48} className="text-[#b7ff00] mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Message Received!</h3>
                  <p className="text-white/40 text-sm max-w-xs">
                    Thanks for reaching out. We'll review your project and get back to you within 24 hours.
                  </p>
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
                        required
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
                        required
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
                      placeholder="Your Company Inc."
                      className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white text-sm placeholder:text-white/15 focus:outline-none focus:border-[#b7ff00]/40 focus:bg-[#b7ff00]/3 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-white/30 mb-2 font-medium uppercase tracking-wider">
                      Service Needed
                    </label>
                    <select className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white/70 text-sm focus:outline-none focus:border-[#b7ff00]/40 transition-all duration-200 appearance-none">
                      <option value="" className="bg-[#0d1117]">Select a service...</option>
                      <option className="bg-[#0d1117]">Workflow Automation</option>
                      <option className="bg-[#0d1117]">API Integrations</option>
                      <option className="bg-[#0d1117]">Dashboards & Reporting</option>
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
                      required
                      rows={4}
                      placeholder="Describe what you're trying to automate, your current challenges, and any specific requirements..."
                      className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white text-sm placeholder:text-white/15 focus:outline-none focus:border-[#b7ff00]/40 focus:bg-[#b7ff00]/3 transition-all duration-200 resize-none"
                    />
                  </div>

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
