import React from "react";

interface NewsFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  sortOptions: { label: string; value: string }[];
  selectedSort: string;
  onSelectSort: (sort: string) => void;
}

export const NewsFilter: React.FC<NewsFilterProps> = ({ 
  categories, 
  selectedCategory, 
  onSelectCategory,
  sortOptions,
  selectedSort,
  onSelectSort
}) => {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-4 py-2 rounded-full transition-all duration-300 ${
              selectedCategory === category
                ? "bg-[#1A5653] text-white font-medium shadow-md"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      
      <div className="ml-auto">
        <select
          value={selectedSort}
          onChange={(e) => onSelectSort(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-[#1A5653] focus:border-[#1A5653] transition-colors duration-300"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};