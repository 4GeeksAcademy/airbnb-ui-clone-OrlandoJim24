import { Category } from "@/types";

const CategoryFilter = ({
  categories,
  activeCategory,
  onCategoryChange,
}: {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}) => {
  return (
    <div className="px-6 py-3 overflow-x-auto">
      <div className="flex gap-2 min-w-min">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`flex items-center gap-1 px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
              activeCategory === category.id
                ? "bg-gray-900 text-white"
                : "bg-white border border-gray-200 text-gray-900 hover:border-gray-300"
            }`}
          >
            <span className="text-lg">{category.icon}</span>
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
