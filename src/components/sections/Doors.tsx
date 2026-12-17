"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { DoorArt } from "@/components/doors/DoorArt";
import { Reveal } from "@/components/ui/motion";
import { projects, type Project } from "@/data/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Doors() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const [entering, setEntering] = useState<number | null>(null);
  const pushTimer = useRef<number | undefined>(undefined);

  // Next keeps this page mounted (hidden by <Activity>) after navigating away.
  // Reset the door + passage veil when it hides, so coming back (browser Back,
  // "Back to the doors", Home) shows the closed doors instead of a blank veil.
  useLayoutEffect(() => {
    return () => {
      window.clearTimeout(pushTimer.current);
      setEntering(null);
      setActive(null);
    };
  }, []);

  const enter = (e: MouseEvent<HTMLAnchorElement>, i: number, href: string) => {
    // keep native behaviour for new-tab / modified clicks
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (entering !== null) return;
    if (reduce) {
      router.push(href);
      return;
    }
    setActive(i);
    setEntering(i);
    pushTimer.current = window.setTimeout(() => router.push(href), 820);
  };

  const shown = entering ?? active;
  const infoCol = shown === null ? 0 : shown < projects.length - 1 ? shown + 1 : shown - 1;

  return (
    <section id="work" aria-labelledby="doors-title" className="relative overflow-hidden pt-20 md:pt-24">
      <div className="shell text-center">
        <Reveal>
          <p className="kicker justify-center">Selected work</p>
          <h2 id="doors-title" className="mt-4 headline text-[clamp(2.4rem,5.4vw,4.9rem)]">
            Things I&rsquo;ve built.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            From identifying real-world problems to building products that solve them.
          </p>
          <p className="label mt-4 text-muted/80">
            <span className="hidden md:inline">Hover a door to look inside · click to step in</span>
            <span className="md:hidden">Swipe · tap a door to step in</span>
          </p>
        </Reveal>
      </div>

      <div className="door-wall relative mt-10 md:mt-14">
        <div className="shell">
          <div className="relative">
          <ul
            className="relative -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pt-8 pb-0 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-0 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
            onMouseLeave={() => entering === null && setActive(null)}
          >
            {projects.map((p, i) => (
              <li
                key={p.slug}
                className={`flex shrink-0 snap-center flex-col items-center transition-opacity duration-500 md:shrink ${
                  shown !== null && shown !== i ? "md:opacity-25" : ""
                }`}
                style={{ width: "min(68vw, 100%)" }}
              >
                <Door
                  project={p}
                  open={shown === i}
                  entering={entering === i}
                  onActivate={() => entering === null && setActive(i)}
                  onDeactivate={() => entering === null && setActive(null)}
                  onEnter={(e) => enter(e, i, `/work/${p.slug}`)}
                />
                {/* mobile caption */}
                <div className="w-full py-6 text-center md:hidden">
                  <p className="text-xl font-semibold tracking-[-0.02em]">{p.name}</p>
                  <p className="label mt-1 text-muted">{p.category}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* desktop info panel, shown beside the open door */}
          <AnimatePresence>
            {shown !== null && (
              <motion.div
                key={shown}
                aria-hidden="true"
                className="pointer-events-none absolute top-[30%] hidden w-1/3 px-6 md:block lg:px-8"
                style={{ left: `${(infoCol * 100) / 3}%` }}
                initial={{ opacity: 0, x: infoCol > shown ? -16 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <Info project={projects[shown]} />
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </div>

        {/* floor */}
        <div aria-hidden="true" className="relative h-20 border-t-[6px] border-surface bg-gradient-to-b from-surface-2/70 to-transparent md:h-28" />
      </div>

      {/* passage veil while entering a door */}
      <AnimatePresence>
        {entering !== null && (
          <motion.div
            aria-hidden="true"
            className="fixed inset-0 z-[80] bg-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.38, ease: "easeIn" }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function Door({
  project,
  open,
  entering,
  onActivate,
  onDeactivate,
  onEnter,
}: {
  project: Project;
  open: boolean;
  entering: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onEnter: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const angle = entering ? -96 : open ? -58 : 0;

  return (
    <Link
      href={`/work/${project.slug}`}
      onClick={onEnter}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      aria-label={`${project.name}, ${project.category}. Open project page.`}
      data-door={project.slug}
      className="group relative block w-[min(15rem,100%)] [perspective:1600px] focus-visible:outline-none md:w-[min(15rem,74%)]"
    >
      <DoorArt project={project} angle={angle} open={open} duration={entering ? 0.8 : 0.7}>
        {/* hover hint */}
        <span
          className={`absolute top-[40%] left-1/2 -translate-x-1/2 rounded-full bg-coal/85 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-paper transition-all duration-500 ${
            open && !entering ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          Click to enter
        </span>
      </DoorArt>
    </Link>
  );
}

function Info({ project }: { project: Project }) {
  return (
    <div className="text-left">
      <p className="text-[clamp(1.6rem,2.4vw,2.25rem)] leading-tight font-semibold tracking-[-0.03em]">
        {project.name}
      </p>
      <p className="label mt-2 text-accent">{project.category}</p>
      <ul className="mt-5 space-y-2.5">
        {project.features.map((f) => (
          <li key={f} className="flex items-center gap-2.5 text-[1.0625rem]">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ink/80 text-bg">
              <Check className="size-3" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
