import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FCFBF9",
};

const socialPreviewImage = {
  url: "/opengraph-image?rev=20261204-seo",
  width: 1200,
  height: 630,
  alt: "KITTY CORP Digital Solutions — business website and e-commerce development.",
};

const siteTitle = "Business Website & E-commerce Development | KITTY CORP Digital Solutions";
const siteDescription =
  "KITTY CORP Digital Solutions builds responsive business websites and e-commerce experiences for companies in India and worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL("https://business.thekittycorp.com"),
  title: {
    default: siteTitle,
    template: "%s | KITTY CORP Digital Solutions",
  },
  description: siteDescription,
  keywords: [
    "business website development",
    "website development India",
    "e-commerce website development",
    "custom web development",
    "KITTY CORP Digital Solutions",
  ],
  alternates: { canonical: "https://business.thekittycorp.com/" },
  applicationName: "KITTY CORP Digital Solutions",
  authors: [{ name: "KITTY CORP", url: "https://thekittycorp.com" }],
  creator: "KITTY CORP",
  publisher: "KITTY CORP",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://business.thekittycorp.com/",
    siteName: "KITTY CORP Digital Solutions",
    title: siteTitle,
    description: siteDescription,
    images: [socialPreviewImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [socialPreviewImage],
    creator: "@KittyCorphq",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body className="antialiased font-sans">
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-9V2T4Z9RJP"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if (!window.location.pathname.startsWith('/admin')) {
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-9V2T4Z9RJP', {
                  page_path: window.location.pathname,
                });
              }
            `,
          }}
        />
        {children}
        <StickyWhatsApp />
      </body>
    </html>
  );
}
