"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";

export interface FavoriteButtonProps {
  destinationId: string;
  size?: "sm" | "md";
  className?: string;
}

export function FavoriteButton({
  destinationId,
  size = "sm",
  className = "",
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(destinationId);

  const sizeClass =
    size === "sm" ? "h-9 w-9" : "h-11 w-11";

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(destinationId);
      }}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={active}
      className={`inline-flex items-center justify-center rounded-full border border-white/40 bg-white/90 text-slate-700 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white cursor-pointer dark:border-slate-700 dark:bg-slate-900/85 dark:text-slate-200 dark:hover:bg-slate-900 ${sizeClass} ${className}`}
    >
      <Heart
        className={`h-4 w-4 transition-all duration-200 ${
          active
            ? "scale-110 fill-rose-500 text-rose-500"
            : "fill-transparent text-current"
        }`}
      />
    </button>
  );
}
