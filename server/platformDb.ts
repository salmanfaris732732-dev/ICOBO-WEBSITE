import { eq, desc, sql, and, gte, lte, like, or, count } from "drizzle-orm";
import { getDb } from "./db";
import {
  commodities, suppliers, buyers, rfqs, quotations,
  orders, shipments, documents, inventory, aiChats,
  activityLog, marketAlerts, aiInsights,
  InsertCommodity, InsertSupplier, InsertBuyer, InsertRFQ,
  InsertQuotation, InsertOrder, InsertShipment, InsertDocument,
  InsertInventory, InsertAiChat, InsertActivityLog,
  InsertMarketAlert, InsertAiInsight,
} from "../drizzle/schema";

// ─── DASHBOARD STATS ────────────────────────────────────────
export async function getDashboardStats() {
  const db = await getDb();
  if (!db) return null;

  const [
    totalOrders,
    activeRfqs,
    totalSuppliers,
    totalBuyers,
    pendingShipments,
    totalInventory,
    recentOrders,
    recentActivity,
  ] = await Promise.all([
    db.select({ count: count() }).from(orders),
    db.select({ count: count() }).from(rfqs).where(
      or(eq(rfqs.status, "open"), eq(rfqs.status, "quoted"), eq(rfqs.status, "negotiating"))
    ),
    db.select({ count: count() }).from(suppliers).where(eq(suppliers.status, "active")),
    db.select({ count: count() }).from(buyers).where(eq(buyers.status, "active")),
    db.select({ count: count() }).from(shipments).where(
      or(eq(shipments.status, "in_transit"), eq(shipments.status, "loaded"))
    ),
    db.select({ total: sql<string>`COALESCE(SUM(${inventory.quantity}), 0)` }).from(inventory).where(eq(inventory.status, "available")),
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(5),
    db.select().from(activityLog).orderBy(desc(activityLog.createdAt)).limit(10),
  ]);

  return {
    totalOrders: totalOrders[0]?.count ?? 0,
    activeRfqs: activeRfqs[0]?.count ?? 0,
    totalSuppliers: totalSuppliers[0]?.count ?? 0,
    totalBuyers: totalBuyers[0]?.count ?? 0,
    pendingShipments: pendingShipments[0]?.count ?? 0,
    totalInventory: totalInventory[0]?.total ?? "0",
    recentOrders,
    recentActivity,
  };
}

// ─── COMMODITIES ────────────────────────────────────────────
export async function listCommodities(category?: string) {
  const db = await getDb();
  if (!db) return [];
  if (category) {
    return db.select().from(commodities).where(eq(commodities.category, category)).orderBy(commodities.name);
  }
  return db.select().from(commodities).orderBy(commodities.name);
}

export async function createCommodity(data: InsertCommodity) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(commodities).values(data);
  return result;
}

// ─── SUPPLIERS ──────────────────────────────────────────────
export async function listSuppliers(status?: string) {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db.select().from(suppliers).where(eq(suppliers.status, status as any)).orderBy(desc(suppliers.createdAt));
  }
  return db.select().from(suppliers).orderBy(desc(suppliers.createdAt));
}

export async function getSupplier(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(suppliers).where(eq(suppliers.id, id)).limit(1);
  return result[0] ?? null;
}

export async function createSupplier(data: InsertSupplier) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(suppliers).values(data);
}

export async function updateSupplier(id: number, data: Partial<InsertSupplier>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(suppliers).set(data).where(eq(suppliers.id, id));
}

// ─── BUYERS ─────────────────────────────────────────────────
export async function listBuyers(status?: string) {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db.select().from(buyers).where(eq(buyers.status, status as any)).orderBy(desc(buyers.createdAt));
  }
  return db.select().from(buyers).orderBy(desc(buyers.createdAt));
}

export async function getBuyer(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(buyers).where(eq(buyers.id, id)).limit(1);
  return result[0] ?? null;
}

export async function createBuyer(data: InsertBuyer) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(buyers).values(data);
}

export async function updateBuyer(id: number, data: Partial<InsertBuyer>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(buyers).set(data).where(eq(buyers.id, id));
}

// ─── RFQs ───────────────────────────────────────────────────
export async function listRfqs(status?: string) {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db.select().from(rfqs).where(eq(rfqs.status, status as any)).orderBy(desc(rfqs.createdAt));
  }
  return db.select().from(rfqs).orderBy(desc(rfqs.createdAt));
}

export async function getRfq(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(rfqs).where(eq(rfqs.id, id)).limit(1);
  return result[0] ?? null;
}

export async function createRfq(data: InsertRFQ) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  // Generate RFQ number
  const year = new Date().getFullYear();
  const countResult = await db.select({ count: count() }).from(rfqs);
  const num = (countResult[0]?.count ?? 0) + 1;
  const rfqNumber = `RFQ-${year}-${String(num).padStart(4, "0")}`;
  return db.insert(rfqs).values({ ...data, rfqNumber });
}

export async function updateRfq(id: number, data: Partial<InsertRFQ>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(rfqs).set(data).where(eq(rfqs.id, id));
}

// ─── ORDERS ─────────────────────────────────────────────────
export async function listOrders(status?: string) {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db.select().from(orders).where(eq(orders.status, status as any)).orderBy(desc(orders.createdAt));
  }
  return db.select().from(orders).orderBy(desc(orders.createdAt));
}

export async function getOrder(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  return result[0] ?? null;
}

export async function createOrder(data: InsertOrder) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const year = new Date().getFullYear();
  const countResult = await db.select({ count: count() }).from(orders);
  const num = (countResult[0]?.count ?? 0) + 1;
  const orderNumber = `ORD-${year}-${String(num).padStart(4, "0")}`;
  return db.insert(orders).values({ ...data, orderNumber });
}

export async function updateOrder(id: number, data: Partial<InsertOrder>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(orders).set(data).where(eq(orders.id, id));
}

// ─── SHIPMENTS ──────────────────────────────────────────────
export async function listShipments(orderId?: number) {
  const db = await getDb();
  if (!db) return [];
  if (orderId) {
    return db.select().from(shipments).where(eq(shipments.orderId, orderId)).orderBy(desc(shipments.createdAt));
  }
  return db.select().from(shipments).orderBy(desc(shipments.createdAt));
}

export async function createShipment(data: InsertShipment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(shipments).values(data);
}

// ─── DOCUMENTS ──────────────────────────────────────────────
export async function listDocuments(orderId?: number) {
  const db = await getDb();
  if (!db) return [];
  if (orderId) {
    return db.select().from(documents).where(eq(documents.orderId, orderId)).orderBy(desc(documents.createdAt));
  }
  return db.select().from(documents).orderBy(desc(documents.createdAt));
}

export async function createDocument(data: InsertDocument) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(documents).values(data);
}

export async function updateDocument(id: number, data: Partial<InsertDocument>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(documents).set(data).where(eq(documents.id, id));
}

// ─── INVENTORY ──────────────────────────────────────────────
export async function listInventory(status?: string) {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db.select().from(inventory).where(eq(inventory.status, status as any)).orderBy(desc(inventory.createdAt));
  }
  return db.select().from(inventory).orderBy(desc(inventory.createdAt));
}

export async function createInventoryItem(data: InsertInventory) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(inventory).values(data);
}

export async function updateInventoryItem(id: number, data: Partial<InsertInventory>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(inventory).set(data).where(eq(inventory.id, id));
}

// ─── AI CHAT ────────────────────────────────────────────────
export async function getChatHistory(userId: number, sessionId: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(aiChats)
    .where(and(eq(aiChats.userId, userId), eq(aiChats.sessionId, sessionId)))
    .orderBy(aiChats.createdAt);
}

export async function saveChatMessage(data: InsertAiChat) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(aiChats).values(data);
}

// ─── ACTIVITY LOG ───────────────────────────────────────────
export async function logActivity(data: InsertActivityLog) {
  const db = await getDb();
  if (!db) return;
  try {
    await db.insert(activityLog).values(data);
  } catch (e) {
    console.warn("[Activity Log] Failed to log:", e);
  }
}

export async function getRecentActivity(limit = 20) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(activityLog).orderBy(desc(activityLog.createdAt)).limit(limit);
}

// ─── AI INSIGHTS ────────────────────────────────────────────
export async function listAiInsights(type?: string) {
  const db = await getDb();
  if (!db) return [];
  if (type) {
    return db.select().from(aiInsights).where(eq(aiInsights.type, type as any)).orderBy(desc(aiInsights.createdAt)).limit(20);
  }
  return db.select().from(aiInsights).orderBy(desc(aiInsights.createdAt)).limit(20);
}

export async function saveAiInsight(data: InsertAiInsight) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(aiInsights).values(data);
}
