import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { homeDescription, homeTitle, siteName, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  category: "business",
  creator: "Docs 運営事務局",
  publisher: "Docs 運営事務局",
  title: {
    default: homeTitle,
    template: `%s | ${siteName}`,
  },
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
    siteName,
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Docs - AIドキュメント生成ツール",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <AuthProvider>
          <div className="app-shell">
            <SiteHeader />
            <main className="page-shell">{children}</main>
            <Footer />
            <AnalyticsConsent />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
