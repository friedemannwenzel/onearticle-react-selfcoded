import { MetadataRoute } from "next";

// Revalidate sitemap once per hour (3600 seconds)
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.onearticle.xyz"; 

  let articles: { slug: string; publishedAt: string }[] = [];

  try {
    const res = await fetch(`${baseUrl}/api/articles`, {
      next: { revalidate: 3600 }
    });
    
    if (res.ok) {
      articles = await res.json();
    }
  } catch (error) {
    console.error('Failed to fetch articles for sitemap:', error);
  }

  const staticPages = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date().toISOString(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: new Date().toISOString(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
  ];

  const articlePages = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: new Date(article.publishedAt).toISOString(),
    changeFrequency: "yearly" as const,
    priority: 0.7, 
  }));

  return [...staticPages, ...articlePages];
}
