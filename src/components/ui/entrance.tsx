import type { CSSProperties, ReactNode } from "react";

/**
 * Entrance animations driven by CSS keyframes (see globals.css), so they start
 * on first paint instead of waiting for JavaScript to hydrate — smoother, and
 * content is never stuck invisible if JS is slow or disabled.
 * For scroll-triggered reveals, use <Reveal> from ./motion instead.
 */

const delayStyle = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export function Enter({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={`anim-fade-up ${className}`} style={delayStyle(delay)}>
      {children}
    </div>
  );
}

/** Masked line-by-line headline reveal. */
export function Lines({ lines, delay = 0.1 }: { lines: ReactNode[]; delay?: number }) {
  return (
    <span className="block">
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.04em]">
          <span className="anim-line-up block" style={delayStyle(delay + i * 0.08)}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
