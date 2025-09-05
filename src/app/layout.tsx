import fs from "fs";
import path from "path";
import "./globals.css";
import React from "react";
import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import nextIntlConfig from "@/next-intl.config";

export default async function RootLayout({
                                             params,
                                             children,
                                         }: Readonly<{
    params: Promise<{ locale?: string }>;
    children: React.ReactNode;
}>) {
    const resolvedParams = await params;
    const locale = resolvedParams?.locale || "hy";
    const filePath = path.join(process.cwd(), `public/locales/${locale}/${locale}.json`);

    let messages = {};
    try {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        messages = JSON.parse(fileContent);
    } catch (error) {
        console.error(`❌ Translation file not found: ${filePath}`, error);
    }

    return (
        <html lang={locale}>
        <head>
            {/* Google Analytics */}
            <Script
                src="https://www.googletagmanager.com/gtag/js?id=G-G9ZQ947748"
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-G9ZQ947748');
          `}
            </Script>

            {/* Microsoft Clarity */}
            <Script id="ms-clarity" strategy="afterInteractive">
                {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "sgunthecuh");
          `}
            </Script>
        </head>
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
