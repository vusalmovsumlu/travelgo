"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export interface RatingProps {
  value: number;
  reviewCount?: number;
  interactive?: boolean;
  onChange?: (rating: number) => void;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
}

const iconSizeMap = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export function Rating({
  value,
  reviewCount,
  interactive = false,
  onChange,
  size = "sm",
  showValue = true,
}: RatingProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const displayValue = hovered ?? value;

  return (
    <div className="inline-flex items-center gap-1.5">
      <div
        className="inline-flex items-center gap-0.5"
        role={interactive ? "radiogroup" : undefined}
        aria-label={interactive ? "Select star rating" : `Rated ${value} out of 5`}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.round(displayValue);
          if (interactive) {
            return (
              <button
                key={star}
                type="button"
                onClick={() => onChange?.(star)}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(null)}
                aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                className="cursor-pointer rounded p-0.5 transition-transform duration-150 hover:scale-110"
              >
                <Star
                  className={`${iconSizeMap[size]} transition-colors ${
                    filled
                      ? "fill-secondary text-secondary"
                      : "fill-transparent text-slate-300 dark:text-slate-600"
                  }`}
                />
              </button>
            );
          }

          return (
            <Star
              key={star}
              className={`${iconSizeMap[size]} ${
                filled
                  ? "fill-secondary text-secondary"
                  : "fill-transparent text-slate-300 dark:text-slate-600"
              }`}
            />
          );
        })}
      </div>

      {showValue && (
        <span className="text-xs font-semibold text-foreground">
          {value.toFixed(1)}
        </span>
      )}

      {typeof reviewCount === "number" && (
        <span className="text-xs text-muted">
          ({reviewCount >= 1000 ? `${(reviewCount / 1000).toFixed(1)}k` : reviewCount})
        </span>
      )}
    </div>
  );
}
