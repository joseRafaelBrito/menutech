import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCartItemSchema, insertCategorySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.post("/api/categories", async (req, res) => {
    try {
      const validatedData = insertCategorySchema.parse(req.body);
      const category = await storage.createCategory(validatedData);
      res.json(category);
    } catch (error) {
      res.status(400).json({ message: "Invalid category data" });
    }
  });

  // Dishes
  app.get("/api/dishes", async (req, res) => {
    try {
      const dishes = await storage.getDishes();
      res.json(dishes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dishes" });
    }
  });

  app.get("/api/dishes/popular", async (req, res) => {
    try {
      const dishes = await storage.getPopularDishes();
      res.json(dishes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch popular dishes" });
    }
  });

  app.get("/api/dishes/category/:categoryId", async (req, res) => {
    try {
      const categoryId = parseInt(req.params.categoryId);
      const dishes = await storage.getDishesByCategory(categoryId);
      res.json(dishes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dishes by category" });
    }
  });

  app.get("/api/dishes/extended", async (req, res) => {
    try {
      const dishes = await storage.getDishesExtended();
      res.json(dishes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch extended dishes" });
    }
  });

  app.get("/api/dishes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const dish = await storage.getDishExtended(id);
      if (dish) {
        res.json(dish);
      } else {
        res.status(404).json({ message: "Dish not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dish" });
    }
  });

  // Cart
  app.get("/api/cart/:userId", async (req, res) => {
    try {
      const userId = req.params.userId;
      const cartItems = await storage.getCartItems(userId);
      res.json(cartItems);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cart items" });
    }
  });

  app.post("/api/cart", async (req, res) => {
    try {
      const validatedData = insertCartItemSchema.parse(req.body);
      const cartItem = await storage.addCartItem(validatedData);
      res.json(cartItem);
    } catch (error) {
      res.status(400).json({ message: "Invalid cart item data" });
    }
  });

  app.put("/api/cart/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { quantity } = req.body;
      const cartItem = await storage.updateCartItem(id, quantity);
      if (cartItem) {
        res.json(cartItem);
      } else {
        res.status(404).json({ message: "Cart item not found" });
      }
    } catch (error) {
      res.status(400).json({ message: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.removeCartItem(id);
      if (deleted) {
        res.json({ message: "Cart item removed" });
      } else {
        res.status(404).json({ message: "Cart item not found" });
      }
    } catch (error) {
      res.status(400).json({ message: "Failed to remove cart item" });
    }
  });

  app.delete("/api/cart/clear/:userId", async (req, res) => {
    try {
      const userId = req.params.userId;
      await storage.clearCart(userId);
      res.json({ message: "Cart cleared" });
    } catch (error) {
      res.status(400).json({ message: "Failed to clear cart" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
