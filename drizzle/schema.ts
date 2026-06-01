import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, json, boolean } from "drizzle-orm/mysql-core";

/**
 * ============================================================
 * ICOBO FLOW PLATFORM — DATABASE SCHEMA
 * Enterprise-grade commodity trading & supply chain platform
 * ============================================================
 */

// ─── USERS ──────────────────────────────────────────────────
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  platformRole: mysqlEnum("platformRole", ["admin", "manager", "procurement", "sales", "supplier", "buyer"]).default("buyer"),
  company: varchar("company", { length: 255 }),
  phone: varchar("phone", { length: 32 }),
  country: varchar("country", { length: 100 }),
  avatarUrl: text("avatarUrl"),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── NEWSLETTER ─────────────────────────────────────────────
export const newsletterSubscribers = mysqlTable("newsletter_subscribers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  subscribedAt: timestamp("subscribedAt").defaultNow().notNull(),
  active: int("active").default(1).notNull(),
});
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = typeof newsletterSubscribers.$inferInsert;

// ─── COMMODITIES (Product Catalog) ─────────────────────────
export const commodities = mysqlTable("commodities", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(), // e.g. "Metal Scrap", "Ferro Alloys", "Chemicals"
  subcategory: varchar("subcategory", { length: 100 }),
  unit: varchar("unit", { length: 50 }).default("MT").notNull(), // MT, KG, LB, etc.
  description: text("description"),
  specifications: json("specifications"), // JSON: grade, purity, origin, etc.
  imageUrl: text("imageUrl"),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type Commodity = typeof commodities.$inferSelect;
export type InsertCommodity = typeof commodities.$inferInsert;

// ─── SUPPLIERS ──────────────────────────────────────────────
export const suppliers = mysqlTable("suppliers", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"), // linked to users table if registered
  companyName: varchar("companyName", { length: 255 }).notNull(),
  contactName: varchar("contactName", { length: 255 }),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 32 }),
  country: varchar("country", { length: 100 }),
  city: varchar("city", { length: 100 }),
  address: text("address"),
  commodities: json("commodities"), // JSON array of commodity categories they supply
  certifications: json("certifications"), // ISO, ISRI, etc.
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
  totalOrders: int("totalOrders").default(0),
  status: mysqlEnum("status", ["active", "pending", "suspended", "blacklisted"]).default("pending").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type Supplier = typeof suppliers.$inferSelect;
export type InsertSupplier = typeof suppliers.$inferInsert;

// ─── BUYERS ─────────────────────────────────────────────────
export const buyers = mysqlTable("buyers", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  companyName: varchar("companyName", { length: 255 }).notNull(),
  contactName: varchar("contactName", { length: 255 }),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 32 }),
  country: varchar("country", { length: 100 }),
  city: varchar("city", { length: 100 }),
  address: text("address"),
  industry: varchar("industry", { length: 100 }), // Manufacturing, Construction, etc.
  requirements: json("requirements"), // JSON array of commodity needs
  creditLimit: decimal("creditLimit", { precision: 15, scale: 2 }).default("0.00"),
  paymentTerms: varchar("paymentTerms", { length: 100 }),
  totalOrders: int("totalOrders").default(0),
  status: mysqlEnum("status", ["active", "pending", "suspended"]).default("pending").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type Buyer = typeof buyers.$inferSelect;
export type InsertBuyer = typeof buyers.$inferInsert;

// ─── RFQ (Request for Quotation) ────────────────────────────
export const rfqs = mysqlTable("rfqs", {
  id: int("id").autoincrement().primaryKey(),
  rfqNumber: varchar("rfqNumber", { length: 32 }).notNull().unique(), // RFQ-2026-0001
  buyerId: int("buyerId"),
  commodityId: int("commodityId"),
  commodityName: varchar("commodityName", { length: 255 }).notNull(),
  quantity: decimal("quantity", { precision: 15, scale: 2 }).notNull(),
  unit: varchar("unit", { length: 50 }).default("MT").notNull(),
  targetPrice: decimal("targetPrice", { precision: 15, scale: 2 }),
  currency: varchar("currency", { length: 10 }).default("USD"),
  deliveryTerms: varchar("deliveryTerms", { length: 50 }), // CIF, FOB, CFR, etc.
  destinationPort: varchar("destinationPort", { length: 255 }),
  requiredDate: timestamp("requiredDate"),
  specifications: json("specifications"),
  status: mysqlEnum("status", ["draft", "open", "quoted", "negotiating", "awarded", "closed", "cancelled"]).default("draft").notNull(),
  aiRecommendation: text("aiRecommendation"), // AI-generated supplier recommendations
  assignedTo: int("assignedTo"), // internal staff
  notes: text("notes"),
  createdBy: int("createdBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type RFQ = typeof rfqs.$inferSelect;
export type InsertRFQ = typeof rfqs.$inferInsert;

// ─── QUOTATIONS (Supplier responses to RFQs) ───────────────
export const quotations = mysqlTable("quotations", {
  id: int("id").autoincrement().primaryKey(),
  rfqId: int("rfqId").notNull(),
  supplierId: int("supplierId").notNull(),
  pricePerUnit: decimal("pricePerUnit", { precision: 15, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).default("USD"),
  totalAmount: decimal("totalAmount", { precision: 15, scale: 2 }),
  deliveryDays: int("deliveryDays"),
  validUntil: timestamp("validUntil"),
  terms: text("terms"),
  status: mysqlEnum("status", ["submitted", "under_review", "accepted", "rejected", "expired"]).default("submitted").notNull(),
  aiScore: decimal("aiScore", { precision: 5, scale: 2 }), // AI-calculated score
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type Quotation = typeof quotations.$inferSelect;
export type InsertQuotation = typeof quotations.$inferInsert;

// ─── ORDERS ─────────────────────────────────────────────────
export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  orderNumber: varchar("orderNumber", { length: 32 }).notNull().unique(), // ORD-2026-0001
  rfqId: int("rfqId"),
  buyerId: int("buyerId"),
  supplierId: int("supplierId"),
  commodityId: int("commodityId"),
  commodityName: varchar("commodityName", { length: 255 }).notNull(),
  quantity: decimal("quantity", { precision: 15, scale: 2 }).notNull(),
  unit: varchar("unit", { length: 50 }).default("MT").notNull(),
  pricePerUnit: decimal("pricePerUnit", { precision: 15, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).default("USD"),
  totalAmount: decimal("totalAmount", { precision: 15, scale: 2 }).notNull(),
  deliveryTerms: varchar("deliveryTerms", { length: 50 }),
  originPort: varchar("originPort", { length: 255 }),
  destinationPort: varchar("destinationPort", { length: 255 }),
  status: mysqlEnum("status", ["pending", "confirmed", "processing", "shipped", "in_transit", "delivered", "completed", "cancelled"]).default("pending").notNull(),
  paymentStatus: mysqlEnum("paymentStatus", ["unpaid", "partial", "paid", "overdue"]).default("unpaid").notNull(),
  paymentTerms: varchar("paymentTerms", { length: 100 }),
  estimatedDelivery: timestamp("estimatedDelivery"),
  actualDelivery: timestamp("actualDelivery"),
  trackingInfo: json("trackingInfo"), // shipping details, vessel name, BL number
  notes: text("notes"),
  createdBy: int("createdBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

// ─── SHIPMENTS ──────────────────────────────────────────────
export const shipments = mysqlTable("shipments", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  shipmentNumber: varchar("shipmentNumber", { length: 64 }),
  vesselName: varchar("vesselName", { length: 255 }),
  blNumber: varchar("blNumber", { length: 100 }), // Bill of Lading
  containerNumber: varchar("containerNumber", { length: 100 }),
  originPort: varchar("originPort", { length: 255 }),
  destinationPort: varchar("destinationPort", { length: 255 }),
  etd: timestamp("etd"), // Estimated Time of Departure
  eta: timestamp("eta"), // Estimated Time of Arrival
  actualDeparture: timestamp("actualDeparture"),
  actualArrival: timestamp("actualArrival"),
  status: mysqlEnum("status", ["booked", "loaded", "in_transit", "at_port", "customs", "delivered"]).default("booked").notNull(),
  documents: json("documents"), // array of document references
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type Shipment = typeof shipments.$inferSelect;
export type InsertShipment = typeof shipments.$inferInsert;

// ─── DOCUMENTS ──────────────────────────────────────────────
export const documents = mysqlTable("documents", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  type: mysqlEnum("type", ["invoice", "bill_of_lading", "certificate", "contract", "packing_list", "inspection_report", "lc", "insurance", "customs", "other"]).default("other").notNull(),
  fileUrl: text("fileUrl").notNull(),
  fileKey: varchar("fileKey", { length: 512 }),
  mimeType: varchar("mimeType", { length: 100 }),
  fileSize: int("fileSize"), // bytes
  orderId: int("orderId"),
  rfqId: int("rfqId"),
  supplierId: int("supplierId"),
  buyerId: int("buyerId"),
  aiExtractedData: json("aiExtractedData"), // AI-extracted structured data from document
  aiSummary: text("aiSummary"), // AI-generated summary
  status: mysqlEnum("status", ["pending", "processing", "processed", "failed"]).default("pending").notNull(),
  uploadedBy: int("uploadedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type Document = typeof documents.$inferSelect;
export type InsertDocument = typeof documents.$inferInsert;

// ─── INVENTORY ──────────────────────────────────────────────
export const inventory = mysqlTable("inventory", {
  id: int("id").autoincrement().primaryKey(),
  commodityId: int("commodityId"),
  commodityName: varchar("commodityName", { length: 255 }).notNull(),
  warehouse: varchar("warehouse", { length: 255 }),
  location: varchar("location", { length: 255 }),
  quantity: decimal("quantity", { precision: 15, scale: 2 }).notNull(),
  unit: varchar("unit", { length: 50 }).default("MT").notNull(),
  costPerUnit: decimal("costPerUnit", { precision: 15, scale: 2 }),
  currency: varchar("currency", { length: 10 }).default("USD"),
  grade: varchar("grade", { length: 100 }),
  lotNumber: varchar("lotNumber", { length: 100 }),
  status: mysqlEnum("status", ["available", "reserved", "in_transit", "sold"]).default("available").notNull(),
  lastUpdated: timestamp("lastUpdated").defaultNow().onUpdateNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type Inventory = typeof inventory.$inferSelect;
export type InsertInventory = typeof inventory.$inferInsert;

// ─── AI CHAT HISTORY ────────────────────────────────────────
export const aiChats = mysqlTable("ai_chats", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  sessionId: varchar("sessionId", { length: 64 }).notNull(),
  role: mysqlEnum("role", ["user", "assistant", "system"]).notNull(),
  content: text("content").notNull(),
  metadata: json("metadata"), // context, tokens used, etc.
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type AiChat = typeof aiChats.$inferSelect;
export type InsertAiChat = typeof aiChats.$inferInsert;

// ─── ACTIVITY LOG ───────────────────────────────────────────
export const activityLog = mysqlTable("activity_log", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  action: varchar("action", { length: 100 }).notNull(), // e.g. "order.created", "rfq.submitted"
  entityType: varchar("entityType", { length: 50 }), // "order", "rfq", "supplier", etc.
  entityId: int("entityId"),
  description: text("description"),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type ActivityLog = typeof activityLog.$inferSelect;
export type InsertActivityLog = typeof activityLog.$inferInsert;

// ─── MARKET ALERTS ──────────────────────────────────────────
export const marketAlerts = mysqlTable("market_alerts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  commodity: varchar("commodity", { length: 255 }).notNull(),
  alertType: mysqlEnum("alertType", ["price_above", "price_below", "news", "supply_change"]).notNull(),
  threshold: decimal("threshold", { precision: 15, scale: 2 }),
  currency: varchar("currency", { length: 10 }).default("USD"),
  isActive: int("isActive").default(1).notNull(),
  lastTriggered: timestamp("lastTriggered"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type MarketAlert = typeof marketAlerts.$inferSelect;
export type InsertMarketAlert = typeof marketAlerts.$inferInsert;

// ─── AI INSIGHTS (Cached AI analysis) ──────────────────────
export const aiInsights = mysqlTable("ai_insights", {
  id: int("id").autoincrement().primaryKey(),
  type: mysqlEnum("type", ["market_forecast", "demand_prediction", "supplier_analysis", "risk_assessment", "trade_recommendation"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  data: json("data"), // structured data for charts/visualizations
  commodity: varchar("commodity", { length: 255 }),
  confidence: decimal("confidence", { precision: 5, scale: 2 }),
  validUntil: timestamp("validUntil"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type AiInsight = typeof aiInsights.$inferSelect;
export type InsertAiInsight = typeof aiInsights.$inferInsert;

// ─── CAREER APPLICATIONS ──────────────────────────────────
export const careerApplications = mysqlTable("career_applications", {
  id: int("id").autoincrement().primaryKey(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  position: varchar("position", { length: 255 }).notNull(),
  department: varchar("department", { length: 100 }),
  experience: varchar("experience", { length: 50 }),
  coverLetter: text("coverLetter"),
  resumeUrl: text("resumeUrl"),
  linkedinUrl: varchar("linkedinUrl", { length: 500 }),
  status: mysqlEnum("status", ["pending", "reviewed", "shortlisted", "rejected", "hired"]).default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CareerApplication = typeof careerApplications.$inferSelect;
export type InsertCareerApplication = typeof careerApplications.$inferInsert;
