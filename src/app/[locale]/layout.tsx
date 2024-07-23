import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import React from "react";
import { deDE, enUS, frFR } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { NextIntlClientProvider, useMessages } from "next-intl";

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
      // TODO: adapt Clerk components to daisyUI theme
      // appearance={{
      //   elements: {
      //     card: "bg-info",
      //     headerTitle: "text-info-content",
      //     headerSubtitle: "text-info-content",
      //     //button__google: "bg-white",
      //     // formButtonPrimary: "bg-slate-500 hover:bg-slate-400 text-sm",
      //   },
      // }}
    >
      <html lang={locale}>
        <body className={cn(inter.className)}>
          <NextIntlClientProvider messages={messages}>
            <ReactQueryProvider>
              <Header />
              <main className="mx-auto flex min-h-dvh w-full flex-col items-center justify-between pt-24 md:pt-32">
                <div className="w-full max-w-screen-xl px-5 py-8 sm:px-8 sm:py-16">
                  {children}
                </div>
                <Footer />
              </main>
            </ReactQueryProvider>
          </NextIntlClientProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
