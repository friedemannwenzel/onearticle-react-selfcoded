import { fetchQuery } from "convex/nextjs"
import { api } from "convex/_generated/api"
import { Metadata } from "next";
import ArticleContent from "@/components/ArticleContent";



type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params}: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await fetchQuery(api.article.getBySlug, { slug });  

  if (!article) {
    return {
      title: "Not Found",
      description: "This article does not exist."
    }
  }

  return {
    title: article.title,
    description: article.description,
  }
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({params}: PageProps) {
  const { slug } = await params;
  return <ArticleContent slug={slug}/>
}

