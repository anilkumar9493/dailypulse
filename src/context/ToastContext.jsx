"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { BookmarkCheck, Info, Trash2 } from "lucide-react";

const ToastContext = createContext({
  showToast: () => {},
});

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "saved") => {
    const id = Date.now();
    setToast({ id, message, type });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 2400);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 z-50 flex items-center gap-2 rounded-xl border border-slate-soft/40 bg-navy px-4 py-2.5 text-xs font-semibold text-mist shadow-lg transition md:bottom-6 dark:border-steel/60 dark:bg-mist dark:text-navy"
        >
          {toast.type === "removed" ? (
            <Trash2 className="h-3.5 w-3.5 shrink-0 opacity-80" />
          ) : toast.type === "info" ? (
            <Info className="h-3.5 w-3.5 shrink-0 opacity-80" />
          ) : (
            <BookmarkCheck className="h-3.5 w-3.5 shrink-0 text-emerald-300 dark:text-emerald-700" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
