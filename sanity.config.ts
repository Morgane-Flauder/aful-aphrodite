"use client";

/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/app/admin/[[...tool]]/page.tsx` route
 */
import { CodeIcon, RocketIcon } from "@sanity/icons";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import { apiVersion, projectId } from "./sanity/env";
import { schema } from "./sanity/schema";

export default defineConfig([
  {
    title: "Aphrodite Admin Production",
    basePath: "/admin/production",
    projectId,
    dataset: "production",
    name: "production-workspace",
    icon: RocketIcon,
    // Add and edit the content schema in the './sanity/schema' folder
    schema,
    plugins: [
      structureTool(),
      // Vision is a tool that lets you query your content with GROQ in the studio
      // https://www.sanity.io/docs/the-vision-plugin
      visionTool({ defaultApiVersion: apiVersion }),
    ],
  },
  {
    title: "Aphrodite Admin Staging",
    basePath: "/admin/staging",
    projectId,
    dataset: "staging",
    name: "staging-workspace",
    icon: CodeIcon,
    schema,
    plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],
  },
]);
