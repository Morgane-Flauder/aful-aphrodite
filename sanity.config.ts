"use client";

/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/app/admin/[[...tool]]/page.tsx` route
 */
import { CodeIcon, RocketIcon } from "@sanity/icons";
import { visionTool } from "@sanity/vision";
import { defineConfig, DocumentActionProps } from "sanity";
import { structureTool } from "sanity/structure";

import { customStructure } from "./deskStructure";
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
      structureTool({ structure: customStructure }),
      // Vision is a tool that lets you query your content with GROQ in the studio
      // https://www.sanity.io/docs/the-vision-plugin
      visionTool({ defaultApiVersion: apiVersion }),
    ],
    document: {
      actions: (documentActions) =>
        documentActions.map((originalAction) =>
          originalAction.action === "delete" ||
          originalAction.action === "unpublish" ||
          originalAction.action === "duplicate"
            ? (props: DocumentActionProps) =>
                props.type === "homePage" ? null : originalAction(props)
            : originalAction,
        ),
    },
  },
  {
    title: "Aphrodite Admin Staging",
    basePath: "/admin/staging",
    projectId,
    dataset: "staging",
    name: "staging-workspace",
    icon: CodeIcon,
    schema,
    plugins: [
      structureTool({ structure: customStructure }),
      visionTool({ defaultApiVersion: apiVersion }),
    ],
    document: {
      actions: (documentActions) =>
        documentActions.map((originalAction) =>
          originalAction.action === "delete" ||
          originalAction.action === "unpublish" ||
          originalAction.action === "duplicate"
            ? (props: DocumentActionProps) =>
                props.type === "homePage" ? null : originalAction(props)
            : originalAction,
        ),
    },
  },
]);
