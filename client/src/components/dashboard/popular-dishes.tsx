import { useQuery } from "@tanstack/react-query";
import { Star, StarHalf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import type { Dish } from "@shared/schema";

interface PopularDishesProps {
  onNavigateToMenus?: () => void;
}

export default function PopularDishes({
  onNavigateToMenus,
}: PopularDishesProps) {
  const { data: dishes = [], isLoading } = useQuery({
    queryKey: ["/api/dishes/popular"],
  });

  const { addToCart, isAdding } = useCart();

  const handleViewAllClick = () => {
    if (onNavigateToMenus) {
      onNavigateToMenus();
    }
  };

  const renderStars = (rating: string) => {
    const numRating = parseFloat(rating);
    const fullStars = Math.floor(numRating);
    const hasHalfStar = numRating % 1 !== 0;

    return (
      <div className="flex text-yellow-400 text-xs">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={i} size={12} fill="currentColor" />
        ))}
        {hasHalfStar && <StarHalf size={12} fill="currentColor" />}
        {Array.from({ length: 5 - fullStars - (hasHalfStar ? 1 : 0) }).map(
          (_, i) => (
            <Star key={i + fullStars} size={12} />
          )
        )}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-white mb-4">
          Popular Dishes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="bg-gray-800 rounded-xl p-4 flex items-center space-x-4 animate-pulse"
            >
              <div className="w-16 h-16 bg-gray-700 rounded-lg"></div>
              <div className="flex-1">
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

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Popular Dishes</h3>
        <button
          onClick={handleViewAllClick}
          className="text-cyan-400 hover:text-cyan-300 text-sm cursor-pointer transition-colors"
        >
          View all →
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dishes.map((dish: Dish) => (
          <div
            key={dish.id}
            className="bg-gray-800 rounded-xl p-4 flex items-center space-x-4"
          >
            <img
              src={dish.image}
              alt={dish.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h4 className="text-white font-medium">{dish.name}</h4>
              <div className="flex items-center mb-1">
                {renderStars(dish.rating)}
                <span className="text-gray-400 text-xs ml-2">
                  {dish.rating}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-cyan-400 font-semibold">
                  ${dish.price}
                </span>
                <Button
                  size="sm"
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                  onClick={() => addToCart({ dishId: dish.id, quantity: 1 })}
                  disabled={isAdding}
                >
                  Order
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
