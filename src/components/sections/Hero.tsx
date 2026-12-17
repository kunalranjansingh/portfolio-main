import { ArrowDown } from "lucide-react";
import { AbilityCardButton } from "@/components/hero/AbilityCard";
import { FlipCalendar } from "@/components/hero/FlipCalendar";
import { PortraitReveal } from "@/components/hero/PortraitReveal";
import { RequestButton } from "@/components/request/RequestModal";
import { Enter, Lines } from "@/components/ui/entrance";
import { PillLink } from "@/components/ui/Pill";
import { roles } from "@/data/content";
import { assets, site } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col pt-[4.75rem]">
      <div className="shell grid flex-1 items-end gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Intro */}
        <div className="self-center pt-10 pb-4 lg:col-span-7 lg:pt-4 lg:pb-24">
          <Enter>
            <p className="kicker">Software Developer &amp; Product Builder</p>
          </Enter>

          <h1 id="hero-title" className="mt-6 headline text-[clamp(2.75rem,7.4vw,5.6rem)]">
            <Lines
              lines={[
                <span key="hi">Hi, I&rsquo;m Kunal.</span>,
                <span key="a" className="text-ink/45">
                  I am a
                </span>,
              ]}
            />
            <span className="sr-only"> {roles.join(", ")}.</span>
          </h1>

          <Enter delay={0.35} className="mt-5 -ml-1">
            <FlipCalendar items={roles} />
          </Enter>

          <Enter delay={0.5}>
            <p className="mt-9 max-w-xl text-lg leading-relaxed text-muted">
              I&rsquo;m a Computer Science and Engineering student, software developer, and product
              builder passionate about creating practical software solutions, AI-powered platforms,
              and scalable digital experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <RequestButton arrow="right">Let&rsquo;s talk</RequestButton>
              <PillLink href="#work" tone="ghost">
                See my work
              </PillLink>
            </div>
          </Enter>
        </div>

        {/* Portrait */}
        <Enter delay={0.2} className="relative mx-auto w-full max-w-[30rem] lg:col-span-5 lg:mr-0 lg:max-w-[34rem]">
          <PortraitReveal
            src={assets.portrait}
            alt="Portrait of Kunal Ranjan Singh"
            sizes="(min-width: 1024px) 34rem, (min-width: 640px) 30rem, 92vw"
          />
          <div className="absolute bottom-[14%] left-0 sm:left-[4%]">
            <AbilityCardButton />
          </div>
        </Enter>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="shell grid grid-cols-2 items-center gap-3 py-4 text-xs font-medium tracking-[0.1em] text-muted uppercase sm:grid-cols-3">
          <span>
            {site.education.short} · {site.education.school}
          </span>
          <span className="hidden text-center sm:block">Based in {site.location}</span>
          <a href="#work" className="group inline-flex items-center justify-self-end gap-2 hover:text-ink">
            Scroll to explore
            <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
