import { Listing } from "@/types";
import ListingCard from "./ListingCard";

const ListingsGrid = ({
  listings,
  isLoading,
}: {
  listings: Listing[];
  isLoading: boolean;
}) => {
  if (isLoading) {
    return (
      <div className="px-6 py-8">
        <div className="text-center text-gray-600">
          Loading accommodations...
        </div>
        <div className="mt-6 space-y-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="rounded-lg bg-gray-200 h-48 animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="px-6 py-8 text-center text-gray-600">
        No accommodations found
      </div>
    );
  }

  return (
    <div className="px-6 py-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {listings.map((listing) => (
        <ListingCard key={listing.id} {...listing} />
      ))}
    </div>
  );
};

export default ListingsGrid;
