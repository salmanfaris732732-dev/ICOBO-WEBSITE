import { z } from "zod";
import { router, protectedProcedure } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { storagePut } from "../storage";
import {
  getDashboardStats, listCommodities, createCommodity,
  listSuppliers, getSupplier, createSupplier, updateSupplier,
  listBuyers, getBuyer, createBuyer, updateBuyer,
  listRfqs, getRfq, createRfq, updateRfq,
  listOrders, getOrder, createOrder, updateOrder,
  listShipments, createShipment,
  listDocuments, createDocument, updateDocument,
  listInventory, createInventoryItem, updateInventoryItem,
  getChatHistory, saveChatMessage, logActivity,
  getRecentActivity, listAiInsights, saveAiInsight,
} from "../platformDb";

// ─── DASHBOARD ──────────────────────────────────────────────
const dashboardRouter = router({
  stats: protectedProcedure.query(async () => {
    return getDashboardStats();
  }),
  recentActivity: protectedProcedure
    .input(z.object({ limit: z.number().min(1).max(50).default(20) }).optional())
    .query(async ({ input }) => {
      return getRecentActivity(input?.limit ?? 20);
    }),
});

// ─── COMMODITIES ────────────────────────────────────────────
const commoditiesRouter = router({
  list: protectedProcedure
    .input(z.object({ category: z.string().optional() }).optional())
    .query(async ({ input }) => {
      return listCommodities(input?.category);
    }),
  create: protectedProcedure
    .input(z.object({
      name: z.string().min(1),
      category: z.string().min(1),
      subcategory: z.string().optional(),
      unit: z.string().default("MT"),
      description: z.string().optional(),
      specifications: z.any().optional(),
      imageUrl: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const result = await createCommodity(input);
      await logActivity({
        userId: ctx.user.id,
        action: "commodity.created",
        entityType: "commodity",
        description: `Created commodity: ${input.name}`,
      });
      return result;
    }),
});

// ─── SUPPLIERS ──────────────────────────────────────────────
const suppliersRouter = router({
  list: protectedProcedure
    .input(z.object({ status: z.string().optional() }).optional())
    .query(async ({ input }) => {
      return listSuppliers(input?.status);
    }),
  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return getSupplier(input.id);
    }),
  create: protectedProcedure
    .input(z.object({
      companyName: z.string().min(1),
      contactName: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      country: z.string().optional(),
      city: z.string().optional(),
      address: z.string().optional(),
      commodities: z.any().optional(),
      certifications: z.any().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const result = await createSupplier(input);
      await logActivity({
        userId: ctx.user.id,
        action: "supplier.created",
        entityType: "supplier",
        description: `Added supplier: ${input.companyName}`,
      });
      return result;
    }),
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        companyName: z.string().optional(),
        contactName: z.string().optional(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        country: z.string().optional(),
        city: z.string().optional(),
        status: z.enum(["active", "pending", "suspended", "blacklisted"]).optional(),
        notes: z.string().optional(),
      }),
    }))
    .mutation(async ({ input, ctx }) => {
      await updateSupplier(input.id, input.data);
      await logActivity({
        userId: ctx.user.id,
        action: "supplier.updated",
        entityType: "supplier",
        entityId: input.id,
        description: `Updated supplier #${input.id}`,
      });
    }),
});

// ─── BUYERS ─────────────────────────────────────────────────
const buyersRouter = router({
  list: protectedProcedure
    .input(z.object({ status: z.string().optional() }).optional())
    .query(async ({ input }) => {
      return listBuyers(input?.status);
    }),
  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return getBuyer(input.id);
    }),
  create: protectedProcedure
    .input(z.object({
      companyName: z.string().min(1),
      contactName: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      country: z.string().optional(),
      city: z.string().optional(),
      industry: z.string().optional(),
      paymentTerms: z.string().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const result = await createBuyer(input);
      await logActivity({
        userId: ctx.user.id,
        action: "buyer.created",
        entityType: "buyer",
        description: `Added buyer: ${input.companyName}`,
      });
      return result;
    }),
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        companyName: z.string().optional(),
        contactName: z.string().optional(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        country: z.string().optional(),
        status: z.enum(["active", "pending", "suspended"]).optional(),
        notes: z.string().optional(),
      }),
    }))
    .mutation(async ({ input, ctx }) => {
      await updateBuyer(input.id, input.data);
      await logActivity({
        userId: ctx.user.id,
        action: "buyer.updated",
        entityType: "buyer",
        entityId: input.id,
        description: `Updated buyer #${input.id}`,
      });
    }),
});

// ─── RFQs ───────────────────────────────────────────────────
const rfqsRouter = router({
  list: protectedProcedure
    .input(z.object({ status: z.string().optional() }).optional())
    .query(async ({ input }) => {
      return listRfqs(input?.status);
    }),
  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return getRfq(input.id);
    }),
  create: protectedProcedure
    .input(z.object({
      commodityName: z.string().min(1),
      commodityId: z.number().optional(),
      buyerId: z.number().optional(),
      quantity: z.string(),
      unit: z.string().default("MT"),
      targetPrice: z.string().optional(),
      currency: z.string().default("USD"),
      deliveryTerms: z.string().optional(),
      destinationPort: z.string().optional(),
      specifications: z.any().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const result = await createRfq({
        ...input,
        rfqNumber: "", // will be generated
        status: "open",
        createdBy: ctx.user.id,
      });
      await logActivity({
        userId: ctx.user.id,
        action: "rfq.created",
        entityType: "rfq",
        description: `Created RFQ for ${input.commodityName} (${input.quantity} ${input.unit})`,
      });
      return result;
    }),
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        status: z.enum(["draft", "open", "quoted", "negotiating", "awarded", "closed", "cancelled"]).optional(),
        assignedTo: z.number().optional(),
        aiRecommendation: z.string().optional(),
        notes: z.string().optional(),
      }),
    }))
    .mutation(async ({ input, ctx }) => {
      await updateRfq(input.id, input.data);
      await logActivity({
        userId: ctx.user.id,
        action: "rfq.updated",
        entityType: "rfq",
        entityId: input.id,
        description: `Updated RFQ #${input.id}`,
      });
    }),
  // AI: Get supplier recommendations for an RFQ
  aiRecommend: protectedProcedure
    .input(z.object({ rfqId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const rfq = await getRfq(input.rfqId);
      if (!rfq) throw new Error("RFQ not found");

      const supplierList = await listSuppliers("active");

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are an AI procurement assistant for Icobo Group, a global materials and circular supply company based in JAFZA, Dubai. Analyze the RFQ and recommend the best suppliers from the available list. Consider commodity match, location, certifications, and past performance. Provide a structured recommendation with reasoning.`,
          },
          {
            role: "user",
            content: `RFQ Details:
- Commodity: ${rfq.commodityName}
- Quantity: ${rfq.quantity} ${rfq.unit}
- Target Price: ${rfq.targetPrice || "Not specified"} ${rfq.currency}
- Delivery Terms: ${rfq.deliveryTerms || "Not specified"}
- Destination: ${rfq.destinationPort || "Not specified"}
- Specifications: ${JSON.stringify(rfq.specifications || {})}

Available Suppliers (${supplierList.length}):
${supplierList.map(s => `- ${s.companyName} (${s.country || "Unknown"}) - Rating: ${s.rating}, Orders: ${s.totalOrders}, Commodities: ${JSON.stringify(s.commodities || [])}`).join("\n")}

Provide top 3 recommended suppliers with reasoning.`,
          },
        ],
      });

      const recommendation = response.choices[0]?.message?.content as string || "Unable to generate recommendation.";

      await updateRfq(input.rfqId, { aiRecommendation: recommendation });
      await logActivity({
        userId: ctx.user.id,
        action: "rfq.ai_recommendation",
        entityType: "rfq",
        entityId: input.rfqId,
        description: `AI generated supplier recommendations for RFQ #${input.rfqId}`,
      });

      return { recommendation };
    }),
});

// ─── ORDERS ─────────────────────────────────────────────────
const ordersRouter = router({
  list: protectedProcedure
    .input(z.object({ status: z.string().optional() }).optional())
    .query(async ({ input }) => {
      return listOrders(input?.status);
    }),
  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return getOrder(input.id);
    }),
  create: protectedProcedure
    .input(z.object({
      commodityName: z.string().min(1),
      commodityId: z.number().optional(),
      buyerId: z.number().optional(),
      supplierId: z.number().optional(),
      rfqId: z.number().optional(),
      quantity: z.string(),
      unit: z.string().default("MT"),
      pricePerUnit: z.string(),
      currency: z.string().default("USD"),
      totalAmount: z.string(),
      deliveryTerms: z.string().optional(),
      originPort: z.string().optional(),
      destinationPort: z.string().optional(),
      paymentTerms: z.string().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const result = await createOrder({
        ...input,
        orderNumber: "", // will be generated
        status: "pending",
        createdBy: ctx.user.id,
      });
      await logActivity({
        userId: ctx.user.id,
        action: "order.created",
        entityType: "order",
        description: `Created order for ${input.commodityName} (${input.quantity} ${input.unit})`,
      });
      return result;
    }),
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        status: z.enum(["pending", "confirmed", "processing", "shipped", "in_transit", "delivered", "completed", "cancelled"]).optional(),
        paymentStatus: z.enum(["unpaid", "partial", "paid", "overdue"]).optional(),
        trackingInfo: z.any().optional(),
        notes: z.string().optional(),
      }),
    }))
    .mutation(async ({ input, ctx }) => {
      await updateOrder(input.id, input.data);
      await logActivity({
        userId: ctx.user.id,
        action: "order.updated",
        entityType: "order",
        entityId: input.id,
        description: `Updated order #${input.id}`,
      });
    }),
});

// ─── SHIPMENTS ──────────────────────────────────────────────
const shipmentsRouter = router({
  list: protectedProcedure
    .input(z.object({ orderId: z.number().optional() }).optional())
    .query(async ({ input }) => {
      return listShipments(input?.orderId);
    }),
  create: protectedProcedure
    .input(z.object({
      orderId: z.number(),
      vesselName: z.string().optional(),
      blNumber: z.string().optional(),
      containerNumber: z.string().optional(),
      originPort: z.string().optional(),
      destinationPort: z.string().optional(),
      etd: z.date().optional(),
      eta: z.date().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const result = await createShipment(input);
      await logActivity({
        userId: ctx.user.id,
        action: "shipment.created",
        entityType: "shipment",
        description: `Created shipment for order #${input.orderId}`,
      });
      return result;
    }),
});

// ─── DOCUMENTS ──────────────────────────────────────────────
const documentsRouter = router({
  list: protectedProcedure
    .input(z.object({ orderId: z.number().optional() }).optional())
    .query(async ({ input }) => {
      return listDocuments(input?.orderId);
    }),
  upload: protectedProcedure
    .input(z.object({
      name: z.string(),
      type: z.enum(["invoice", "bill_of_lading", "certificate", "contract", "packing_list", "inspection_report", "lc", "insurance", "customs", "other"]),
      fileData: z.string(), // base64 encoded
      mimeType: z.string(),
      orderId: z.number().optional(),
      rfqId: z.number().optional(),
      supplierId: z.number().optional(),
      buyerId: z.number().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      // Upload to S3
      const buffer = Buffer.from(input.fileData, "base64");
      const suffix = Math.random().toString(36).substring(2, 8);
      const fileKey = `documents/${ctx.user.id}/${input.name}-${suffix}`;
      const { url } = await storagePut(fileKey, buffer, input.mimeType);

      // Save to DB
      const doc = await createDocument({
        name: input.name,
        type: input.type,
        fileUrl: url,
        fileKey,
        mimeType: input.mimeType,
        fileSize: buffer.length,
        orderId: input.orderId,
        rfqId: input.rfqId,
        supplierId: input.supplierId,
        buyerId: input.buyerId,
        uploadedBy: ctx.user.id,
        status: "pending",
      });

      await logActivity({
        userId: ctx.user.id,
        action: "document.uploaded",
        entityType: "document",
        description: `Uploaded document: ${input.name} (${input.type})`,
      });

      return { url, doc };
    }),
  // AI: Extract data from a document
  aiExtract: protectedProcedure
    .input(z.object({ documentId: z.number(), fileUrl: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await updateDocument(input.documentId, { status: "processing" });

      try {
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: `You are an AI document processing assistant for Icobo Group. Extract structured data from trade documents (invoices, bills of lading, certificates, contracts). Return a JSON object with all relevant fields found in the document.`,
            },
            {
              role: "user",
              content: [
                { type: "text", text: "Extract all structured data from this trade document. Return a JSON object with fields like: document_type, date, parties, commodity, quantity, unit, price, total, terms, port_of_loading, port_of_discharge, vessel, container_number, and any other relevant fields." },
                { type: "image_url", image_url: { url: input.fileUrl, detail: "high" } },
              ],
            },
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "document_extraction",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  document_type: { type: "string", description: "Type of document" },
                  date: { type: "string", description: "Document date" },
                  reference_number: { type: "string", description: "Document reference/invoice number" },
                  parties: {
                    type: "object",
                    properties: {
                      seller: { type: "string" },
                      buyer: { type: "string" },
                    },
                    required: ["seller", "buyer"],
                    additionalProperties: false,
                  },
                  commodity: { type: "string", description: "Product/commodity name" },
                  quantity: { type: "string", description: "Quantity with unit" },
                  price: { type: "string", description: "Price per unit" },
                  total_amount: { type: "string", description: "Total amount" },
                  currency: { type: "string", description: "Currency" },
                  delivery_terms: { type: "string", description: "Incoterms" },
                  port_of_loading: { type: "string" },
                  port_of_discharge: { type: "string" },
                  vessel_name: { type: "string" },
                  container_number: { type: "string" },
                  summary: { type: "string", description: "Brief summary of the document" },
                },
                required: ["document_type", "summary"],
                additionalProperties: false,
              },
            },
          },
        });

        const content = response.choices[0]?.message?.content as string;
        const extractedData = JSON.parse(content);

        await updateDocument(input.documentId, {
          aiExtractedData: extractedData,
          aiSummary: extractedData.summary,
          status: "processed",
        });

        await logActivity({
          userId: ctx.user.id,
          action: "document.ai_extracted",
          entityType: "document",
          entityId: input.documentId,
          description: `AI extracted data from document #${input.documentId}`,
        });

        return extractedData;
      } catch (error) {
        await updateDocument(input.documentId, { status: "failed" });
        throw error;
      }
    }),
});

// ─── INVENTORY ──────────────────────────────────────────────
const inventoryRouter = router({
  list: protectedProcedure
    .input(z.object({ status: z.string().optional() }).optional())
    .query(async ({ input }) => {
      return listInventory(input?.status);
    }),
  create: protectedProcedure
    .input(z.object({
      commodityName: z.string().min(1),
      commodityId: z.number().optional(),
      warehouse: z.string().optional(),
      location: z.string().optional(),
      quantity: z.string(),
      unit: z.string().default("MT"),
      costPerUnit: z.string().optional(),
      currency: z.string().default("USD"),
      grade: z.string().optional(),
      lotNumber: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const result = await createInventoryItem(input);
      await logActivity({
        userId: ctx.user.id,
        action: "inventory.created",
        entityType: "inventory",
        description: `Added inventory: ${input.commodityName} (${input.quantity} ${input.unit})`,
      });
      return result;
    }),
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        quantity: z.string().optional(),
        status: z.enum(["available", "reserved", "in_transit", "sold"]).optional(),
        warehouse: z.string().optional(),
        notes: z.string().optional(),
      }),
    }))
    .mutation(async ({ input, ctx }) => {
      await updateInventoryItem(input.id, input.data);
      await logActivity({
        userId: ctx.user.id,
        action: "inventory.updated",
        entityType: "inventory",
        entityId: input.id,
        description: `Updated inventory #${input.id}`,
      });
    }),
  // AI: Demand forecasting
  aiForecast: protectedProcedure
    .input(z.object({ commodityName: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const inventoryList = await listInventory();
      const orderList = await listOrders();

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are an AI demand forecasting assistant for Icobo Group, a global commodity trading company. Analyze current inventory levels and historical order patterns to predict future demand. Provide actionable insights for procurement planning.`,
          },
          {
            role: "user",
            content: `Forecast demand for: ${input.commodityName}

Current Inventory (${inventoryList.length} items):
${inventoryList.slice(0, 20).map(i => `- ${i.commodityName}: ${i.quantity} ${i.unit} at ${i.warehouse || "Unknown"} (${i.status})`).join("\n")}

Recent Orders (${orderList.length} total):
${orderList.slice(0, 20).map(o => `- ${o.commodityName}: ${o.quantity} ${o.unit} - ${o.status} (${o.createdAt})`).join("\n")}

Provide:
1. Demand forecast for next 30/60/90 days
2. Recommended reorder quantities
3. Risk factors
4. Market context`,
          },
        ],
      });

      const forecast = response.choices[0]?.message?.content as string || "Unable to generate forecast.";

      await saveAiInsight({
        type: "demand_prediction",
        title: `Demand Forecast: ${input.commodityName}`,
        content: forecast,
        commodity: input.commodityName,
      });

      return { forecast };
    }),
});

// ─── AI ASSISTANT (Icobo AI) ────────────────────────────────
const aiAssistantRouter = router({
  chat: protectedProcedure
    .input(z.object({
      sessionId: z.string(),
      message: z.string().min(1),
    }))
    .mutation(async ({ input, ctx }) => {
      // Save user message
      await saveChatMessage({
        userId: ctx.user.id,
        sessionId: input.sessionId,
        role: "user",
        content: input.message,
      });

      // Get chat history
      const history = await getChatHistory(ctx.user.id, input.sessionId);

      // Get context data
      const [stats, recentOrders, recentRfqs] = await Promise.all([
        getDashboardStats(),
        listOrders(),
        listRfqs(),
      ]);

      const systemPrompt = `You are Icobo AI, the intelligent assistant for Icobo Group's enterprise platform — Icobo Flow. You are an expert in:
- Global commodity trading (metals, scrap, ferro alloys, chemicals, ores, bitumen)
- Supply chain management and logistics
- International trade terms (Incoterms, LC, documentation)
- Market analysis and price trends
- Procurement and sourcing strategies

Current Platform Data:
- Total Orders: ${stats?.totalOrders ?? 0}
- Active RFQs: ${stats?.activeRfqs ?? 0}
- Active Suppliers: ${stats?.totalSuppliers ?? 0}
- Active Buyers: ${stats?.totalBuyers ?? 0}
- Pending Shipments: ${stats?.pendingShipments ?? 0}

You help users with:
1. Understanding market trends and commodity prices
2. Procurement strategies and supplier recommendations
3. Order and shipment tracking queries
4. Document processing guidance
5. Trade compliance and documentation
6. General business intelligence

Be professional, concise, and data-driven. When you don't have specific data, provide general industry knowledge. Always maintain the perspective of a Dubai-based global commodity trading company.`;

      const messages = [
        { role: "system" as const, content: systemPrompt },
        ...history.slice(-20).map(h => ({
          role: h.role as "user" | "assistant",
          content: h.content,
        })),
      ];

      const response = await invokeLLM({ messages });
      const aiResponse = response.choices[0]?.message?.content as string || "I apologize, I'm unable to process your request right now. Please try again.";

      // Save assistant response
      await saveChatMessage({
        userId: ctx.user.id,
        sessionId: input.sessionId,
        role: "assistant",
        content: aiResponse,
      });

      return { response: aiResponse };
    }),
  history: protectedProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input, ctx }) => {
      return getChatHistory(ctx.user.id, input.sessionId);
    }),
});

// ─── MARKET INTELLIGENCE (AI) ───────────────────────────────
const marketIntelligenceRouter = router({
  analyze: protectedProcedure
    .input(z.object({
      commodity: z.string(),
      analysisType: z.enum(["price_forecast", "market_overview", "supply_chain_risk", "trade_flow"]),
    }))
    .mutation(async ({ input, ctx }) => {
      const typePrompts: Record<string, string> = {
        price_forecast: `Provide a detailed price forecast for ${input.commodity} for the next 1-3 months. Include current price trends, key factors affecting prices, and your prediction with confidence level. Format with clear sections.`,
        market_overview: `Provide a comprehensive market overview for ${input.commodity}. Include global supply/demand dynamics, major producing/consuming countries, recent market developments, and outlook. Format with clear sections.`,
        supply_chain_risk: `Analyze supply chain risks for ${input.commodity}. Include geopolitical risks, logistics disruptions, regulatory changes, and environmental factors. Rate each risk (High/Medium/Low) and suggest mitigation strategies.`,
        trade_flow: `Analyze global trade flows for ${input.commodity}. Include major export/import countries, trade routes, tariff impacts, and emerging market opportunities. Provide data-driven insights.`,
      };

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are an expert commodity market analyst for Icobo Group, a global materials and circular supply company. Provide detailed, data-driven analysis based on current market knowledge. Use specific numbers, percentages, and price ranges where possible. Structure your response with clear headings and bullet points.`,
          },
          {
            role: "user",
            content: typePrompts[input.analysisType],
          },
        ],
      });

      const analysis = response.choices[0]?.message?.content as string || "Unable to generate analysis.";

      // Cache the insight
      await saveAiInsight({
        type: input.analysisType === "price_forecast" ? "market_forecast" : 
              input.analysisType === "supply_chain_risk" ? "risk_assessment" :
              input.analysisType === "trade_flow" ? "trade_recommendation" : "market_forecast",
        title: `${input.analysisType.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}: ${input.commodity}`,
        content: analysis,
        commodity: input.commodity,
      });

      await logActivity({
        userId: ctx.user.id,
        action: "ai.market_analysis",
        entityType: "ai_insight",
        description: `Generated ${input.analysisType} for ${input.commodity}`,
      });

      return { analysis };
    }),
  insights: protectedProcedure
    .input(z.object({ type: z.string().optional() }).optional())
    .query(async ({ input }) => {
      return listAiInsights(input?.type);
    }),
});

// ─── ANALYTICS ──────────────────────────────────────────────
const analyticsRouter = router({
  generateReport: protectedProcedure
    .input(z.object({
      reportType: z.enum(["executive_summary", "procurement_analysis", "supplier_performance", "inventory_status", "trade_volume"]),
      period: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const [stats, orderList, supplierList, inventoryList] = await Promise.all([
        getDashboardStats(),
        listOrders(),
        listSuppliers(),
        listInventory(),
      ]);

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a business intelligence analyst for Icobo Group. Generate a professional ${input.reportType.replace(/_/g, " ")} report. Use the provided data to create actionable insights. Format with clear sections, key metrics, and recommendations.`,
          },
          {
            role: "user",
            content: `Generate a ${input.reportType.replace(/_/g, " ")} report.

Platform Data:
- Total Orders: ${stats?.totalOrders ?? 0}
- Active RFQs: ${stats?.activeRfqs ?? 0}
- Active Suppliers: ${stats?.totalSuppliers ?? 0}
- Active Buyers: ${stats?.totalBuyers ?? 0}
- Pending Shipments: ${stats?.pendingShipments ?? 0}
- Total Inventory: ${stats?.totalInventory ?? 0} MT

Orders: ${orderList.length} total
Suppliers: ${supplierList.length} total
Inventory Items: ${inventoryList.length} total

Provide a comprehensive report with:
1. Executive Summary
2. Key Metrics & KPIs
3. Trends & Patterns
4. Recommendations
5. Risk Factors`,
          },
        ],
      });

      const report = response.choices[0]?.message?.content as string || "Unable to generate report.";

      await logActivity({
        userId: ctx.user.id,
        action: "analytics.report_generated",
        entityType: "report",
        description: `Generated ${input.reportType} report`,
      });

      return { report };
    }),
});

// ─── COMBINED PLATFORM ROUTER ───────────────────────────────
export const platformRouter = router({
  dashboard: dashboardRouter,
  commodities: commoditiesRouter,
  suppliers: suppliersRouter,
  buyers: buyersRouter,
  rfqs: rfqsRouter,
  orders: ordersRouter,
  shipments: shipmentsRouter,
  documents: documentsRouter,
  inventory: inventoryRouter,
  ai: aiAssistantRouter,
  marketIntelligence: marketIntelligenceRouter,
  analytics: analyticsRouter,
});
