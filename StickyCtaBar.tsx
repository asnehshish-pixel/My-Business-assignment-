import { MessageCircle, Phone } from "lucide-react";

import { useT } from "@/lib/i18n";
import { COMPANY, waLink } from "@/lib/site-data";

export function StickyCtaBar() {
  const t = useT();
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border/50 bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_24px_rgba(0,0,0,0.15)] backdrop-blur">
      <div aria-hidden className="h-[2px] w-full" style={{ backgroundImage: "var(--gradient-electric)" }} />
      <div className="container-ht flex items-center gap-3 py-3">
        <a
          href={`tel:${COMPANY.phone}`}
          className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          aria-label={`${t("Call")} ${COMPANY.phoneDisplay}`}
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span className="truncate">{t("Call")} {COMPANY.phoneDisplay}</span>
        </a>
        <a
          href={waLink("Hello Harsh Traders, I saw your website and want to enquire about products and rates.")}
          target="_blank"
          rel="noreferrer"
          className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-md pulse-ring bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          aria-label={t("Chat on WhatsApp")}
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span className="truncate">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
