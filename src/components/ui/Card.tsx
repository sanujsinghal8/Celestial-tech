"use client";

import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glass?: boolean;
  glow?: boolean;
}

export function Card({
  children,
  className = "",
  hoverEffect = true,
  glass = false,
  glow = false,
  ...props
}: CardProps) {
  const baseClass = "relative overflow-hidden rounded-xl transition-all duration-300 border";
  
  const borderClass = glass 
    ? "border-white/20 dark:border-white/5" 
    : "border-border-light dark:border-border-dark";

  const bgClass = glass 
    ? "glass-panel" 
    : "bg-card-light dark:bg-card-dark";

  const shadowClass = hoverEffect 
    ? "shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary/30 dark:hover:border-primary/20" 
    : "shadow-sm";

  return (
    <div
      className={`${baseClass} ${borderClass} ${bgClass} ${shadowClass} ${className}`}
      {...props}
    >
      {glow && (
        <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500 group-hover:bg-primary/20" />
      )}
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`p-6 border-b border-border-light dark:border-border-dark ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardBody({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`p-6 border-t border-border-light dark:border-border-dark ${className}`} {...props}>
      {children}
    </div>
  );
}
