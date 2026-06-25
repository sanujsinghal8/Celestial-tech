"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Server, Database, Cloud } from "lucide-react";

type Category = "all" | "frontend" | "backend" | "databases" | "cloud";

interface TechItem {
  name: string;
  category: Category;
  color: string; // custom color on hover
  iconBg: string;
}

export default function TechStack() {
  const [activeTab, setActiveTab] = useState<Category>("all");

  const categories: { id: Category; label: string; icon: React.ReactNode }[] = [
    { id: "all", label: "All Stacks", icon: <Code className="h-4 w-4" /> },
    { id: "frontend", label: "Frontend", icon: <Code className="h-4 w-4" /> },
    { id: "backend", label: "Backend", icon: <Server className="h-4 w-4" /> },
    { id: "databases", label: "Databases", icon: <Database className="h-4 w-4" /> },
    { id: "cloud", label: "Cloud & Infrastructure", icon: <Cloud className="h-4 w-4" /> },
  ];

  const technologies: TechItem[] = [
    // Frontend
    { name: "HTML5", category: "frontend", color: "hover:text-[#E34F26] hover:border-[#E34F26]/30", iconBg: "bg-[#E34F26]/10 text-[#E34F26]" },
    { name: "CSS3", category: "frontend", color: "hover:text-[#1572B6] hover:border-[#1572B6]/30", iconBg: "bg-[#1572B6]/10 text-[#1572B6]" },
    { name: "JavaScript", category: "frontend", color: "hover:text-[#F7DF1E] hover:border-[#F7DF1E]/30", iconBg: "bg-[#F7DF1E]/10 text-[#F7DF1E] dark:text-[#E2C900]" },
    { name: "React", category: "frontend", color: "hover:text-[#61DAFB] hover:border-[#61DAFB]/30", iconBg: "bg-[#61DAFB]/10 text-[#00B4D8]" },
    { name: "Next.js", category: "frontend", color: "hover:text-black dark:hover:text-white hover:border-black/30 dark:hover:border-white/30", iconBg: "bg-slate-500/10 text-slate-700 dark:text-slate-200" },
    { name: "Tailwind CSS", category: "frontend", color: "hover:text-[#06B6D4] hover:border-[#06B6D4]/30", iconBg: "bg-[#06B6D4]/10 text-[#06B6D4]" },

    // Backend
    { name: "Node.js", category: "backend", color: "hover:text-[#339933] hover:border-[#339933]/30", iconBg: "bg-[#339933]/10 text-[#339933]" },
    { name: "Express", category: "backend", color: "hover:text-slate-600 dark:hover:text-slate-300 hover:border-slate-500/30", iconBg: "bg-slate-500/10 text-slate-500" },
    { name: "Python", category: "backend", color: "hover:text-[#3776AB] hover:border-[#3776AB]/30", iconBg: "bg-[#3776AB]/10 text-[#3776AB]" },
    { name: "Django", category: "backend", color: "hover:text-[#092E20] dark:hover:text-[#2BA977] hover:border-[#092E20]/30", iconBg: "bg-[#092E20]/10 text-[#092E20] dark:text-[#2BA977]" },
    { name: "FastAPI", category: "backend", color: "hover:text-[#009688] hover:border-[#009688]/30", iconBg: "bg-[#009688]/10 text-[#009688]" },
    { name: "PHP", category: "backend", color: "hover:text-[#777BB4] hover:border-[#777BB4]/30", iconBg: "bg-[#777BB4]/10 text-[#777BB4]" },
    { name: "Laravel", category: "backend", color: "hover:text-[#FF2D20] hover:border-[#FF2D20]/30", iconBg: "bg-[#FF2D20]/10 text-[#FF2D20]" },

    // Databases
    { name: "MySQL", category: "databases", color: "hover:text-[#4479A1] hover:border-[#4479A1]/30", iconBg: "bg-[#4479A1]/10 text-[#4479A1]" },
    { name: "PostgreSQL", category: "databases", color: "hover:text-[#4169E1] hover:border-[#4169E1]/30", iconBg: "bg-[#4169E1]/10 text-[#4169E1]" },
    { name: "MongoDB", category: "databases", color: "hover:text-[#47A248] hover:border-[#47A248]/30", iconBg: "bg-[#47A248]/10 text-[#47A248]" },
    { name: "Redis", category: "databases", color: "hover:text-[#DC382D] hover:border-[#DC382D]/30", iconBg: "bg-[#DC382D]/10 text-[#DC382D]" },

    // Cloud & Tools
    { name: "AWS", category: "cloud", color: "hover:text-[#FF9900] hover:border-[#FF9900]/30", iconBg: "bg-[#FF9900]/10 text-[#FF9900]" },
    { name: "Azure", category: "cloud", color: "hover:text-[#0089D6] hover:border-[#0089D6]/30", iconBg: "bg-[#0089D6]/10 text-[#0089D6]" },
    { name: "Google Cloud", category: "cloud", color: "hover:text-[#4285F4] hover:border-[#4285F4]/30", iconBg: "bg-[#4285F4]/10 text-[#4285F4]" },
    { name: "Docker", category: "cloud", color: "hover:text-[#2496ED] hover:border-[#2496ED]/30", iconBg: "bg-[#2496ED]/10 text-[#2496ED]" },
    { name: "GitHub", category: "cloud", color: "hover:text-black dark:hover:text-white hover:border-black/30 dark:hover:border-white/30", iconBg: "bg-slate-500/10 text-slate-700 dark:text-slate-350" },
    { name: "NGINX", category: "cloud", color: "hover:text-[#009639] hover:border-[#009639]/30", iconBg: "bg-[#009639]/10 text-[#009639]" },
  ];

  const filteredTech = activeTab === "all"
    ? technologies
    : technologies.filter((tech) => tech.category === activeTab);

  return (
    <section className="py-24 relative overflow-hidden bg-white dark:bg-[#0E1322] border-b border-border-light dark:border-border-dark">
      {/* Background radial accent */}
      <div className="absolute right-1/10 bottom-1/10 h-72 w-72 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase mb-4">
            <span>Our Toolbelt</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
            Technology Stack
          </h2>
          <p className="text-lg text-text-light-muted dark:text-text-dark-muted mt-4 leading-relaxed font-normal">
            We work with standard and vetted engineering libraries. We select stable, long-term maintained packages for deployment.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4.5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 focus:outline-none ${
                activeTab === tab.id
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/25"
                  : "bg-slate-50 border-slate-200 dark:bg-slate-900/60 dark:border-slate-800 text-text-light-muted dark:text-text-dark-muted hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredTech.map((tech) => (
              <motion.div
                key={tech.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                className={`flex flex-col items-center justify-center p-5 rounded-xl border border-slate-200/60 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/30 backdrop-blur-sm shadow-sm transition-all duration-300 ${tech.color}`}
              >
                {/* Visual Icon Badge */}
                <div className={`h-11 w-11 rounded-lg ${tech.iconBg} flex items-center justify-center font-black text-sm mb-3.5 select-none shadow-inner`}>
                  {tech.name.substring(0, 2).toUpperCase()}
                </div>
                
                {/* Title */}
                <span className="font-bold text-sm text-text-light dark:text-text-dark">
                  {tech.name}
                </span>
                
                {/* Subcategory */}
                <span className="text-[10px] text-text-light-muted dark:text-text-dark-muted uppercase font-semibold tracking-wider mt-1">
                  {tech.category}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
