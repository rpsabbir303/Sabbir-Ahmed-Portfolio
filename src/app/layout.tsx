import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { PersonJsonLd } from "@/components/layout/PersonJsonLd";
import { WebsiteJsonLd } from "@/components/seo/WebsiteJsonLd";
import { HashScrollHandler } from "@/components/layout/navigation/HashScrollHandler";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  adjustFontFallback: true,
});

const siteTitle = `${profile.name} — ${profile.role}`;
const siteDescription = `${profile.summary} ${profile.summarySecondary}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteTitle,
    template: `%s — ${profile.name}`,
  },
  description: siteDescription,
  keywords: [
    "MD. Sabbir Ahmed",
    "Lead UI/UX Designer",
    "Product Designer",
    "UI UX Bangladesh",
    "B2B SaaS design",
    "Vertex Software",
  ],
  authors: [{ name: site.name, url: SITE_URL }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: profile.name,
    emails: [site.email],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  other: {
    "contact:email": site.email,
    "contact:phone_number": site.phoneE164,
    "contact:locality": site.address,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-ambient font-sans text-foreground">
        <a
          href="#main-content"
          className="skip-link"
        >
          Skip to content
        </a>
        <PersonJsonLd />
        <WebsiteJsonLd />
        <HashScrollHandler />
        {children}
      </body>
    </html>
  );
}
