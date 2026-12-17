"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
} from "react";
import { getProject, type Project } from "@/data/projects";
import { DoorArt } from "./DoorArt";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Timeline (ms). Mirrors the in-place animation of the Doors section:
 * wall fades in → door appears → door swings open → walk through (zoom) → navigate.
 */
const T = { open: 420, walk: 1000, push: 1400, walkDone: 1760, safety: 5000 } as const;

type Stage = "idle" | "appear" | "open" | "walk" | "leave";

/** Returns true if the click was handled (animation started or same page). */
type Ctx = { enterDoor: (slug: string) => boolean };
const DoorContext = createContext<Ctx>({ enterDoor: () => false });
export const useDoorTransition = () => useContext(DoorContext);

export function DoorTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [project, setProject] = useState<Project | null>(null);
  const [stage, setStage] = useState<Stage>("idle");
  const timers = useRef<number[]>([]);
  /** When the walk-through zoom finishes; the overlay never fades before this. */
  const walkDoneAt = useRef(0);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const enterDoor = useCallback(
    (slug: string) => {
      const p = getProject(slug);
      const href = `/work/${slug}`;
      if (!p) return false;
      if (pathname === href) {
        window.scrollTo({ top: 0 });
        return true;
      }
      // a door is already opening → ignore the extra click (its timer will navigate)
      if (stage === "appear" || stage === "open" || stage === "walk") return true;
      // reduced motion, or the overlay is fading out → let the link navigate normally
      if (reduce || stage === "leave") return false;

      router.prefetch(href);
      clearTimers();
      walkDoneAt.current = performance.now() + T.walkDone;
      setProject(p);
      setStage("appear");
      const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
      at(T.open, () => setStage("open"));
      at(T.walk, () => setStage("walk"));
      at(T.push, () => router.push(href));
      // never leave the overlay stuck if navigation stalls
      at(T.safety, () => setStage("leave"));
      return true;
    },
    [pathname, reduce, router, stage],
  );

  // Once the destination page is showing, fade the overlay away.
  useEffect(() => {
    if (!project || stage === "idle" || stage === "leave") return;
    if (pathname === `/work/${project.slug}` && (stage === "walk" || stage === "open")) {
      // keep the safety timer only; fade once the page is here AND the zoom is done
      const wait = Math.max(80, walkDoneAt.current - performance.now());
      const t = window.setTimeout(() => {
        clearTimers();
        setStage("leave");
      }, wait);
      return () => window.clearTimeout(t);
    }
  }, [pathname, project, stage]);

  useEffect(() => () => clearTimers(), []);

  const visible = stage !== "idle" && stage !== "leave";

  return (
    <DoorContext.Provider value={{ enterDoor }}>
      {children}

      <AnimatePresence
        onExitComplete={() => {
          setStage("idle");
          setProject(null);
        }}
      >
        {visible && project && (
          <motion.div
            key="door-transition"
            aria-hidden="true"
            className="fixed inset-0 z-[85] overflow-hidden bg-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeOut" } }}
            transition={{ duration: 0.25 }}
          >
            {/* wall + floor */}
            <div className="door-wall absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 h-[18svh] border-t-[6px] border-surface bg-gradient-to-b from-surface-2/70 to-transparent" />

            {/* the door, standing on the floor */}
            <div className="absolute inset-x-0 bottom-[18svh] flex justify-center">
              <motion.div
                className="relative w-[min(15rem,42vw,32svh)] [perspective:1600px]"
                style={{ transformOrigin: "50% 62%" }}
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={
                  stage === "walk"
                    ? { opacity: 1, y: 0, scale: 4.2 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                transition={
                  stage === "walk" ? { duration: 0.75, ease: [0.7, 0, 0.84, 0] } : { duration: 0.5, ease: EASE }
                }
              >
                <DoorArt
                  project={project}
                  angle={stage === "appear" ? 0 : -96}
                  open={stage !== "appear"}
                  duration={0.8}
                />
              </motion.div>
            </div>

            {/* caption */}
            <motion.div
              className="absolute inset-x-0 bottom-[6svh] text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: stage === "walk" ? 0 : 1, y: 0 }}
              transition={{ duration: 0.4, delay: stage === "appear" ? 0.15 : 0 }}
            >
              <p className="text-xl font-semibold tracking-[-0.02em]">{project.name}</p>
              <p className="label mt-1 text-muted">{project.category}</p>
            </motion.div>

            {/* veil: stepping into the light */}
            <motion.div
              className="absolute inset-0 bg-bg"
              initial={{ opacity: 0 }}
              animate={{ opacity: stage === "walk" ? 1 : 0 }}
              transition={{ duration: 0.4, delay: stage === "walk" ? 0.3 : 0, ease: "easeIn" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </DoorContext.Provider>
  );
}

/**
 * Link to a product page that walks through its door first.
 * Modified clicks (new tab, etc.) keep normal browser behaviour.
 */
export function DoorLink({
  slug,
  onClick,
  ...rest
}: { slug: string } & Omit<ComponentProps<typeof Link>, "href">) {
  const { enterDoor } = useDoorTransition();
  return (
    <Link
      href={`/work/${slug}`}
      {...rest}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (enterDoor(slug)) e.preventDefault();
      }}
    />
  );
}
