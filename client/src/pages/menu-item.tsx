import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Star, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import { Link, useRoute } from "wouter";
import type { Dish, Category } from "@shared/schema";

// Extended dish data structure with PopMenu-style fields
interface MenuItemData extends Dish {
  slug: string;
  reviews: string[];
  allergyInfo: string;
}

// Function to fetch extended dishes from API
const fetchExtendedDishes = async (): Promise<MenuItemData[]> => {
  const response = await fetch("/api/dishes/extended");
  if (!response.ok) {
    throw new Error("Failed to fetch dishes");
  }
  return response.json();
};

// Function to fetch a single extended dish
const fetchDishExtended = async (id: number): Promise<MenuItemData> => {
  const response = await fetch(`/api/dishes/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch dish");
  }
  return response.json();
};

export default function MenuItem() {
  const [, params] = useRoute("/menu/:slug");
  const { addToCart, isAdding } = useCart();

  // Fetch all extended dishes for related items
  const { data: allDishes = [], isLoading: isLoadingDishes } = useQuery({
    queryKey: ["dishes-extended"],
    queryFn: fetchExtendedDishes,
  });

  // Find the current menu item by slug
  const menuItem = allDishes.find((item) => item.slug === params?.slug);

  // Fetch categories for display
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await fetch("/api/categories");
      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }
      return response.json();
    },
  });

  if (isLoadingDishes) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-xl">Loading menu item...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!menuItem) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <h1 className="text-3xl font-bold mb-4">Menu Item Not Found</h1>
            <p className="text-gray-400 mb-6">
              The menu item you're looking for doesn't exist.
            </p>
            <Link href="/menus">
              <Button className="bg-blue-500 hover:bg-blue-600">
                Back to Menu
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
          <Star key={i} size={16} fill="currentColor" />
        ))}
        {hasHalfStar && (
          <Star size={16} fill="currentColor" className="opacity-50" />
        )}
        {Array.from({ length: 5 - fullStars - (hasHalfStar ? 1 : 0) }).map(
          (_, i) => (
            <Star key={i + fullStars} size={16} className="opacity-30" />
          )
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-400 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Dashboard
            </Link>
            <span>/</span>
            <Link href="/menus" className="hover:text-white transition-colors">
              Menus
            </Link>
            <span>/</span>
            <span className="text-white">{menuItem.name}</span>
          </div>
          <Link href="/menus">
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              <ArrowLeft className="mr-2" size={16} />
              Back to Menu
            </Button>
          </Link>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Left Side - Image */}
          <div className="space-y-4">
            <div className="relative">
              <img
                src={menuItem.image}
                alt={menuItem.name}
                className="w-full h-96 lg:h-[500px] object-cover rounded-xl"
                onError={(e) => {
                  console.error(
                    `Failed to load main image for ${menuItem.name}:`,
                    menuItem.image
                  );
                  // Fallback to a placeholder or hide the image
                  e.currentTarget.style.display = "none";
                }}
              />
              {menuItem.isPopular && (
                <Badge className="absolute top-4 right-4 bg-yellow-500 text-black text-sm px-3 py-1">
                  Popular
                </Badge>
              )}
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-4xl font-bold text-white">
                  {menuItem.name}
                </h1>
                <span className="text-cyan-400 font-bold text-3xl">
                  ${menuItem.price}
                </span>
              </div>

              <div className="flex items-center space-x-4 mb-4">
                {renderStars(menuItem.rating)}
                <span className="text-gray-400">
                  {menuItem.rating} ({menuItem.reviewCount} reviews)
                </span>
                <Badge variant="secondary" className="text-sm">
                  {getCategoryName(menuItem.categoryId)}
                </Badge>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed">
                {menuItem.description}
              </p>
            </div>

            {/* Add to Cart Button */}
            <div className="pt-4">
              <Button
                className="w-full bg-blue-500 hover:bg-blue-600 text-white text-lg py-3"
                onClick={() => addToCart({ dishId: menuItem.id, quantity: 1 })}
                disabled={isAdding}
              >
                Add to Cart - ${menuItem.price}
              </Button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <Card className="bg-gray-800 border-gray-700 mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-white mb-6">
              Customer Reviews
            </h2>
            <div className="space-y-4">
              {menuItem.reviews.map((review, index) => (
                <div
                  key={index}
                  className="p-4 bg-gray-750 rounded-lg border border-gray-700"
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {String.fromCharCode(65 + (index % 26))}
                      </span>
                    </div>
                    <span className="text-gray-300 font-medium">
                      Customer {index + 1}
                    </span>
                  </div>
                  <p className="text-gray-200 italic">"{review}"</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Allergy Information */}
        <Card className="bg-red-900/20 border-red-700 mb-8">
          <CardContent className="p-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle
                className="text-red-400 mt-1 flex-shrink-0"
                size={20}
              />
              <div>
                <h3 className="text-xl font-bold text-red-400 mb-2">
                  Allergy Information
                </h3>
                <p className="text-red-300 text-lg">{menuItem.allergyInfo}</p>
                <p className="text-red-200 text-sm mt-2">
                  Please inform our staff if you have any food allergies or
                  dietary restrictions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Related Items */}
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                You Might Also Like
              </h2>
              <Link href="/menus">
                <Button
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  View All Menu Items
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(() => {
                // First try to get items from the same category
                let relatedItems = allDishes
                  .filter(
                    (item) =>
                      item.id !== menuItem.id &&
                      item.categoryId === menuItem.categoryId
                  )
                  .slice(0, 3);

                // If we don't have enough items from the same category, add items from other categories
                if (relatedItems.length < 3) {
                  const otherCategoryItems = allDishes
                    .filter(
                      (item) =>
                        item.id !== menuItem.id &&
                        item.categoryId !== menuItem.categoryId
                    )
                    .slice(0, 3 - relatedItems.length);

                  relatedItems = [...relatedItems, ...otherCategoryItems];
                }

                // If we still have no items, show a message
                if (relatedItems.length === 0) {
                  return (
                    <div className="col-span-full text-center py-8">
                      <p className="text-gray-400">
                        No related items available at the moment.
                      </p>
                    </div>
                  );
                }

                return relatedItems.map((relatedItem) => (
                  <Link key={relatedItem.id} href={`/menu/${relatedItem.slug}`}>
                    <div className="bg-gray-750 rounded-lg p-4 hover:bg-gray-700 transition-colors cursor-pointer group">
                      <img
                        src={relatedItem.image}
                        alt={relatedItem.name}
                        className="w-full h-32 object-cover rounded-lg mb-3 group-hover:scale-105 transition-transform"
                        onError={(e) => {
                          console.error(
                            `Failed to load image for ${relatedItem.name}:`,
                            relatedItem.image
                          );
                          // Fallback to a placeholder or hide the image
                          e.currentTarget.style.display = "none";
                        }}
                      />
                      <h3 className="text-white font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                        {relatedItem.name}
                      </h3>
                      <p className="text-gray-400 text-sm line-clamp-2 mb-2">
                        {relatedItem.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-cyan-400 font-bold">
                          ${relatedItem.price}
                        </span>
                        <span className="text-gray-400 text-xs">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </Link>
                ));
              })()}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
