import { Reveal } from "@/components/ui/motion";
import { capabilities, stack } from "@/data/content";

export function Toolkit() {
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="py-24 md:py-36">
      <div className="shell">
        <Reveal>
          <p className="kicker">Toolkit</p>
          <h2 id="toolkit-title" className="mt-4 max-w-4xl headline text-[clamp(2.4rem,5.6vw,4.75rem)]">
            What I bring to the table.
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.06} className="bg-surface p-7 md:p-8">
              <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 text-xl leading-snug font-semibold tracking-[-0.02em] md:mt-12">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{c.body}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-20 grid gap-10 md:mt-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">The stack.</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-muted">
              Languages, frameworks and tools I work with.
            </p>
          </Reveal>
          <dl className="lg:col-span-8">
            {stack.map(({ group, items }, i) => (
              <Reveal
                key={group}
                delay={i * 0.03}
                className="grid gap-3 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <dt className="label pt-2.5 text-muted">{group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-surface/70 px-4 py-2 text-[0.9375rem] transition-colors hover:border-ink/30"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
