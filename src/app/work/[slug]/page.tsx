import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Enter, Lines } from "@/components/ui/entrance";
import { Reveal } from "@/components/ui/motion";
import { PillLink } from "@/components/ui/Pill";
import { DoorLink } from "@/components/doors/DoorTransition";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name}: ${project.category}`,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.name, description: project.description, images: [project.image] },
  };
}

/**
 * The shell (back button + layout skeleton) is shared across every door, so
 * navigation is instant; the slug-specific content streams in inside Suspense.
 */
export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <>
      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectContent params={params} />
      </Suspense>

      {/* Back to the doors */}
      <Link
        href="/#work"
        className="fixed bottom-4 left-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface/85 px-5 text-[0.9375rem] font-medium shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:left-6"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to the doors
      </Link>
    </>
  );
}

/** Mirrors the final layout so nothing jumps when content arrives. */
function ProjectSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading project" className="pt-[6.5rem] md:pt-32">
      <div className="shell animate-pulse">
        <div className="h-5 w-36 rounded-full bg-ink/10" />
        <div className="mt-6 h-[clamp(3rem,10vw,8.5rem)] w-3/4 rounded-2xl bg-ink/10" />
        <div className="mt-8 h-6 w-1/2 rounded-full bg-ink/10" />
        <div className="mt-12 h-[32rem] rounded-[2rem] border border-line bg-surface" />
      </div>
    </div>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const host = new URL(project.url).hostname.replace(/^www\./, "");

  return (
    <article className="pt-[6.5rem] md:pt-32" aria-labelledby={`project-title-${project.slug}`}>
      <div className="shell">
        <Enter>
          <p className="kicker">
            Project {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
        </Enter>
        <h1 id={`project-title-${project.slug}`} className="mt-4 headline text-[clamp(3rem,10vw,8.5rem)]">
          <Lines lines={[project.name]} />
        </h1>
        <Enter delay={0.2}>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{project.category}</p>
        </Enter>

        {/* Showcase panel */}
        <Enter delay={0.3}>
          <div className="mt-12 grid items-center gap-12 overflow-hidden rounded-[2rem] border border-line bg-surface p-6 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.35)] sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-muted">{project.description}</p>
              {project.tech.length > 0 && (
                <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <PillLink href={project.url} arrow="out">
                  Visit {host}
                </PillLink>
              </div>
            </div>

            {/* Monitor mockup with the real screenshot */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[44rem] [perspective:1800px]">
                <div className="rounded-[1.1rem] bg-coal p-2.5 shadow-[0_40px_60px_-30px_rgb(0_0_0/0.55)] sm:p-3.5 lg:[transform:rotateY(-8deg)_rotateX(2deg)]">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-white">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      preload
                      loading="eager"
                      sizes="(min-width: 1024px) 44rem, 90vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div aria-hidden="true" className="mx-auto h-10 w-24 bg-gradient-to-b from-[#c9c5bf] to-[#a9a49d] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)] dark:from-[#4a4543] dark:to-[#2f2b29]" />
                <div aria-hidden="true" className="mx-auto h-2 w-48 rounded-full bg-[#b9b4ad] shadow-[0_10px_20px_rgb(0_0_0/0.2)] dark:bg-[#3a3634]" />
              </div>
            </div>
          </div>
        </Enter>

        {/* Features */}
        <section aria-labelledby={`features-title-${project.slug}`} className="py-24 md:py-32">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="kicker">What it does</p>
              <h2 id={`features-title-${project.slug}`} className="mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-tight font-semibold tracking-[-0.035em]">
                Key features.
              </h2>
            </Reveal>
            <ol className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2 lg:col-span-8">
              {project.features.map((f, i) => (
                <Reveal as="li" key={f} delay={i * 0.04} className="flex items-baseline gap-5 bg-bg p-6 md:p-7">
                  <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg font-medium tracking-[-0.01em]">{f}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Next door */}
        <DoorLink
          slug={next.slug}
          className="group mb-24 flex items-center justify-between gap-6 border-t border-line pt-10 md:mb-32"
        >
          <span>
            <span className="label text-muted">Next project</span>
            <span className="mt-3 block text-[clamp(2rem,5vw,4rem)] leading-none font-semibold tracking-[-0.04em] transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
              {next.name}
            </span>
          </span>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-invert text-on-invert transition-transform duration-500 group-hover:translate-x-1 md:size-20">
            <ArrowRight className="size-6" aria-hidden="true" />
          </span>
        </DoorLink>
      </div>

    </article>
  );
}
