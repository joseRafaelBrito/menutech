import { Star, StarHalf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import type { Dish } from "@shared/schema";

interface DishCardProps {
  dish: Dish;
}

export default function DishCard({ dish }: DishCardProps) {
  const { addToCart, isAdding } = useCart();

  const renderStars = (rating: string) => {
    const numRating = parseFloat(rating);
    const fullStars = Math.floor(numRating);
    const hasHalfStar = numRating % 1 !== 0;
    
    return (
      <div className="flex text-yellow-400 text-sm">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={i} size={14} fill="currentColor" />
        ))}
        {hasHalfStar && <StarHalf size={14} fill="currentColor" />}
        {Array.from({ length: 5 - fullStars - (hasHalfStar ? 1 : 0) }).map((_, i) => (
          <Star key={i + fullStars} size={14} />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden hover-scale cursor-pointer">
      <img
        src={dish.image}
        alt={dish.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h4 className="text-white font-medium mb-2">{dish.name}</h4>
        <div className="flex items-center mb-2">
          {renderStars(dish.rating)}
          <span className="text-gray-400 text-sm ml-2">
            {dish.rating} ({dish.reviewCount})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-cyan-400 font-semibold">${dish.price}</span>
          <Button
            className="bg-blue-500 hover:bg-blue-600 text-white"
            onClick={() => addToCart({ dishId: dish.id, quantity: 1 })}
            disabled={isAdding}
          >
            Order
          </Button>
        </div>
      </div>
    </div>
  );
}
