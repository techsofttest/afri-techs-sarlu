import React from "react";
import Image from "next/image";
import { Category } from "./data";

interface CategoriesGridProps {
  categoriesList: Category[];
  selectedCategory: string;
  setSelectedCategory: (id: string) => void;
}

export default function CategoriesGrid({
  categoriesList,
  selectedCategory,
  setSelectedCategory
}: CategoriesGridProps) {
  // If a specific category is selected, show only that category, otherwise show all categories.
  // Note: we exclude the "all" category from the actual grid list because it represents the global list
  const displayList = categoriesList.filter(c => c.id !== "all");

  const visibleCategories = selectedCategory === "all"
    ? displayList
    : displayList.filter(c => c.id === selectedCategory);

  return (
    <div className="mb-12">
      <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-100">
        <h2 className="text-[18px] font-bold text-[#0c2847] uppercase tracking-wider">
          {selectedCategory === "all" ? "Nos Catégories" : "Catégorie Sélectionnée"}
        </h2>
        <div>
          {selectedCategory !== "all" && (
            <button
              onClick={() => setSelectedCategory("all")}
              className="text-[13px] font-semibold text-brand hover:underline flex items-center gap-1 cursor-pointer"
            >
              ← Afficher toutes les catégories
            </button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {visibleCategories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => setSelectedCategory(selectedCategory === cat.id ? "all" : cat.id)}
            className="group flex flex-col items-center p-3 transition-all duration-300 cursor-pointer"
          >
            <div className="relative w-full aspect-square rounded-sm overflow-hidden mb-2 bg-gray-100">
              <Image
                src={cat.img}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <span className="text-[12px] font-bold text-center text-[#0c2847] group-hover:text-brand transition-colors duration-300 leading-tight">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
