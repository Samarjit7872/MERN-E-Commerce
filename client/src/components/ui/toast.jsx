// src/components/ui/toast.jsx
import * as React from "react";

export function Toast({ title, description }) {
  return (
    <div className="fixed bottom-4 right-4 bg-black text-white px-4 py-3 rounded-md shadow-lg z-50">
      {title && <p className="font-semibold">{title}</p>}
      {description && <p className="text-sm opacity-90">{description}</p>}
    </div>
  );
}

export function ToastProvider({ children }) {
  return <>{children}</>;
}

