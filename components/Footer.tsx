import Link from "next/link";
import { Mountain } from "lucide-react";
import { Container } from "@/components/ui/Container";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/favorites", label: "Favorites" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface py-8">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2 text-base font-bold">
            <Mountain className="h-5 w-5 text-primary" />
            <span>
              Travel<span className="text-primary">Go</span>
            </span>
          </Link>

          <nav className="flex flex-wrap justify-center gap-5 text-sm text-muted">
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="text-xs text-muted">© 2026 TravelGo</p>
        </div>
      </Container>
    </footer>
  );
}
