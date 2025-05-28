import { v } from "convex/values"
import { query } from "./_generated/server";

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("article").collect();
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("article")
      .filter((q) => q.eq(q.field("slug"), args.slug))
      .first();
  },
})
