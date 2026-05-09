"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#b7ff00]/20 to-transparent" />

      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#0a0f08] to-[#030712]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#b7ff00]/6 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="relative bg-[#0d1117] border border-[#b7ff00]/15 rounded-3xl p-12 lg:p-16 overflow-hidden"
        >
          {/* Top line glow */}
          <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-[#b7ff00]/60 to-transparent" />

          {/* Corner accents */}
          <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-[#b7ff00]/30 rounded-tl-lg" />
          <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-[#b7ff00]/30 rounded-tr-lg" />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-[#b7ff00]/30 rounded-bl-lg" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-[#b7ff00]/30 rounded-br-lg" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#b7ff00]/30 bg-[#b7ff00]/5 text-[#b7ff00] text-xs font-semibold tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b7ff00] animate-pulse" />
              Available for new projects
            </span>

            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to modernize your{" "}
              <span className="gradient-text">business operations?</span>
            </h2>

            <p className="text-white/40 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Let's build something that actually moves the needle. Get a free strategy call with our automation experts — no pressure, no fluff, just real solutions.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#contact" className="btn-primary text-base px-8 py-4">
                <Calendar size={18} />
                Schedule Consultation
              </a>
              <a
                href="mailto:hello@baetecsolutions.com"
                className="btn-secondary text-base px-8 py-4"
              >
                Contact Us
                <ArrowRight size={16} />
              </a>
            </div>

            <p className="mt-8 text-white/15 text-xs">
              Free consultation · No commitment required · US-based team
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
