import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import OptimizedImage from "./OptimizedImage";

/**
 * Accessible native <dialog> image lightbox for Showcase & Sample Gallery items.
 */
export default function LightboxModal({ item, onClose, onPrev, onNext }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (item && !dlg.open) dlg.showModal();
    else if (!item && dlg.open) dlg.close();
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onPrev, onNext]);

  return (
    <dialog
      ref={dialogRef}
      className="gcc-dialog"
      aria-labelledby="lightbox-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {item && (
        <>
          <div className="gcc-dialog__header">
            <div>
              <span className="badge badge--blue" style={{ marginBlockEnd: "0.25rem" }}>
                {item.category}
              </span>
              <h2 id="lightbox-title" style={{ fontSize: "1.05rem", fontWeight: 700 }}>
                {item.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              style={{
                border: "1px solid rgba(255,255,255,0.28)",
                background: "transparent",
                color: "#fff",
                borderRadius: "6px",
                padding: "0.4rem",
                cursor: "pointer",
              }}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="gcc-dialog__body">
            <div style={{ aspectRatio: "16 / 10", borderRadius: "8px", overflow: "hidden", background: "#EAF3FF", border: "1px solid #C5DBFA", marginBlockEnd: "1rem" }}>
              <OptimizedImage src={item.image} alt={item.title} loading="eager" width={800} height={500} />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
              <div style={{ fontSize: "0.875rem", color: "var(--muted-text)" }}>
                Application: <strong>{item.application}</strong> · Machine: <strong>{item.machine}</strong>
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {onPrev && (
                  <button type="button" className="btn btn--outline btn--sm" onClick={onPrev} aria-label="Previous sample">
                    <ChevronLeft size={16} aria-hidden="true" />
                    Prev
                  </button>
                )}
                {onNext && (
                  <button type="button" className="btn btn--outline btn--sm" onClick={onNext} aria-label="Next sample">
                    Next
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
