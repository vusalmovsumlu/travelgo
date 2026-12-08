import type { Metadata } from "next";
import Link from "next/link";
import { Eye, ShieldCheck, Target } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About TravelGo",
  description: "Learn more about TravelGo and our travel services.",
};

const VALUES = [
  {
    icon: Target,
    title: "Our Mission",
    description: "Make travel planning simple, clear, and affordable for everyone.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "Help travelers explore new cultures and places with confidence.",
  },
  {
    icon: ShieldCheck,
    title: "Our Values",
    description: "Trust, honest pricing, and friendly support at every step.",
  },
];

export default function AboutPage() {
  return (
    <section className="py-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            About <span className="text-primary">TravelGo</span>
          </h1>
          <p className="mt-3 text-muted">
            We make travel simple, enjoyable, and unforgettable. Explore curated
            destinations and plan your next getaway with ease.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VALUES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-surface p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-foreground">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4 rounded-xl border border-border bg-surface p-6 text-center">
          <div>
            <p className="text-2xl font-bold text-primary sm:text-3xl">50K+</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">Happy Travelers</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary sm:text-3xl">500+</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">Destinations</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary sm:text-3xl">10+</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">Years Experience</p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href="/destinations">
            <Button variant="primary" size="md">
              Explore Destinations
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
