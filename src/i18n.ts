import { notFound } from "next/navigation";
import deepmerge from "deepmerge";
import { getRequestConfig } from "next-intl/server";

import { locales } from "@/src/lib/locales";

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale)) notFound();

  const defaultMessages = await import(`../messages/fr.json`);
  const userMessages = (await import(
    `../messages/${locale}.json`
  )) as typeof defaultMessages;
  const messages = deepmerge(defaultMessages.default, userMessages.default);

  return {
    messages,
  };
});
