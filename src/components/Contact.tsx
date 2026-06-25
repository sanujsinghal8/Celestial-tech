"use client";

import React, { useState } from "react";
import Button from "./ui/Button";
import { Mail, Phone, Clock, MessageSquare, AlertCircle, CheckCircle2, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: "website-dev",
    budget: "25k-50k",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) newErrors.message = "Message brief is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/sanujsinghal008@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          projectType: formData.projectType,
          budget: formData.budget,
          message: formData.message,
          _subject: "Celestial Technologies - New Contact Request",
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        // Clear fields
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          projectType: "website-dev",
          budget: "25k-50k",
          message: "",
        });
      } else {
        alert("Something went wrong. Please check your inputs or email us directly at sanujsinghal008@gmail.com");
      }
    } catch (error) {
      console.error("Form submit error:", error);
      alert("Failed to send message. Please check your internet connection or email us directly at sanujsinghal008@gmail.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-white dark:bg-[#0E1322]">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase mb-4">
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
            Consult With Our Engineers
          </h2>
          <p className="text-lg text-text-light-muted dark:text-text-dark-muted mt-4 leading-relaxed font-normal">
            Ready to kick off your project? Drop us a line below and we will map out an implementation plan.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Column: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-slate-50 dark:bg-slate-900/40 p-6 md:p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 shadow-md relative"
          >
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16"
              >
                <CheckCircle2 className="h-16 w-16 text-emerald-500 mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold text-text-light dark:text-text-dark">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-text-light-muted dark:text-text-dark-muted mt-3 max-w-md leading-relaxed">
                  Thank you for reaching out. We have received your details. One of our lead software engineers will email you back within 1 business day to schedule a free video consultation.
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-6" 
                  onClick={() => setIsSuccess(false)}
                >
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white dark:bg-slate-950/60 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all ${
                        errors.name ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                      }`}
                      placeholder="Jane Doe"
                    />
                    {errors.name && (
                      <p className="text-rose-505 text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                      Company Name
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-sm bg-white dark:bg-slate-950/60 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                      placeholder="Acme Corp"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                      Business Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white dark:bg-slate-950/60 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all ${
                        errors.email ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                      }`}
                      placeholder="jane@company.com"
                    />
                    {errors.email && (
                      <p className="text-rose-505 text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-sm bg-white dark:bg-slate-950/60 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-project" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                      Project Type
                    </label>
                    <select
                      id="contact-project"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-sm bg-white dark:bg-slate-950/60 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    >
                      <option value="website-dev">Custom Website Development</option>
                      <option value="ecommerce">Ecommerce Platform</option>
                      <option value="web-app">Web Application (CRM, Portal)</option>
                      <option value="api-dev">API Integration & Dev</option>
                      <option value="cloud-solutions">Cloud Setup & DevOps</option>
                      <option value="design">UI/UX Figma Design</option>
                      <option value="maintenance">Ongoing Tech Support</option>
                      <option value="other">Other Software Service</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                      Project Budget
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-sm bg-white dark:bg-slate-950/60 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    >
                      <option value="under-10k">Under ₹10,000</option>
                      <option value="10k-25k">₹10,000 - ₹25,000</option>
                      <option value="25k-50k">₹25,000 - ₹50,000</option>
                      <option value="50k-100k">₹50,000 - ₹1,00,000</option>
                      <option value="100k-plus">Over ₹1,00,000</option>
                      <option value="custom">Custom T&M Pricing</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                    Project Brief *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white dark:bg-slate-950/60 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all ${
                      errors.message ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                    }`}
                    placeholder="Briefly describe the key goals, timelines, and pages/features needed for the project."
                  />
                  {errors.message && (
                    <p className="text-rose-505 text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full py-3"
                    isLoading={isSubmitting}
                  >
                    Submit Consultation Request
                  </Button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Right Column: Contact Details & Visual Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col space-y-8"
          >
            {/* Contact details */}
            <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 p-6 rounded-2xl flex flex-col gap-5">
              <h3 className="font-extrabold text-lg text-text-light dark:text-text-dark uppercase tracking-wider pb-3 border-b border-border-light dark:border-border-dark">
                Contact Information
              </h3>
              
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary flex-shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-light-muted dark:text-text-dark-muted uppercase tracking-wider">
                    Email Inquiry
                  </h4>
                  <a href="mailto:sanujsinghal008@gmail.com" className="text-text-light dark:text-text-dark font-semibold text-sm hover:text-primary dark:hover:text-accent transition-colors">
                    sanujsinghal008@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-secondary/10 rounded-lg text-secondary flex-shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-light-muted dark:text-text-dark-muted uppercase tracking-wider">
                    Direct Hotline
                  </h4>
                  <a href="tel:+919821178057" className="text-text-light dark:text-text-dark font-semibold text-sm hover:text-primary dark:hover:text-accent transition-colors">
                    +91 98211 78057
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-accent/10 rounded-lg text-accent dark:text-slate-900 dark:bg-accent flex-shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-light-muted dark:text-text-dark-muted uppercase tracking-wider">
                    Office Hours
                  </h4>
                  <span className="text-text-light dark:text-text-dark font-semibold text-sm">
                    Mon &ndash; Fri, 9:00 AM &ndash; 6:00 PM EST
                  </span>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-500 flex-shrink-0">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-light-muted dark:text-text-dark-muted uppercase tracking-wider">
                    Typical Response Time
                  </h4>
                  <span className="text-text-light dark:text-text-dark font-semibold text-sm">
                    Within 1 Business Hour
                  </span>
                </div>
              </div>
            </div>

            {/* Premium Custom Map Placeholder */}
            <div className="relative w-full aspect-[4/3] rounded-2xl border border-border-light dark:border-border-dark bg-[#0B0F19] overflow-hidden group shadow-md">
              {/* Map grid layout */}
              <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full">
                {/* Background grid */}
                <defs>
                  <pattern id="mapGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <rect width="30" height="30" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#mapGrid)" />
                
                {/* Mock Roads */}
                <path d="M 0 100 L 400 100" stroke="rgba(255,255,255,0.08)" strokeWidth="16" strokeLinecap="round" />
                <path d="M 0 100 L 400 100" stroke="rgba(0,194,255,0.05)" strokeWidth="8" strokeLinecap="round" />
                
                <path d="M 150 0 L 150 300" stroke="rgba(255,255,255,0.08)" strokeWidth="20" strokeLinecap="round" />
                <path d="M 150 0 L 150 300" stroke="rgba(0,194,255,0.05)" strokeWidth="10" strokeLinecap="round" />
                
                <path d="M 0 220 C 100 220, 250 150, 400 250" stroke="rgba(255,255,255,0.06)" strokeWidth="12" strokeLinecap="round" />

                {/* Locator Target Dot (Pulsing Center) */}
                <g transform="translate(150, 100)">
                  {/* Glowing expand wave */}
                  <circle cx="0" cy="0" r="22" fill="none" stroke="#2E5BFF" strokeWidth="1.5" className="animate-ping" style={{ animationDuration: "3s" }} />
                  <circle cx="0" cy="0" r="12" fill="rgba(46, 91, 255, 0.2)" />
                  <circle cx="0" cy="0" r="5" fill="#2E5BFF" />
                </g>
              </svg>
              
              {/* Floating Overlay Label */}
              <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3.5 py-2 rounded-lg border border-white/10 flex items-center gap-2 text-white">
                <MapPin className="h-4.5 w-4.5 text-primary" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Headquarters</span>
                  <span className="text-xs font-semibold">New Delhi, India</span>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
