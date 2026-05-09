"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Workflow,
  Settings2,
  Plug,
  BarChart3,
  Globe,
  Database,
  Users,
  Bot,
  Wrench,
  Code2,
  Cpu,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Design and deploy intelligent automated workflows that eliminate repetitive tasks, reduce human error, and accelerate your business processes end-to-end.",
    tags: ["n8n", "Zapier", "Custom"],
    featured: false,
  },
  {
    icon: Settings2,
    title: "Business Process Automation",
    description:
      "Transform complex multi-step business processes into streamlined automated systems. From approvals to notifications to data processing — fully automated.",
    tags: ["BPA", "RPA", "AI-driven"],
    featured: true,
  },
  {
    icon: Plug,
    title: "API Integrations",
    description:
      "Connect any system, platform, or software through robust API integrations. We build reliable bridges between your tools so data flows seamlessly.",
    tags: ["REST", "GraphQL", "Webhooks"],
    featured: false,
  },
  {
    icon: BarChart3,
    title: "Dashboards & Reporting",
    description:
      "Custom real-time dashboards with live KPIs, automated reports, and visual analytics. See your entire operation at a glance with enterprise-grade clarity.",
    tags: ["React", "Next.js", "Charts"],
    featured: false,
  },
  {
    icon: Globe,
    title: "Web Scraping",
    description:
      "Enterprise-grade web scraping solutions to extract, structure, and deliver any publicly available data at scale — reliably and on schedule.",
    tags: ["Playwright", "Scrapy", "Puppeteer"],
    featured: false,
  },
  {
    icon: Database,
    title: "Data Scraping & Pipelines",
    description:
      "End-to-end data pipelines that extract, transform, and load data from any source into your databases, warehouses, or analytics platforms.",
    tags: ["ETL", "SQL", "Cloud DB"],
    featured: false,
  },
  {
    icon: Users,
    title: "CRM Automation",
    description:
      "Automate your entire CRM — from lead capture and scoring to follow-ups and deal management. Never let a lead fall through the cracks again.",
    tags: ["Salesforce", "HubSpot", "Custom"],
    featured: false,
  },
  {
    icon: Bot,
    title: "AI Chatbots",
    description:
      "Deploy intelligent AI chatbots trained on your business data. Handle customer queries, support tickets, and lead qualification — 24/7 without staff.",
    tags: ["GPT-4", "LangChain", "RAG"],
    featured: true,
  },
  {
    icon: Wrench,
    title: "Internal Business Tools",
    description:
      "Custom internal tools built for your team's exact workflow. Admin panels, ops dashboards, approval systems, and productivity apps — tailored to fit.",
    tags: ["React", "TypeScript", "Custom"],
    featured: false,
  },
  {
    icon: Code2,
    title: "Python Automation",
    description:
      "Leverage Python's power for data processing, scheduled tasks, file automation, email handling, and complex backend automation logic.",
    tags: ["Python", "Pandas", "Scripts"],
    featured: false,
  },
  {
    icon: Cpu,
    title: "Software Automation",
    description:
      "Automate desktop applications, legacy software, and complex UI workflows using modern automation frameworks and robotic process automation.",
    tags: ["RPA", "Selenium", "PyAutoGUI"],
    featured: false,
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#b7ff00]/20 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#b7ff00]/3 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#b7ff00]/30 bg-[#b7ff00]/5 text-[#b7ff00] text-xs font-semibold tracking-widest uppercase mb-4">
            Our Services
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Everything you need to{" "}
            <span className="gradient-text">automate & scale</span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            From simple integrations to complex enterprise automation systems — we build solutions that work at scale.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`group relative rounded-2xl p-6 border transition-all duration-300 cursor-pointer ${
                service.featured
                  ? "bg-gradient-to-br from-[#b7ff00]/8 to-[#0d1117] border-[#b7ff00]/25 hover:border-[#b7ff00]/50"
                  : "bg-[#0d1117] border-white/5 hover:border-[#b7ff00]/20 hover:bg-[#0d1117]"
              }`}
            >
              {service.featured && (
                <div className="absolute top-4 right-4 px-2 py-0.5 rounded-full bg-[#b7ff00]/15 text-[#b7ff00] text-[10px] font-bold tracking-wider uppercase">
                  Popular
                </div>
              )}

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: "radial-gradient(600px at 0% 0%, rgba(183,255,0,0.04), transparent 70%)"
                }}
              />

              <div className="relative">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 ${
                  service.featured
                    ? "bg-[#b7ff00]/15 group-hover:bg-[#b7ff00]/25"
                    : "bg-white/5 group-hover:bg-[#b7ff00]/10"
                }`}>
                  <service.icon
                    size={22}
                    className={service.featured ? "text-[#b7ff00]" : "text-white/50 group-hover:text-[#b7ff00] transition-colors duration-300"}
                  />
                </div>

                <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#b7ff00] transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[11px] text-white/30 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1 text-xs text-white/20 group-hover:text-[#b7ff00]/70 transition-colors duration-200 font-medium">
                  Learn more <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
