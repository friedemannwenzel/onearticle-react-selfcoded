import { api } from "convex/_generated/api";
import { fetchQuery } from "convex/nextjs"

export async function GET() {
  try {
    const articles = await fetchQuery(api.article.getForSitemap, {});
    
    return Response.json(articles, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('Failed to fetch articles:', error);
    return Response.json([], {
      status: 500,
      headers: {
        'Cache-Control': 'public, s-maxage=60',
      },
    });
  }
}
