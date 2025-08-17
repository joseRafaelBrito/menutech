import {
  users,
  categories,
  dishes,
  cartItems,
  type User,
  type InsertUser,
  type Category,
  type InsertCategory,
  type Dish,
  type InsertDish,
  type CartItem,
  type InsertCartItem,
} from "@shared/schema";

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

  getDishesExtended(): Promise<any[]>;
  getDishExtended(id: number): Promise<any | undefined>;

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
      {
        name: "Chicken",
        icon: "fas fa-drumstick-bite",
        color: "bg-yellow-500",
      },
      { name: "Beverage", icon: "fas fa-glass-martini", color: "bg-blue-500" },
      { name: "Bakery", icon: "fas fa-bread-slice", color: "bg-amber-500" },
      { name: "Cake", icon: "fas fa-birthday-cake", color: "bg-pink-500" },
      { name: "Burger", icon: "fas fa-hamburger", color: "bg-red-500" },
      { name: "Coffee", icon: "fas fa-coffee", color: "bg-green-500" },
    ];

    categoriesData.forEach((category) => {
      this.createCategory(category);
    });

    // Seed dishes
    const dishesData: InsertDish[] = [
      {
        name: "Margherita Pizza",
        description:
          "Delicious margherita pizza with fresh basil and mozzarella",
        price: "12.99",
        image:
          "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.8",
        reviewCount: 142,
        categoryId: 1,
        isPopular: false,
      },
      {
        name: "Grilled Chicken",
        description: "Grilled chicken breast with fresh herbs and vegetables",
        price: "18.50",
        image:
          "https://images.unsplash.com/photo-1532550907401-a500c9a57435?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.6",
        reviewCount: 89,
        categoryId: 2,
        isPopular: false,
      },
      {
        name: "Spicy Pasta",
        description: "Spicy pasta with marinara sauce and fresh parmesan",
        price: "15.75",
        image:
          "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.2",
        reviewCount: 67,
        categoryId: 1,
        isPopular: false,
      },
      {
        name: "Beef Burger",
        description: "Gourmet beef burger with crispy bacon and cheese",
        price: "14.25",
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.9",
        reviewCount: 203,
        categoryId: 6,
        isPopular: true,
      },
      {
        name: "Sushi Rolls",
        description: "Fresh sushi rolls with salmon and avocado",
        price: "22.80",
        image:
          "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.7",
        reviewCount: 156,
        categoryId: 1,
        isPopular: true,
      },
      {
        name: "Cheesecake",
        description: "Creamy cheesecake with berry topping",
        price: "8.99",
        image:
          "https://images.unsplash.com/photo-1524351199678-941a58a3df50?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.8",
        reviewCount: 98,
        categoryId: 5,
        isPopular: true,
      },
      {
        name: "Ramen Bowl",
        description: "Traditional ramen bowl with vegetables and egg",
        price: "16.50",
        image:
          "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.5",
        reviewCount: 134,
        categoryId: 1,
        isPopular: true,
      },
      {
        name: "Caesar Salad",
        description:
          "Crisp romaine lettuce, parmesan cheese, croutons, and house-made Caesar dressing",
        price: "13.99",
        image:
          "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.6",
        reviewCount: 89,
        categoryId: 2,
        isPopular: false,
      },
      {
        name: "Pasta Carbonara",
        description:
          "Traditional Italian pasta with eggs, cheese, pancetta, and black pepper",
        price: "19.99",
        image:
          "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.5",
        reviewCount: 94,
        categoryId: 1,
        isPopular: false,
      },
      {
        name: "Chicken Wings",
        description: "Crispy chicken wings with your choice of sauce",
        price: "16.99",
        image:
          "https://images.unsplash.com/photo-1532550907401-a500c9a57435?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        rating: "4.7",
        reviewCount: 112,
        categoryId: 2,
        isPopular: true,
      },
    ];

    dishesData.forEach((dish) => {
      this.createDish(dish);
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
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
    return Array.from(this.dishes.values()).filter(
      (dish) => dish.categoryId === categoryId
    );
  }

  async getPopularDishes(): Promise<Dish[]> {
    return Array.from(this.dishes.values()).filter((dish) => dish.isPopular);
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

  async getDishesExtended(): Promise<any[]> {
    const sampleReviews = {
      1: [
        "Best pizza ever! The crust is perfectly crispy and the toppings are fresh.",
        "Loved the authentic Italian taste. Will definitely order again!",
        "Perfect balance of cheese and tomato sauce. Highly recommend!",
      ],
      2: [
        "Very fresh and tasty. The dressing is perfectly balanced.",
        "Great portion size and the croutons are homemade.",
        "Love the parmesan cheese. Very authentic Caesar salad.",
      ],
      3: [
        "Authentic Italian taste. The pancetta is perfectly crispy.",
        "Creamy and delicious. Love the black pepper kick.",
        "Great portion size. Very satisfying meal.",
      ],
      4: [
        "The beef is so juicy and flavorful. Best burger in town!",
        "Perfect bun to meat ratio. The sauce is amazing.",
        "Cooked exactly how I like it. Great quality beef.",
      ],
      5: [
        "Fresh and delicious sushi. The salmon is perfectly tender.",
        "Great presentation and authentic Japanese taste.",
        "Love the avocado pairing with salmon.",
      ],
      6: [
        "Creamy and rich cheesecake. The berry topping is perfect.",
        "Perfect texture and not too sweet. Excellent dessert.",
        "Great way to end a meal. Highly recommend!",
      ],
      7: [
        "Authentic ramen with rich broth and perfect noodles.",
        "Great comfort food. The vegetables are fresh.",
        "Love the egg and the overall presentation.",
      ],
      8: [
        "Crisp and fresh salad. The dressing is house-made and delicious.",
        "Great portion size and the croutons are homemade.",
        "Love the parmesan cheese. Very authentic Caesar salad.",
      ],
      9: [
        "Traditional Italian taste. The pancetta is perfectly crispy.",
        "Creamy and delicious. Love the black pepper kick.",
        "Great portion size. Very satisfying meal.",
      ],
      10: [
        "Crispy on the outside, juicy on the inside. Perfect wings!",
        "Love the sauce options. Great for sharing.",
        "The ranch dip is homemade and delicious.",
      ],
    };

    const sampleAllergyInfo = {
      1: "Contains gluten and dairy. May contain traces of nuts.",
      2: "Contains dairy and eggs. Gluten-free option available.",
      3: "Contains gluten, dairy, and eggs.",
      4: "Contains gluten, dairy, and eggs. May contain traces of nuts.",
      5: "Contains fish and soy. Gluten-free option available.",
      6: "Contains dairy and eggs. Gluten-free option available.",
      7: "Contains eggs and soy. Gluten-free option available.",
      8: "Contains dairy and eggs. Gluten-free option available.",
      9: "Contains gluten, dairy, and eggs.",
      10: "Contains gluten and dairy. May contain traces of nuts.",
    };

    return Array.from(this.dishes.values()).map((dish) => ({
      ...dish,
      slug: dish.name.toLowerCase().replace(/\s+/g, "-"),
      reviews: sampleReviews[dish.id as keyof typeof sampleReviews] || [],
      allergyInfo:
        sampleAllergyInfo[dish.id as keyof typeof sampleAllergyInfo] ||
        "Contains common allergens. Please ask staff for details.",
    }));
  }

  async getDishExtended(id: number): Promise<any | undefined> {
    const dish = this.dishes.get(id);
    if (dish) {
      const sampleReviews = {
        1: [
          "Best pizza ever! The crust is perfectly crispy and the toppings are fresh.",
          "Loved the authentic Italian taste. Will definitely order again!",
          "Perfect balance of cheese and tomato sauce. Highly recommend!",
        ],
        2: [
          "Very fresh and tasty. The dressing is perfectly balanced.",
          "Great portion size and the croutons are homemade.",
          "Love the parmesan cheese. Very authentic Caesar salad.",
        ],
        3: [
          "Authentic Italian taste. The pancetta is perfectly crispy.",
          "Creamy and delicious. Love the black pepper kick.",
          "Great portion size. Very satisfying meal.",
        ],
        4: [
          "The beef is so juicy and flavorful. Best burger in town!",
          "Perfect bun to meat ratio. The sauce is amazing.",
          "Cooked exactly how I like it. Great quality beef.",
        ],
        5: [
          "Fresh and delicious sushi. The salmon is perfectly tender.",
          "Great presentation and authentic Japanese taste.",
          "Love the avocado pairing with salmon.",
        ],
        6: [
          "Creamy and rich cheesecake. The berry topping is perfect.",
          "Perfect texture and not too sweet. Excellent dessert.",
          "Great way to end a meal. Highly recommend!",
        ],
        7: [
          "Authentic ramen with rich broth and perfect noodles.",
          "Great comfort food. The vegetables are fresh.",
          "Love the egg and the overall presentation.",
        ],
        8: [
          "Crisp and fresh salad. The dressing is house-made and delicious.",
          "Great portion size and the croutons are homemade.",
          "Love the parmesan cheese. Very authentic Caesar salad.",
        ],
        9: [
          "Traditional Italian taste. The pancetta is perfectly crispy.",
          "Creamy and delicious. Love the black pepper kick.",
          "Great portion size. Very satisfying meal.",
        ],
        10: [
          "Crispy on the outside, juicy on the inside. Perfect wings!",
          "Love the sauce options. Great for sharing.",
          "The ranch dip is homemade and delicious.",
        ],
      };

      const sampleAllergyInfo = {
        1: "Contains gluten and dairy. May contain traces of nuts.",
        2: "Contains dairy and eggs. Gluten-free option available.",
        3: "Contains gluten, dairy, and eggs.",
        4: "Contains gluten, dairy, and eggs. May contain traces of nuts.",
        5: "Contains fish and soy. Gluten-free option available.",
        6: "Contains dairy and eggs. Gluten-free option available.",
        7: "Contains eggs and soy. Gluten-free option available.",
        8: "Contains dairy and eggs. Gluten-free option available.",
        9: "Contains gluten, dairy, and eggs.",
        10: "Contains gluten and dairy. May contain traces of nuts.",
      };

      return {
        ...dish,
        slug: dish.name.toLowerCase().replace(/\s+/g, "-"),
        reviews: sampleReviews[dish.id as keyof typeof sampleReviews] || [],
        allergyInfo:
          sampleAllergyInfo[dish.id as keyof typeof sampleAllergyInfo] ||
          "Contains common allergens. Please ask staff for details.",
      };
    }
    return undefined;
  }

  async getCartItems(userId: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values()).filter(
      (item) => item.userId === userId
    );
  }

  async addCartItem(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = Array.from(this.cartItems.values()).find(
      (item) =>
        item.dishId === insertCartItem.dishId &&
        item.userId === insertCartItem.userId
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

  async updateCartItem(
    id: number,
    quantity: number
  ): Promise<CartItem | undefined> {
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
