import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DESTINATIONS,
  FEATURED_TOURS,
  HERO_IMAGE,
  TESTIMONIALS,
} from "@/lib/data";
import { DestinationCard } from "@/components/DestinationCard";
import { Rating } from "@/components/Rating";
import { SearchBar } from "@/components/SearchBar";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import heroStyles from "@/components/HeroSection.module.css";

export default function HomePage() {
  const popularDestinations = DESTINATIONS.slice(0, 4);

  return (
    <div>
      <section className={heroStyles.hero}>
        <Image
          src={HERO_IMAGE}
          alt="TravelGo Hero"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className={heroStyles.overlay} />

        <Container className={heroStyles.content}>
          <div className="max-w-2xl">
            <Badge variant="glass" className="mb-4">
              Explore the world
            </Badge>
            <h1 className="text-3xl font-bold text-white sm:text-5xl">
              Discover The World With{" "}
              <span className="text-teal-300">TravelGo</span>
            </h1>
            <p className="mt-3 text-base text-slate-200">
              Find great destinations, plan your next trip, and enjoy the
              journey.
            </p>
            <SearchBar variant="hero" />
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-foreground">
              Popular Destinations
            </h2>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface/50 py-12">
        <Container>
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-foreground">
              Featured Tours
            </h2>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_TOURS.map((tour) => (
              <Link
                key={tour.id}
                href={`/destinations/${tour.destinationId}`}
                className="overflow-hidden rounded-xl border border-border bg-surface transition-shadow hover:shadow-md"
              >
                <div className="relative h-44 w-full">
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between p-4">
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {tour.title}
                    </h3>
                    <p className="text-xs text-muted">
                      {tour.days} days · {tour.countries} countries
                    </p>
                  </div>
                  <p className="font-bold text-primary">${tour.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <h2 className="mb-6 text-2xl font-bold text-foreground">
            Customer Reviews
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <Rating value={item.rating} />
                </div>
                <p className="mt-1 text-xs text-muted">{item.role}</p>
                <p className="mt-3 text-sm text-muted">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
