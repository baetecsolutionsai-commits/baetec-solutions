"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useEffect, useState } from "react";

function CountUp({ to, duration = 2 }: { to: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = to / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= to) {
        setCount(to);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, to, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

const stats = [
  {
    value: 150,
    suffix: "+",
    label: "Projects Delivered",
    description: "Automation systems shipped to production",
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Rated by enterprise clients globally",
  },
  {
    value: 80,
    suffix: "+",
    label: "API Integrations",
    description: "Third-party systems connected",
  },
  {
    value: 3,
    suffix: "x",
    label: "Average ROI",
    description: "Increase in operational efficiency",
  },
];

const capabilities = [
  "Workflow Optimization",
  "Process Automation",
  "API Integrations",
  "Custom Systems",
  "AI Workflows",
  "Data Pipelines",
  "CRM Automation",
  "Dashboard Reporting",
];

export default function Stats() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Subtle top gradient */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#b7ff00]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#b7ff00]/30 bg-[#b7ff00]/5 text-[#b7ff00] text-xs font-semibold tracking-widest uppercase mb-4">
            Proven Results
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Built for companies that{" "}
            <span className="gradient-text">demand results</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative group bg-[#0d1117] border border-white/5 rounded-2xl p-6 hover:border-[#b7ff00]/20 transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#b7ff00]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="text-4xl lg:text-5xl font-bold text-[#b7ff00] mb-2">
                <CountUp to={s.value} />
                {s.suffix}
              </div>
              <div className="text-sm font-semibold text-white mb-1">{s.label}</div>
              <div className="text-xs text-white/30">{s.description}</div>
            </motion.div>
          ))}
        </div>

        {/* Scrolling capability tags */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030712] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030712] to-transparent z-10 pointer-events-none" />
          <div className="flex animate-marquee gap-4 whitespace-nowrap">
            {[...capabilities, ...capabilities].map((cap, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/3 text-sm text-white/50 font-medium shrink-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#b7ff00]" />
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
