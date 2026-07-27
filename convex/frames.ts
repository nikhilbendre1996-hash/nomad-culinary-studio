import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { campaignId: v.id("campaigns") },
  handler: async (ctx, args) => {
    const frames = await ctx.db
      .query("frames")
      .withIndex("by_campaign", (q) => q.eq("campaignId", args.campaignId))
      .collect();
      
    // Fetch URLs for images
    const framesWithUrls = await Promise.all(
      frames.map(async (frame) => ({
        ...frame,
        imageUrl: await ctx.storage.getUrl(frame.imageId),
      }))
    );
      
    return framesWithUrls.sort((a, b) => a.order - b.order);
  },
});

export const create = mutation({
  args: {
    campaignId: v.id("campaigns"),
    title: v.string(),
    category: v.string(),
    format: v.string(),
    note: v.string(),
    imageId: v.id("_storage"),
    order: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("frames", args);
  },
});

export const update = mutation({
  args: {
    id: v.id("frames"),
    title: v.optional(v.string()),
    category: v.optional(v.string()),
    format: v.optional(v.string()),
    note: v.optional(v.string()),
    imageId: v.optional(v.id("_storage")),
    order: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

export const remove = mutation({
  args: { id: v.id("frames") },
  handler: async (ctx, args) => {
    const frame = await ctx.db.get(args.id);
    if (frame) {
      await ctx.db.delete(args.id);
    }
  },
});

export const reorder = mutation({
  args: {
    campaignId: v.id("campaigns"),
    orderedIds: v.array(v.id("frames")),
  },
  handler: async (ctx, args) => {
    for (let i = 0; i < args.orderedIds.length; i++) {
      const id = args.orderedIds[i];
      const frame = await ctx.db.get(id);
      if (frame && frame.campaignId === args.campaignId) {
        await ctx.db.patch(id, { order: i + 1 });
      }
    }
  },
});

