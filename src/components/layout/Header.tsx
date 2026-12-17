"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import { DoorLink } from "@/components/doors/DoorTransition";
import { LocalTimeChip } from "@/components/ui/LocalTime";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";
import { toggleTheme, useTheme } from "@/lib/theme";

const EASE = [0.16, 1, 0.3, 1] as const;

type NavLink = { href: string; label: string; key: string; slug?: string };

/** Product links walk through their door; everything else is a plain link. */
function NavAnchor({ link, ...rest }: { link: NavLink } & Omit<ComponentProps<typeof Link>, "href">) {
  return link.slug ? <DoorLink slug={link.slug} {...rest} /> : <Link href={link.href} {...rest} />;
}

const links: NavLink[] = [
  { href: "/", label: "Home", key: "home" },
  ...projects.map((p) => ({ href: `/work/${p.slug}`, label: p.name, key: p.slug, slug: p.slug })),
  { href: "/#story", label: "My story", key: "story" },
  { href: "/#contact", label: "Contact", key: "contact" },
];

export function Header() {
  const pathname = usePathname();
  const theme = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("home");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the home page, track which section is in view.
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["home", "work", "toolkit", "story", "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    // Keep keyboard / screen-reader focus inside the menu: the page behind is inert.
    const behind = [...document.querySelectorAll<HTMLElement>("main, footer")];
    behind.forEach((el) => (el.inert = true));
    const t = window.setTimeout(() => document.querySelector<HTMLElement>("#mobile-nav a")?.focus(), 50);

    // The menu only exists below 1280px — close it if the viewport grows (e.g. a tablet is rotated),
    // otherwise the page would stay scroll-locked with no visible way to close the menu.
    const wide = window.matchMedia("(min-width: 80rem)");
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onWide);

    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  const activeKey = pathname.startsWith("/work/")
    ? pathname.split("/")[2]
    : pathname === "/"
      ? ["home", "story", "contact"].includes(section)
        ? section
        : ""
      : "";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="shell flex h-[4.25rem] items-center justify-between gap-6 md:h-[4.75rem]">
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-12 place-items-center rounded-2xl border border-line bg-surface/50 xl:hidden"
          >
            <span className="relative block h-3 w-4" aria-hidden="true">
              <span className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute top-1.5 left-0 h-[1.5px] w-4 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-[1.4rem]">
              {links.map((l) => {
                const active = activeKey === l.key;
                return (
                  <li key={l.key}>
                    <NavAnchor
                      link={l}
                      aria-current={active ? "page" : undefined}
                      className={`relative py-2 text-[1.0625rem] transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:bg-ink after:transition-transform after:duration-300 ${
                        active
                          ? "text-ink after:scale-x-100"
                          : "text-ink/70 after:scale-x-0 hover:text-ink hover:after:scale-x-100"
                      }`}
                    >
                      {l.label}
                    </NavAnchor>
                  </li>
                );
              })}
            </ul>
          </nav>

          <LocalTimeChip className="mr-9 sm:mr-12 lg:mr-0" />
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-x-0 top-[4.25rem] bottom-0 z-[65] overflow-y-auto bg-bg md:top-[4.75rem] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between pt-6 pb-10">
              <ul>
                {links.map((l, i) => (
                  <motion.li
                    key={l.key}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.04 * i }}
                    className="border-b border-line"
                  >
                    <NavAnchor
                      link={l}
                      onClick={() => setOpen(false)}
                      aria-current={activeKey === l.key ? "page" : undefined}
                      className="flex items-baseline justify-between py-4 text-[2rem] font-semibold tracking-[-0.03em]"
                    >
                      {l.label}
                      <span className="label text-muted">0{i + 1}</span>
                    </NavAnchor>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10 flex items-center justify-between gap-4">
                <p className="text-sm text-muted">{site.name}</p>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-medium"
                >
                  {theme === "dark" ? "Lights on" : "Lights off"}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
