"use client";

import { useEffect, useState } from "react";
import { timeZone } from "@/lib/site";

const timeFmt = new Intl.DateTimeFormat("en-IN", {
  timeZone,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});
const dateFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Kunal's local time in India. Renders a stable placeholder until mounted. */
export function useIndiaTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return {
    time: now ? timeFmt.format(now).replace(" ", "").toLowerCase() : "--:--",
    date: now ? dateFmt.format(now) : "",
  };
}

export function LocalTimeChip({ className = "" }: { className?: string }) {
  const { time, date } = useIndiaTime();
  return (
    <p
      className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-surface/50 px-4 text-sm text-muted backdrop-blur-sm ${className}`}
    >
      <span>Local time</span>
      <time className="font-semibold text-ink tabular-nums" suppressHydrationWarning>
        {time}
      </time>
      {date && (
        <span className="hidden items-center gap-2.5 lg:inline-flex">
          <span aria-hidden="true" className="size-1 rounded-full bg-muted/60" />
          {date}
        </span>
      )}
      <span className="sr-only">in India</span>
    </p>
  );
}
