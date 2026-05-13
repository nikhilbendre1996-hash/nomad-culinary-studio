import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { onlyActive: v.optional(v.boolean()) },
  handler: async (ctx, args) => {
    let q = ctx.db.query("campaigns");
    
    if (args.onlyActive) {
      q = q.filter((q) => q.eq(q.field("isActive"), true));
    }
    
    const campaigns = await q.collect();
    return campaigns.sort((a, b) => a.order - b.order);
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    order: v.number(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("campaigns", args);
  },
});

export const update = mutation({
  args: {
    id: v.id("campaigns"),
    title: v.optional(v.string()),
    order: v.optional(v.number()),
    isActive: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

export const remove = mutation({
  args: { id: v.id("campaigns") },
  handler: async (ctx, args) => {
    // Get all associated frames and delete them too
    const frames = await ctx.db
      .query("frames")
      .withIndex("by_campaign", (q) => q.eq("campaignId", args.id))
      .collect();
      
    for (const frame of frames) {
      await ctx.db.delete(frame._id);
    }

    await ctx.db.delete(args.id);
  },
});
