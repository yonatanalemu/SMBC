"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface AdmissionsContextValue {
  isOpen: boolean;
  openAdmissions: () => void;
  closeAdmissions: () => void;
}

const AdmissionsContext = createContext<AdmissionsContextValue>({
  isOpen: false,
  openAdmissions: () => {},
  closeAdmissions: () => {},
});

export function AdmissionsProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <AdmissionsContext.Provider
      value={{
        isOpen,
        openAdmissions: () => setIsOpen(true),
        closeAdmissions: () => setIsOpen(false),
      }}
    >
      {children}
    </AdmissionsContext.Provider>
  );
}

export function useAdmissions() {
  return useContext(AdmissionsContext);
}
