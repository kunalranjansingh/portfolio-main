"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import type { Project } from "@/data/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  project: Project;
  /** Door leaf rotation in degrees (0 = closed, negative = open). */
  angle: number;
  /** Lit / opened look: spotlight up, leaf shaded, light on the floor. */
  open: boolean;
  duration?: number;
  /** Rendered inside the doorway, above the leaf (e.g. a hint chip). */
  children?: ReactNode;
};

/**
 * The arched door visual — casing, lit room, fluted leaf with brass plate,
 * handle and lock, plus the light spill on the floor. Shared by the Doors
 * section and the page-to-page door transition so both look identical.
 * Render inside a `relative` element that sets the width and perspective.
 */
export function DoorArt({ project, angle, open, duration = 0.7, children }: Props) {
  const [line1, line2] = project.plate.split("\n");

  return (
    <>
      {/* spotlight */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 left-1/2 h-72 w-[190%] -translate-x-1/2 bg-[radial-gradient(closest-side,var(--glow),transparent)] transition-opacity duration-700 ${
          open ? "opacity-100" : "opacity-60"
        }`}
      />

      {/* casing */}
      <span
        aria-hidden="true"
        className="absolute -inset-x-[11%] -top-[5%] bottom-0 rounded-t-full bg-gradient-to-b from-[#f8f6f3] to-[#e2ded8] shadow-[inset_0_2px_6px_rgb(0_0_0/0.08),0_10px_30px_-10px_rgb(0_0_0/0.25)] group-focus-visible:ring-2 group-focus-visible:ring-accent dark:from-[#3a3533] dark:to-[#2a2624]"
      />

      {/* opening: the lit room behind the door */}
      <span
        aria-hidden="true"
        className="relative block aspect-[240/560] overflow-hidden rounded-t-full bg-[radial-gradient(ellipse_at_50%_70%,#fff6e6,#f1d9b5_45%,#c9a57a)] shadow-[inset_0_6px_14px_rgb(0_0_0/0.35)] dark:bg-[radial-gradient(ellipse_at_50%_70%,#ffe2b8,#c98f55_45%,#5b3b22)]"
      >
        {/* door leaf */}
        <motion.span
          className="absolute inset-0 block origin-left rounded-t-full [transform-style:preserve-3d]"
          style={{ backgroundColor: project.color }}
          animate={{ rotateY: angle }}
          transition={{ duration, ease: EASE }}
        >
          <span className="door-flutes absolute inset-[7%] top-[5%] rounded-t-full opacity-90 shadow-[inset_0_0_0_2px_rgb(0_0_0/0.18),inset_0_2px_10px_rgb(0_0_0/0.25)]" />
          <span className="absolute inset-0 rounded-t-full bg-gradient-to-r from-white/[0.07] via-transparent to-black/25" />

          {/* brass plate */}
          <span className="brass absolute top-[30%] left-1/2 flex w-[68%] -translate-x-1/2 flex-col items-center rounded-[3px] px-2 py-2 text-center text-[0.8125rem] leading-[1.05] font-extrabold tracking-[0.14em] text-[#3b2a0e] uppercase">
            <span>{line1}</span>
            {line2 && <span>{line2}</span>}
            <span className="absolute top-1/2 left-1.5 size-1 -translate-y-1/2 rounded-full bg-[#6b4d1c]/60" />
            <span className="absolute top-1/2 right-1.5 size-1 -translate-y-1/2 rounded-full bg-[#6b4d1c]/60" />
          </span>

          {/* handle + lock */}
          <span className="absolute top-[57%] right-[7%] flex items-center">
            <span className="brass h-2.5 w-14 rounded-full" />
            <span className="brass -ml-3 size-6 rounded-full" />
          </span>
          <span className="brass absolute top-[64%] right-[10%] grid h-6 w-3.5 place-items-center rounded-full">
            <span className="h-2.5 w-1 rounded-full bg-[#2a1b08]" />
          </span>

          {/* shade when opening */}
          <motion.span
            className="absolute inset-0 rounded-t-full bg-black"
            animate={{ opacity: open ? 0.35 : 0 }}
            transition={{ duration: 0.6 }}
          />
        </motion.span>

        {children}
      </span>

      {/* light spill on the floor */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-full left-0 h-16 w-[140%] origin-top bg-[linear-gradient(to_bottom,rgb(255_226_180/0.55),transparent)] transition-opacity duration-700 [clip-path:polygon(0_0,72%_0,100%_100%,0_100%)] ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
