import React, { useEffect } from "react";
import { createPortal } from "react-dom";

/**
 * Modal shell: closes with Esc or a click outside.
 * Rendered in <body>, so a click in it never reaches the answer card it was opened from.
 */
export default function QuizDialog({ label, onClose, className = "", children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={(e) => {
        // React events still bubble to the component that opened the dialog
        e.stopPropagation();
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/70"
    >
      <div className={className}>{children}</div>
    </div>,
    document.body
  );
}
