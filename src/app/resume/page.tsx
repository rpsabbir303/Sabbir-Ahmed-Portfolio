import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ResumePage } from "@/components/resume/ResumePage";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { profile } from "@/data/profile";
import { absoluteUrl } from "@/lib/site-url";
import { pageSocialMetadata } from "@/lib/seo-metadata";

const resumeTitle = `Resume — ${profile.name}`;
const resumeDescription = `Professional resume of ${profile.name}, ${profile.role}. Experience, live products, skills, certifications, education, and contact details.`;

export const metadata: Metadata = {
  title: "Resume",
  description: resumeDescription,
  keywords: [
    "MD Sabbir Ahmed resume",
    "Lead UI/UX Designer resume",
    "Product designer portfolio",
    "UI UX Bangladesh",
    "Vertex Software and Tech Inc.",
  ],
  alternates: {
    canonical: "/resume",
  },
  ...pageSocialMetadata(resumeTitle, resumeDescription, "/resume"),
};

export default function ResumeRoutePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: absoluteUrl("/") },
          { name: "Resume", path: absoluteUrl("/resume") },
        ]}
      />
      <Header />
      <ResumePage />
      <Footer />
    </>
  );
}
