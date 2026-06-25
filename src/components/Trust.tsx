"use client";

import React from "react";
import { Card, CardBody } from "./ui/Card";
import { Code2, Zap, Lock, Headphones, Layers, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function Trust() {
  const values = [
    {
      icon: <Code2 className="h-6 w-6 text-primary" />,
      title: "Professional Development",
      description: "Clean code practices and strict adherence to standard software architectures ensuring stability.",
    },
    {
      icon: <Zap className="h-6 w-6 text-amber-500" />,
      title: "Fast Delivery",
      description: "Agile methodologies that prioritize working software releases at every single iteration.",
    },
    {
      icon: <Lock className="h-6 w-6 text-emerald-500" />,
      title: "Secure Solutions",
      description: "Security-first implementation patterns that block vulnerabilities from day one.",
    },
    {
      icon: <Headphones className="h-6 w-6 text-accent" />,
      title: "Responsive Support",
      description: "Dedicated channels of communication ensuring direct access to active developers, not support bots.",
    },
    {
      icon: <Layers className="h-6 w-6 text-secondary" />,
      title: "Scalable Architecture",
      description: "Future-proof databases and services ready to absorb user base growth without breaking.",
    },
    {
      icon: <Award className="h-6 w-6 text-indigo-500" />,
      title: "Affordable Pricing",
      description: "Enterprise engineering practices optimized to fit project scope budgets without hidden charges.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="trust" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight"
          >
            Why Businesses Choose Celestial Technologies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-text-light-muted dark:text-text-dark-muted mt-4 leading-relaxed"
          >
            We merge professional software engineering standards with transparency and speed to build long-term technology partnerships.
          </motion.p>
        </div>

        {/* Grid Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {values.map((val, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card glass={true} glow={true} className="h-full group hover:shadow-md transition-all duration-300">
                <CardBody className="flex flex-col gap-4">
                  {/* Icon Wrapper */}
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl self-start group-hover:scale-110 transition-transform duration-300">
                    {val.icon}
                  </div>
                  
                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-bold text-text-light dark:text-text-dark group-hover:text-primary dark:group-hover:text-accent transition-colors duration-200">
                      {val.title}
                    </h3>
                    <p className="text-text-light-muted dark:text-text-dark-muted mt-2 text-sm leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
