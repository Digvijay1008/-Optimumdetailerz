'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { captureTrackingParams } from '@/lib/leadTracking';

interface ConsultationContextType {
  isOpen: boolean;
  initialService?: string;
  openConsultation: (service?: string) => void;
  closeConsultation: () => void;
}

const ConsultationContext = createContext<ConsultationContextType | undefined>(undefined);

import dynamic from 'next/dynamic';

const ConsultationModal = dynamic(
  () => import('../ui/ConsultationModal').then(mod => mod.ConsultationModal),
  { ssr: false }
);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialService, setInitialService] = useState<string | undefined>(undefined);

  useEffect(() => {
    captureTrackingParams();
  }, []);

  const openConsultation = (service?: string) => {
    setInitialService(service);
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeConsultation = () => {
    setIsOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <ConsultationContext.Provider value={{ isOpen, initialService, openConsultation, closeConsultation }}>
      {children}
      {isOpen && <ConsultationModal />}
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  const context = useContext(ConsultationContext);
  if (context === undefined) {
    throw new Error('useConsultation must be used within a ConsultationProvider');
  }
  return context;
}
