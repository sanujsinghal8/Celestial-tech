"use client";

import React from "react";
import { 
  HeartPulse, GraduationCap, Landmark, Store, ShoppingBag, 
  Plane, Home, Factory, Coffee, Rocket, Terminal, Truck 
} from "lucide-react";
import { Card, CardBody } from "./ui/Card";
import { motion } from "framer-motion";

export default function Industries() {
  const industries = [
    { name: "Healthcare", icon: <HeartPulse className="h-6 w-6" />, desc: "Patient portals, clinical scheduling systems, HIPAA compliant integrations." },
    { name: "Education", icon: <GraduationCap className="h-6 w-6" />, desc: "Learning management systems, remote classrooms, administrative portals." },
    { name: "Finance", icon: <Landmark className="h-6 w-6" />, desc: "Secure transaction processing, ledger databases, asset dashboards." },
    { name: "Retail", icon: <Store className="h-6 w-6" />, desc: "Point of Sale (POS) cloud systems, custom inventory audits, CRM linkages." },
    { name: "Ecommerce", icon: <ShoppingBag className="h-6 w-6" />, desc: "High conversion storefronts, custom APIs, automated order workflows." },
    { name: "Travel", icon: <Plane className="h-6 w-6" />, desc: "Global distribution systems, itinerary organizers, booking pipelines." },
    { name: "Real Estate", icon: <Home className="h-6 w-6" />, desc: "Property listing directories, interactive maps, leasing workflows." },
    { name: "Manufacturing", icon: <Factory className="h-6 w-6" />, desc: "Supply chain dashboard tracking, ERP integration, machinery audit portals." },
    { name: "Hospitality", icon: <Coffee className="h-6 w-6" />, desc: "Room reservation engines, customer loyalty trackers, payment portals." },
    { name: "Startups", icon: <Rocket className="h-6 w-6" />, desc: "Minimum Viable Products (MVPs), scalable cloud native builds, pitch demos." },
    { name: "Technology", icon: <Terminal className="h-6 w-6" />, desc: "SaaS backend scaling, API integrations, DevOps automations." },
    { name: "Logistics", icon: <Truck className="h-6 w-6" />, desc: "GPS mapping panels, route calculations, fleet scheduling software." },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <section id="solutions" className="py-24 relative bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase mb-4">
            <span>Client Solutions</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight"
          >
            Industries We Serve
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-text-light-muted dark:text-text-dark-muted mt-4 leading-relaxed"
          >
            Our tech consulting team engineers bespoke solutions designed around the specific operations of diverse market domains.
          </motion.p>
        </div>

        {/* Industries Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {industries.map((ind, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card 
                glass={true} 
                hoverEffect={true} 
                className="h-full border-slate-200/50 dark:border-slate-800/40 group hover:border-primary/20 dark:hover:border-accent/20 transition-all duration-300"
              >
                <CardBody className="flex flex-col gap-3">
                  {/* Icon */}
                  <div className="p-2.5 rounded-lg bg-primary/5 text-primary dark:bg-accent/5 dark:text-accent self-start group-hover:bg-primary group-hover:text-white dark:group-hover:bg-accent dark:group-hover:text-slate-900 transition-all duration-300">
                    {ind.icon}
                  </div>
                  
                  {/* Name & description */}
                  <div>
                    <h3 className="font-bold text-lg text-text-light dark:text-text-dark group-hover:text-primary dark:group-hover:text-accent transition-colors duration-200">
                      {ind.name}
                    </h3>
                    <p className="text-text-light-muted dark:text-text-dark-muted mt-1 text-xs leading-relaxed font-normal">
                      {ind.desc}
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
