import React from "react";

import LastArticles from "@/src/components/blog/LastArticles";
import Hero from "@/src/components/layout/Hero";
import Page from "@/src/components/ui/Page";

export default function Home() {
  return (
    <Page>
      <Hero />
      <LastArticles />
    </Page>
  );
}
