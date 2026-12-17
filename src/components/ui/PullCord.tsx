"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useRef } from "react";
import { toggleTheme, useTheme } from "@/lib/theme";

const PULL = 42;

/**
 * A lamp pull-cord hanging from the top of the page. Pull it down (drag) or
 * click it to switch the lights — light ↔ dark theme.
 */
export function PullCord() {
  const theme = useTheme();
  const y = useMotionValue(0);
  const ropeHeight = useTransform(y, (v) => `calc(var(--cord) + ${Math.max(0, v)}px)`);

  const dragged = useRef(false);

  const pull = async () => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    await animate(y, PULL, { duration: 0.16, ease: "easeIn" });
    toggleTheme();
    animate(y, 0, { type: "spring", stiffness: 420, damping: 11 });
  };

  return (
    <div className="pointer-events-none fixed top-0 right-3 z-[60] w-10 [--cord:4.25rem] sm:right-5 md:[--cord:16rem]">
      <motion.button
        type="button"
        onClick={pull}
        drag="y"
        dragConstraints={{ top: 0, bottom: PULL + 12 }}
        dragElastic={0.12}
        dragSnapToOrigin
        style={{ y }}
        onDragStart={() => (dragged.current = true)}
        onDragEnd={(_, info) => {
          if (info.offset.y > PULL * 0.6) toggleTheme();
          // ignore the click that follows a drag, then reset
          window.setTimeout(() => (dragged.current = false), 50);
        }}
        aria-label="Dark mode (pull the lamp cord)"
        aria-pressed={theme === "dark"}
        title="Pull me"
        className="pointer-events-auto relative mt-[var(--cord)] flex w-10 cursor-grab touch-none justify-center pb-2 active:cursor-grabbing"
      >
        {/* rope: anchored at the top of the page, stretches as the bob moves */}
        <motion.span
          aria-hidden="true"
          className="rope absolute bottom-full left-1/2 block w-[3px] -translate-x-1/2"
          style={{ height: ropeHeight }}
        />
        <span
          aria-hidden="true"
          className="block h-9 w-[22px] rounded-[50%_50%_48%_48%/38%_38%_62%_62%] bg-[radial-gradient(circle_at_35%_30%,#c48a5a,#7a4524_55%,#4a2812)] shadow-[0_6px_10px_rgb(0_0_0/0.28)]"
        />
      </motion.button>
    </div>
  );
}
