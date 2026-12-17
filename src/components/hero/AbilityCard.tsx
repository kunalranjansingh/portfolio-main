"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { RefreshCw } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Modal } from "@/components/ui/Modal";
import { projects } from "@/data/projects";
import { assets, site } from "@/lib/site";

const LOAD_MS = 2000;
const EASE = [0.16, 1, 0.3, 1] as const;

/** What Kunal does, each backed by real tools from his stack — no made-up scores. */
const abilities = [
  { name: "Full-stack development", tools: "React · Next · Node" },
  { name: "AI-powered products", tools: "AI APIs · Prompts" },
  { name: "Backend & databases", tools: "PostgreSQL · Supabase" },
  { name: "Product development", tools: "3 live products" },
];

const stackChips = ["Java", "JavaScript", "Python", "SQL", "React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Supabase", "Vercel"];

export function AbilityCardButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/15 bg-coal/85 px-5 text-sm font-semibold text-paper shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5"
      >
        My ability card
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        labelledBy="card-title"
        variant="stage"
        decor={<StageDecor />}
        className="flex flex-col items-center pt-12 sm:pt-0"
      >
        <h2 id="card-title" className="sr-only">
          Ability card: {site.name}
        </h2>
        <CardStage />
      </Modal>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Stage: corner label + a few slow embers                             */
/* ------------------------------------------------------------------ */

// Deterministic pseudo-random so the layout is stable between renders.
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const embers = Array.from({ length: 26 }, (_, i) => ({
  left: `${(rand(i, 1) * 100).toFixed(2)}%`,
  top: `${(30 + rand(i, 2) * 75).toFixed(2)}%`,
  size: Math.round((2 + rand(i, 3) * 4) * 10) / 10,
  t: `${(12 + rand(i, 4) * 12).toFixed(1)}s`,
  d: `-${(rand(i, 5) * 20).toFixed(1)}s`,
  o: Math.round((0.25 + rand(i, 6) * 0.45) * 100) / 100,
  dx: `${Math.round((rand(i, 7) - 0.5) * 80)}px`,
}));

function StageDecor() {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgb(120_80_40/0.18),transparent_70%)]" />
      {embers.map((e, i) => (
        <span
          key={i}
          className="ember"
          style={
            {
              left: e.left,
              top: e.top,
              width: e.size,
              height: e.size,
              "--t": e.t,
              "--d": e.d,
              "--o": e.o,
              "--dx": e.dx,
            } as CSSProperties
          }
        />
      ))}
      <div className="absolute top-5 left-5 hidden sm:block">
        <p className="font-mono text-xs tracking-[0.35em] text-paper/80 uppercase">{site.name}</p>
        <p className="mt-1.5 text-sm text-paper/45 italic">Ability card</p>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Loader → card                                                       */
/* ------------------------------------------------------------------ */

const SIZE = "h-[min(33rem,calc(100svh-10.5rem))] w-[min(21rem,86vw)]";

function CardStage() {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const loaded = progress >= 1;

  // ~2s loading sequence (eased) while the card photo warms up in the cache.
  useEffect(() => {
    const img = new window.Image();
    img.src = assets.portrait;
    const total = reduce ? 500 : LOAD_MS;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      setProgress(1 - Math.pow(1 - t, 2.2)); // ease-out
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return (
    <AnimatePresence mode="wait">
      {!loaded ? (
        <motion.div
          key="loader"
          role="status"
          tabIndex={-1}
          data-autofocus
          className={`grid place-items-center outline-none rounded-[1.4rem] border border-paper/[0.07] bg-gradient-to-b from-white/[0.04] to-transparent ${SIZE}`}
          exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.3 } }}
        >
          <div className="w-[78%] -translate-y-[18%]">
            <p className="text-center font-mono text-[0.8125rem] tracking-[0.3em] whitespace-nowrap text-paper/85 uppercase">{site.name}</p>
            <div className="mt-6 h-px w-full bg-paper/12">
              <div className="h-px bg-[#d9b469]" style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="mt-4 flex justify-between font-mono text-[0.6875rem] tracking-[0.25em] uppercase">
              <span className="text-paper/45">Loading the card</span>
              <span aria-hidden="true" className="text-[#d9b469] tabular-nums">
                {Math.round(progress * 100)}%
              </span>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="card"
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <Card />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* The card: calm, readable, gently tilts, flips on double-click        */
/* ------------------------------------------------------------------ */

function Card() {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const flipRef = useRef<HTMLButtonElement>(null);
  // the card replaces the loader: move focus onto its control
  useEffect(() => flipRef.current?.focus({ preventScroll: true }), []);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 140, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-6, 6]), { stiffness: 140, damping: 20 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const face =
    "absolute inset-0 flex flex-col overflow-hidden rounded-[1.4rem] bg-[#efe9df] text-left text-coal shadow-[0_30px_70px_-25px_rgb(0_0_0/0.85)] [backface-visibility:hidden]";
  const frame = "pointer-events-none absolute inset-2 rounded-[1.05rem] border border-[#b89b66]/45";

  return (
    <div className="flex flex-col items-center">
      <div className="[perspective:1400px]" onPointerMove={onMove} onPointerLeave={reset}>
        <motion.div
          onDoubleClick={() => setFlipped((f) => !f)}
          style={{ rotateX: rx, rotateY: ry }}
          className={`relative select-none [transform-style:preserve-3d] ${SIZE}`}
        >
          <motion.div
            className="absolute inset-0 [transform-style:preserve-3d]"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
          >
            {/* FRONT */}
            <div aria-hidden={flipped} className={face}>
              <span className={frame} />
              <p className="px-6 pt-6 font-mono text-[0.625rem] tracking-[0.22em] text-[#8a6d3b] uppercase">Ability card</p>

              <div className="relative mx-6 mt-3 min-h-[6rem] flex-1 overflow-hidden rounded-xl bg-gradient-to-b from-[#e3d6c2] to-[#cdb999]">
                <Image src={assets.portrait} alt="" fill sizes="336px" className="object-cover object-top" />
              </div>

              <div className="px-6 pt-4">
                <p className="text-[1.5rem] leading-tight font-semibold tracking-[-0.03em]">{site.name}</p>
                <p className="mt-0.5 text-sm text-coal/60">Software Developer · AI Product Builder</p>
              </div>

              <dl className="mx-6 mt-4 grid grid-cols-3 divide-x divide-coal/10 border-y border-coal/10 text-center">
                <Stat label="CGPA" value={site.education.cgpa} />
                <Stat label="Products" value={String(projects.length).padStart(2, "0")} />
                <Stat label="Batch" value="’23–’27" />
              </dl>

              <ul className="mx-6 mt-3 mb-6 space-y-1.5">
                {abilities.map((a) => (
                  <li key={a.name} className="flex items-baseline justify-between gap-3 text-[0.8125rem]">
                    <span className="shrink-0 font-medium">{a.name}</span>
                    <span className="truncate text-right text-[0.6875rem] text-coal/50">{a.tools}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* BACK */}
            <div aria-hidden={!flipped} className={`${face} [transform:rotateY(180deg)] p-6`}>
              <span className={frame} />
              <span className="font-mono text-[0.625rem] tracking-[0.22em] text-[#8a6d3b] uppercase">Stack</span>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {stackChips.map((c) => (
                  <li key={c} className="rounded-full border border-coal/15 px-2.5 py-1 text-xs">
                    {c}
                  </li>
                ))}
              </ul>

              <span className="mt-6 font-mono text-[0.625rem] tracking-[0.22em] text-[#8a6d3b] uppercase">Built</span>
              <ul className="mt-2">
                {projects.map((p) => (
                  <li key={p.slug} className="flex items-baseline justify-between gap-3 border-b border-coal/10 py-2">
                    <span className="shrink-0 font-medium">{p.name}</span>
                    <span className="text-right text-[0.6875rem] text-coal/50">{p.category}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-1 text-xs text-coal/60">
                <p>
                  {site.education.degree} · {site.education.school}
                </p>
                <p className="break-all">
                  Based in {site.location} · {site.email}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-3">
        <button
          type="button"
          ref={flipRef}
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 px-5 text-sm font-medium text-paper hover:bg-paper/10"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          {flipped ? "Show the front" : "Flip the card"}
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="py-2.5">
      <dt className="font-mono text-[0.5625rem] tracking-[0.16em] text-coal/50 uppercase">{label}</dt>
      <dd className="mt-1 text-lg leading-none font-semibold tracking-[-0.02em]">{value}</dd>
    </div>
  );
}
