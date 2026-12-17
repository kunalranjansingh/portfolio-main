"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

const noopSubscribe = () => () => {};

type Props = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  /** Classes for the panel. */
  className?: string;
  /** "panel" = light card; "stage" = dark full-screen stage. */
  variant?: "panel" | "stage";
  /** Full-screen decoration behind the panel (stage variant), e.g. particles or labels. */
  decor?: ReactNode;
};

/** Accessible dialog: Escape closes, scroll is locked, focus moves in and is restored. */
export function Modal({ open, onClose, labelledBy, children, className = "", variant = "panel", decor }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  /**
   * Real tab stops inside the dialog (including the stage Close button).
   * For a radio group only one radio is a tab stop: the checked one, else the first.
   */
  const tabbables = () => {
    const root = rootRef.current;
    if (!root) return [];
    const all = [
      ...root.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),input:not([disabled]),textarea,select,[tabindex]:not([tabindex="-1"])',
      ),
    ].filter((el) => !el.dataset.sentinel);
    return all.filter((el) => {
      if (!(el instanceof HTMLInputElement) || el.type !== "radio" || !el.name) return true;
      const group = all.filter((o) => o instanceof HTMLInputElement && o.name === el.name) as HTMLInputElement[];
      const checked = group.find((r) => r.checked);
      return checked ? el === checked : el === group[0];
    });
  };
  const focusEdge = (edge: "first" | "last") => {
    const list = tabbables();
    (edge === "first" ? list[0] : list[list.length - 1])?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 60);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  // Render into <body> so no transformed ancestor can trap the fixed overlay.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={rootRef}
          className={`fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 ${
            variant === "stage"
              ? "bg-[radial-gradient(ellipse_at_center,#2a2321,#0b0a0a_70%)]"
              : "bg-coal/30 backdrop-blur-md"
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {decor && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {decor}
            </div>
          )}
          {/* focus sentinels: tabbing past either edge wraps around inside the dialog */}
          <span tabIndex={0} data-sentinel="1" aria-hidden="true" className="sr-only" onFocus={() => focusEdge("last")} />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={className}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
          {variant === "stage" && (
            <button
              type="button"
              onClick={onClose}
              className="fixed top-4 right-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 px-4 text-sm font-medium text-paper hover:bg-paper/10"
            >
              <X className="size-4" aria-hidden="true" /> Close
            </button>
          )}
          <span tabIndex={0} data-sentinel="1" aria-hidden="true" className="sr-only" onFocus={() => focusEdge("first")} />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
