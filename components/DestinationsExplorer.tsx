"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Destination } from "@/types/travel";
import { DestinationCard } from "@/components/DestinationCard";
import { SearchBar } from "@/components/SearchBar";
import { Button } from "@/components/ui/Button";

interface DestinationsExplorerProps {
  destinations: Destination[];
  countries: string[];
}

export function DestinationsExplorer({
  destinations,
  countries,
}: DestinationsExplorerProps) {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [country, setCountry] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("popular");

  const filtered = destinations.filter((item) => {
    const q = search.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(q) ||
      item.country.toLowerCase().includes(q);

    const matchesCountry = country === "all" || item.country === country;

    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "under-1000" && item.price < 1000) ||
      (priceRange === "1000-1400" && item.price >= 1000 && item.price <= 1400) ||
      (priceRange === "over-1400" && item.price > 1400);

    return matchesSearch && matchesCountry && matchesPrice;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return b.reviewCount - a.reviewCount;
  });

  function resetFilters() {
    setSearch("");
    setCountry("all");
    setPriceRange("all");
    setSortBy("popular");
  }

  return (
    <div>
      <div className="mb-6 grid grid-cols-1 gap-3 rounded-xl border border-border bg-surface p-4 md:grid-cols-2 lg:grid-cols-4">
        <SearchBar
          variant="inline"
          initialQuery={search}
          onSearch={(val) => setSearch(val)}
        />

        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground"
        >
          <option value="all">All Countries</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground"
        >
          <option value="all">All Prices</option>
          <option value="under-1000">Under $1000</option>
          <option value="1000-1400">$1000 - $1400</option>
          <option value="over-1400">Over $1400</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground"
        >
          <option value="popular">Sort: Popular</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      <div className="mb-5 flex items-center justify-between text-sm text-muted">
        <p>Showing {sorted.length} destinations</p>
        {(search || country !== "all" || priceRange !== "all") && (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer font-semibold text-primary hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {sorted.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-10 text-center">
          <p className="text-base font-semibold text-foreground">
            No destinations found.
          </p>
          <div className="mt-4">
            <Button variant="primary" size="sm" onClick={resetFilters}>
              Show All
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      )}
    </div>
  );
}
