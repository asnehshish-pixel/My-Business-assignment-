import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { useT } from "@/lib/i18n";
import { CATEGORIES, COMPANY, NAV } from "@/lib/site-data";

const logoMark = "https://hharshtraders.lovable.app/assets/logo-mark-BMbTHhyJ.png";

export function Footer() {
  const t = useT();
  return (
    <footer className="surface-authority grain-overlay relative mt-24 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="aurora-orb -left-40 -top-40 h-[24rem] w-[24rem]" />
        <span className="aurora-orb aurora-orb-2 -bottom-40 right-[-8rem] h-[22rem] w-[22rem]" />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-[2px]" style={{ backgroundImage: "var(--gradient-electric)" }} />
      <div className="container-ht relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logoMark}
              alt="Harsh Traders logo"
              width={44}
              height={44}
              loading="lazy"
              className="float-slow h-11 w-11 rounded-md bg-primary-foreground/95 p-1"
            />
            <span className="font-display text-lg font-bold">{COMPANY.name}</span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            {t(COMPANY.tagline)} {t("A three-generation trading house supplying cosmetics, personal care and FMCG to retailers and sub-distributors across Madhya Pradesh.")}
          </p>
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-primary-foreground/45">
            {t("Legacy of")} {COMPANY.legacy}
          </p>
        </div>

        <div>
          <h3 className="eyebrow text-primary-foreground/60">{t("Navigate")}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="link-underline text-primary-foreground/75 transition-colors hover:text-primary-foreground"
                >
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-primary-foreground/60">{t("Categories")}</h3>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/75">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <li key={cat.slug}>{t(cat.title)}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-primary-foreground/60">{t("Reach the desk")}</h3>
          <ul className="mt-5 space-y-4 text-sm text-primary-foreground/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-foreground/50" />
              <span>{COMPANY.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-foreground/50" />
              <a href={`tel:${COMPANY.phone}`} className="hover:text-primary-foreground">
                {COMPANY.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-foreground/50" />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-primary-foreground">
                {COMPANY.email}
              </a>
            </li>
            <li className="text-primary-foreground/60">{COMPANY.hours}</li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-primary-foreground/12">
        <div className="container-ht flex flex-col gap-2 py-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}, {COMPANY.city}. {t("All rights reserved.")}
          </p>
          <p>{t("Sole proprietorship · Continuing the trade of")} {COMPANY.legacy}</p>
        </div>
      </div>
    </footer>
  );
}
