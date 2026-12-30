import { certification, education, experience } from "@/data/experience";
import { profile, profileAchievements, profileStats } from "@/data/profile";
import { designTools, skillGroups } from "@/data/skills";
import { site } from "@/data/site";

export const resumeHero = {
  name: profile.name,
  title: profile.role,
  position: `${profile.role} at ${profile.company}`,
  intro: `${profile.summary} ${profile.summarySecondary}`,
  stats: profileStats,
} as const;

export const resumeSummary = {
  text: profile.summary,
  text2: profile.summarySecondary,
  goal: profile.goal,
} as const;

export const resumeProfileInfo = [
  { label: "Location", value: profile.address },
  { label: "Role", value: profile.role },
  { label: "Company", value: profile.company },
  { label: "Availability", value: profile.availability },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  {
    label: "Portfolio",
    value: profile.portfolioLabel,
    href: profile.portfolioUrl,
  },
] as const;

export const resumeTimeline = experience.map((item) => ({
  year: item.period,
  title: `${item.title} · ${item.company}`,
  description: [
    item.employment,
    item.location,
    item.responsibilities.join(" "),
  ]
    .filter(Boolean)
    .join(" · "),
}));

export const resumeSkills = skillGroups;

export const resumeTools = designTools.map((tool) => ({
  id: tool.id,
  name: tool.name,
}));

export const resumeAchievements = profileAchievements;

export const resumeTestimonials = [
  "Sabbir consistently delivered high-quality design work with attention to every detail.",
  "Great communication, excellent UX thinking, and strong collaboration skills.",
  "One of the most reliable designers we've worked with.",
] as const;

export const resumeEducation = education;

export const resumeCertification = certification;

export const resumeSocialLinks = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: `tel:${site.phoneE164}` },
  { label: "Location", value: site.address },
  {
    label: "Portfolio",
    value: profile.portfolioLabel,
    href: profile.portfolioUrl,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/rpsabbir303",
    href: site.social.linkedin,
  },
  {
    label: "Behance",
    value: "behance.net/rpsabbir303",
    href: site.social.behance,
  },
  {
    label: "Dribbble",
    value: "dribbble.com/rpsabbir303",
    href: site.social.dribbble,
  },
] as const;
