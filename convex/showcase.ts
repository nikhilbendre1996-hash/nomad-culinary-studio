import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const listServices = query({
  args: {},
  handler: async (ctx) => {
    const services = await ctx.db.query("showcaseServices").withIndex("by_order").collect();
    return services;
  },
});

export const initServices = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("showcaseServices").collect();
    if (existing.length === 0) {
      const defaultServices = [
        {
          name: "product story-telling",
          note: "Object-led compositions highlighting premium texture, light, and finish control to build brand narrative.",
          order: 1,
        },
        {
          name: "digital ads",
          note: "High-performance campaign frames engineered for storefront conversion, launches, and paid social drops.",
          order: 2,
        },
        {
          name: "recipe content",
          note: "Step-by-step culinary captures focused on ingredient clarity, preparation flow, and recipe recall.",
          order: 3,
        },
        {
          name: "food styling",
          note: "Artful culinary composition and detail styling tailored for editorial, campaign, and advertising sets.",
          order: 4,
        },
        {
          name: "f&b content",
          note: "Cinematic editorial coverage for ambitious food and beverage brands, highlighting flavor and craft.",
          order: 5,
        },
        {
          name: "stop-motion animations",
          note: "Rhythmic motion systems built for seamless ingredient loops, transitions, and social-first storytelling.",
          order: 6,
        },
      ];
      const serviceIds = [];
      for (const service of defaultServices) {
        const id = await ctx.db.insert("showcaseServices", service);
        serviceIds.push({ name: service.name, id });
      }
      return serviceIds;
    }
    return existing.map(s => ({ name: s.name, id: s._id }));
  },
});

export const updateService = mutation({
  args: {
    id: v.id("showcaseServices"),
    note: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { note: args.note });
  },
});

export const listItems = query({
  args: { serviceId: v.optional(v.id("showcaseServices")) },
  handler: async (ctx, args) => {
    const { serviceId } = args;
    let items;
    if (serviceId) {
      items = await ctx.db
        .query("showcaseItems")
        .withIndex("by_serviceId", (q) => q.eq("serviceId", serviceId))
        .collect();
    } else {
      items = await ctx.db.query("showcaseItems").collect();
    }

    // Fetch URLs for images
    const itemsWithUrls = await Promise.all(
      items.map(async (item) => ({
        ...item,
        imageUrl: await ctx.storage.getUrl(item.imageId),
      }))
    );

    return itemsWithUrls.sort((a, b) => a.order - b.order);
  },
});

export const createItem = mutation({
  args: {
    title: v.string(),
    serviceId: v.id("showcaseServices"),
    note: v.string(),
    imageId: v.id("_storage"),
    order: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("showcaseItems", args);
  },
});

export const removeItem = mutation({
  args: { id: v.id("showcaseItems") },
  handler: async (ctx, args) => {
    const item = await ctx.db.get(args.id);
    if (item) {
      await ctx.db.delete(args.id);
    }
  },
});

export const reorderItems = mutation({
  args: {
    serviceId: v.id("showcaseServices"),
    orderedIds: v.array(v.id("showcaseItems")),
  },
  handler: async (ctx, args) => {
    for (let i = 0; i < args.orderedIds.length; i++) {
      const id = args.orderedIds[i];
      const item = await ctx.db.get(id);
      if (item && item.serviceId === args.serviceId) {
        await ctx.db.patch(id, { order: i + 1 });
      }
    }
  },
});

export const updateItem = mutation({
  args: {
    id: v.id("showcaseItems"),
    title: v.optional(v.string()),
    note: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

