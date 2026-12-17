"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";

type Props = { src: string; alt: string; sizes: string };

const RADIUS = 150; // px, max spotlight radius
const RADIUS_RATIO = 0.3; // …but never more than 30% of the photo width (small screens)
const TOUCH_LINGER = 1200; // ms the colour stays after lifting a finger
const FOLLOW = 0.18; // 0–1, how quickly the spotlight catches up with the cursor
const GROW = 0.12; // 0–1, how quickly it opens / closes

/**
 * Black-and-white portrait with a colour "spotlight": wherever the cursor (or a
 * finger) is, the photo's original colours show through a soft circular mask.
 * Both layers use the same image file, so nothing extra is downloaded.
 */
export function PortraitReveal({ src, alt, sizes }: Props) {
  const colorRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0, r: 0 });
  const current = useRef({ x: 0, y: 0, r: 0 });
  const frame = useRef<number | null>(null);
  const radius = useRef(RADIUS);
  const linger = useRef<number | undefined>(undefined);

  const paint = () => {
    const el = colorRef.current;
    if (!el) return;
    const { x, y, r } = current.current;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    el.style.setProperty("--r", `${r}px`);
  };

  // Ease the spotlight towards its target every frame; stop once it has settled.
  const tick = () => {
    const c = current.current;
    const t = target.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const k = reduce ? 1 : FOLLOW;
    const g = reduce ? 1 : GROW;
    c.x += (t.x - c.x) * k;
    c.y += (t.y - c.y) * k;
    c.r += (t.r - c.r) * g;
    paint();
    const settled = Math.abs(t.x - c.x) < 0.3 && Math.abs(t.y - c.y) < 0.3 && Math.abs(t.r - c.r) < 0.3;
    frame.current = settled ? null : requestAnimationFrame(tick);
  };
  const run = () => {
    if (frame.current === null) frame.current = requestAnimationFrame(tick);
  };

  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      window.clearTimeout(linger.current);
    },
    [],
  );

  const point = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    radius.current = Math.min(RADIUS, box.width * RADIUS_RATIO);
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  const onEnter = (e: PointerEvent<HTMLDivElement>) => {
    const p = point(e);
    // start the circle at the cursor so it grows from there instead of sliding in
    window.clearTimeout(linger.current);
    if (current.current.r < 1) current.current = { ...p, r: 0 };
    target.current = { ...p, r: radius.current };
    run();
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    window.clearTimeout(linger.current);
    target.current = { ...point(e), r: radius.current };
    run();
  };
  const onLeave = () => {
    target.current = { ...target.current, r: 0 };
    run();
  };

  return (
    <div
      className="relative aspect-[1142/1220]"
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={(e) => e.pointerType === "mouse" && onLeave()}
      onPointerCancel={onLeave}
      onPointerDown={(e) => e.pointerType !== "mouse" && onEnter(e)}
      onPointerUp={(e) => {
        // touch / pen: keep the colour visible for a moment, then fade it out
        if (e.pointerType === "mouse") return;
        window.clearTimeout(linger.current);
        linger.current = window.setTimeout(onLeave, TOUCH_LINGER);
      }}
    >
      {/* black & white base */}
      <Image
        src={src}
        alt={alt}
        fill
        preload
        loading="eager"
        quality={85}
        sizes={sizes}
        className="object-contain object-bottom [filter:grayscale(1)_contrast(1.05)_drop-shadow(0_20px_30px_rgb(0_0_0/0.12))]"
      />
      {/* original colours, revealed through a soft spotlight that follows the pointer */}
      <div
        ref={colorRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [--r:0px] [--x:50%] [--y:40%] [mask-image:radial-gradient(circle_var(--r)_at_var(--x)_var(--y),#000_0%,#000_45%,transparent_100%)] [-webkit-mask-image:radial-gradient(circle_var(--r)_at_var(--x)_var(--y),#000_0%,#000_45%,transparent_100%)]"
      >
        <Image src={src} alt="" fill quality={85} sizes={sizes} className="object-contain object-bottom" />
      </div>
    </div>
  );
}
