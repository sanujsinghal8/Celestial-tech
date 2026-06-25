"use client";

import React from "react";
import { Card, CardBody } from "./ui/Card";
import { useModal } from "@/context/ModalContext";
import { 
  Laptop, ShoppingCart, Cpu, Link2, Wrench, 
  RefreshCw, Settings, CloudLightning, Palette, ArrowRight 
} from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const { openModal } = useModal();

  const services = [
    {
      icon: <Laptop className="h-6 w-6 text-primary" />,
      title: "Custom Website Development",
      description: "Highly optimized, responsive, and search engine ready websites tailored specifically to represent your brand and convert visitors.",
      tags: ["Corporate Websites", "Business Websites", "Landing Pages", "Portfolios", "Blogs", "Educational Sites", "Healthcare Clinics", "Real Estate"],
    },
    {
      icon: <ShoppingCart className="h-6 w-6 text-secondary" />,
      title: "Ecommerce Development",
      description: "Full-scale online storefronts optimized for checkout speeds, payment flexibility, and clean inventory workflows.",
      tags: ["Shopify", "WooCommerce", "Custom Ecommerce", "Payment Integration", "Inventory Management", "Admin Dashboards"],
    },
    {
      icon: <Cpu className="h-6 w-6 text-accent" />,
      title: "Web Application Development",
      description: "Tailor-made portals and systems designed to automate internal business operations and handle high-volume logic.",
      tags: ["CRM Systems", "ERP Solutions", "Booking Systems", "LMS (Learning)", "Inventory Portals", "Employee Managers", "Custom Portals"],
    },
    {
      icon: <Link2 className="h-6 w-6 text-emerald-500" />,
      title: "API Development & Integration",
      description: "Secure, reliable, and clean web APIs connecting third-party platforms or building your own server endpoints.",
      tags: ["REST APIs", "Third-party Integrations", "Payment Gateways", "Authentication (OAuth)", "Cloud APIs"],
    },
    {
      icon: <Wrench className="h-6 w-6 text-amber-500" />,
      title: "Website Maintenance",
      description: "Proactive site support ensuring continuous uptime, security updates, and performance tuning.",
      tags: ["Bug Fixes", "Security Patches", "Performance Tuning", "Backups & Recovery", "24/7 Monitoring", "Regular Audits"],
    },
    {
      icon: <RefreshCw className="h-6 w-6 text-indigo-500" />,
      title: "Website Redesign",
      description: "Modernizing outdated platforms with clean UI, responsive layouts, fast load speeds, and improved conversion funnels.",
      tags: ["Modern UI", "UX Audits", "SEO Migration", "Mobile Responsiveness", "Speed Enhancements"],
    },
    {
      icon: <Settings className="h-6 w-6 text-teal-500" />,
      title: "Software Maintenance",
      description: "Legacy code refactoring, database migrations, package upgrades, and ongoing SLA technical support.",
      tags: ["Bug Resolution", "Performance Tweaks", "Version Upgrades", "Database Optimization", "Technical Support"],
    },
    {
      icon: <CloudLightning className="h-6 w-6 text-rose-500" />,
      title: "Cloud Solutions & DevOps",
      description: "Server administration, Docker virtualization, and CI/CD pipelines deployed to high-availability servers.",
      tags: ["AWS", "Azure", "Google Cloud", "Serverless Setup", "DevOps Pipelines", "Docker & Kubernetes", "CI/CD Setup"],
    },
    {
      icon: <Palette className="h-6 w-6 text-pink-500" />,
      title: "UI/UX Figma Design",
      description: "Aesthetics-driven wireframes and interactive mockups prior to writing code, ensuring visual alignment.",
      tags: ["Wireframing", "Figma Interactive Mockups", "Responsive Outlines", "Dashboard Interface Design"],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-white dark:bg-[#0E1322]">
      {/* Background glowing shape */}
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-1/3 h-96 w-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase mb-4">
            <span>Core Competencies</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight"
          >
            End-to-End Digital Engineering Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-text-light-muted dark:text-text-dark-muted mt-4 leading-relaxed"
          >
            We build high-availability software products, manage cloud infrastructure, and craft interactive designs that scale seamlessly.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((svc, index) => (
            <motion.div key={index} variants={cardVariants} className="h-full">
              <Card 
                glass={false} 
                glow={true} 
                className="h-full flex flex-col justify-between group hover:shadow-xl border-slate-200/60 dark:border-slate-800/80 transition-all duration-300"
              >
                <CardBody className="flex flex-col gap-5 flex-grow">
                  {/* Top Bar (Icon + Arrow) */}
                  <div className="flex justify-between items-center">
                    <div className="p-3 bg-slate-100 dark:bg-slate-800/80 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      {svc.icon}
                    </div>
                    <button 
                      onClick={() => openModal(`Services: ${svc.title}`)}
                      className="text-slate-400 group-hover:text-primary dark:group-hover:text-accent transition-colors duration-200"
                      aria-label={`Get quote for ${svc.title}`}
                    >
                      <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1.5 transition-transform" />
                    </button>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-xl font-bold text-text-light dark:text-text-dark group-hover:text-primary dark:group-hover:text-accent transition-colors duration-200">
                      {svc.title}
                    </h3>
                    <p className="text-text-light-muted dark:text-text-dark-muted mt-3.5 text-sm leading-relaxed">
                      {svc.description}
                    </p>
                  </div>

                  {/* Bullet Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {svc.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2.5 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border border-slate-200/40 dark:border-slate-700/40 group-hover:border-primary/20 dark:group-hover:border-accent/20 group-hover:bg-primary/5 dark:group-hover:bg-accent/5 group-hover:text-primary dark:group-hover:text-accent transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA bar */}
        <div className="mt-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex flex-col sm:flex-row items-center gap-4 bg-slate-50 dark:bg-slate-900/40 border border-border-light dark:border-border-dark p-4 rounded-2xl max-w-2xl mx-auto"
          >
            <span className="text-sm font-semibold text-text-light dark:text-text-dark">
              Need a completely bespoke software setup or enterprise integration?
            </span>
            <button
              onClick={() => openModal("Bespoke Software Services")}
              className="text-primary dark:text-accent text-sm font-extrabold flex items-center gap-1.5 hover:underline focus:outline-none"
            >
              Consult Our Engineers <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
