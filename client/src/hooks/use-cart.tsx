import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { CartItem, Dish } from "@shared/schema";

const USER_ID = "user-1"; // Mock user ID

export function useCart() {
  const queryClient = useQueryClient();

  const { data: cartItems = [], isLoading } = useQuery({
    queryKey: ["/api/cart", USER_ID],
  });

  const { data: dishes = [] } = useQuery({
    queryKey: ["/api/dishes"],
  });

  const addToCartMutation = useMutation({
    mutationFn: async ({ dishId, quantity }: { dishId: number; quantity: number }) => {
      const response = await apiRequest("POST", "/api/cart", {
        dishId,
        quantity,
        userId: USER_ID,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", USER_ID] });
    },
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ id, quantity }: { id: number; quantity: number }) => {
      const response = await apiRequest("PUT", `/api/cart/${id}`, { quantity });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", USER_ID] });
    },
  });

  const removeFromCartMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest("DELETE", `/api/cart/${id}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", USER_ID] });
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("DELETE", `/api/cart/clear/${USER_ID}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", USER_ID] });
    },
  });

  const getCartWithDishes = () => {
    return cartItems.map((item: CartItem) => {
      const dish = dishes.find((d: Dish) => d.id === item.dishId);
      return {
        ...item,
        dish,
      };
    });
  };

  const getCartTotal = () => {
    return getCartWithDishes().reduce((total, item) => {
      if (item.dish) {
        return total + (parseFloat(item.dish.price) * item.quantity);
      }
      return total;
    }, 0);
  };

  const getCartItemCount = () => {
    return cartItems.reduce((count: number, item: CartItem) => count + item.quantity, 0);
  };

  return {
    cartItems,
    cartWithDishes: getCartWithDishes(),
    cartTotal: getCartTotal(),
    cartItemCount: getCartItemCount(),
    isLoading,
    addToCart: addToCartMutation.mutate,
    updateQuantity: updateQuantityMutation.mutate,
    removeFromCart: removeFromCartMutation.mutate,
    clearCart: clearCartMutation.mutate,
    isAdding: addToCartMutation.isPending,
    isUpdating: updateQuantityMutation.isPending,
    isRemoving: removeFromCartMutation.isPending,
  };
}
