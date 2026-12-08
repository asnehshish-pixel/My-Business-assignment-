import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { useT } from "@/lib/i18n";
import { COMPANY, waLink } from "@/lib/site-data";

const ENQUIRY_TYPES = [
  "Distributor / sub-distributor",
  "Retail shop restocking",
  "Bulk / institutional order",
  "Store or warehouse visit",
] as const;

export function EnquiryForm({
  defaultType = ENQUIRY_TYPES[0],
  compact = false,
}: {
  defaultType?: string;
  compact?: boolean;
}) {
  const t = useT();
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState(defaultType);
  const [notes, setNotes] = useState("");
  const digits = phone.replace(/\D/g, "");
  const phoneValid = digits.length >= 10 && digits.length <= 13;
  const [touchedPhone, setTouchedPhone] = useState(false);

  const message = [
    `New enquiry for ${COMPANY.name}`,
    `Type: ${type}`,
    `Name: ${name || "-"}`,
    `Business: ${business || "-"}`,
    `Location: ${location || "-"}`,
    `Phone: ${phone || "-"}`,
    notes ? `Requirement: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const field =
    "w-full rounded-md border border-border bg-card px-3.5 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent focus:ring-2 focus:ring-accent/25";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!phoneValid) {
          setTouchedPhone(true);
          return;
        }
        window.open(waLink(message), "_blank", "noopener");
      }}
      className="space-y-4"
    >
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label className="mb-2 block text-xs font-semibold text-muted-foreground" htmlFor="ht-name">
            {t("Your name")}
          </label>
          <input
            id="ht-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Rahul Gupta"
            className={field}
          />
        </div>
        <div>
          <label className="mb-2 block text-xs font-semibold text-muted-foreground" htmlFor="ht-business">
            {t("Shop / firm name")}
          </label>
          <input
            id="ht-business"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="Gupta Cosmetics"
            className={field}
          />
        </div>
        <div>
          <label className="mb-2 block text-xs font-semibold text-muted-foreground" htmlFor="ht-location">
            {t("City / district")}
          </label>
          <input
            id="ht-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Katni"
            className={field}
          />
        </div>
        <div>
          <label className="mb-2 block text-xs font-semibold text-muted-foreground" htmlFor="ht-phone">
            {t("Mobile number")}
          </label>
          <input
            id="ht-phone"
            required
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={touchedPhone && !phoneValid}
            aria-describedby="ht-phone-error"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={() => setTouchedPhone(true)}
            placeholder="98XXXXXXXX"
            className={field}
          />
          {touchedPhone && !phoneValid && (
            <p id="ht-phone-error" className="mt-2 text-xs font-medium text-destructive">
              {t("Please enter a valid 10-digit mobile number.")}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs font-semibold text-muted-foreground" htmlFor="ht-type">
          {t("What do you need?")}
        </label>
        <select
          id="ht-type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className={field}
        >
          {ENQUIRY_TYPES.map((option) => (
            <option key={option} value={option}>
              {t(option)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-xs font-semibold text-muted-foreground" htmlFor="ht-notes">
          {t("Categories or brands you want")}
        </label>
        <textarea
          id="ht-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Blue Heaven colour range, Denver deos, monthly 2 lakh purchase"
          className={field}
        />
      </div>

      <button
        type="submit"
        className="surface-authority group inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold shadow-[var(--shadow-glow)] transition-transform duration-300 hover:-translate-y-0.5"
      >
        {t("Send enquiry on WhatsApp")}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
      <p className="text-center text-xs text-muted-foreground">
        {t("Opens WhatsApp with your details filled in. Replies within business hours,")} {COMPANY.hours}.
      </p>
    </form>
  );
}
