import { Star } from "lucide-react";

import { useLanguage } from "@/contexts/LanguageContext";
import { G2_RATING, G2_REVIEW_COUNT, G2_REVIEWS_URL } from "@/lib/config";
import { cn } from "@/lib/utils";

/**
 * Visible G2 rating with a link to the reviews. Plain markup only — no
 * aggregateRating schema (see the note on G2_RATING in config.ts).
 */
export function G2RatingBadge({ compact = false, className }: { compact?: boolean; className?: string }) {
  const { language } = useLanguage();
  const rating = G2_RATING.toLocaleString(language === "de" ? "de-DE" : "en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const reviews =
    language === "de"
      ? `${G2_REVIEW_COUNT} ${G2_REVIEW_COUNT === 1 ? "Bewertung" : "Bewertungen"}`
      : `${G2_REVIEW_COUNT} ${G2_REVIEW_COUNT === 1 ? "review" : "reviews"}`;
  const label =
    language === "de"
      ? `Bewertet mit ${rating} von 5 auf G2 (${reviews}) – Bewertungen auf G2 lesen`
      : `Rated ${rating} out of 5 on G2 (${reviews}) – read the reviews on G2`;
  const filled = Math.round(G2_RATING);

  return (
    <a
      href={G2_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground",
        compact ? "flex-col gap-1.5 text-xs" : "text-[0.85rem]",
        className,
      )}
    >
      <span className={cn("inline-flex items-center gap-0.5", compact && "h-10")} aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={compact ? "h-3.5 w-3.5" : "h-4 w-4"}
            style={{ color: "hsl(var(--noreja-tertiary))" }}
            fill={i < filled ? "currentColor" : "none"}
          />
        ))}
      </span>
      <span className="whitespace-nowrap">
        <strong className="font-semibold text-foreground">{rating}/5</strong>{" "}
        {language === "de" ? "auf G2" : "on G2"}
        {!compact && <> · {reviews}</>}
      </span>
    </a>
  );
}
