"use client" 
import { useQuery } from "convex/react"
import { api } from "convex/_generated/api"
import ReactMarkdown from "react-markdown"
import { notFound } from "next/navigation"
import { Loader2 } from "lucide-react";

export default function ArticleContent({slug}: {slug: string}) {
  const article = useQuery(api.article.getBySlug, { slug });

  if (article === undefined) return <div className="flex items-center justify-center h-screen"><Loader2 className="animate-spin"/></div>
  if (article === null) return notFound();

  return(
    <div className="py-12 mb-8 max-w-2xl mx-auto prose dark:prose-invert">
      <ReactMarkdown>{article.content}</ReactMarkdown>
    </div>
  )
}
