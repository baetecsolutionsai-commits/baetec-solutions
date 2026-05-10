"use client";

import { useState } from "react";
import { Mail, ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const services = [
  "Workflow Automation",
  "API Integrations",
  "Dashboards & Reporting",
  "Web Scraping",
  "CRM Automation",
  "AI Chatbots",
  "Internal Tools",
  "Python Automation",
];

const company = [
  { label: "About", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Contact", href: "#contact" },
];

const social = [
  { label: "X (Twitter)", href: "#", symbol: "𝕏" },
  { label: "LinkedIn", href: "#", symbol: "in" },
  { label: "GitHub", href: "#", symbol: "⌥" },
];

export default function Footer() {
  const [newsEmail, setNewsEmail] = useState("");
  const [newsStatus, setNewsStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [newsError, setNewsError] = useState<string | null>(null);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setNewsStatus("loading");
    setNewsError(null);
    console.log("[Footer] Newsletter subscribe:", newsEmail);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsEmail }),
      });
      const data = await res.json();
      console.log("[Footer] Newsletter response:", res.status, data);
      if (!res.ok) throw new Error(data.error ?? "Failed to subscribe.");
      setNewsStatus("success");
      setNewsEmail("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "An error occurred.";
      console.error("[Footer] Newsletter error:", msg);
      setNewsError(msg);
      setNewsStatus("error");
    }
  };
  return (
    <footer className="relative border-t border-white/5 bg-[#030712]">
      {/* Top glow line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#b7ff00]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-5 group">
              <div className="transition-all duration-300 group-hover:drop-shadow-[0_0_10px_rgba(183,255,0,0.4)]">
                <Image
                  src="/baetec-logo.jpg"
                  alt="BaeTec Solutions"
                  width={148}
                  height={62}
                  className="h-9 w-auto object-contain select-none"
                  style={{ maxWidth: "148px" }}
                />
              </div>
            </Link>
            <p className="text-white/30 text-sm leading-relaxed mb-6 max-w-xs">
              Premium AI business automation agency helping companies automate workflows, integrate systems, and scale efficiently.
            </p>
            <div className="flex items-center gap-3">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-white/30 hover:text-[#b7ff00] hover:border-[#b7ff00]/30 hover:bg-[#b7ff00]/5 transition-all duration-200 text-xs font-bold"
                >
                  {s.symbol}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {services.slice(0, 5).map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-white/40 hover:text-white transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all duration-200 text-[#b7ff00]" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More Services */}
          <div>
            <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest mb-5">
              More Services
            </h4>
            <ul className="space-y-3">
              {services.slice(5).map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-white/40 hover:text-white transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all duration-200 text-[#b7ff00]" />
                    {s}
                  </a>
                </li>
              ))}
              <li className="pt-4 border-t border-white/5">
                <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest mb-3">
                  Company
                </h4>
                {company.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="block text-sm text-white/40 hover:text-white transition-colors duration-200 py-1 group flex items-center gap-1"
                  >
                    <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all duration-200 text-[#b7ff00]" />
                    {c.label}
                  </a>
                ))}
              </li>
            </ul>
          </div>

          {/* Contact / Newsletter */}
          <div>
            <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest mb-5">
              Get In Touch
            </h4>
            <div className="space-y-3 mb-6">
              <a
                href="mailto:info@baetecsolutions.com"
                className="flex items-center gap-2 text-sm text-white/40 hover:text-[#b7ff00] transition-colors duration-200"
              >
                <Mail size={14} />
                info@baetecsolutions.com
              </a>
            </div>

            <div className="bg-[#0d1117] border border-white/5 rounded-xl p-4">
              <p className="text-xs text-white/30 mb-3">
                Stay updated with automation insights
              </p>
              {newsStatus === "success" ? (
                <div className="flex items-center gap-2 text-[#b7ff00] text-xs py-1">
                  <CheckCircle size={14} />
                  Subscribed! Check your inbox.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit}>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={newsEmail}
                      onChange={(e) => { setNewsEmail(e.target.value); setNewsError(null); }}
                      placeholder="your@email.com"
                      className="flex-1 px-3 py-2 bg-white/3 border border-white/8 rounded-lg text-white text-xs placeholder:text-white/15 focus:outline-none focus:border-[#b7ff00]/30 transition-colors min-w-0"
                    />
                    <button
                      type="submit"
                      disabled={newsStatus === "loading"}
                      className="px-3 py-2 bg-[#b7ff00] text-[#030712] rounded-lg font-bold text-xs hover:bg-[#caff3d] transition-colors flex-shrink-0 disabled:opacity-60 flex items-center gap-1"
                    >
                      {newsStatus === "loading" ? <Loader2 size={12} className="animate-spin" /> : "Join"}
                    </button>
                  </div>
                  {newsError && (
                    <p className="text-red-400 text-xs mt-2">{newsError}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            © {new Date().getFullYear()} BaeTec Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-white/20 hover:text-white/40 transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
