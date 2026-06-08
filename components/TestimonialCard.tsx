import { Star, Quote } from "lucide-react";
import { type Testimonial } from "@/lib/data";

interface TestimonialCardProps {
  testimonial: Testimonial;
  /** Render a larger, more prominent layout for hero/feature placement */
  featured?: boolean;
}

function StarRating({
  rating,
  size = "sm",
}: {
  rating: number;
  size?: "sm" | "md";
}) {
  const cls = size === "md" ? "w-5 h-5" : "w-3.5 h-3.5";
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${cls} transition-colors duration-200 ${
            i < rating
              ? "text-brand-steel fill-brand-steel"
              : "text-brand-border"
          }`}
        />
      ))}
    </div>
  );
}

export default function TestimonialCard({
  testimonial: t,
  featured = false,
}: TestimonialCardProps) {
  if (featured) {
    return (
      <article className="card-base p-8 md:p-10 flex flex-col gap-6 relative overflow-hidden">
        {/* Large background quote mark */}
        <div className="absolute top-4 right-6 text-brand-steel/6 pointer-events-none select-none">
          <Quote className="w-24 h-24" strokeWidth={1} />
        </div>

        <div className="flex items-start justify-between gap-4 relative z-10">
          <StarRating rating={t.rating} size="md" />
          <span className="chip text-[10px] shrink-0">{t.product}</span>
        </div>

        <blockquote className="text-base md:text-lg text-brand-white/85 leading-relaxed font-light relative z-10">
          &quot;{t.quote}&quot;
        </blockquote>

        <div className="flex items-center gap-4 pt-4 border-t border-brand-border relative z-10">
          {/* Avatar placeholder */}
          <div className="w-10 h-10 rounded-full bg-brand-steel/20 border border-brand-steel/30 flex items-center justify-center shrink-0">
            <span className="text-sm font-bold text-brand-steel">
              {t.author.charAt(0)}
            </span>
          </div>
          <div>
            <div className="font-semibold text-sm text-brand-white">
              {t.author}
            </div>
            <div className="text-xs text-brand-muted mt-0.5">
              {t.business}
              {t.location ? ` · ${t.location}` : ""}
            </div>
          </div>
        </div>
      </article>
    );
  }

  // ── Default (compact) card ───────────────────────────────────────
  return (
    <article className="card-base p-6 flex flex-col gap-4 relative overflow-hidden group hover:border-brand-steel/20 transition-all duration-300">
      {/* Subtle quote decoration */}
      <div className="absolute top-3 right-4 text-brand-steel/5 pointer-events-none select-none group-hover:text-brand-steel/10 transition-colors duration-300">
        <Quote className="w-14 h-14" strokeWidth={1} />
      </div>

      <StarRating rating={t.rating} />

      <blockquote className="text-sm text-brand-white/80 leading-relaxed flex-1 relative z-10">
        &quot;{t.quote}&quot;
      </blockquote>

      <div className="pt-4 border-t border-brand-border flex items-center gap-3">
        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-brand-steel/15 border border-brand-steel/25 flex items-center justify-center shrink-0">
          <span className="text-xs font-bold text-brand-steel">
            {t.author.charAt(0)}
          </span>
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-sm text-brand-white truncate">
            {t.author}
          </div>
          <div className="text-xs text-brand-muted mt-0.5 truncate">
            {t.business}
            {t.location ? ` · ${t.location}` : ""}
          </div>
        </div>
      </div>

      {t.product && <div className="chip text-[10px] w-fit">{t.product}</div>}
    </article>
  );
}
