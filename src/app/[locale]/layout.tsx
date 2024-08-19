import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import React from "react";
import { deDE, enUS, frFR } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { NextIntlClientProvider, useMessages } from "next-intl";
import { ThemeProvider } from "next-themes";

import Footer from "@/src/components/layout/Footer";
import Header from "@/src/components/layout/Header";
import ReactQueryProvider from "@/src/components/providers/ReactQueryProvider";
import { cn } from "@/src/lib/utils";

import Favicon from "/public/favicon.ico";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aphrodite",
  description: "Site de l'AFUL d'Aphrodite Village",
  icons: [{ rel: "icon", url: Favicon.src }],
};

export default function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  const messages = useMessages();

  return (
    <ClerkProvider
      afterSignOutUrl="/"
      localization={locale === "de" ? deDE : locale === "en" ? enUS : frFR}
      appearance={{
        elements: {
          card: "bg-base-300",
          userButtonPopoverMain: "bg-base-300",
          headerTitle: "text-base-content",
          headerSubtitle: "text-base-content",
          button__google: "btn btn-neutral",
          formFieldLabel: "text-base-content",
          dividerText: "text-base-content",
          dividerLine: "bg-base-content opacity-30",
          formButtonPrimary: "btn btn-primary border-none btn-sm",
          formButtonReset: "btn btn-ghost btn-sm",
          scrollBox: "bg-base-300",
          actionCard: "bg-base-200",
          menuList: "bg-base-200",
          page: "text-base-content",
          navbar: {
            background: "var(--fallback-b2,oklch(var(--b2)))",
          },
          userButtonPopoverFooter: {
            "--tw-bg-opacity": 1,
            background:
              "var(--fallback-b2,oklch(var(--b2)/var(--tw-bg-opacity)))",
          },
          footer: {
            "--tw-bg-opacity": 1,
            background:
              "var(--fallback-b2,oklch(var(--b2)/var(--tw-bg-opacity)))",
          },
          formFieldInput: {
            "--tw-bg-opacity": 1,
            background:
              "var(--fallback-b2,oklch(var(--b2)/var(--tw-bg-opacity)))",
          },
        },
      }}
    >
      <html lang={locale} suppressHydrationWarning>
        <body className={cn(inter.className)}>
          <NextIntlClientProvider messages={messages}>
            <ReactQueryProvider>
              <ThemeProvider themes={["dark", "light"]}>
                <Header />
                <main className="mx-auto flex min-h-dvh w-full flex-col items-center justify-between pt-24 md:pt-32">
                  <div className="w-full max-w-screen-xl px-5 py-8 sm:px-8 sm:py-16">
                    {children}
                  </div>
                  <Footer />
                </main>
              </ThemeProvider>
            </ReactQueryProvider>
          </NextIntlClientProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
