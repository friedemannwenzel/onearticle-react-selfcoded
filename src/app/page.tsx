"use client";

import ArticleCard from "@/components/layout/articlecard";
import Section1 from "@/components/sections/Section1";

export default function Home() {
  return (
    <>
    <Section1></Section1>
    <div className="py-5">
      <ArticleCard></ArticleCard>
    </div> 
    </>
  );
}
