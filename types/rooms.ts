import type { Listing } from "./listings";

export interface Amenity {
  icon: string;
  label: string;
}

export interface Room extends Listing {
  photos: string[];
  location: string;
  reviewCount: number;
  hostName: string;
  yearsHosting: number;
  amenities: Amenity[];
  maxGuests: number;
}
