"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, Palette, Zap, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Analyze",
    subtitle: "Deep-dive discovery",
    description:
      "We start by understanding your business operations, bottlenecks, and goals. We map your current workflows, identify inefficiencies, and define the exact scope of what needs to be built.",
    deliverables: ["Process audit", "Requirements doc", "Technical spec", "Project roadmap"],
    color: "#b7ff00",
  },
  {
    number: "02",
    icon: Palette,
    title: "Design",
    subtitle: "Architecture & planning",
    description:
      "We architect the full solution — system design, data flows, API mappings, and UI wireframes. You review and approve before a single line of code is written.",
    deliverables: ["System architecture", "UI mockups", "API schema", "Tech stack finalized"],
    color: "#60a5fa",
  },
  {
    number: "03",
    icon: Zap,
    title: "Automate",
    subtitle: "Build & deploy",
    description:
      "We build your automation system with clean, production-ready code. Weekly check-ins, live staging environments, and transparent progress updates throughout the build.",
    deliverables: ["Working system", "Tested workflows", "Deployed to staging", "Documentation"],
    color: "#a78bfa",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Scale",
    subtitle: "Launch & optimize",
    description:
      "We go live, monitor performance, and optimize. As your business grows, your automation grows with it. We're partners — not just vendors who disappear after delivery.",
    deliverables: ["Production launch", "Performance tuning", "Team training", "Ongoing support"],
    color: "#f472b6",
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#b7ff00]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#b7ff00]/30 bg-[#b7ff00]/5 text-[#b7ff00] text-xs font-semibold tracking-widest uppercase mb-4">
            Our Process
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            From idea to{" "}
            <span className="gradient-text">fully automated</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            A proven four-step framework that takes your business from manual to automated — reliably and on schedule.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative group"
              >
                {/* Step Number + Icon */}
                <div className="flex flex-col items-center lg:items-start mb-6">
                  <div
                    className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-4 border transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${step.color}15`,
                      borderColor: `${step.color}30`,
                      boxShadow: `0 0 20px ${step.color}15`,
                    }}
                  >
                    <step.icon size={22} style={{ color: step.color }} />
                    {/* Step number badge */}
                    <span
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-[#030712]"
                      style={{ background: step.color }}
                    >
                      {i + 1}
                    </span>
                  </div>

                  <div className="text-center lg:text-left">
                    <div className="text-xs text-white/20 font-mono mb-1">{step.number}</div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#b7ff00] transition-colors duration-200">
                      {step.title}
                    </h3>
                    <div className="text-sm font-medium mt-0.5" style={{ color: step.color }}>
                      {step.subtitle}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-white/40 leading-relaxed mb-5 text-center lg:text-left">
                  {step.description}
                </p>

                {/* Deliverables */}
                <div className="space-y-2">
                  {step.deliverables.map((d) => (
                    <div key={d} className="flex items-center gap-2">
                      <div
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: step.color }}
                      />
                      <span className="text-xs text-white/30">{d}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-white/30 text-sm mb-6">
            Ready to start your automation journey?
          </p>
          <a href="#contact" className="btn-primary">
            Start with a Free Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
