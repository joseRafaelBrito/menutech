import { useQuery } from "@tanstack/react-query";
import DishCard from "@/components/ui/dish-card";
import type { Dish } from "@shared/schema";

export default function OnlineOrdering() {
  const { data: dishes = [], isLoading } = useQuery({
    queryKey: ["/api/dishes"],
  });

  if (isLoading) {
    return (
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-white mb-4">Online ordering</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-gray-800 rounded-xl overflow-hidden animate-pulse">
              <div className="w-full h-48 bg-gray-700"></div>
              <div className="p-4">
                <div className="h-4 bg-gray-700 rounded mb-2"></div>
                <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-700 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const onlineOrderingDishes = dishes.filter((dish: Dish) => !dish.isPopular).slice(0, 6);

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Online ordering</h3>
        <a href="#" className="text-cyan-400 hover:text-cyan-300 text-sm">
          View all →
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {onlineOrderingDishes.map((dish: Dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  );
}
