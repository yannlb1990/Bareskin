import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Bare Skin & Aesthetics | Gold Coast & Northern Rivers",
  description: "Premium skin treatments, advanced facials, and holistic skincare solutions in Currumbin, Gold Coast. Serving Gold Coast and Northern Rivers clients with professional aesthetic treatments.",
  keywords: "skin treatments Gold Coast, facials Currumbin, skin needling Gold Coast, aesthetic clinic Northern Rivers, holistic skincare Gold Coast, microneedling Gold Coast, skin rejuvenation",
  openGraph: {
    title: "Bare Skin & Aesthetics | Gold Coast & Northern Rivers",
    description: "Premium skin treatments and holistic skincare solutions in Currumbin, Gold Coast",
    type: "website",
    locale: "en_AU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Playfair+Display:wght@400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
