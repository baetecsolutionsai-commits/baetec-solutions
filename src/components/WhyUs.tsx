"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Layers,
  Zap,
  Building2,
  Code2,
  GitBranch,
  TrendingUp,
  Globe,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Modern Scalable Systems",
    description:
      "We architect solutions using modern, production-grade technology stacks built to handle growth — not just the project, but the next 10x version of it.",
  },
  {
    icon: Zap,
    title: "Fast, Reliable Delivery",
    description:
      "We move fast without breaking things. Structured delivery cycles, clear milestones, and transparent communication — so you're never left wondering.",
  },
  {
    icon: Building2,
    title: "Enterprise-Focused Mindset",
    description:
      "Every solution is designed with enterprise reliability in mind. Uptime, security, performance, and maintainability are non-negotiables.",
  },
  {
    icon: Code2,
    title: "Custom-Built Solutions",
    description:
      "No template drag-and-drop tools. Every system is architected and coded to your exact specifications with clean, documented code.",
  },
  {
    icon: GitBranch,
    title: "Clean Architecture",
    description:
      "Readable, maintainable, documented codebase. You own your code completely — no lock-in, no mystery, no dependency on us to maintain basic functions.",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Scalability",
    description:
      "Solutions are built to grow with your business. Infrastructure, code structure, and integrations are designed with your roadmap in mind.",
  },
  {
    icon: Globe,
    title: "US-Based Support",
    description:
      "Direct communication with your project team. No offshore relay, no ticket queues — real conversations with the people building your product.",
  },
  {
    icon: Shield,
    title: "Security-First Approach",
    description:
      "Your data and your clients' data is handled with best-in-class security practices — encrypted pipelines, access controls, and secure deployments.",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-us" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#b7ff00]/3 rounded-full blur-[150px]" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-600/3 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-32"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#b7ff00]/30 bg-[#b7ff00]/5 text-[#b7ff00] text-xs font-semibold tracking-widest uppercase mb-5">
              Why Choose Us
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-[1.1] mb-6">
              We build systems that{" "}
              <span className="gradient-text">actually work</span>
            </h2>
            <p className="text-white/40 text-lg leading-relaxed mb-8">
              BaeTec Solutions was built for companies that are serious about automation. Not MVPs — real enterprise-grade systems. We've seen what bad automation looks like. We build the opposite.
            </p>

            {/* Visual proof block */}
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6 space-y-4">
              {[
                { label: "Code Quality", value: 97 },
                { label: "On-Time Delivery", value: 95 },
                { label: "Client Retention", value: 91 },
              ].map((item, i) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-white/50">{item.label}</span>
                    <span className="text-[#b7ff00] font-semibold">{item.value}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${item.value}%` } : {}}
                      transition={{ duration: 1.2, delay: 0.4 + i * 0.15 }}
                      className="h-full bg-gradient-to-r from-[#b7ff00] to-[#7fd800] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Feature Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group bg-[#0d1117] border border-white/5 rounded-xl p-5 hover:border-[#b7ff00]/20 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 group-hover:bg-[#b7ff00]/10 flex items-center justify-center mb-3 transition-all duration-300">
                  <f.icon
                    size={18}
                    className="text-white/40 group-hover:text-[#b7ff00] transition-colors duration-300"
                  />
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5">{f.title}</h4>
                <p className="text-xs text-white/30 leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
