"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Calendar, MapPin, Search, Users } from "lucide-react";

interface SearchBarProps {
  initialQuery?: string;
  onSearch?: (query: string) => void;
  variant?: "hero" | "inline";
}

export function SearchBar({
  initialQuery = "",
  onSearch,
  variant = "hero",
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState("2");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (onSearch) {
      onSearch(query);
      return;
    }

    const trimmed = query.trim();
    router.push(trimmed ? `/destinations?q=${encodeURIComponent(trimmed)}` : "/destinations");
  }

  if (variant === "inline") {
    return (
      <form onSubmit={handleSubmit} className="relative w-full">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onSearch?.(e.target.value);
          }}
          placeholder="Search destination..."
          className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
        />
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 grid w-full max-w-3xl grid-cols-1 gap-3 rounded-2xl bg-surface p-3 shadow-xl sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto]"
    >
      <div className="flex items-center gap-2 rounded-xl px-3 py-2">
        <MapPin className="h-4 w-4 shrink-0 text-primary" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Where to? (Bali, Paris...)"
          className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-2 border-t border-border px-3 py-2 sm:border-t-0 lg:border-l">
        <Calendar className="h-4 w-4 shrink-0 text-primary" />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full bg-transparent text-sm text-foreground focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-2 border-t border-border px-3 py-2 sm:border-t-0 lg:border-l">
        <Users className="h-4 w-4 shrink-0 text-primary" />
        <select
          value={travelers}
          onChange={(e) => setTravelers(e.target.value)}
          className="w-full bg-surface text-sm text-foreground focus:outline-none"
        >
          <option value="1">1 Traveler</option>
          <option value="2">2 Travelers</option>
          <option value="3">3 Travelers</option>
          <option value="4">4+ Travelers</option>
        </select>
      </div>

      <button
        type="submit"
        className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
      >
        <Search className="h-4 w-4" />
        Search
      </button>
    </form>
  );
}
