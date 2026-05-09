"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const techStack = [
  {
    category: "Languages",
    items: [
      { name: "Python", icon: "🐍", desc: "Core automation & scripting" },
      { name: "TypeScript", icon: "TS", desc: "Frontend & backend" },
      { name: "JavaScript", icon: "JS", desc: "Web & Node.js" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", icon: "⚛", desc: "UI & dashboards" },
      { name: "Next.js", icon: "N", desc: "Full-stack web apps" },
      { name: "TailwindCSS", icon: "🎨", desc: "Modern styling" },
    ],
  },
  {
    category: "Automation",
    items: [
      { name: "n8n", icon: "⚙", desc: "Workflow automation" },
      { name: "Playwright", icon: "🎭", desc: "Browser automation" },
      { name: "Selenium", icon: "🔬", desc: "Web scraping & testing" },
    ],
  },
  {
    category: "AI & Data",
    items: [
      { name: "OpenAI API", icon: "🧠", desc: "GPT & AI workflows" },
      { name: "LangChain", icon: "🔗", desc: "AI pipeline framework" },
      { name: "Pandas", icon: "🐼", desc: "Data processing" },
    ],
  },
  {
    category: "Infrastructure",
    items: [
      { name: "AWS", icon: "☁", desc: "Cloud infrastructure" },
      { name: "Docker", icon: "🐳", desc: "Containerization" },
      { name: "PostgreSQL", icon: "🗃", desc: "Production databases" },
    ],
  },
  {
    category: "Integrations",
    items: [
      { name: "REST APIs", icon: "🔌", desc: "API connections" },
      { name: "Webhooks", icon: "📡", desc: "Real-time events" },
      { name: "GraphQL", icon: "◈", desc: "Modern APIs" },
    ],
  },
];

export default function TechStack() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="tech-stack" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="absolute inset-0 pointer-events-none grid-bg opacity-40" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#b7ff00]/30 bg-[#b7ff00]/5 text-[#b7ff00] text-xs font-semibold tracking-widest uppercase mb-4">
            Technology Stack
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Built with the{" "}
            <span className="gradient-text">best tools</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            We use battle-tested, modern technology stacks to build reliable, scalable automation solutions.
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {techStack.map((category, ci) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="bg-[#0d1117] border border-white/5 rounded-2xl p-6 hover:border-[#b7ff00]/15 transition-all duration-300 group"
            >
              <div className="text-xs font-bold text-[#b7ff00]/60 uppercase tracking-widest mb-4">
                {category.category}
              </div>
              <div className="space-y-3">
                {category.items.map((item, ii) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: ci * 0.1 + ii * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/2 border border-white/3 hover:border-[#b7ff00]/15 hover:bg-[#b7ff00]/3 transition-all duration-200 group/item"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-base font-bold text-white/70 group-hover/item:bg-[#b7ff00]/10 transition-colors duration-200 flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white group-hover/item:text-[#b7ff00] transition-colors duration-200">
                        {item.name}
                      </div>
                      <div className="text-xs text-white/25">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center text-white/20 text-sm mt-12"
        >
          And 50+ more tools, frameworks, and platforms tailored to your specific needs.
        </motion.p>
      </div>
    </section>
  );
}
