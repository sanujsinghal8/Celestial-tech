"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, Compass, Paintbrush, Code, ShieldCheck, Rocket, Landmark } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Discovery",
      desc: "Deep research on business goals, target audience, and feature maps.",
      icon: <Search className="h-5 w-5 text-white" />,
      color: "bg-blue-500",
    },
    {
      num: "02",
      title: "Planning",
      desc: "Product specification documents and system architecture layouts.",
      icon: <Compass className="h-5 w-5 text-white" />,
      color: "bg-indigo-500",
    },
    {
      num: "03",
      title: "Design",
      desc: "High-fidelity Figma wireframes and visual prototyping iterations.",
      icon: <Paintbrush className="h-5 w-5 text-white" />,
      color: "bg-purple-500",
    },
    {
      num: "04",
      title: "Development",
      desc: "Agile clean code development with regular staging server updates.",
      icon: <Code className="h-5 w-5 text-white" />,
      color: "bg-pink-500",
    },
    {
      num: "05",
      title: "Testing",
      desc: "Manual and automated code audits, security, and load capability tests.",
      icon: <ShieldCheck className="h-5 w-5 text-white" />,
      color: "bg-emerald-500",
    },
    {
      num: "06",
      title: "Launch",
      desc: "Production server deployment, DNS linkage, and CDN caching setup.",
      icon: <Rocket className="h-5 w-5 text-white" />,
      color: "bg-amber-500",
    },
    {
      num: "07",
      title: "Maintenance",
      desc: "Ongoing performance audits, database back-ups, and version bumps.",
      icon: <Landmark className="h-5 w-5 text-white" />,
      color: "bg-teal-500",
    },
  ];

  return (
    <section id="process" className="py-24 relative overflow-hidden bg-white dark:bg-[#0E1322] border-t border-b border-border-light dark:border-border-dark">
      {/* Background glowing lights */}
      <div className="absolute left-1/3 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase mb-4">
            <span>Our Approach</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight"
          >
            Our Engineering Process
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-text-light-muted dark:text-text-dark-muted mt-4 leading-relaxed"
          >
            We deploy a standard, transparent lifecycle for every project we build, keeping you informed at every key milestone.
          </motion.p>
        </div>

        {/* Timeline Layout */}
        
        {/* Desktop Layout: Horizontal Scrollable / Flow */}
        <div className="hidden lg:block relative mt-12 pb-12">
          {/* Horizontal Line connecting items */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500 rounded-full -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-7 gap-4 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center px-2 group"
              >
                {/* Step Node */}
                <div className={`h-14 w-14 rounded-full ${step.color} flex items-center justify-center shadow-lg border-4 border-white dark:border-slate-900 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                  {step.icon}
                  <span className="absolute -top-6 text-[10px] font-bold text-slate-400 dark:text-slate-500">
                    STEP {step.num}
                  </span>
                </div>
                
                {/* Title & Description */}
                <div className="mt-6">
                  <h3 className="font-bold text-base text-text-light dark:text-text-dark group-hover:text-primary dark:group-hover:text-accent transition-colors duration-200">
                    {step.title}
                  </h3>
                  <p className="text-text-light-muted dark:text-text-dark-muted mt-2 text-xs leading-relaxed max-w-[140px] mx-auto font-normal">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Layout: Vertical Stack */}
        <div className="lg:hidden relative pl-8 sm:pl-12 py-4">
          {/* Vertical Connecting Line */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-6 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-teal-500 rounded-full" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative flex flex-col sm:flex-row items-start gap-4 sm:gap-6 group"
              >
                {/* Step Node Indicator */}
                <div className="absolute -left-8 sm:-left-12 top-0.5 z-10 flex items-center justify-center">
                  <div className={`h-9 w-9 rounded-full ${step.color} flex items-center justify-center shadow-md border-2 border-white dark:border-slate-950 group-hover:scale-105 transition-transform`}>
                    {step.icon}
                  </div>
                  <span className="absolute left-11 whitespace-nowrap text-[9px] font-extrabold text-slate-400 dark:text-slate-500">
                    STEP {step.num}
                  </span>
                </div>

                {/* Content */}
                <div className="bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/40 p-5 rounded-2xl w-full hover:shadow-md transition-shadow">
                  <h3 className="font-bold text-lg text-text-light dark:text-text-dark group-hover:text-primary dark:group-hover:text-accent transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-text-light-muted dark:text-text-dark-muted mt-1.5 text-sm leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
