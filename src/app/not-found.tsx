import { PillLink } from "@/components/ui/Pill";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pt-28 pb-20">
      <p className="kicker">404</p>
      <h1 className="mt-4 headline text-[clamp(2.75rem,8vw,6.5rem)]">
        Page not found.
      </h1>
      <div className="mt-10 flex flex-wrap gap-3">
        <PillLink href="/" arrow="right">
          Go home
        </PillLink>
        <PillLink href="/#work" tone="ghost">
          See my work
        </PillLink>
      </div>
    </section>
  );
}
