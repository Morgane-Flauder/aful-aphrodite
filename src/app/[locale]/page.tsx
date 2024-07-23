import React from "react";

import LastArticles from "@/src/components/blog/LastArticles";
import Hero from "@/src/components/layout/Hero";

export default function Home() {
  return (
    <div className="flex flex-col gap-16">
      <Hero />
      <LastArticles />
    </div>
  );
}
