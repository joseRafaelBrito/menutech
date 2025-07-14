import { users, categories, dishes, cartItems, type User, type InsertUser, type Category, type InsertCategory, type Dish, type InsertDish, type CartItem, type InsertCartItem } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  getDishes(): Promise<Dish[]>;
  getDishesByCategory(categoryId: number): Promise<Dish[]>;
  getPopularDishes(): Promise<Dish[]>;
  getDish(id: number): Promise<Dish | undefined>;
  createDish(dish: InsertDish): Promise<Dish>;
  
  getCartItems(userId: string): Promise<CartItem[]>;
  addCartItem(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: number, quantity: number): Promise<CartItem | undefined>;
  removeCartItem(id: number): Promise<boolean>;
  clearCart(userId: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private categories: Map<number, Category>;
  private dishes: Map<number, Dish>;
  private cartItems: Map<number, CartItem>;
  private currentUserId: number;
  private currentCategoryId: number;
  private currentDishId: number;
  private currentCartItemId: number;

  constructor() {
    this.users = new Map();
    this.categories = new Map();
    this.dishes = new Map();
    this.cartItems = new Map();
    this.currentUserId = 1;
    this.currentCategoryId = 1;
    this.currentDishId = 1;
    this.currentCartItemId = 1;
    
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categoriesData: InsertCategory[] = [
      { name: "Pizza", icon: "fas fa-pizza-slice", color: "bg-orange-500" },
      { name: "Chicken", icon: "fas fa-drumstick-bite", color: "bg-yellow-500" },
      { name: "Beverage", icon: "fas fa-glass-martini", color: "bg-blue-500" },
      { name: "Bakery", icon: "fas fa-bread-slice", color: "bg-amber-500" },
      { name: "Cake", icon: "fas fa-birthday-cake", color: "bg-pink-500" },
      { name: "Burger", icon: "fas fa-hamburger", color: "bg-red-500" },
      { name: "Coffee", icon: "fas fa-coffee", color: "bg-green-500" },
    ];

    categoriesData.forEach(category => {
      this.createCategory(category);
    });

    // Seed dishes
    const dishesData: InsertDish[] = [
      {
        name: "Margherita Pizza",
        description: "Delicious margherita pizza with fresh basil and mozzarella",
        price: "12.99",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.8",
        reviewCount: 142,
        categoryId: 1,
        isPopular: false
      },
      {
        name: "Grilled Chicken",
        description: "Grilled chicken breast with fresh herbs and vegetables",
        price: "18.50",
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.6",
        reviewCount: 89,
        categoryId: 2,
        isPopular: false
      },
      {
        name: "Spicy Pasta",
        description: "Spicy pasta with marinara sauce and fresh parmesan",
        price: "15.75",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.2",
        reviewCount: 67,
        categoryId: 1,
        isPopular: false
      },
      {
        name: "Beef Burger",
        description: "Gourmet beef burger with crispy bacon and cheese",
        price: "14.25",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.9",
        reviewCount: 203,
        categoryId: 6,
        isPopular: true
      },
      {
        name: "Sushi Rolls",
        description: "Fresh sushi rolls with salmon and avocado",
        price: "22.80",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.7",
        reviewCount: 156,
        categoryId: 1,
        isPopular: true
      },
      {
        name: "Cheesecake",
        description: "Creamy cheesecake with berry topping",
        price: "8.99",
        image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.8",
        reviewCount: 98,
        categoryId: 5,
        isPopular: true
      },
      {
        name: "Ramen Bowl",
        description: "Traditional ramen bowl with vegetables and egg",
        price: "16.50",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.5",
        reviewCount: 134,
        categoryId: 1,
        isPopular: true
      }
    ];

    dishesData.forEach(dish => {
      this.createDish(dish);
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = this.currentCategoryId++;
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }

  async getDishes(): Promise<Dish[]> {
    return Array.from(this.dishes.values());
  }

  async getDishesByCategory(categoryId: number): Promise<Dish[]> {
    return Array.from(this.dishes.values()).filter(dish => dish.categoryId === categoryId);
  }

  async getPopularDishes(): Promise<Dish[]> {
    return Array.from(this.dishes.values()).filter(dish => dish.isPopular);
  }

  async getDish(id: number): Promise<Dish | undefined> {
    return this.dishes.get(id);
  }

  async createDish(insertDish: InsertDish): Promise<Dish> {
    const id = this.currentDishId++;
    const dish: Dish = { ...insertDish, id };
    this.dishes.set(id, dish);
    return dish;
  }

  async getCartItems(userId: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values()).filter(item => item.userId === userId);
  }

  async addCartItem(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = Array.from(this.cartItems.values()).find(
      item => item.dishId === insertCartItem.dishId && item.userId === insertCartItem.userId
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += insertCartItem.quantity;
      this.cartItems.set(existingItem.id, existingItem);
      return existingItem;
    } else {
      // Add new item
      const id = this.currentCartItemId++;
      const cartItem: CartItem = { ...insertCartItem, id };
      this.cartItems.set(id, cartItem);
      return cartItem;
    }
  }

  async updateCartItem(id: number, quantity: number): Promise<CartItem | undefined> {
    const cartItem = this.cartItems.get(id);
    if (cartItem) {
      cartItem.quantity = quantity;
      this.cartItems.set(id, cartItem);
      return cartItem;
    }
    return undefined;
  }

  async removeCartItem(id: number): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(userId: string): Promise<void> {
    const userItems = Array.from(this.cartItems.entries()).filter(
      ([_, item]) => item.userId === userId
    );
    userItems.forEach(([id, _]) => this.cartItems.delete(id));
  }
}

export const storage = new MemStorage();
