"use client";

import React, { useEffect, useState } from "react";
import Button from "./ui/Button";
import { useModal } from "@/context/ModalContext";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "lucide-react";

export default function StickyCTA() {
  const { openModal } = useModal();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border-t border-border-light dark:border-border-dark p-3.5 shadow-[0_-8px_30px_rgb(0,0,0,0.12)] md:hidden flex items-center justify-between"
        >
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-text-light dark:text-text-dark">
              Celestial Technologies
            </span>
            <span className="text-[10px] text-text-light-muted dark:text-text-dark-muted">
              Get an enterprise-grade digital solution
            </span>
          </div>
          
          <Button
            size="sm"
            variant="primary"
            onClick={() => openModal("Sticky Bar Call")}
            icon={<Calendar className="h-4.5 w-4.5" />}
            iconPosition="left"
            className="text-xs font-semibold"
          >
            Book Free consultation
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
