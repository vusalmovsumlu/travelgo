export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  initials: string;
  date: string;
  rating: number;
  comment: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: "Asia" | "Europe" | "Middle East" | "Caucasus";
  price: number;
  rating: number;
  reviewCount: number;
  durationDays: number;
  hotelStars: number;
  flightIncluded: boolean;
  image: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  popular?: boolean;
  reviews: Review[];
}

export interface FeaturedTour {
  id: string;
  title: string;
  days: number;
  countries: number;
  price: number;
  image: string;
  destinationId: string;
  tag: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
  comment: string;
}
