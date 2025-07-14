import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Search, Filter, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import type { Dish, Category } from "@shared/schema";

export default function Menus() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  
  const queryClient = useQueryClient();
  const { addToCart, isAdding } = useCart();

  const { data: dishes = [], isLoading: dishesLoading } = useQuery({
    queryKey: ["/api/dishes"],
  });

  const { data: categories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ["/api/categories"],
  });

  const filteredDishes = dishes.filter((dish: Dish) => {
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dish.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === null || dish.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryName = (categoryId: number | null) => {
    if (!categoryId) return "Uncategorized";
    const category = categories.find((cat: Category) => cat.id === categoryId);
    return category?.name || "Uncategorized";
  };

  const renderStars = (rating: string) => {
    const numRating = parseFloat(rating);
    const fullStars = Math.floor(numRating);
    const hasHalfStar = numRating % 1 !== 0;
    
    return (
      <div className="flex text-yellow-400 text-sm">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={i} size={14} fill="currentColor" />
        ))}
        {hasHalfStar && <Star size={14} fill="currentColor" className="opacity-50" />}
        {Array.from({ length: 5 - fullStars - (hasHalfStar ? 1 : 0) }).map((_, i) => (
          <Star key={i + fullStars} size={14} className="opacity-30" />
        ))}
      </div>
    );
  };

  if (dishesLoading || categoriesLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Menu Management</h1>
            <p className="text-gray-400">Manage dishes and menu items</p>
          </div>
        </div>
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Menu Management</h1>
          <p className="text-gray-400">Manage dishes and menu items</p>
        </div>
        <Button className="bg-blue-500 hover:bg-blue-600">
          <Plus className="mr-2" size={16} />
          Add Dish
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <span className="text-blue-400 text-xl font-bold">{dishes.length}</span>
              </div>
              <div>
                <p className="text-xl font-bold text-white">{dishes.length}</p>
                <p className="text-gray-400 text-sm">Total Dishes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <span className="text-green-400 text-xl font-bold">
                  {dishes.filter((dish: Dish) => dish.isPopular).length}
                </span>
              </div>
              <div>
                <p className="text-xl font-bold text-white">
                  {dishes.filter((dish: Dish) => dish.isPopular).length}
                </p>
                <p className="text-gray-400 text-sm">Popular Dishes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                <span className="text-cyan-400 text-xl font-bold">
                  ${dishes.reduce((avg, dish: Dish) => avg + parseFloat(dish.price), 0) / dishes.length || 0}
                </span>
              </div>
              <div>
                <p className="text-xl font-bold text-white">
                  ${(dishes.reduce((avg, dish: Dish) => avg + parseFloat(dish.price), 0) / dishes.length || 0).toFixed(2)}
                </p>
                <p className="text-gray-400 text-sm">Average Price</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-gray-400" size={16} />
          <Input
            placeholder="Search dishes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            onClick={() => setSelectedCategory(null)}
            className={selectedCategory === null ? "bg-blue-500 hover:bg-blue-600" : "border-gray-700 text-gray-300"}
          >
            All Categories
          </Button>
          {categories.map((category: Category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={selectedCategory === category.id ? "bg-blue-500 hover:bg-blue-600" : "border-gray-700 text-gray-300"}
            >
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDishes.map((dish: Dish) => (
          <Card key={dish.id} className="bg-gray-800 border-gray-700 overflow-hidden hover:bg-gray-750 transition-colors">
            <div className="relative">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-48 object-cover"
              />
              {dish.isPopular && (
                <Badge className="absolute top-2 right-2 bg-yellow-500 text-black">
                  Popular
                </Badge>
              )}
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-white">{dish.name}</h3>
                <span className="text-cyan-400 font-bold text-lg">${dish.price}</span>
              </div>
              
              <p className="text-gray-400 text-sm mb-3 line-clamp-2">{dish.description}</p>
              
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  {renderStars(dish.rating)}
                  <span className="text-gray-400 text-sm">
                    {dish.rating} ({dish.reviewCount})
                  </span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {getCategoryName(dish.categoryId)}
                </Badge>
              </div>
              
              <div className="flex space-x-2">
                <Button
                  className="bg-blue-500 hover:bg-blue-600 text-white flex-1"
                  onClick={() => addToCart({ dishId: dish.id, quantity: 1 })}
                  disabled={isAdding}
                >
                  Add to Cart
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                  <Edit size={16} />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-400">
                  <Trash2 size={16} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDishes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No dishes found matching your criteria.</p>
          <Button className="mt-4 bg-blue-500 hover:bg-blue-600">
            <Plus className="mr-2" size={16} />
            Add New Dish
          </Button>
        </div>
      )}
    </div>
  );
}