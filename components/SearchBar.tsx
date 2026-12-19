const SearchBar = ({
  value,
  onChange,
  placeholder = "Search destinations...",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) => {
  return (
    <div className="px-6 py-3">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-full border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-300 text-gray-900 placeholder-gray-500"
      />
    </div>
  );
};

export default SearchBar;
