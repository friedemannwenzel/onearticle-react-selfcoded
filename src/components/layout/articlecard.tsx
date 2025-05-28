import { useQuery } from "convex/react" 
import { api } from "convex/_generated/api"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "../ui/card";
import Link from "next/link";

export default function ArticleCard(){
  const article = useQuery(api.article.get);
  return(
    <div className="max-w-3xl mx-auto gap-3 grid grid-cols-3">
      {article?.map(({_id, title, author, description, slug}) =>
        <Card key={_id} className="py-3 ">
          <Link href={`/articles/${slug}`}>
          <CardHeader className="hover:underline min-h-26" >
            <CardTitle className="text-xl leading-tight">{title}</CardTitle>
          </CardHeader>
          </Link>
          <CardContent >
            <p className="text-sm leading-tight min-h-22">{description}</p>
          </CardContent>
          <CardFooter className="text-sm text-gray-400">{author}</CardFooter>
        </Card>
      )}
    </div>
  )
}
