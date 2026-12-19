import type { Room } from "@/types/rooms";
import { mockListings } from "./listings";

export const mockRooms: Room[] = mockListings.map((listing, index) => ({
  ...listing,
  photos: ["Photo 1", "Photo 2", "Photo 3", "Photo 4"],
  location: index === 0 ? "Barcelona, Spain" : index === 1 ? "Costa Brava, Spain" : "Spain",
  reviewCount: 25 + index * 12,
  hostName: "Alex",
  yearsHosting: 2 + (index % 4),
  maxGuests: 4,
  amenities: [
    { icon: "📶", label: "Wi-Fi" },
    { icon: "🍳", label: "Kitchen" },
    { icon: "❄️", label: "Air conditioning" },
    { icon: "📺", label: "TV" },
    { icon: "🚗", label: "Free parking" },
    { icon: "🧺", label: "Washer" },
  ],
}));
