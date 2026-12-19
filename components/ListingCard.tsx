import Link from "next/link";
import { Listing } from "@/types";

const ListingCard = ({ id, title, pricePerNight, rating }: Listing) => {
  return (
    <Link href={`/rooms/${id}`}>
      <div className="cursor-pointer">
        <div className="rounded-lg overflow-hidden bg-gray-200 h-48 mb-3 flex items-center justify-center">
          <span className="text-gray-400 text-sm">Photo</span>
        </div>
        <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2">
          {title}
        </h3>
        <div className="flex items-center justify-between">
          <div className="text-sm">
            <span className="font-bold text-gray-900">${pricePerNight}</span>
            <span className="text-gray-600 text-xs ml-1">per night</span>
          </div>
          <div className="text-sm font-medium text-gray-900">
            <span>⭐ {rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ListingCard;
