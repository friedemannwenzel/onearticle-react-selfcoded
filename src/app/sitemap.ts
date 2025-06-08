import { MetadataRoute } from "next";

export const dynamic = "force-dynamic";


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
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
  ];

  const articlePages = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "yearly" as const,
    priority: 0.7, 
  }));

  return [...staticPages, ...articlePages];
}
