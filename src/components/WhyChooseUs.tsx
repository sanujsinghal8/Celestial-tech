"use client";

import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const reasons = [
    { title: "Experienced Developers", desc: "No junior placement. Senior software engineers manage your builds." },
    { title: "Clean Code Standards", desc: "Strict adherence to DRY, SOLID principles and complete code comments." },
    { title: "Modern Technologies", desc: "Stack selection tailored to product lifecycle demands (Next.js, FastAPI, Cloud Native)." },
    { title: "Transparent Communication", desc: "Access to developer Slack channels and direct video syncs." },
    { title: "Dedicated SLA Support", desc: "Rapid responses to system incidents and security alerts." },
    { title: "Scalable Systems", desc: "Architected to survive peak load spikes via serverless and container setups." },
    { title: "Mobile Responsive", desc: "Designed mobile-first to translate layouts seamlessly to all screens." },
    { title: "SEO Optimized", desc: "Clean semantic tags, structured JSON-LD data, and fast Core Web Vitals." },
    { title: "Fast Performance", desc: "Aggressive asset optimization, edge rendering, and database caching." },
    { title: "Security First", desc: "OAuth authentication, SQL injection blocks, and HTTPS encryption audits." },
    { title: "Affordable Packages", desc: "Customized milestones fitting your cashflow projections without surprises." },
    { title: "Long-term Partnership", desc: "We support you post-launch as your business transitions and scales." },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Security/Speed Dashboard Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="w-full max-w-[420px] aspect-square rounded-2xl border border-border-light dark:border-border-dark bg-white dark:bg-slate-900/60 p-6 shadow-xl relative overflow-hidden">
              {/* Decorative Blur Spheres */}
              <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
              <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />

              {/* Graphic Representation SVG */}
              <svg width="100%" height="100%" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background Card */}
                <rect x="10" y="10" width="280" height="280" rx="12" fill="#0B0F19" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5"/>

                {/* Header Mock */}
                <path d="M 10 40 L 290 40" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
                <circle cx="25" cy="25" r="4.5" fill="#EF4444" />
                <circle cx="38" cy="25" r="4.5" fill="#F59E0B" />
                <circle cx="51" cy="25" r="4.5" fill="#10B981" />
                <text x="75" y="29" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">system-diagnostics.log</text>

                {/* Speed Radial Tracker */}
                <circle cx="90" cy="115" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                {/* Glowing speed arch */}
                <circle cx="90" cy="115" r="40" stroke="#00C2FF" strokeWidth="8" strokeDasharray="250" strokeDashoffset="90" strokeLinecap="round" transform="rotate(-90 90 115)" />
                <text x="90" y="112" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="sans-serif">99%</text>
                <text x="90" y="125" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="7" fontWeight="bold" style={{ letterSpacing: "0.1em" }}>PERFORMANCE</text>

                {/* Security Audit Checklist Card */}
                <rect x="150" y="65" width="130" height="100" rx="8" fill="#151D30" stroke="rgba(255,255,255,0.05)" />
                <text x="160" y="82" fill="white" fontSize="10" fontWeight="bold">Security Health</text>
                
                {/* Security items */}
                <circle cx="168" cy="102" r="5" fill="rgba(16, 185, 129, 0.15)" />
                <circle cx="168" cy="102" r="2.5" fill="#10B981" />
                <text x="180" y="105" fill="rgba(255,255,255,0.7)" fontSize="8">SSL Encryption</text>
                
                <circle cx="168" cy="120" r="5" fill="rgba(16, 185, 129, 0.15)" />
                <circle cx="168" cy="120" r="2.5" fill="#10B981" />
                <text x="180" y="123" fill="rgba(255,255,255,0.7)" fontSize="8">SQL Injection Shield</text>
                
                <circle cx="168" cy="138" r="5" fill="rgba(16, 185, 129, 0.15)" />
                <circle cx="168" cy="138" r="2.5" fill="#10B981" />
                <text x="180" y="141" fill="rgba(255,255,255,0.7)" fontSize="8">XSS Sanitizer</text>

                {/* Code Terminal Output block at bottom */}
                <rect x="20" y="185" width="260" height="85" rx="8" fill="#070A13" stroke="rgba(255,255,255,0.08)" />
                {/* Fake Terminal lines */}
                <text x="32" y="205" fill="#38BDF8" fontSize="8" fontFamily="monospace">$ npm run audit</text>
                <text x="32" y="220" fill="#10B981" fontSize="8" fontFamily="monospace">✔ 0 vulnerabilities found</text>
                <text x="32" y="235" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">Compiled successfully. Bundle size: 68KB</text>
                
                {/* Horizontal progress bar */}
                <rect x="32" y="248" width="236" height="4" rx="2" fill="rgba(255,255,255,0.1)" />
                <rect x="32" y="248" width="200" height="4" rx="2" fill="#2E5BFF" />
              </svg>
            </div>
          </motion.div>

          {/* Right Column: Title + Grid list of reasons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase mb-4">
                <span>Core Values</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
                Our Architectural Priorities
              </h2>
              <p className="text-text-light-muted dark:text-text-dark-muted mt-3.5 leading-relaxed text-base">
                We design and build systems around stability, visibility, and performance. Here is what we prioritize on every single codebase we deploy.
              </p>
            </div>

            {/* Grid checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-4">
              {reasons.map((r, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-500 mt-0.5 flex-shrink-0">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-text-light dark:text-text-dark">
                      {r.title}
                    </h4>
                    <p className="text-text-light-muted dark:text-text-dark-muted text-xs mt-0.5 leading-relaxed">
                      {r.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
