import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { PortfolioExperience } from "@/components/portfolio/PortfolioExperience";
import { profile } from "@/data/profile";
import { absoluteUrl } from "@/lib/site-url";
import { pageSocialMetadata } from "@/lib/seo-metadata";

const portfolioTitle = `Portfolio — ${profile.name}`;
const portfolioDescription = `Selected product design case studies by ${profile.name}, ${profile.role}, covering mobile apps, healthcare, automotive, ride sharing, and EV charging.`;

export const metadata: Metadata = {
  title: "Portfolio",
  description: portfolioDescription,
  alternates: {
    canonical: "/portfolio",
  },
  ...pageSocialMetadata(portfolioTitle, portfolioDescription, "/portfolio"),
};

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: absoluteUrl("/") },
          { name: "Portfolio", path: absoluteUrl("/portfolio") },
        ]}
      />
      <main id="main-content">
        <PortfolioExperience />
      </main>
      <Footer />
    </>
  );
}
