import type { Metadata, Viewport } from "next";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import { translations } from "@/lib/content";
import { SITE_URL, ORG_URL } from "@/lib/site";
import "./globals.css";

const m = translations.id.meta;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: m.title,
  description: m.description,
  applicationName: "Cineva Group",
  authors: [{ name: "Cineva Group", url: ORG_URL }],
  keywords: [
    "Cineva Group",
    "komunitas open source",
    "open source community",
    "software development",
    "software engineering",
    "software engineer",
    "Cineva Stream",
    "aplikasi streaming film",
    "Flutter",
    "Next.js",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    siteName: "Cineva Group",
    title: m.title,
    description: m.description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Cineva Group" }],
  },
  twitter: {
    card: "summary_large_image",
    title: m.title,
    description: m.description,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F5F7FA",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const jsonLdOrg = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Cineva Group",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-mark.png`,
  description: m.description,
  sameAs: [ORG_URL],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <LanguageProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          {children}
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
      </body>
    </html>
  );
}
