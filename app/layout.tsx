import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar }              from "@/components/layout/Navbar";
import { Footer }              from "@/components/layout/Footer";
import { CustomCursor }        from "@/components/layout/CustomCursor";
import { SmoothScrollProvider }from "@/providers/SmoothScrollProvider";
import { SITE_TITLE, SITE_DESC, SITE_URL } from "@/constants";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESC,
  metadataBase: new URL(SITE_URL),
  keywords: ["Full-Stack Developer","React","Next.js","TypeScript","Node.js","SaaS","Vamshi Shyamala","Hyderabad"],
  authors: [{ name: "Vamshi Shyamala" }],
  creator: "Vamshi Shyamala",
  openGraph: {
    title: SITE_TITLE, description: SITE_DESC, url: SITE_URL,
    siteName: "Vamshi Shyamala Portfolio", locale: "en_US", type: "website",
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESC },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect first, then the actual font link — same order as original HTML */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=Geist+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SmoothScrollProvider>
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
