"use client";

import Link from "next/link";
import { DoorLink } from "@/components/doors/DoorTransition";
import { RequestButton } from "@/components/request/RequestModal";
import { useIndiaTime } from "@/components/ui/LocalTime";
import { RevealLines, Reveal } from "@/components/ui/motion";
import { PillLink } from "@/components/ui/Pill";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";

const navigate = [
  { href: "/", label: "Home" },
  { href: "/#work", label: "Work" },
  { href: "/#toolkit", label: "Toolkit" },
  { href: "/#story", label: "My story" },
];

/** Always-dark closing section: CTA + footer. Shared by every page. */
export function ContactFooter() {
  const { time } = useIndiaTime();
  return (
    <footer id="contact" aria-labelledby="contact-title" className="bg-footer text-paper">
      <div className="shell pt-24 md:pt-36">
        <Reveal>
          <p className="kicker text-paper/60">Let&rsquo;s talk</p>
        </Reveal>
        <h2 id="contact-title" className="mt-5 headline text-[clamp(2.6rem,7.6vw,6.5rem)]">
          <RevealLines
            trigger="view"
            lines={[
              "Have an idea?",
              <span key="b" className="text-paper/40">
                Let&rsquo;s build something meaningful.
              </span>,
            ]}
          />
        </h2>
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/65">
            I&rsquo;m always interested in connecting with people who love technology, building
            products, and solving meaningful problems.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <RequestButton tone="light" arrow="right">
              Get in touch
            </RequestButton>
            <PillLink href={`mailto:${site.email}`} tone="ghost-dark">
              Email me
            </PillLink>
            <PillLink href={site.linkedin} tone="ghost-dark" arrow="out">
              LinkedIn
            </PillLink>
            <PillLink href={site.github} tone="ghost-dark" arrow="out">
              GitHub
            </PillLink>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-10 border-t border-paper/12 pt-10 sm:grid-cols-2 lg:grid-cols-12 md:mt-32">
          <div className="lg:col-span-4">
            <p className="label mb-4 text-paper/45">Work</p>
            <ul className="space-y-2.5">
              {projects.map((p) => (
                <li key={p.slug}>
                  <DoorLink slug={p.slug} className="text-paper/85 transition-colors hover:text-paper">
                    {p.name}
                  </DoorLink>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="label mb-4 text-paper/45">Navigate</p>
            <ul className="space-y-2.5">
              {navigate.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-paper/85 transition-colors hover:text-paper">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="label mb-4 text-paper/45">Connect</p>
            <ul className="space-y-2.5">
              <li>
                <a href={`mailto:${site.email}`} className="break-all text-paper/85 hover:text-paper">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-paper/85 hover:text-paper">
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-paper/85 hover:text-paper">
                  GitHub<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="label mb-4 text-paper/45">Status</p>
            <ul className="space-y-2.5 text-paper/85">
              <li>
                {site.education.short} · {site.education.batch}
              </li>
              <li>Based in {site.location}</li>
              <li suppressHydrationWarning>Local time {time}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-paper/12 py-7 text-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. Built with purpose.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="self-start hover:text-paper">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
