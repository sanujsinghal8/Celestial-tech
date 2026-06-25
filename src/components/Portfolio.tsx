"use client";

import React, { useState } from "react";
import { Card, CardBody, CardFooter } from "./ui/Card";
import Button from "./ui/Button";
import Modal from "./ui/Modal";
import { ExternalLink, Layers, Terminal, Server } from "lucide-react";
import { motion } from "framer-motion";
import { useModal } from "@/context/ModalContext";

interface Project {
  id: number;
  title: string;
  category: string;
  desc: string;
  details: string;
  stack: string[];
  features: string[];
  svgPreview: React.ReactNode;
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { openModal } = useModal();

  const projects: Project[] = [
    {
      id: 1,
      title: "Corporate Website",
      category: "Web Development",
      desc: "An enterprise landing and lead conversion platform built for a global consultancy agency.",
      details: "A fully custom front-end setup matching strict wireframe guidelines, loading under 0.8 seconds. Features a headless CMS connection, localized page rendering, and integrated CRM triggers.",
      stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "GraphQL"],
      features: ["Internationalization (i18n)", "Headless CMS integration", "Automated Lighthouse Auditing (100 Score)"],
      svgPreview: (
        <svg viewBox="0 0 200 120" className="w-full h-full bg-[#0F172A]">
          <rect x="10" y="10" width="180" height="100" rx="6" fill="#1E293B" />
          {/* Mock corporate nav */}
          <rect x="20" y="20" width="40" height="6" rx="2" fill="#2E5BFF" />
          <rect x="140" y="20" width="10" height="6" rx="2" fill="#E2E8F0" />
          <rect x="155" y="20" width="25" height="6" rx="2" fill="#2E5BFF" />
          {/* Main heading lines */}
          <rect x="20" y="45" width="120" height="8" rx="2" fill="#FFFFFF" />
          <rect x="20" y="58" width="80" height="8" rx="2" fill="#FFFFFF" />
          <rect x="20" y="75" width="40" height="12" rx="3" fill="#00C2FF" />
          {/* Graph visual */}
          <path d="M120 90 Q 140 70, 150 78 T 180 60" fill="none" stroke="#6C63FF" strokeWidth="3" />
        </svg>
      ),
    },
    {
      id: 2,
      title: "Healthcare Management System",
      category: "Web Application",
      desc: "A secure, HIPAA-compliant patient management and doctor booking system for a private clinic chain.",
      details: "Integrates doctor timetables, automated email/SMS reminders, patient medical chart database, and prescription dispatch systems, running entirely on encrypted PostgreSQL databases.",
      stack: ["React", "FastAPI", "PostgreSQL", "Docker", "AWS"],
      features: ["OAuth2 secure logins", "HIPAA encryption mapping", "SMS Twilio API dispatcher"],
      svgPreview: (
        <svg viewBox="0 0 200 120" className="w-full h-full bg-[#0F172A]">
          <rect x="10" y="10" width="180" height="100" rx="6" fill="#1E293B" />
          {/* Sidebar */}
          <rect x="10" y="10" width="40" height="100" fill="#0F172A" />
          <line x1="20" y1="30" x2="30" y2="30" stroke="#00C2FF" strokeWidth="3" />
          <line x1="20" y1="50" x2="30" y2="50" stroke="#E2E8F0" strokeWidth="3" />
          <line x1="20" y1="70" x2="30" y2="70" stroke="#E2E8F0" strokeWidth="3" />
          {/* Panel card */}
          <rect x="60" y="25" width="120" height="40" rx="4" fill="#151D30" />
          {/* Pulse wave line */}
          <path d="M 70 45 L 90 45 L 95 30 L 100 60 L 105 45 L 120 45" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="120" cy="45" r="2" fill="#10B981" />
          {/* Mini inputs */}
          <rect x="60" y="75" width="55" height="25" rx="3" fill="#0F172A" />
          <rect x="125" y="75" width="55" height="25" rx="3" fill="#0F172A" />
        </svg>
      ),
    },
    {
      id: 3,
      title: "Learning Platform",
      category: "Web Application",
      desc: "A custom LMS (Learning Management System) for virtual tutoring and student progress monitoring.",
      details: "Includes interactive video players, real-time student quiz processing, grading portals for teachers, and certificates generator with PDF render pipelines.",
      stack: ["Next.js", "Node.js", "Express", "MongoDB", "Redis"],
      features: ["Real-time classroom alerts", "Automated PDF generator", "Stripe payment gateway Integration"],
      svgPreview: (
        <svg viewBox="0 0 200 120" className="w-full h-full bg-[#0F172A]">
          <rect x="10" y="10" width="180" height="100" rx="6" fill="#1E293B" />
          {/* Large video visual */}
          <rect x="20" y="20" width="100" height="60" rx="4" fill="#0F172A" />
          {/* Play arrow */}
          <path d="M 65 45 L 65 55 L 75 50 Z" fill="#6C63FF" />
          {/* Progress bar */}
          <rect x="25" y="72" width="90" height="3" rx="1.5" fill="#E2E8F0" opacity="0.3" />
          <rect x="25" y="72" width="60" height="3" rx="1.5" fill="#6C63FF" />
          {/* Sidebar cards */}
          <rect x="130" y="20" width="50" height="15" rx="3" fill="#151D30" />
          <rect x="130" y="42" width="50" height="15" rx="3" fill="#151D30" />
          <rect x="130" y="65" width="50" height="15" rx="3" fill="#151D30" />
          {/* Bottom title */}
          <rect x="20" y="90" width="160" height="6" rx="2" fill="#E2E8F0" />
        </svg>
      ),
    },
    {
      id: 4,
      title: "Real Estate Portal",
      category: "Custom Software",
      desc: "A listing directory linking prospective homebuyers with real estate agents.",
      details: "Built with optimized database queries filtering over 50,000 properties, utilizing Leaflet maps coordinates and email webhook triggers.",
      stack: ["React", "Django", "PostgreSQL", "Tailwind CSS", "Docker"],
      features: ["Elasticsearch directory filtering", "Interactive map hooks", "Agent SMS chat dispatcher"],
      svgPreview: (
        <svg viewBox="0 0 200 120" className="w-full h-full bg-[#0F172A]">
          <rect x="10" y="10" width="180" height="100" rx="6" fill="#1E293B" />
          {/* Search bar top */}
          <rect x="20" y="20" width="160" height="12" rx="4" fill="#0F172A" />
          <circle cx="30" cy="26" r="3" fill="none" stroke="#2E5BFF" strokeWidth="1.5" />
          {/* Layout cards */}
          <rect x="20" y="42" width="48" height="60" rx="3" fill="#151D30" />
          <rect x="76" y="42" width="48" height="60" rx="3" fill="#151D30" />
          <rect x="132" y="42" width="48" height="60" rx="3" fill="#151D30" />
          {/* Little houses shapes inside cards */}
          <path d="M 30 65 L 44 65 L 44 75 L 30 75 Z M 37 55 L 26 65 L 48 65 Z" fill="#2E5BFF" />
          <path d="M 86 65 L 100 65 L 100 75 L 86 75 Z M 93 55 L 82 65 L 104 65 Z" fill="#6C63FF" />
          <path d="M 142 65 L 156 65 L 156 75 L 142 75 Z M 149 55 L 138 65 L 160 65 Z" fill="#00C2FF" />
        </svg>
      ),
    },
    {
      id: 5,
      title: "Restaurant Ordering System",
      category: "E-Commerce",
      desc: "A headless online ordering and driver dispatch system for a restaurant franchise.",
      details: "Features live cart calculations, driver location tracking via web sockets, and integrated cash drawer thermal printer triggers.",
      stack: ["React", "Node.js", "Express", "Redis", "Socket.io"],
      features: ["Live driver geolocation map", "Headless printing automation", "Apple Pay / Google Pay linkages"],
      svgPreview: (
        <svg viewBox="0 0 200 120" className="w-full h-full bg-[#0F172A]">
          <rect x="10" y="10" width="180" height="100" rx="6" fill="#1E293B" />
          {/* Header */}
          <circle cx="35" cy="30" r="12" fill="#FB7185" />
          <rect x="55" y="22" width="80" height="6" rx="2" fill="#E2E8F0" />
          <rect x="55" y="32" width="50" height="6" rx="2" fill="#E2E8F0" />
          {/* Table menu items */}
          <rect x="20" y="55" width="160" height="15" rx="3" fill="#0F172A" />
          <circle cx="30" cy="62.5" r="4" fill="#FB7185" />
          <rect x="160" y="60" width="12" height="5" rx="2" fill="#10B981" />
          
          <rect x="20" y="75" width="160" height="15" rx="3" fill="#0F172A" />
          <circle cx="30" cy="82.5" r="4" fill="#FBBF24" />
          <rect x="160" y="80" width="12" height="5" rx="2" fill="#10B981" />
          
          <rect x="20" y="95" width="160" height="12" rx="3" fill="#0F172A" />
        </svg>
      ),
    },
    {
      id: 6,
      title: "Inventory Management Software",
      category: "Custom Software",
      desc: "An internal ERP warehouse auditing tool tracking assets, SKU codes, and vendor lists.",
      details: "Connects handheld scanner APIs, runs threshold checks triggering automated order emails, and parses vendor database feeds.",
      stack: ["React", "Python", "Django", "MySQL", "NGINX"],
      features: ["Barcode parser APIs", "Automated email replenishment", "Excel export pipelines"],
      svgPreview: (
        <svg viewBox="0 0 200 120" className="w-full h-full bg-[#0F172A]">
          <rect x="10" y="10" width="180" height="100" rx="6" fill="#1E293B" />
          {/* Inventory boxes */}
          <rect x="20" y="25" width="45" height="30" rx="4" fill="#3B82F6" opacity="0.8" />
          <rect x="75" y="25" width="45" height="30" rx="4" fill="#3B82F6" opacity="0.8" />
          <rect x="130" y="25" width="45" height="30" rx="4" fill="#10B981" opacity="0.8" />
          {/* Text grid below */}
          <rect x="20" y="65" width="160" height="8" rx="2" fill="#0F172A" />
          <rect x="20" y="78" width="160" height="8" rx="2" fill="#0F172A" />
          <rect x="20" y="91" width="160" height="8" rx="2" fill="#0F172A" />
          {/* Barcode representation */}
          <line x1="28" y1="32" x2="28" y2="48" stroke="white" strokeWidth="1.5" />
          <line x1="32" y1="32" x2="32" y2="48" stroke="white" strokeWidth="1.5" />
          <line x1="35" y1="32" x2="35" y2="48" stroke="white" strokeWidth="3" />
          <line x1="42" y1="32" x2="42" y2="48" stroke="white" strokeWidth="1.5" />
        </svg>
      ),
    },
  ];

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden bg-white dark:bg-[#0E1322]">
      {/* Background blurs */}
      <div className="absolute left-0 top-1/4 h-80 w-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase mb-4">
            <span>Our Builds</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
            Case Studies & Project Sandbox
          </h2>
          <p className="text-lg text-text-light-muted dark:text-text-dark-muted mt-4 leading-relaxed font-normal">
            Browse through some of the architecture blueprints we deploy. Although mock indicators, these represent real engineering layouts we build for clients.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <Card
              key={proj.id}
              glass={false}
              glow={true}
              className="flex flex-col h-full border-slate-200/60 dark:border-slate-800/80 hover:shadow-xl transition-all duration-300"
            >
              {/* SVG Preview container */}
              <div className="aspect-video w-full overflow-hidden border-b border-border-light dark:border-border-dark relative group">
                <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-500">
                  {proj.svgPreview}
                </div>
                <div className="absolute top-3 left-3 px-2 py-1 rounded bg-primary/95 text-white font-bold text-[10px] tracking-wider uppercase shadow-md">
                  {proj.category}
                </div>
              </div>
              
              <CardBody className="flex-grow flex flex-col gap-3.5">
                <h3 className="text-xl font-bold text-text-light dark:text-text-dark">
                  {proj.title}
                </h3>
                <p className="text-text-light-muted dark:text-text-dark-muted text-sm leading-relaxed font-normal">
                  {proj.desc}
                </p>
                
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1.5">
                  {proj.stack.slice(0, 4).map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 text-[10px] font-semibold tracking-wide rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700/50"
                    >
                      {item}
                    </span>
                  ))}
                  {proj.stack.length > 4 && (
                    <span className="text-[10px] text-text-light-muted dark:text-text-dark-muted font-semibold self-center">
                      +{proj.stack.length - 4} more
                    </span>
                  )}
                </div>
              </CardBody>
              
              <CardFooter className="pt-0 border-t-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedProject(proj)}
                  className="w-full text-xs font-semibold py-2"
                >
                  View Details & Tech Outline
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

      </div>

      {/* Portfolio Detail Modal */}
      <Modal
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
      >
        {selectedProject && (
          <div className="space-y-4">
            <div>
              <span className="inline-block px-2.5 py-1 rounded bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent font-bold text-[10px] tracking-widest uppercase mb-2">
                {selectedProject.category}
              </span>
              <p className="text-sm text-text-light dark:text-text-dark font-medium leading-relaxed">
                {selectedProject.details}
              </p>
            </div>
            
            <div className="border-t border-border-light dark:border-border-dark pt-3">
              <h4 className="font-bold text-xs text-text-light dark:text-text-dark flex items-center gap-1.5 mb-2 uppercase tracking-wide">
                <Layers className="h-4 w-4 text-primary" /> Key Features
              </h4>
              <ul className="list-disc pl-5 text-xs text-text-light-muted dark:text-text-dark-muted space-y-1">
                {selectedProject.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border-light dark:border-border-dark pt-3">
              <h4 className="font-bold text-xs text-text-light dark:text-text-dark flex items-center gap-1.5 mb-2.5 uppercase tracking-wide">
                <Terminal className="h-4 w-4 text-accent" /> Tech Stack Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs border border-slate-200/50 dark:border-slate-700/50"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border-light dark:border-border-dark flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-xs"
                onClick={() => setSelectedProject(null)}
              >
                Close Outlines
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="flex-1 text-xs"
                onClick={() => {
                  setSelectedProject(null);
                  openModal(`Case study: ${selectedProject.title}`);
                }}
              >
                Inquire About Similar Build
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
