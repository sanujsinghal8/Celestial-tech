"use client";

import React from "react";
import { Card, CardHeader, CardBody, CardFooter } from "./ui/Card";
import Button from "./ui/Button";
import { useModal } from "@/context/ModalContext";
import { Check, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function Pricing() {
  const { openModal } = useModal();

  const packages = [
    {
      name: "Starter Package",
      desc: "Perfect for startups and local businesses needing a fast, professional web presence.",
      features: [
        "Responsive Website Layout",
        "Semantic SEO Architecture",
        "Custom Contact Forms Setup",
        "DNS & Hosting Assistance",
        "30-Day Launch Support",
        "Clean, Standard-Compliant Code",
      ],
      ctaText: "Request Proposal",
      popular: false,
    },
    {
      name: "Business Package",
      desc: "Ideal for growing businesses needing custom integrations, CMS setups, or database features.",
      features: [
        "Advanced Web App Development",
        "Full Content Management (CMS)",
        "Database Schemas Prototyping",
        "Automated CRM & Webhooks Linkage",
        "Advanced SEO & Caching setup",
        "90-Day Priority Support",
      ],
      ctaText: "Request Proposal",
      popular: true,
    },
    {
      name: "Enterprise Package",
      desc: "Built for companies requiring custom ERP/CRM panels, secure APIs, or DevOps servers.",
      features: [
        "Fully Custom Software Systems",
        "Bespoke REST APIs & Auth",
        "Cloud Native Setup (Docker/AWS)",
        "CI/CD Automated Pipelines",
        "Continuous 24/7 SLA Support",
        "Dedicated Tech Consultant Channel",
      ],
      ctaText: "Request Proposal",
      popular: false,
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-white dark:bg-[#0E1322]">
      {/* Background circles */}
      <div className="absolute left-1/10 top-1/4 h-80 w-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase mb-4">
            <span>Project Estimation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
            Flexible Service Packages
          </h2>
          <p className="text-lg text-text-light-muted dark:text-text-dark-muted mt-4 leading-relaxed font-normal">
            We value transparency. Instead of generalized templates, we calculate precise project budgets based on scope specifications.
          </p>
        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Card
                glass={false}
                glow={pkg.popular}
                hoverEffect={true}
                className={`h-full flex flex-col justify-between border-slate-200/60 dark:border-slate-800/80 ${
                  pkg.popular 
                    ? "ring-2 ring-primary dark:ring-accent shadow-xl scale-[1.02] md:scale-[1.04] z-10" 
                    : ""
                }`}
              >
                <div>
                  <CardHeader className={`${pkg.popular ? "bg-primary/5 dark:bg-accent/5" : ""}`}>
                    {pkg.popular && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary dark:bg-accent text-white dark:text-slate-950 text-[10px] font-extrabold tracking-widest uppercase mb-2">
                        RECOMMENDED
                      </span>
                    )}
                    <h3 className="text-xl font-bold text-text-light dark:text-text-dark">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-text-light-muted dark:text-text-dark-muted mt-2 leading-relaxed font-normal">
                      {pkg.desc}
                    </p>
                  </CardHeader>
                  
                  <CardBody className="py-6 flex flex-col gap-4">
                    {/* Placeholder Pricing Text */}
                    <div className="pb-4 border-b border-border-light dark:border-border-dark">
                      <span className="text-sm font-bold text-primary dark:text-accent uppercase tracking-wider block">
                        Custom Pricing
                      </span>
                      <span className="text-xs text-text-light-muted dark:text-text-dark-muted block mt-1 leading-normal">
                        Based entirely on project requirements.
                      </span>
                    </div>

                    <ul className="space-y-3">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-sm">
                          <div className="p-0.5 rounded-full bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent flex-shrink-0 mt-0.5">
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          </div>
                          <span className="text-text-light-muted dark:text-text-dark-muted font-normal">
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardBody>
                </div>

                <CardFooter className="pt-0 border-t-0 bg-transparent">
                  <Button
                    variant={pkg.popular ? "primary" : "outline"}
                    size="md"
                    onClick={() => openModal(pkg.name)}
                    className="w-full font-semibold"
                  >
                    {pkg.ctaText}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Pricing notice */}
        <div className="mt-12 flex items-center justify-center gap-2 text-xs text-text-light-muted dark:text-text-dark-muted bg-slate-50 dark:bg-slate-900/40 px-4 py-2.5 rounded-lg border border-slate-200/50 dark:border-slate-800/50 max-w-lg mx-auto">
          <Info className="h-4 w-4 text-primary flex-shrink-0" />
          <span>Every package is customizable. We calculate project budgets on a milestone-based Time & Materials (T&M) system.</span>
        </div>

      </div>
    </section>
  );
}
