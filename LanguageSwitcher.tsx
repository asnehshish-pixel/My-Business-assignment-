import { Check, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { LANGUAGES, useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change language"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-md border border-border bg-card/70 px-2.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent",
          open && "border-accent text-accent",
        )}
      >
        <Globe className="h-3.5 w-3.5" />
        <span className={cn(lang === "en" ? "text-foreground" : "text-muted-foreground")}>EN</span>
        <span className="text-muted-foreground/50">|</span>
        <span className={cn(lang === "hi" ? "text-foreground" : "text-muted-foreground")}>हिंदी</span>
      </button>

      {open && (
        <div
          role="menu"
          className="lang-pop absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-md border border-border bg-card p-1 shadow-lg"
        >
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              role="menuitemradio"
              aria-checked={lang === l.code}
              type="button"
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
              className={cn(
                "flex w-full items-center gap-2 rounded-sm px-2.5 py-2 text-left text-sm transition-colors",
                lang === l.code
                  ? "bg-secondary font-semibold text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
              )}
            >
              <span aria-hidden>{l.flag}</span>
              <span className="flex-1">{l.native}</span>
              {lang === l.code && <Check className="h-3.5 w-3.5 text-accent" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
