"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { story } from "@/data/content";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * "Let's go back in time." — a sticky marker (year) on the left that changes as
 * the timeline on the right scrolls past, over a clock-face backdrop.
 */
export function Story() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const item = story[active];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="story" aria-labelledby="story-title" className="relative isolate overflow-clip">
      {/* colour wash that follows the active chapter */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="blob absolute -top-56 -left-56 size-[56rem] opacity-70 dark:opacity-25"
          style={{ "--blob": item.blob } as React.CSSProperties}
        />
        <div
          className="blob absolute -right-56 -bottom-56 size-[50rem] opacity-50 dark:opacity-15"
          style={{ "--blob": story[(active + 2) % story.length].blob } as React.CSSProperties}
        />
      </div>

      <div className="shell grid gap-6 py-24 md:py-32 lg:grid-cols-12">
        {/* sticky marker (desktop) */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center">
            <ClockFace progress={active / (story.length - 1)} />
            <p className="kicker">My story</p>
            <h2 id="story-title" className="mt-3 headline text-[clamp(2.4rem,4.6vw,3.9rem)]">
              Let&rsquo;s go back in time.
            </h2>

            <div className="relative mt-6 hidden h-[clamp(7rem,12vw,10.5rem)] overflow-hidden lg:block" aria-hidden="true">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={item.marker + active}
                  className="absolute inset-0 block text-[clamp(7rem,12vw,10.5rem)] leading-none font-bold tracking-[-0.06em] tabular-nums"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  {item.marker}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="mt-6 hidden items-center gap-5 lg:flex" aria-hidden="true">
              <span className="label text-ink/80">{item.range}</span>
            </div>
            <div className="mt-5 hidden items-center gap-4 text-sm lg:flex" aria-hidden="true">
              <span className="font-semibold tabular-nums">{pad(active + 1)}</span>
              <span className="text-muted">/ {pad(story.length)}</span>
              <span className="relative h-px w-44 bg-ink/15">
                <span
                  className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-700 ease-out-expo"
                  style={{ width: `${((active + 1) / story.length) * 100}%` }}
                />
              </span>
            </div>
          </div>
        </div>

        {/* timeline */}
        <ol className="relative mt-10 lg:col-span-6 lg:mt-0">
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[5px] w-px bg-ink/15" />
          {story.map((s, i) => {
            const on = i === active;
            return (
              <li
                key={s.title}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                data-index={i}
                className={`relative flex min-h-[46svh] flex-col justify-center py-10 pl-10 transition-opacity duration-500 lg:min-h-[78svh] lg:pl-12 ${
                  on ? "opacity-100" : "lg:opacity-40"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 left-0 size-[11px] -translate-y-1/2 rounded-full transition-all duration-500 ${
                    on ? "scale-125 bg-ink ring-[6px] ring-ink/10" : "bg-ink/30"
                  }`}
                />
                {/* the marker shows inline on small screens */}
                <span className="mb-2 block text-6xl leading-none font-bold tracking-[-0.05em] lg:hidden">
                  {s.marker}
                </span>
                <p className="label text-muted">{s.range}</p>
                <h3 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold tracking-[-0.03em]">
                  {s.title}
                </h3>
                <p className="mt-1 text-lg text-muted">{s.org}</p>
                <ul className="mt-5 space-y-2.5">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[1.0625rem] leading-relaxed">
                      <span aria-hidden="true" className="text-muted">
                        –
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Concentric rings and tick marks that rotate with progress. Decorative. */
function ClockFace({ progress }: { progress: number }) {
  const ticks = Array.from({ length: 60 });
  return (
    <svg
      aria-hidden="true"
      viewBox="-200 -200 400 400"
      className="pointer-events-none absolute top-1/2 left-[-8%] -z-10 hidden w-[min(44rem,58vw)] text-ink/[0.09] transition-transform duration-1000 ease-out-expo lg:block"
      style={{ transform: `translateY(-50%) rotate(${progress * 90}deg)` }}
    >
      {[70, 110, 150, 190].map((r) => (
        <circle key={r} r={r} fill="none" stroke="currentColor" strokeWidth="1" />
      ))}
      {ticks.map((_, i) => {
        const long = i % 5 === 0;
        const a = (i / ticks.length) * Math.PI * 2;
        const r1 = long ? 160 : 172;
        // round so server and browser produce identical attribute strings (no hydration mismatch)
        const at = (r: number, f: (x: number) => number) => Math.round(f(a) * r * 100) / 100;
        return (
          <line
            key={i}
            x1={at(r1, Math.cos)}
            y1={at(r1, Math.sin)}
            x2={at(186, Math.cos)}
            y2={at(186, Math.sin)}
            stroke="currentColor"
            strokeWidth={long ? 1.6 : 0.8}
          />
        );
      })}
    </svg>
  );
}
