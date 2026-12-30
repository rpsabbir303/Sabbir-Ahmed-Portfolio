import { experience } from "@/data/experience";
import { profile, profileStats } from "@/data/profile";
import { aboutSkills, designTools } from "@/data/skills";

export { aboutSkills };

export const aboutStats = [
  profileStats[0],
  profileStats[1],
  profileStats[2],
] as const;

export const aboutTools = designTools;

export const aboutTimeline: ReadonlyArray<{
  year: string;
  text: string;
  detail?: string;
}> = experience.map((item) => ({
  year: item.year,
  text: `${item.title} at ${item.company}`,
  detail: item.summary,
}));

export const aboutContent = {
  label: "About Me",
  headline: "Turning Ideas Into Meaningful Digital Experiences",
  description: `I'm ${profile.name} — a ${profile.role} with ${profile.yearsExperienceLabel} years of design experience. I create user-focused products across B2B SaaS, Marketplace, E-commerce, HRM, and Mobile Applications, from user flows and wireframes to design systems and pixel-perfect UI.`,
};
