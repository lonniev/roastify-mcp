// The pages with a tour: the four working pages, Profile, and the two a
// stranger meets first — the welcome hero and the sign-in gate.

export type { Tour, TourStep } from "@tollbooth-dpyc/web";

export const TOUR_PAGES = [
  "welcome", "signin", "catalog", "designs", "bench", "wallet", "account",
] as const;
export type TourPage = (typeof TOUR_PAGES)[number];
