"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./ui/Button";
import { Shield } from "lucide-react";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 3000); // Show after 3s
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-96 z-40 p-5 rounded-2xl glass-panel shadow-2xl border border-border-light dark:border-border-dark"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary mt-0.5 flex-shrink-0">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-text-light dark:text-text-dark text-sm">
                Cookie Preferences
              </h4>
              <p className="text-xs text-text-light-muted dark:text-text-dark-muted mt-1 leading-relaxed">
                We use cookies to improve your experience, analyze site performance, and assist in our marketing efforts. Read our privacy policy for details.
              </p>
              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="outline" className="text-xs" onClick={handleDecline}>
                  Decline
                </Button>
                <Button size="sm" variant="primary" className="text-xs flex-1" onClick={handleAccept}>
                  Accept All
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
