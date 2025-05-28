import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  article: defineTable({
    slug: v.string(), 
    title: v.string(),
    description: v.string(),
    author: v.optional(v.string()),
    publishedAt: v.string(),
    tags: v.optional(v.array(v.string())),
    content: v.string(),
  }) 
});
