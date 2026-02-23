
import { 
  users, products, categories, orders, orderItems,
  type User, type InsertUser,
  type Product, type InsertProduct,
  type Category, type InsertCategory,
  type Order, type InsertOrder,
  type OrderItem, type InsertOrderItem,
  type OrderWithItems
} from "@shared/schema";
import { db } from "./db";
import { eq, ilike, and } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Categories
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Products
  getProducts(categoryId?: number, search?: string): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProductStock(id: number, quantity: number): Promise<void>;

  // Orders
  createOrder(userId: number, items: { productId: number; quantity: number; unitPrice: number }[]): Promise<OrderWithItems>;
  getOrders(userId: number, role: "Admin" | "Customer"): Promise<OrderWithItems[]>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const [category] = await db.insert(categories).values(insertCategory).returning();
    return category;
  }

  // Products
  async getProducts(categoryId?: number, search?: string): Promise<Product[]> {
    let query = db.select().from(products);
    
    const conditions = [];
    if (categoryId) conditions.push(eq(products.categoryId, categoryId));
    if (search) conditions.push(ilike(products.name, `%${search}%`));

    if (conditions.length > 0) {
      return await query.where(and(...conditions));
    }
    
    return await query;
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }

  async updateProductStock(id: number, quantity: number): Promise<void> {
    const product = await this.getProduct(id);
    if (!product) throw new Error("Product not found");
    
    await db.update(products)
      .set({ stock: product.stock - quantity })
      .where(eq(products.id, id));
  }

  // Orders
  async createOrder(userId: number, items: { productId: number; quantity: number; unitPrice: number }[]): Promise<OrderWithItems> {
    // Calculate total
    const total = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

    // Transaction to ensure atomicity
    return await db.transaction(async (tx) => {
      // 1. Create Order
      const [order] = await tx.insert(orders).values({
        userId,
        status: "New",
        total: total.toString(), // Decimal as string
      }).returning();

      // 2. Create Order Items
      for (const item of items) {
        await tx.insert(orderItems).values({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice.toString(),
        });

        // 3. Update Stock
        const [product] = await tx.select().from(products).where(eq(products.id, item.productId));
        if (!product || product.stock < item.quantity) {
          throw new Error(`Insufficient stock for product ID ${item.productId}`);
        }
        await tx.update(products)
          .set({ stock: product.stock - item.quantity })
          .where(eq(products.id, item.productId));
      }

      // Return complete order
      const createdItems = await tx.select().from(orderItems).where(eq(orderItems.orderId, order.id));
      
      // We need to fetch products for the items to match the return type
      const itemsWithProducts = await Promise.all(createdItems.map(async (item) => {
        const [prod] = await tx.select().from(products).where(eq(products.id, item.productId));
        return { ...item, product: prod };
      }));

      return { ...order, items: itemsWithProducts };
    });
  }

  async getOrders(userId: number, role: "Admin" | "Customer"): Promise<OrderWithItems[]> {
    let orderList;
    if (role === "Admin") {
      orderList = await db.select().from(orders);
    } else {
      orderList = await db.select().from(orders).where(eq(orders.userId, userId));
    }

    // Fetch items for each order (could be optimized with join)
    const ordersWithItems = await Promise.all(orderList.map(async (order) => {
      const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
      const itemsWithProducts = await Promise.all(items.map(async (item) => {
        const [prod] = await db.select().from(products).where(eq(products.id, item.productId));
        return { ...item, product: prod };
      }));
      return { ...order, items: itemsWithProducts };
    }));

    return ordersWithItems;
  }
}

export const storage = new DatabaseStorage();
