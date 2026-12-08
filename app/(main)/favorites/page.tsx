import type { Metadata } from "next";
import { Heart } from "lucide-react";
import { FavoritesClient } from "@/components/FavoritesClient";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "My Favorites",
  description: "Your saved TravelGo destinations in one place.",
};

export default function FavoritesPage() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="mb-10 text-center">
          <Badge variant="primary" className="mb-3">
            <Heart className="h-3.5 w-3.5" />
            Saved Wishlist
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            My Favorites
          </h1>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-muted sm:text-base">
            Your saved destinations in one place — stored right in your browser
            so you can plan anytime.
          </p>
        </div>

        <FavoritesClient />
      </Container>
    </section>
  );
}
