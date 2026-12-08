import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="surface-authority grain-overlay relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="aurora-orb -right-40 -top-48 h-[30rem] w-[30rem]" />
        <span className="aurora-orb aurora-orb-2 -bottom-56 left-[-10rem] h-[26rem] w-[26rem]" />
      </div>
      <div className="container-ht relative py-20 lg:py-28">
        <p className="eyebrow inline-flex items-center gap-2 text-primary-foreground/65">
          <span aria-hidden className="rule-accent w-8" />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/75 lg:text-lg">
          {lead}
        </p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}