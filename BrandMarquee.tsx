import { BRANDS } from "@/lib/site-data";

export function BrandMarquee({ tone = "light" }: { tone?: "light" | "dark" }) {
  const row = [...BRANDS, ...BRANDS];
  return (
    <div className="marquee-mask relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee-track gap-3 py-1">
        {row.map((brand, i) => (
          <span
            key={`${brand}-${i}`}
            className={
              tone === "dark"
                ? "shrink-0 rounded-md border border-primary-foreground/15 bg-primary-foreground/5 px-6 py-3.5 font-display text-sm font-semibold tracking-tight text-primary-foreground/85"
                : "shrink-0 rounded-md border border-border bg-card px-6 py-3.5 font-display text-sm font-semibold tracking-tight text-foreground shadow-[var(--shadow-card)]"
            }
          >
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}