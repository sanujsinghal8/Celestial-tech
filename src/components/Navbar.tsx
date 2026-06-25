"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./ui/Button";
import ThemeToggle from "./ThemeToggle";
import { useModal } from "@/context/ModalContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openModal } = useModal();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/#home" },
    { name: "Services", href: "/#services" },
    { name: "Solutions", href: "/#solutions" },
    { name: "Process", href: "/#process" },
    { name: "Portfolio", href: "/#portfolio" },
    { name: "About", href: "/#about" },
    { name: "FAQs", href: "/#faqs" },
    { name: "Contact", href: "/#contact" },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    
    // If we're on the homepage, perform smooth scroll
    if (pathname === "/" && href.startsWith("/#")) {
      const elementId = href.replace("/#", "");
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled || isOpen
            ? "glass-nav py-3.5 shadow-md"
            : "bg-transparent py-5 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" onClick={() => handleLinkClick("/#home")} className="flex items-center gap-2 group">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-extrabold shadow-md shadow-primary/20 group-hover:scale-105 transition-transform duration-200">
                CT
              </div>
              <span className="font-bold text-xl tracking-tight text-text-light dark:text-text-dark bg-gradient-to-r from-text-light via-primary to-accent dark:from-text-dark dark:via-text-dark dark:to-accent bg-clip-text">
                Celestial Technologies
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
              <div className="flex items-center gap-6">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className="text-sm font-medium text-text-light-muted dark:text-text-dark-muted hover:text-primary dark:hover:text-accent transition-colors duration-200 relative py-1.5 group"
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary dark:bg-accent group-hover:w-full transition-all duration-300" />
                  </Link>
                ))}
                
                {/* Blog Link */}
                <Link
                  href="/blog"
                  className="text-sm font-medium text-text-light-muted dark:text-text-dark-muted hover:text-primary dark:hover:text-accent transition-colors duration-200 relative py-1.5 group"
                >
                  Blog
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary dark:bg-accent group-hover:w-full transition-all duration-300" />
                </Link>
              </div>

              {/* Toggles & CTA */}
              <div className="flex items-center gap-4">
                <ThemeToggle />
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => openModal("Navbar Button")}
                  icon={<Calendar className="h-4 w-4" />}
                  className="text-xs font-semibold"
                >
                  Book Free Consultation
                </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center gap-3 lg:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-text-light-muted dark:text-text-dark-muted hover:bg-black/5 dark:hover:bg-white/5 focus:outline-none transition-colors duration-200"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden glass-nav border-t border-border-light dark:border-border-dark overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className="block px-3 py-2.5 rounded-lg text-base font-semibold text-text-light-muted dark:text-text-dark-muted hover:bg-black/5 dark:hover:bg-white/5 hover:text-primary dark:hover:text-accent transition-all duration-200"
                  >
                    {item.name}
                  </Link>
                ))}
                
                <Link
                  href="/blog"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-text-light-muted dark:text-text-dark-muted hover:bg-black/5 dark:hover:bg-white/5 hover:text-primary dark:hover:text-accent transition-all duration-200"
                >
                  Blog
                </Link>

                <div className="pt-4 border-t border-border-light dark:border-border-dark flex flex-col gap-3">
                  <Button
                    variant="primary"
                    onClick={() => {
                      setIsOpen(false);
                      openModal("Mobile Navbar Button");
                    }}
                    icon={<Calendar className="h-4.5 w-4.5" />}
                    iconPosition="left"
                    className="w-full text-sm font-semibold"
                  >
                    Book Free Consultation
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      {/* Spacer to push content below navbar (only needed if navbar is fixed) */}
      <div className="h-16 w-full" />
    </>
  );
}
