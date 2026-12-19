"use client";

import { useState } from "react";
import Link from "next/link";
import ResultsHeader from "@/components/ResultsHeader";
import SortDropdown from "@/components/SortDropdown";
import MapPlaceholder from "@/components/MapPlaceholder";
import ListingsGrid from "@/components/ListingsGrid";
import { mockListings } from "@/data/listings";

const Catalog = () => {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const sortedListings = [...mockListings].sort((a, b) =>
    sortOrder === "asc"
      ? a.pricePerNight - b.pricePerNight
      : b.pricePerNight - a.pricePerNight
  );

  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-gray-200 px-6 py-5">
        <Link href="/" className="text-xl font-bold text-gray-900">
          airbnb
        </Link>
      </header>

      <div className="flex flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
        <ResultsHeader count={sortedListings.length} />
        <SortDropdown value={sortOrder} onChange={setSortOrder} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr]">
        <section className="min-w-0">
          <ListingsGrid listings={sortedListings} isLoading={false} />
        </section>

        <aside className="px-6 pb-6 md:pt-6">
          <MapPlaceholder />
        </aside>
      </div>
    </main>
  );
};

export default Catalog;
