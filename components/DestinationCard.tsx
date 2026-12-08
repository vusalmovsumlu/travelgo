"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import type { Destination } from "@/types/travel";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Rating } from "@/components/Rating";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import styles from "./DestinationCard.module.css";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className={`flex flex-col ${styles.card}`}>
      <div className={styles.imageBox}>
        <Link href={`/destinations/${destination.id}`} className="block h-full w-full">
          <Image
            src={destination.image}
            alt={`${destination.name}, ${destination.country}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={styles.image}
          />
        </Link>

        <div className="absolute left-3 bottom-3">
          <Badge variant="glass">
            <Clock className="h-3 w-3" />
            {destination.durationDays} days
          </Badge>
        </div>

        <div className="absolute right-3 top-3">
          <FavoriteButton destinationId={destination.id} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-foreground">
              {destination.name}, {destination.country}
            </h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {destination.region}
            </p>
          </div>
          <p className="text-base font-extrabold text-primary">
            ${destination.price}
          </p>
        </div>

        <p className="mt-2 line-clamp-2 text-xs text-muted">
          {destination.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <Rating value={destination.rating} reviewCount={destination.reviewCount} />

          <Link href={`/destinations/${destination.id}`}>
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
