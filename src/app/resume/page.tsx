import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ResumePage } from "@/components/resume/ResumePage";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Resume — ${site.name}`,
  description: `Professional resume of ${profile.name}, ${profile.role}. Experience, live products, skills, certifications, education, and contact details.`,
  keywords: [
    "MD Sabbir Ahmed resume",
    "Lead UI/UX Designer resume",
    "Product designer portfolio",
    "UI UX Bangladesh",
    "Vertex Software and Tech Inc.",
  ],
};

export default function ResumeRoutePage() {
  return (
    <>
      <Header />
      <ResumePage />
      <Footer />
    </>
  );
}
