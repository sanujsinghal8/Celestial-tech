"use client";

import React, { createContext, useContext, useState } from "react";

interface ModalContextType {
  isOpen: boolean;
  packagePreset: string;
  openModal: (pkg?: string) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [packagePreset, setPackagePreset] = useState("");

  const openModal = (pkg: string = "") => {
    setPackagePreset(pkg);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setPackagePreset("");
  };

  return (
    <ModalContext.Provider value={{ isOpen, packagePreset, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
