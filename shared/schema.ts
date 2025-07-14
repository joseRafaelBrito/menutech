import { pgTable, text, serial, integer, boolean, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  icon: text("icon").notNull(),
  color: text("color").notNull(),
});

export const dishes = pgTable("dishes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  image: text("image").notNull(),
  rating: decimal("rating", { precision: 2, scale: 1 }).notNull(),
  reviewCount: integer("review_count").notNull(),
  categoryId: integer("category_id").references(() => categories.id),
  isPopular: boolean("is_popular").default(false),
});

export const cartItems = pgTable("cart_items", {
  id: serial("id").primaryKey(),
  dishId: integer("dish_id").references(() => dishes.id).notNull(),
  quantity: integer("quantity").notNull(),
  userId: text("user_id").notNull(),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  balance: decimal("balance", { precision: 10, scale: 2 }).default("0.00"),
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
});

export const insertDishSchema = createInsertSchema(dishes).omit({
  id: true,
});

export const insertCartItemSchema = createInsertSchema(cartItems).omit({
  id: true,
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export type Category = typeof categories.$inferSelect;
export type Dish = typeof dishes.$inferSelect;
export type CartItem = typeof cartItems.$inferSelect;
export type User = typeof users.$inferSelect;

export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type InsertDish = z.infer<typeof insertDishSchema>;
export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
