"use client";

import React, { useState } from "react";
import { Card, CardBody } from "./ui/Card";
import { ChevronLeft, ChevronRight, Quote, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      quote: "Working with Celestial Technologies was smooth and professional. The team delivered a fast and modern solution that helped our healthcare clinics handle patient bookings with ease. Highly recommended engineers.",
      author: "Sarah Jenkins",
      role: "Operations Lead",
      company: "Apex Health Networks",
    },
    {
      quote: "They designed a robust inventory dashboard that connected to our existing database structures without any downtime. Their transparent Slack updates made the entire development cycle stress-free.",
      author: "David Chen",
      role: "CTO",
      company: "Summit Retail Group",
    },
    {
      quote: "An excellent long-term tech partner. The refactored database layout they designed for our SaaS platform improved our server speeds by over 40% and reduced cloud hosting costs significantly.",
      author: "Marcus Vance",
      role: "Founder",
      company: "Logix Analytics",
    },
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10 border-t border-b border-border-light dark:border-border-dark">
      {/* Decorative gradient blur */}
      <div className="absolute right-0 bottom-0 h-64 w-64 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase mb-4">
            <span>Feedback Sandbox</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
            Client Success Scenarios
          </h2>
          <p className="text-base text-text-light-muted dark:text-text-dark-muted mt-3.5 max-w-2xl mx-auto font-normal">
            To maintain transparency as a newly launched agency, the items below represent **sample scenarios** simulating typical client feedback.
          </p>
        </div>

        {/* Testimonial slider */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Card glass={true} hoverEffect={false} className="border-slate-200/60 dark:border-slate-800/80 shadow-lg relative p-4 md:p-8">
                <CardBody className="flex flex-col gap-6 items-center text-center">
                  {/* Quote icon */}
                  <div className="p-3.5 bg-primary/10 rounded-full text-primary">
                    <Quote className="h-6 w-6 transform rotate-180 fill-current" />
                  </div>

                  {/* Feedback Quote */}
                  <p className="text-lg md:text-xl font-medium text-text-light dark:text-text-dark italic leading-relaxed max-w-2xl">
                    "{testimonials[activeIndex].quote}"
                  </p>

                  {/* Author info */}
                  <div>
                    <h4 className="font-extrabold text-text-light dark:text-text-dark text-base">
                      {testimonials[activeIndex].author}
                    </h4>
                    <p className="text-xs text-text-light-muted dark:text-text-dark-muted mt-1 uppercase font-semibold tracking-wider">
                      {testimonials[activeIndex].role} &mdash; {testimonials[activeIndex].company}
                    </p>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Slider navigation buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-2 rounded-full border border-border-light dark:border-border-dark bg-white dark:bg-slate-900 text-text-light-muted dark:text-text-dark-muted hover:text-primary dark:hover:text-accent hover:border-primary/30 hover:scale-105 active:scale-95 transition-all duration-200"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            <div className="flex gap-1.5">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "bg-primary dark:bg-accent w-6"
                      : "bg-slate-300 dark:bg-slate-700"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2 rounded-full border border-border-light dark:border-border-dark bg-white dark:bg-slate-900 text-text-light-muted dark:text-text-dark-muted hover:text-primary dark:hover:text-accent hover:border-primary/30 hover:scale-105 active:scale-95 transition-all duration-200"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Honesty note */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-text-light-muted dark:text-text-dark-muted bg-slate-100/50 dark:bg-slate-900/40 px-4 py-2 rounded-lg border border-slate-200/50 dark:border-slate-800/50 max-w-lg mx-auto">
          <Info className="h-4 w-4 text-primary flex-shrink-0" />
          <span>Case study notes and quotes are mock simulations representing engineering capabilities.</span>
        </div>

      </div>
    </section>
  );
}
