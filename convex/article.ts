import { v } from "convex/values"
import { query } from "./_generated/server";

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("article").collect();
  },
});

export const getForSitemap = query({
  args: {},
  handler: async (ctx) => {
    const articles = await ctx.db.query("article").collect();
    return articles.map((article) => ({
      slug: article.slug,
      // Assuming 'publishedAt' is a timestamp field on your article document.
      // If not, you might want to use article._creationTime
      publishedAt: article.publishedAt, 
    }));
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
