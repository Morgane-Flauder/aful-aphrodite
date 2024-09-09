import React from "react";

import LastArticles from "@/src/components/blog/LastArticles";
import HomePage from "@/src/components/layout/HomePage";
import Page from "@/src/components/ui/Page";

export default function Home() {
  return (
    <Page>
      <HomePage />
      <LastArticles />
    </Page>
  );
}
