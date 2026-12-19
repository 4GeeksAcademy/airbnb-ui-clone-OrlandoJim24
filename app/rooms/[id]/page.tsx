"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { Room } from "@/types/rooms";
import { mockRooms } from "@/data/rooms";
import PhotoGallery from "@/components/PhotoGallery";
import ListingHeader from "@/components/ListingHeader";
import HostInfo from "@/components/HostInfo";
import AmenitiesList from "@/components/AmenitiesList";
import BookingCard from "@/components/BookingCard";
import BackButton from "@/components/BackButton";

const RoomDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [result, setResult] = useState<{
    id: string;
    room: Room | undefined;
  } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setResult({
        id,
        room: mockRooms.find((item) => item.id === id),
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [id]);

  if (!result || result.id !== id) {
    return (
      <main className="p-6 text-center text-gray-600">
        Loading room details...
      </main>
    );
  }

  const room = result.room;

  if (!room) {
    return (
      <main className="p-6">
        <BackButton />
        <p className="text-gray-600">Room not found.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl bg-white px-6 pb-8">
      <BackButton />

      <PhotoGallery key={room.id} photos={room.photos} />

      <ListingHeader
        title={room.title}
        rating={room.rating}
        reviewCount={room.reviewCount}
        location={room.location}
      />

      <div className="grid grid-cols-1 gap-8 py-6 md:grid-cols-[3fr_2fr]">
        <div className="space-y-6">
          <HostInfo
            hostName={room.hostName}
            yearsHosting={room.yearsHosting}
          />
          <AmenitiesList amenities={room.amenities} />
        </div>

        <aside>
          <BookingCard
            key={room.id}
            pricePerNight={room.pricePerNight}
            maxGuests={room.maxGuests}
          />
        </aside>
      </div>
    </main>
  );
};

const RoomDetailPage = () => {
  return (
    <Suspense
      fallback={
        <main className="p-6 text-center text-gray-600">
          Loading room details...
        </main>
      }
    >
      <RoomDetail />
    </Suspense>
  );
};

export default RoomDetailPage;
