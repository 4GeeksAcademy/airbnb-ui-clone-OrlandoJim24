"use client";

import { useState } from "react";

interface BookingCardProps {
  pricePerNight: number;
  maxGuests: number;
}

const BookingCard = ({
  pricePerNight,
  maxGuests,
}: BookingCardProps) => {
  const [guests, setGuests] = useState(1);

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <span className="text-2xl font-bold text-gray-900">
          ${pricePerNight}
        </span>
        <span className="text-gray-600"> / night</span>
      </div>

      <div className="mb-6 flex items-center justify-between gap-3">
        <span className="font-medium text-gray-900">Guests</span>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Decrease guests"
            disabled={guests <= 1}
            onClick={() => setGuests((count) => Math.max(1, count - 1))}
            className="h-9 w-9 rounded-full border border-gray-400 disabled:opacity-30"
          >
            −
          </button>

          <span className="font-medium">{guests}</span>

          <button
            type="button"
            aria-label="Increase guests"
            disabled={guests >= maxGuests}
            onClick={() => setGuests((count) => Math.min(maxGuests, count + 1))}
            className="h-9 w-9 rounded-full border border-gray-400 disabled:opacity-30"
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        className="w-full rounded-lg bg-[#FF385C] py-3 font-semibold text-white"
      >
        Reserve
      </button>
    </section>
  );
};

export default BookingCard;
