"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, TrendingUp, Cpu, Database, GitBranch } from "lucide-react";

const floatingCards = [
  {
    icon: TrendingUp,
    title: "Workflow Efficiency",
    value: "+340%",
    color: "#b7ff00",
    delay: 0,
    position: "top-[15%] right-[8%]",
  },
  {
    icon: Cpu,
    title: "Processes Automated",
    value: "1,200+",
    color: "#60a5fa",
    delay: 0.4,
    position: "bottom-[30%] right-[3%]",
  },
  {
    icon: Database,
    title: "Data Points/Day",
    value: "2.4M",
    color: "#a78bfa",
    delay: 0.8,
    position: "bottom-[15%] left-[5%]",
  },
  {
    icon: GitBranch,
    title: "API Integrations",
    value: "80+",
    color: "#fb923c",
    delay: 1.2,
    position: "top-[30%] left-[3%]",
  },
];

const dashboardRows = [
  { label: "CRM Sync", status: "active", pct: 94 },
  { label: "Lead Pipeline", status: "active", pct: 78 },
  { label: "Invoice Engine", status: "active", pct: 100 },
  { label: "Data Scraper", status: "running", pct: 62 },
  { label: "AI Classifier", status: "active", pct: 88 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg pt-20">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[#b7ff00]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — Text Content */}
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#b7ff00]/30 bg-[#b7ff00]/5 text-[#b7ff00] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#b7ff00] animate-pulse" />
            Premium Business Automation
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-6"
          >
            Automate Your{" "}
            <span className="gradient-text">Business</span>{" "}
            Operations
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-white/50 leading-relaxed max-w-lg mb-10"
          >
            We build custom automation systems, dashboards, integrations, scraping solutions, AI workflows, and modern business tools that help companies{" "}
            <span className="text-white/80">scale faster</span> and{" "}
            <span className="text-white/80">operate more efficiently.</span>
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <a href="#contact" className="btn-primary">
              Book a Consultation
              <ArrowRight size={16} />
            </a>
            <a href="#services" className="btn-secondary">
              <Play size={14} />
              Explore Services
            </a>
          </motion.div>

          {/* Mini Stats Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-6 pt-8 border-t border-white/5"
          >
            {[
              { val: "150+", label: "Projects Delivered" },
              { val: "98%", label: "Client Satisfaction" },
              { val: "3x", label: "Avg ROI Increase" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-[#b7ff00]">{s.val}</div>
                <div className="text-xs text-white/40 mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Dashboard Preview */}
        <div className="relative hidden lg:block">
          {/* Floating Cards */}
          {floatingCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + card.delay * 0.3 }}
              style={{ animationDelay: `${card.delay}s` }}
              className={`absolute ${card.position} animate-float z-20`}
            >
              <div className="bg-[#0d1117]/90 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-2xl min-w-[140px]">
                <div className="flex items-center gap-2 mb-1">
                  <card.icon size={14} style={{ color: card.color }} />
                  <span className="text-xs text-white/40">{card.title}</span>
                </div>
                <div className="text-xl font-bold" style={{ color: card.color }}>
                  {card.value}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Main Dashboard Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative bg-[#0d1117] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Dashboard Header */}
            <div className="flex items-center gap-2 px-5 py-4 border-b border-white/5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#b7ff00]/70" />
              <span className="ml-3 text-xs text-white/30 font-mono">
                baetec-automation-dashboard.app
              </span>
            </div>

            {/* Dashboard Top */}
            <div className="p-5 grid grid-cols-3 gap-3 border-b border-white/5">
              {[
                { label: "Active Flows", val: "24", color: "#b7ff00" },
                { label: "Tasks/hr", val: "1,840", color: "#60a5fa" },
                { label: "Uptime", val: "99.9%", color: "#4ade80" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="bg-white/3 rounded-xl p-3 border border-white/5"
                >
                  <div
                    className="text-xl font-bold mb-0.5"
                    style={{ color: m.color }}
                  >
                    {m.val}
                  </div>
                  <div className="text-[10px] text-white/30">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Automation Rows */}
            <div className="p-5 space-y-3">
              <div className="text-[11px] font-semibold text-white/30 uppercase tracking-widest mb-4">
                Active Automations
              </div>
              {dashboardRows.map((row, i) => (
                <motion.div
                  key={row.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-white/60">{row.label}</span>
                      <span className="text-[10px] text-white/30">{row.pct}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${row.pct}%` }}
                        transition={{ duration: 1, delay: 1 + i * 0.1 }}
                        className="h-full rounded-full"
                        style={{
                          background:
                            row.pct === 100
                              ? "#b7ff00"
                              : row.status === "running"
                              ? "#60a5fa"
                              : "#b7ff00",
                        }}
                      />
                    </div>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      row.status === "active"
                        ? "bg-[#b7ff00]/10 text-[#b7ff00]"
                        : "bg-blue-500/10 text-blue-400"
                    }`}
                  >
                    {row.status}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Glow overlay */}
            <div className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-inset ring-white/5" />
            <div className="absolute -top-px left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-[#b7ff00]/40 to-transparent" />
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/20 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-[#b7ff00]/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
