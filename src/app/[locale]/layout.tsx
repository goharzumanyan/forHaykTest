import React from "react";
import path from "path";
import fs from "fs/promises";
import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import nextIntlConfig from "@/next-intl.config";


export default async function RootLayout({
                                             params,
                                             children,
                                         }: {
    params: Promise<{ locale: string }>;
    children: React.ReactNode;
}) {
    const resolvedParams = await params;
    const locale = resolvedParams?.locale || "hy";
    const filePath = path.join(process.cwd(), `public/locales/${locale}/${locale}.json`);

    let messages = {};
    try {
        const fileContent = await fs.readFile(filePath, "utf-8");
        messages = JSON.parse(fileContent);
    } catch (error) {
        console.error(`❌ Translation file not found: ${filePath}`, error);
    }

    return (
      <html lang={locale}>
      <body>
      <NextIntlClientProvider messages={messages}>
          {children}
      </NextIntlClientProvider>
      </body>
      </html>
    );
}

export async function generateStaticParams() {
    return nextIntlConfig.locales.map((locale) => ({ locale }));
}