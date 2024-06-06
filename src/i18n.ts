import { notFound } from "next/navigation";
import deepmerge from "deepmerge";
import { getRequestConfig } from "next-intl/server";

import { locales } from "@/src/lib/locales";

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) notFound();

  const userMessages = (await import(`../messages/${locale}.json`)).default;
  const defaultMessages = (await import(`../messages/fr.json`)).default;
  const messages = deepmerge(defaultMessages, userMessages);

  return {
    messages,
  };
});
