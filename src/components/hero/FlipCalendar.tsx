"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const INTERVAL = 2800;
const RINGS = 12;

/**
 * Desk flip-calendar that cycles through roles. The outgoing page flips up
 * over the spiral binding and reveals the next one underneath.
 * Decorative: the full list of roles is exposed separately to screen readers.
 */
export function FlipCalendar({ items }: { items: string[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  const longest = items.reduce((a, b) => (b.length > a.length ? b : a), "");
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      aria-hidden="true"
      className="relative inline-block max-w-full -rotate-[1.2deg] pt-4 sm:pt-5 [perspective:1200px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* shadow slab */}
      <div className="absolute inset-x-3 top-9 -bottom-3 translate-x-2.5 rounded-[1.1rem] bg-coal" />
      {/* stacked pages below */}
      <div className="absolute inset-x-1 top-8 -bottom-2 rounded-[1.1rem] border border-black/5 bg-[#e9e5df]" />
      <div className="absolute inset-x-0.5 top-7 -bottom-1 rounded-[1.1rem] border border-black/5 bg-[#efebe6]" />

      {/* page stage */}
      <div className="relative">
        {/* sizer keeps the card as wide as the longest role */}
        <PageFace text={longest} counter="00 / 00" className="invisible" />

        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0 origin-top [backface-visibility:hidden] [transform-style:preserve-3d]"
            initial={{ zIndex: 0 }}
            animate={{ zIndex: 0 }}
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0.2 } }
                : {
                    zIndex: 2,
                    rotateX: 105,
                    opacity: [1, 1, 0],
                    transition: { duration: 0.75, ease: [0.55, 0, 0.3, 1] },
                  }
            }
          >
            <PageFace text={items[index]} counter={`${pad(index + 1)} / ${pad(items.length)}`} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* spiral binding */}
      <div className="pointer-events-none absolute inset-x-4 top-0 z-10 flex justify-between sm:inset-x-5">
        {Array.from({ length: RINGS }).map((_, i) => (
          <span
            key={i}
            className="block h-6 w-[7px] rounded-full border-[1.5px] sm:h-8 sm:w-[9px] sm:border-2 border-[#8d8a86] bg-gradient-to-b from-white/80 to-[#cfcbc6] shadow-[1px_2px_2px_rgb(0_0_0/0.25)]"
          />
        ))}
      </div>
    </div>
  );
}

function PageFace({ text, counter, className = "" }: { text: string; counter: string; className?: string }) {
  return (
    <div
      className={`relative mt-2 rounded-[1.1rem] border border-black/5 bg-gradient-to-b from-[#fbfaf8] to-[#f1eee9] px-[0.55em] pt-[0.5em] pb-[max(0.42em,1.35rem)] text-[clamp(1.75rem,6.4vw,4.4rem)] lg:text-[clamp(2.4rem,4.5vw,4.4rem)] leading-none font-bold tracking-[-0.045em] whitespace-nowrap text-coal shadow-[inset_0_-2px_0_rgb(0_0_0/0.04)] ${className}`}
    >
      {text}
      <span className="absolute right-3 bottom-1.5 font-mono text-[0.625rem] sm:right-4 sm:bottom-2.5 sm:text-[0.6875rem] font-semibold tracking-[0.12em] text-coal/35">
        {counter}
      </span>
    </div>
  );
}
