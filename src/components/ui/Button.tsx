"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export default function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  isLoading = false,
  icon,
  iconPosition = "right",
  disabled,
  ...props
}: ButtonProps) {
  // Styles mapping
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

  const variants = {
    primary:
      "bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/20 focus:ring-primary/50",
    secondary:
      "bg-secondary hover:bg-secondary-hover text-white shadow-lg shadow-secondary/20 focus:ring-secondary/50",
    accent:
      "bg-accent hover:bg-accent-hover text-white shadow-lg shadow-accent/20 focus:ring-accent/50",
    outline:
      "border-2 border-border-light dark:border-border-dark bg-transparent text-text-light dark:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 focus:ring-primary/50",
    ghost:
      "bg-transparent text-text-light dark:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 focus:ring-primary/50",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3.5 text-lg",
  };

  const currentVariant = variants[variant] || variants.primary;
  const currentSize = sizes[size] || sizes.md;

  return (
    <button
      disabled={disabled || isLoading}
      className={`${baseStyles} ${currentVariant} ${currentSize} ${className}`}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {!isLoading && icon && iconPosition === "left" && (
        <span className="mr-2">{icon}</span>
      )}
      {children}
      {!isLoading && icon && iconPosition === "right" && (
        <span className="ml-2">{icon}</span>
      )}
    </button>
  );
}
