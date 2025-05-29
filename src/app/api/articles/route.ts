 import { api } from "convex/_generated/api";
 import { fetchQuery } from "convex/nextjs"


 export async function GET() {
   const article = await fetchQuery(api.article.get, {});
   return Response.json(article);
 }
