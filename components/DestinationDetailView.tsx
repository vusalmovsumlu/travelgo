"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Building2, CheckCircle2, Clock, Plane } from "lucide-react";
import type { Destination, Review } from "@/types/travel";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Rating } from "@/components/Rating";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface DestinationDetailViewProps {
  destination: Destination;
}

export function DestinationDetailView({
  destination,
}: DestinationDetailViewProps) {
  const [tab, setTab] = useState<"overview" | "itinerary" | "reviews">("overview");
  const [showBooking, setShowBooking] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState(2);
  const [booked, setBooked] = useState(false);

  const storageKey = `travelgo-reviews-${destination.id}`;
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  useEffect(() => {
    async function loadReviews() {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        try {
          setUserReviews(JSON.parse(saved));
        } catch {
          setUserReviews([]);
        }
      }
    }
    loadReviews();
  }, [storageKey]);

  const allReviews = [...userReviews, ...destination.reviews];

  function handleBooking(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !date) return;
    setBooked(true);
  }

  function handleAddReview(e: FormEvent) {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;

    const newReview: Review = {
      id: String(Date.now()),
      author: reviewName.trim(),
      initials: reviewName.trim().slice(0, 2).toUpperCase(),
      date: "Just now",
      rating: reviewRating,
      comment: reviewText.trim(),
    };

    const updated = [newReview, ...userReviews];
    setUserReviews(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));

    setReviewName("");
    setReviewText("");
    setReviewRating(5);
  }

  return (
    <div className="space-y-8">
      <Link
        href="/destinations"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Destinations
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="relative h-72 w-full overflow-hidden rounded-xl border border-border sm:h-96">
          <Image
            src={destination.image}
            alt={`${destination.name}, ${destination.country}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                {destination.name}, {destination.country}
              </h1>
              <div className="mt-2">
                <Rating
                  value={destination.rating}
                  reviewCount={destination.reviewCount + userReviews.length}
                  size="md"
                />
              </div>
            </div>
            <FavoriteButton destinationId={destination.id} size="md" />
          </div>

          <p className="mt-5 text-3xl font-bold text-primary">
            ${destination.price}{" "}
            <span className="text-sm font-normal text-muted">/ person</span>
          </p>

          <ul className="mt-5 space-y-2.5 text-sm text-foreground">
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              {destination.durationDays} days trip
            </li>
            <li className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary" />
              Hotel ({destination.hotelStars}★)
            </li>
            <li className="flex items-center gap-2">
              <Plane className="h-4 w-4 text-primary" />
              {destination.flightIncluded ? "Flight included" : "Flight optional"}
            </li>
          </ul>

          <div className="mt-6">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => {
                setShowBooking(!showBooking);
                setBooked(false);
              }}
            >
              {showBooking ? "Close Booking Form" : "Book Now"}
            </Button>
          </div>
        </div>
      </div>

      {showBooking && (
        <div className="rounded-xl border border-primary/40 bg-surface p-6">
          <h2 className="mb-4 text-xl font-bold text-foreground">
            Book Your Trip to {destination.name}
          </h2>

          {booked ? (
            <div className="rounded-xl bg-primary/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
              <p className="mt-2 font-bold text-foreground">
                Reservation Confirmed!
              </p>
              <p className="mt-1 text-sm text-muted">
                Thank you {name}! Total for {travelers} traveler(s): $
                {destination.price * travelers}.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleBooking}
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
              <Input
                label="Travel Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Travelers
                </label>
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground"
                >
                  <option value={1}>1 Traveler</option>
                  <option value={2}>2 Travelers</option>
                  <option value={3}>3 Travelers</option>
                  <option value={4}>4 Travelers</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-2 md:col-span-2">
                <p className="text-lg font-bold text-foreground">
                  Total:{" "}
                  <span className="text-primary">
                    ${destination.price * travelers}
                  </span>
                </p>
                <Button type="submit" variant="primary" size="md">
                  Confirm Booking
                </Button>
              </div>
            </form>
          )}
        </div>
      )}

      <div className="flex gap-6 border-b border-border">
        <button
          type="button"
          onClick={() => setTab("overview")}
          className={`cursor-pointer border-b-2 pb-2.5 text-sm font-semibold ${
            tab === "overview"
              ? "border-primary text-primary"
              : "border-transparent text-muted"
          }`}
        >
          Overview
        </button>
        <button
          type="button"
          onClick={() => setTab("itinerary")}
          className={`cursor-pointer border-b-2 pb-2.5 text-sm font-semibold ${
            tab === "itinerary"
              ? "border-primary text-primary"
              : "border-transparent text-muted"
          }`}
        >
          Itinerary
        </button>
        <button
          type="button"
          onClick={() => setTab("reviews")}
          className={`cursor-pointer border-b-2 pb-2.5 text-sm font-semibold ${
            tab === "reviews"
              ? "border-primary text-primary"
              : "border-transparent text-muted"
          }`}
        >
          Reviews ({allReviews.length})
        </button>
      </div>

      {tab === "overview" && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground">About This Trip</h2>
          <p className="leading-relaxed text-muted">{destination.description}</p>
          <ul className="space-y-2 pt-2">
            {destination.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "itinerary" && (
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">Travel Program</h2>
          {destination.itinerary.map((step) => (
            <div
              key={step.day}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <p className="text-xs font-bold uppercase text-primary">
                Day {step.day}
              </p>
              <h3 className="mt-1 font-bold text-foreground">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "reviews" && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">Reviews</h2>
            {allReviews.map((review) => (
              <div
                key={review.id}
                className="rounded-xl border border-border bg-surface p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-bold text-foreground">{review.author}</p>
                  <span className="text-xs text-muted">{review.date}</span>
                </div>
                <div className="mt-1">
                  <Rating value={review.rating} />
                </div>
                <p className="mt-2 text-sm text-muted">{review.comment}</p>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddReview}
            className="h-fit space-y-4 rounded-xl border border-border bg-surface p-5"
          >
            <h3 className="text-lg font-bold text-foreground">Write a Review</h3>

            <div>
              <p className="mb-1 text-sm font-medium text-foreground">Rating</p>
              <Rating
                value={reviewRating}
                interactive
                onChange={setReviewRating}
                size="lg"
              />
            </div>

            <Input
              label="Your Name"
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
              placeholder="Enter your name"
              required
            />

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Comment
              </label>
              <textarea
                rows={4}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share your experience..."
                required
                className="w-full rounded-xl border border-border bg-surface p-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" size="md" fullWidth>
              Submit Review
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
