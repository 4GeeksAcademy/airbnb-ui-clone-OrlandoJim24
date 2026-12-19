import type { Amenity } from "@/types/rooms";

interface AmenitiesListProps {
  amenities: Amenity[];
}

const AmenitiesList = ({ amenities }: AmenitiesListProps) => {
  return (
    <section className="border-b border-gray-200 py-6">
      <h2 className="mb-5 text-xl font-semibold text-gray-900">
        What this place offers
      </h2>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
        {amenities.map((amenity) => (
          <div key={amenity.label} className="flex items-center gap-3">
            <span className="text-xl" aria-hidden="true">
              {amenity.icon}
            </span>
            <span className="text-sm text-gray-700">
              {amenity.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AmenitiesList;
