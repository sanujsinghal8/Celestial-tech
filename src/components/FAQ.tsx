"use client";

import React from "react";
import { AccordionItem } from "./ui/Accordion";
import { HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function FAQ() {
  const faqs = [
    {
      q: "How long does a website take to build?",
      a: "A custom standard website typically takes between 3 to 6 weeks from discovery to deployment. More complex web applications, ERP tools, or bespoke software portals usually require 8 to 12 weeks depending on system architecture complexity.",
    },
    {
      q: "How much does software development cost?",
      a: "Because we engineer custom solutions rather than applying templated themes, costs are calculated entirely based on scope requirements. We operate on a milestone-based pricing model, providing a detailed breakdown of feature requirements and engineering hours prior to billing.",
    },
    {
      q: "Do you provide ongoing maintenance and technical support?",
      a: "Yes, we offer ongoing SLA maintenance agreements for website and software operations. Support packages include server status monitoring, monthly database backups, security patches, bug resolutions, and package upgrades to keep systems running smoothly.",
    },
    {
      q: "Can you redesign my existing legacy website?",
      a: "Absolutely. We perform code audits, visual redesign, and database migrations. We will migrate your system to Next.js or React for superior load speeds, while preserving your existing search engine optimization (SEO) indexing structures.",
    },
    {
      q: "Do you build custom software and mobile applications?",
      a: "Yes, we specialize in building custom business portals, CRMs, ERP solutions, booking systems, API gateways, database structures, and responsive cross-platform web applications tailored to solve internal workflow blockages.",
    },
    {
      q: "Do you provide web hosting?",
      a: "We do not host websites directly on our own hardware. Instead, we assist in establishing cloud servers under your name on high-availability infrastructures such as AWS, Google Cloud, Azure, or Vercel, ensuring you maintain full data sovereignty.",
    },
    {
      q: "Do you work with international clients?",
      a: "Yes, we operate globally. We conduct coordination, meetings, and milestone check-ins via video calls, maintaining transparent pipelines in shared Slack channels or emails to support startups and businesses internationally.",
    },
  ];

  return (
    <section id="faqs" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10 border-t border-b border-border-light dark:border-border-dark">
      {/* Background decorations */}
      <div className="absolute left-1/10 bottom-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase mb-4">
            <HelpCircle className="h-4 w-4" />
            <span>Support Center</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight"
          >
            Frequently Asked Questions
          </motion.h2>
          <p className="text-lg text-text-light-muted dark:text-text-dark-muted mt-4 leading-relaxed font-normal">
            Got questions about our consulting process? We've compiled details on our workflow, budgets, and architectures below.
          </p>
        </div>

        {/* FAQ Accordion list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-slate-900/40 p-6 md:p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 shadow-md divide-y divide-border-light dark:divide-border-dark"
        >
          {faqs.map((faq, index) => (
            <AccordionItem key={index} title={faq.q}>
              {faq.a}
            </AccordionItem>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
