import { Suspense } from "react";
import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { DESTINATIONS, getAllCountries } from "@/lib/data";
import { DestinationsExplorer } from "@/components/DestinationsExplorer";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Explore Destinations",
  description:
    "Browse 12+ curated global destinations with search, country & price filters, and sorting.",
};

function ExplorerFallback() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-80 animate-pulse rounded-2xl border border-border bg-surface"
        />
      ))}
    </div>
  );
}

export default function DestinationsPage() {
  const countries = getAllCountries();

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="mb-10 text-center">
          <Badge variant="primary" className="mb-3">
            <Compass className="h-3.5 w-3.5" />
            {DESTINATIONS.length} Handpicked Trips
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Explore Destinations
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-muted sm:text-base">
            Discover amazing places around the world. Filter by country, price
            range, or rating to find your ideal getaway.
          </p>
        </div>

        <Suspense fallback={<ExplorerFallback />}>
          <DestinationsExplorer
            destinations={DESTINATIONS}
            countries={countries}
          />
        </Suspense>
      </Container>
    </section>
  );
}
