import Link from "next/link";
import SearchBar from "./SearchBar";

const Navbar = ({
  searchValue,
  onSearchChange,
}: {
  searchValue: string;
  onSearchChange: (value: string) => void;
}) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <div className="flex items-center justify-between px-6 py-3 h-16">
        <div className="text-xl font-bold text-gray-900">airbnb</div>
        <div className="flex items-center gap-4">
          <Link href="/catalog" className="text-gray-900 hover:text-gray-600">
            🔍
          </Link>
          <div className="text-gray-900">👤</div>
        </div>
      </div>
      <SearchBar value={searchValue} onChange={onSearchChange} />
    </nav>
  );
};

export default Navbar;
