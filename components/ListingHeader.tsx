interface ListingHeaderProps {
  title: string;
  rating: number;
  reviewCount: number;
  location: string;
}

const ListingHeader = ({
  title,
  rating,
  reviewCount,
  location,
}: ListingHeaderProps) => {
  return (
    <section className="border-b border-gray-200 py-6 text-center md:text-left">
      <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
        {title}
      </h1>

      <p className="mt-2 text-gray-600">{location}</p>

      <div className="mt-3 flex items-center justify-center gap-2 text-sm text-gray-900 md:justify-start">
        <span>★ {rating.toFixed(1)}</span>
        <span>·</span>
        <span>{reviewCount} reviews</span>
      </div>
    </section>
  );
};

export default ListingHeader;
