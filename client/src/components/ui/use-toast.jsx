// src/components/ui/use-toast.jsx
import React, { useContext, useState, createContext } from "react";
import { Toast } from "@/components/ui/toast";

const ToastContext = createContext();

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = ({ title, description }) => {
    setToast({ title, description });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <ToastContext.Provider value={{ toast: showToast }}>
      {children}
      {toast && <Toast title={toast.title} description={toast.description} />}
    </ToastContext.Provider>
  );
}
