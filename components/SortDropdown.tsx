interface SortDropdownProps {
  value: "asc" | "desc";
  onChange: (value: "asc" | "desc") => void;
}

const SortDropdown = ({ value, onChange }: SortDropdownProps) => {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="price-sort" className="text-sm text-gray-700">
        Sort by:
      </label>
      <select
        id="price-sort"
        value={value}
        onChange={(e) => onChange(e.target.value === "asc" ? "asc" : "desc")}
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
      >
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
      </select>
    </div>
  );
};

export default SortDropdown;
