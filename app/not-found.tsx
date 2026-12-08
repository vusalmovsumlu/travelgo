import Link from "next/link";
import { Compass, Home, MapPinOff } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex flex-1 items-center justify-center py-20">
        <Container className="text-center">
          <div className="mx-auto max-w-lg rounded-3xl border border-border bg-surface p-10 shadow-xs sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <MapPinOff className="h-8 w-8" />
            </div>

            <div className="mt-5">
              <Badge variant="secondary">Error 404</Badge>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Off the Travel Map
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              The destination or page you&apos;re looking for doesn&apos;t exist
              or may have moved. Let&apos;s get you back on track!
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/">
                <Button variant="primary" size="md">
                  <Home className="h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
              <Link href="/destinations">
                <Button variant="outline" size="md">
                  <Compass className="h-4 w-4" />
                  Explore Destinations
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
