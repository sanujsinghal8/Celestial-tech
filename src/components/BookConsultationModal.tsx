"use client";

import React, { useState, useEffect } from "react";
import Modal from "./ui/Modal";
import Button from "./ui/Button";
import { useModal } from "@/context/ModalContext";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function BookConsultationModal() {
  const { isOpen, closeModal, packagePreset } = useModal();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    projectType: "web-dev",
    budget: "25k-50k",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Pre-fill package preset if provided
  useEffect(() => {
    if (packagePreset) {
      setFormData((prev) => ({
        ...prev,
        projectType: packagePreset.toLowerCase().includes("starter") ? "website-dev" : "web-app",
        budget: packagePreset.toLowerCase().includes("starter") ? "10k-25k" : packagePreset.toLowerCase().includes("business") ? "25k-50k" : "50k-100k",
        message: `I'm interested in the ${packagePreset} Package. Please share details.`,
      }));
    } else {
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        projectType: "web-dev",
        budget: "25k-50k",
        message: "",
      });
    }
    setErrors({});
    setIsSuccess(false);
  }, [packagePreset, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error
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
    if (!formData.name.trim()) newErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    
    if (!formData.message.trim()) newErrors.message = "Please enter a brief message about your project";
    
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
          email: formData.email,
          company: formData.company,
          phone: formData.phone,
          projectType: formData.projectType,
          budget: formData.budget,
          message: formData.message,
          _subject: "Celestial Technologies - Consultation Booking",
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        // Auto close after 3s
        setTimeout(() => {
          closeModal();
        }, 3000);
      } else {
        alert("Something went wrong. Please check your inputs or email us directly at sanujsinghal008@gmail.com");
      }
    } catch (error) {
      console.error("Form submit error:", error);
      alert("Failed to send request. Please check your internet connection or email us directly at sanujsinghal008@gmail.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} title="Book a Free Consultation">
      {isSuccess ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center text-center py-8"
        >
          <CheckCircle2 className="h-16 w-16 text-emerald-500 mb-4 animate-bounce" />
          <h4 className="text-xl font-bold text-text-light dark:text-text-dark">
            Consultation Request Sent!
          </h4>
          <p className="text-sm text-text-light-muted dark:text-text-dark-muted mt-2 max-w-sm">
            Thank you, {formData.name}. We've received your request and our technical consultant will reach out via email ({formData.email}) within 1 business day.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-text-light-muted dark:text-text-dark-muted mb-4 leading-relaxed">
            Let's discuss your project. Provide your details below and we'll schedule a video call to map out your digital solution.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="modal-name" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                Full Name *
              </label>
              <input
                id="modal-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-3.5 py-2 rounded-lg border text-sm bg-white dark:bg-slate-900/50 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all ${
                  errors.name ? "border-rose-500" : "border-border-light dark:border-border-dark"
                }`}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-rose-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="modal-email" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                Business Email *
              </label>
              <input
                id="modal-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-3.5 py-2 rounded-lg border text-sm bg-white dark:bg-slate-900/50 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all ${
                  errors.email ? "border-rose-500" : "border-border-light dark:border-border-dark"
                }`}
                placeholder="john@company.com"
              />
              {errors.email && (
                <p className="text-rose-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="modal-company" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                Company Name
              </label>
              <input
                id="modal-company"
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-3.5 py-2 rounded-lg border border-border-light dark:border-border-dark text-sm bg-white dark:bg-slate-900/50 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                placeholder="Acme Corp"
              />
            </div>

            <div>
              <label htmlFor="modal-phone" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                Phone Number
              </label>
              <input
                id="modal-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-3.5 py-2 rounded-lg border border-border-light dark:border-border-dark text-sm bg-white dark:bg-slate-900/50 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="modal-project" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                Project Type
              </label>
              <select
                id="modal-project"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full px-3.5 py-2 rounded-lg border border-border-light dark:border-border-dark text-sm bg-white dark:bg-slate-900/50 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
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
              <label htmlFor="modal-budget" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
                Project Budget
              </label>
              <select
                id="modal-budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full px-3.5 py-2 rounded-lg border border-border-light dark:border-border-dark text-sm bg-white dark:bg-slate-900/50 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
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
            <label htmlFor="modal-message" className="block text-xs font-semibold text-text-light dark:text-text-dark mb-1.5">
              Project Brief *
            </label>
            <textarea
              id="modal-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={3}
              className={`w-full px-3.5 py-2 rounded-lg border text-sm bg-white dark:bg-slate-900/50 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all ${
                errors.message ? "border-rose-500" : "border-border-light dark:border-border-dark"
              }`}
              placeholder="Tell us briefly about what you are trying to build..."
            />
            {errors.message && (
              <p className="text-rose-500 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.message}
              </p>
            )}
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              className="w-full shadow-md py-2.5"
              isLoading={isSubmitting}
            >
              Submit Consultation Request
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
