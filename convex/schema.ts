import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  campaigns: defineTable({
    title: v.string(),
    order: v.number(),
    isActive: v.boolean(),
  }),
  frames: defineTable({
    campaignId: v.id("campaigns"),
    title: v.string(),
    category: v.string(),
    format: v.string(),
    note: v.string(),
    imageId: v.id("_storage"),
    order: v.number(),
  }).index("by_campaign", ["campaignId"]),
  contacts: defineTable({
    name: v.string(),
    email: v.string(),
    message: v.string(),
    createdAt: v.number(),
  }),
  showcaseServices: defineTable({
    name: v.string(),
    note: v.string(),
    order: v.number(),
  }).index("by_order", ["order"]),
  showcaseItems: defineTable({
    title: v.string(),
    serviceId: v.id("showcaseServices"),
    note: v.string(),
    imageId: v.id("_storage"),
    order: v.number(),
  }).index("by_serviceId", ["serviceId"]),
});
