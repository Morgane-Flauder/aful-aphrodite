import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import React from "react";
import { NextIntlClientProvider, useMessages } from "next-intl";

import Footer from "@/src/components/layout/Footer";
import Header from "@/src/components/layout/Header";
import ReactQueryProvider from "@/src/components/providers/ReactQueryProvider";
import { cn } from "@/src/lib/utils";

import Favicon from "/public/favicon.ico";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aphrodite Demo",
  description: "Next demo",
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
    <html lang={locale}>
      <body
        className={cn(
          inter.className,
          //"transition-colors duration-700 ease-in-out",
        )}
      >
        <NextIntlClientProvider messages={messages}>
          <ReactQueryProvider>
            <Header />
            <div className="mx-auto flex min-h-dvh w-full flex-col items-center justify-between pt-20">
              <main className="w-full max-w-screen-xl px-5 py-8 sm:px-8 sm:py-10">
                {children}
              </main>
              <Footer />
            </div>
          </ReactQueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
