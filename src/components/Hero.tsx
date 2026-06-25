"use client";

import React from "react";
import Button from "./ui/Button";
import { useModal } from "@/context/ModalContext";
import { ArrowRight, Calendar, Code, ShieldCheck, Database, Cloud } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const { openModal } = useModal();

  return (
    <section id="home" className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden py-16 lg:py-24">
      {/* Background Glowing Gradients */}
      <div className="absolute top-1/4 left-1/10 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 h-96 w-96 rounded-full bg-secondary/10 blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading and CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col text-left space-y-6 max-w-2xl"
          >
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase">
              <Code className="h-3.5 w-3.5" />
              <span>Next-Gen Enterprise Engineering</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-light dark:text-text-dark leading-tight">
              Transforming Ideas Into{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Powerful Digital Solutions
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-text-light-muted dark:text-text-dark-muted leading-relaxed font-normal">
              We build scalable websites, web applications, business software, APIs, cloud solutions, and provide ongoing maintenance and technical support to help businesses grow digitally.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => openModal("Hero Get Free Quote")}
                icon={<ArrowRight className="h-5 w-5" />}
                className="font-semibold shadow-xl shadow-primary/25"
              >
                Get Free Quote
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => openModal("Hero Schedule Consultation")}
                icon={<Calendar className="h-5 w-5" />}
                iconPosition="left"
                className="font-semibold glass-panel"
              >
                Schedule Consultation
              </Button>
            </div>

            {/* Mini Trust Stats */}
            <div className="flex items-center gap-6 pt-6 border-t border-border-light dark:border-border-dark">
              <div className="flex items-center gap-2 text-sm text-text-light-muted dark:text-text-dark-muted">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                <span>Enterprise Grade Security</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-light-muted dark:text-text-dark-muted">
                <Database className="h-5 w-5 text-primary" />
                <span>Scalable Architectures</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-light-muted dark:text-text-dark-muted">
                <Cloud className="h-5 w-5 text-accent" />
                <span>Cloud Native Delivery</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Animated Tech Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[500px] aspect-square rounded-2xl border border-border-light dark:border-border-dark bg-white/40 dark:bg-slate-900/30 backdrop-blur-md p-6 shadow-2xl flex items-center justify-center">
              {/* Animated Floating Gradient Rings */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-secondary/5 to-accent/5 rounded-2xl pointer-events-none" />

              {/* Developer Illustration SVG */}
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="relative z-10 w-full h-full"
              >
                {/* Grid Overlay Background */}
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(108, 99, 255, 0.05)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" rx="16" />

                {/* Dashboard Frame (Mockup) */}
                <rect x="30" y="40" width="340" height="220" rx="10" fill="#0F172A" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="2" />
                
                {/* Top bar header for dashboard */}
                <rect x="30" y="40" width="340" height="25" rx="10" fill="#1E293B" />
                {/* Window Controls */}
                <circle cx="45" cy="52" r="4" fill="#EF4444" />
                <circle cx="57" cy="52" r="4" fill="#F59E0B" />
                <circle cx="69" cy="52" r="4" fill="#10B981" />
                {/* URL bar mock */}
                <rect x="90" y="46" width="220" height="12" rx="4" fill="#0F172A" opacity="0.6" />
                <text x="100" y="55" fill="rgba(255, 255, 255, 0.4)" fontSize="8" fontFamily="monospace">api.celestial.tech/dashboard</text>

                {/* Left Side: Mock code layout inside the window */}
                <rect x="45" y="80" width="140" height="160" rx="6" fill="#1E293B" opacity="0.6" />
                <line x1="55" y1="95" x2="110" y2="95" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                <line x1="55" y1="110" x2="150" y2="110" stroke="#818CF8" strokeWidth="3" strokeLinecap="round" />
                <line x1="70" y1="125" x2="135" y2="125" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
                <line x1="70" y1="140" x2="165" y2="140" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
                <line x1="85" y1="155" x2="130" y2="155" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
                <line x1="55" y1="170" x2="145" y2="170" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
                <line x1="55" y1="185" x2="90" y2="185" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" />
                <line x1="70" y1="200" x2="160" y2="200" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                
                {/* Right Side: Charts & Infrastructure */}
                {/* Server rack block */}
                <rect x="200" y="80" width="155" height="70" rx="6" fill="#1E293B" opacity="0.6" />
                {/* Server 1 */}
                <rect x="210" y="90" width="135" height="10" rx="2" fill="#0F172A" />
                <circle cx="218" cy="95" r="2" fill="#10B981" className="animate-pulse" />
                <circle cx="225" cy="95" r="2" fill="#10B981" />
                <line x1="235" y1="95" x2="335" y2="95" stroke="#475569" strokeWidth="2" />
                
                {/* Server 2 */}
                <rect x="210" y="105" width="135" height="10" rx="2" fill="#0F172A" />
                <circle cx="218" cy="110" r="2" fill="#10B981" />
                <circle cx="225" cy="110" r="2" fill="#3B82F6" className="animate-bounce" />
                <line x1="235" y1="110" x2="335" y2="110" stroke="#475569" strokeWidth="2" />

                {/* Server 3 */}
                <rect x="210" y="120" width="135" height="10" rx="2" fill="#0F172A" />
                <circle cx="218" cy="125" r="2" fill="#F59E0B" className="animate-pulse" />
                <circle cx="225" cy="125" r="2" fill="#10B981" />
                <line x1="235" y1="125" x2="335" y2="125" stroke="#475569" strokeWidth="2" />

                {/* Database Ring Connections at bottom right */}
                <rect x="200" y="160" width="155" height="80" rx="6" fill="#1E293B" opacity="0.6" />
                
                {/* Chart elements */}
                <path d="M 215 220 L 245 195 L 275 210 L 305 180 L 340 200" stroke="#00C2FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="215" cy="220" r="3" fill="#00C2FF" />
                <circle cx="245" cy="195" r="3" fill="#00C2FF" />
                <circle cx="275" cy="210" r="3" fill="#00C2FF" />
                <circle cx="305" cy="180" r="3" fill="#00C2FF" />
                <circle cx="340" cy="200" r="3" fill="#00C2FF" />
                
                {/* Gradient area underneath path */}
                <path d="M 215 220 L 245 195 L 275 210 L 305 180 L 340 200 L 340 230 L 215 230 Z" fill="rgba(0, 194, 255, 0.1)" />

                {/* Floating Clouds & API Spheres */}
                {/* Cloud Node left */}
                <g className="animate-float" style={{ animationDelay: "1s" }}>
                  <rect x="15" y="270" width="130" height="70" rx="12" fill="#2E5BFF" opacity="0.9" />
                  <text x="30" y="295" fill="white" fontSize="11" fontWeight="bold">Cloud Platform</text>
                  <text x="30" y="312" fill="rgba(255,255,255,0.7)" fontSize="8">Active Pipelines: 4</text>
                  <text x="30" y="325" fill="rgba(255,255,255,0.7)" fontSize="8">Build Status: Success</text>
                  <circle cx="120" cy="305" r="8" fill="#10B981" />
                  <path d="M 117 305 L 119 307 L 123 303" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </g>

                {/* Database Node right */}
                <g className="animate-float" style={{ animationDelay: "0s" }}>
                  <rect x="230" y="270" width="155" height="70" rx="12" fill="#6C63FF" opacity="0.9" />
                  <text x="245" y="295" fill="white" fontSize="11" fontWeight="bold">Secure Databases</text>
                  <text x="245" y="312" fill="rgba(255,255,255,0.7)" fontSize="8">Uptime: 99.99%</text>
                  <text x="245" y="325" fill="rgba(255,255,255,0.7)" fontSize="8">Backups: Enforced (Hourly)</text>
                  
                  {/* Database Cylinder Stack Icon */}
                  <g transform="translate(345, 290)">
                    <path d="M0 0 C 0 -3, 15 -3, 15 0 C 15 3, 0 3, 0 0 Z" fill="none" stroke="white" strokeWidth="1.5"/>
                    <path d="M0 5 C 0 8, 15 8, 15 5" fill="none" stroke="white" strokeWidth="1.5"/>
                    <path d="M0 10 C 0 13, 15 13, 15 10" fill="none" stroke="white" strokeWidth="1.5"/>
                    <line x1="0" y1="0" x2="0" y2="10" stroke="white" strokeWidth="1.5" />
                    <line x1="15" y1="0" x2="15" y2="10" stroke="white" strokeWidth="1.5" />
                  </g>
                </g>

                {/* Connecting lines between modules */}
                <path d="M 145 305 L 230 305" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
                <path d="M 90 270 L 90 230" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M 310 270 L 310 230" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" strokeDasharray="4 4" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
