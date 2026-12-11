import type { Metadata } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import HolidayNotice from "@/components/HolidayNotice";
import EnquiryProvider from "@/components/EnquiryProvider";
import JsonLd from "@/components/JsonLd";
import { AnalyticsHead, AnalyticsNoScript } from "@/components/Analytics";
import { siteGraph } from "@/lib/structured-data";
import { site } from "@/lib/site";
import { getCategories, getSocialLinks } from "@/lib/catalog";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  // Google Search Console ownership (renders <meta name="google-site-verification">).
  verification: { google: "pB8S5vSjkr_c9BURD1CeAPQyltwwV0uFhtDGQYHEgxI" },
  metadataBase: new URL(site.url),
  title: {
    // ≤60 chars so Google shows it whole
    default: `Printing & Branding Company in Nairobi | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.metaDescription,
  keywords: [
    "2027 diaries Kenya",
    "corporate diaries Nairobi",
    "branded notebooks Kenya",
    "executive notebooks Nairobi",
    "printing company Nairobi",
    "large format printing Kenya",
    "banner printing Kenya",
    "corporate gifts Nairobi",
    "promotional products Kenya",
    "branded merchandise Kenya",
    "corporate branding Nairobi",
    "event branding Kenya",
    "campaign printing Kenya",
    "Hensa Solutions",
  ],
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    siteName: site.name,
    title: `${site.name} | Printing, Branding & Corporate Gifts in Nairobi`,
    description: site.metaDescription,
    url: site.url,
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Printing & Branding in Nairobi, Kenya`,
    description: site.metaDescription,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [categories, socials] = await Promise.all([
    getCategories(),
    getSocialLinks(),
  ]);
  return (
    <html lang="en" className="h-full">
      <body
        className={`${bricolage.variable} ${hanken.variable} ${plexMono.variable} min-h-full flex flex-col antialiased`}
      >
        <AnalyticsNoScript />
        <AnalyticsHead />
        <JsonLd data={siteGraph(socials.filter((x) => x.platform !== "whatsapp").map((x) => x.url))} />
        <EnquiryProvider>
          <Header categories={categories} />
          <main className="flex-1">{children}</main>
          <Footer categories={categories} socials={socials} />
          <WhatsAppFloat />
          <HolidayNotice />
        </EnquiryProvider>
      </body>
    </html>
  );
}
