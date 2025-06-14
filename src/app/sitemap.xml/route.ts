import { api } from "convex/_generated/api";
import { fetchQuery } from "convex/nextjs";

export const revalidate = 3600; // regenerate every hour

function xmlEscape(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.onearticle.xyz";

  let articles: { slug: string; publishedAt: string }[] = [];
  try {
    articles = await fetchQuery(api.article.getForSitemap, {});
  } catch (err) {
    // fall back – sitemap with only static pages
    console.error("Failed to load articles for sitemap", err);
  }

  const pages = [
    {
      loc: `${baseUrl}/`,
      lastmod: new Date().toISOString(),
      changefreq: "daily",
      priority: "1.0",
    },
    {
      loc: `${baseUrl}/about`,
      lastmod: new Date().toISOString(),
      changefreq: "monthly",
      priority: "0.5",
    },
    {
      loc: `${baseUrl}/articles`,
      lastmod: new Date().toISOString(),
      changefreq: "daily",
      priority: "1.0",
    },
    ...articles.map((a) => ({
      loc: `${baseUrl}/articles/${xmlEscape(a.slug)}`,
      lastmod: new Date(a.publishedAt).toISOString(),
      changefreq: "yearly",
      priority: "0.7",
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages
      .map(({ loc, lastmod, changefreq, priority }) => {
        return `  <url>\n` +
          `    <loc>${loc}</loc>\n` +
          `    <lastmod>${lastmod}</lastmod>\n` +
          `    <changefreq>${changefreq}</changefreq>\n` +
          `    <priority>${priority}</priority>\n` +
          `  </url>`;
      })
      .join("\n") +
    `\n</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
} 