import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Tone = "solid" | "ghost" | "light" | "ghost-dark";

const tones: Record<Tone, { pill: string; dot: string }> = {
  solid: { pill: "bg-invert text-on-invert", dot: "bg-on-invert text-invert" },
  ghost: { pill: "border border-line text-ink hover:bg-ink/[0.05]", dot: "bg-ink text-bg" },
  light: { pill: "bg-paper text-coal", dot: "bg-coal text-paper" },
  "ghost-dark": { pill: "border border-paper/20 text-paper hover:bg-paper/[0.06]", dot: "bg-paper text-coal" },
};

const base =
  "group inline-flex min-h-12 items-center gap-3 rounded-full text-[0.9375rem] font-medium transition-[background-color,transform] duration-300 active:scale-[0.98]";

function Inner({ children, tone, arrow }: { children: ReactNode; tone: Tone; arrow?: "right" | "out" | false }) {
  const Icon = arrow === "out" ? ArrowUpRight : ArrowRight;
  return (
    <>
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden="true"
          className={`grid size-9 place-items-center rounded-full transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 ${tones[tone].dot}`}
        >
          <Icon className="size-4" strokeWidth={2.25} />
        </span>
      )}
    </>
  );
}

function pad(arrow: unknown) {
  return arrow ? "py-1.5 pr-1.5 pl-6" : "px-6";
}

type Common = { tone?: Tone; arrow?: "right" | "out" | false; className?: string; children: ReactNode };

/** Rounded pill link. External http(s)/mailto links open appropriately. */
export function PillLink({
  href,
  tone = "solid",
  arrow = false,
  className = "",
  children,
  ...rest
}: Common & { href: string } & Omit<ComponentProps<"a">, "href" | "className" | "children">) {
  const cls = `${base} ${pad(arrow)} ${tones[tone].pill} ${className}`;
  const external = /^https?:\/\//.test(href);
  if (external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        <Inner tone={tone} arrow={arrow}>
          {children}
        </Inner>
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      <Inner tone={tone} arrow={arrow}>
        {children}
      </Inner>
    </Link>
  );
}

/** Rounded pill button. */
export function PillButton({
  tone = "solid",
  arrow = false,
  className = "",
  children,
  ...rest
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button type="button" className={`${base} ${pad(arrow)} ${tones[tone].pill} ${className}`} {...rest}>
      <Inner tone={tone} arrow={arrow}>
        {children}
      </Inner>
    </button>
  );
}
