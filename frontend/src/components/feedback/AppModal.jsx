import { useEffect } from "react";
import { createPortal } from "react-dom";

/**
 * AppModal
 * Premium modal overlay supporting background blurs and portal rendering.
 */
export const AppModal = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  maxWidth = "max-w-[560px]",
  className = "",
  ...props
}) => {
  // Prevent background body scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle escape key click
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen && onClose) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 w-screen h-screen z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden select-none"
      role="dialog"
      aria-modal="true"
      {...props}
    >
      {/* Viewport overlay dark backdrop with blur effects */}
      <div
        className="fixed inset-0 w-full h-full bg-slate-900/40 backdrop-blur-[4px] transition-opacity duration-200"
        onClick={onClose}
      />

      {/* Modal Wrapper */}
      <div
        className={`w-full ${maxWidth} max-h-[75vh] flex flex-col bg-white rounded-custom shadow-premium border border-slate-200/50 relative z-10 overflow-hidden transform scale-100 transition-all duration-200 ease-out animate-fade-in ${className}`}
      >
        
        {/* Sticky Header - Stationary and aligned */}
        {(title || onClose) && (
          <div className="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between gap-4 select-none shrink-0 bg-white">
            {title ? (
              <h3 className="text-base font-extrabold text-text-base m-0 tracking-tight">
                {title}
              </h3>
            ) : (
              <span />
            )}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="text-text-muted hover:text-text-base cursor-pointer text-xs font-semibold select-none leading-none p-1.5 rounded-custom-sm hover:bg-slate-50 transition-smooth"
                aria-label="Close modal"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {/* Modal Scrollable Body - Only this container scrolls */}
        <div className="px-6 py-5 overflow-y-auto text-sm leading-relaxed text-text-muted flex-1 min-h-0 select-text">
          {children}
        </div>

        {/* Sticky Footer - Stationary and always visible */}
        {footer && (
          <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100/80 flex items-center justify-end gap-2.5 shrink-0 bg-slate-50/30">
            {footer}
          </div>
        )}

      </div>
    </div>,
    document.body,
  );
};

export default AppModal;
