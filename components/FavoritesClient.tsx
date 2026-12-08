"use client";

import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { DESTINATIONS } from "@/lib/data";
import { useFavorites } from "@/context/FavoritesContext";
import { DestinationCard } from "@/components/DestinationCard";
import { Button } from "@/components/ui/Button";

export function FavoritesClient() {
  const { favorites, clearFavorites } = useFavorites();

  const savedDestinations = DESTINATIONS.filter((item) =>
    favorites.includes(item.id)
  );

  if (savedDestinations.length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-10 text-center">
        <Heart className="mx-auto h-10 w-10 text-primary" />
        <h2 className="mt-3 text-lg font-bold text-foreground">
          No favorites yet
        </h2>
        <p className="mt-1 text-sm text-muted">
          Click the heart icon on any destination to save it here.
        </p>
        <div className="mt-5">
          <Link href="/destinations">
            <Button variant="primary" size="md">
              Explore Destinations
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted">
          Saved destinations: <strong>{savedDestinations.length}</strong>
        </p>
        <Button variant="danger" size="sm" onClick={clearFavorites}>
          <Trash2 className="h-3.5 w-3.5" />
          Clear All
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {savedDestinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </div>
  );
}
