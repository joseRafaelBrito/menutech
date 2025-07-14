import { useQuery } from "@tanstack/react-query";
import { Pizza, Beef, Coffee, Cake, Zap, Sandwich, CupSoda } from "lucide-react";
import type { Category } from "@shared/schema";

const categoryIcons = {
  "Pizza": Pizza,
  "Chicken": Beef,
  "Beverage": Coffee,
  "Bakery": Sandwich,
  "Cake": Cake,
  "Burger": Sandwich,
  "Coffee": CupSoda,
};

export default function CategorySection() {
  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["/api/categories"],
  });

  if (isLoading) {
    return (
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-white mb-4">Category</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="bg-gray-800 rounded-lg p-4 animate-pulse">
              <div className="w-12 h-12 bg-gray-700 rounded-full mx-auto mb-2"></div>
              <div className="h-4 bg-gray-700 rounded mx-auto"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Category</h3>
        <a href="#" className="text-cyan-400 hover:text-cyan-300 text-sm">
          View all →
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
        {categories.map((category: Category) => {
          const IconComponent = categoryIcons[category.name as keyof typeof categoryIcons] || Zap;
          return (
            <div
              key={category.id}
              className="bg-gray-800 rounded-lg p-4 text-center hover:bg-gray-700 transition-colors cursor-pointer"
            >
              <div className={`w-12 h-12 ${category.color} rounded-full mx-auto mb-2 flex items-center justify-center`}>
                <IconComponent className="text-white" size={20} />
              </div>
              <span className="text-sm text-gray-300">{category.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
