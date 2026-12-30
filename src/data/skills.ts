import type { AboutToolIconId } from "@/types/about";

export const skillGroups = [
  {
    category: "Design",
    items: [
      "UI/UX Design",
      "Product Design",
      "User Interface Design",
      "UX Research",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Visual Design",
      "Usability Testing",
      "A/B Testing",
      "Conversion Rate Optimization",
    ],
  },
  {
    category: "Software",
    items: [
      "Figma",
      "Framer",
      "FigJam",
      "Miro",
      "Slack",
      "Notion",
      "Adobe XD",
      "Adobe Illustrator",
      "Adobe Photoshop",
    ],
  },
  {
    category: "Research & Collaboration",
    items: [
      "Research Planning",
      "Surveys",
      "User Personas",
      "User Flows",
      "Design Workshops",
      "Leadership",
      "Communication",
      "Problem Solving",
    ],
  },
] as const;

export const aboutSkills = [
  "UI/UX Design",
  "Product Design",
  "UX Research",
  "Wireframing",
  "Prototyping",
  "Design Systems",
  "Usability Testing",
] as const;

export const designTools: ReadonlyArray<{
  id: AboutToolIconId;
  name: string;
  color: string;
}> = [
  { id: "figma", name: "Figma", color: "#A259FF" },
  { id: "framer", name: "Framer", color: "#0055FF" },
  { id: "figjam", name: "FigJam", color: "#A259FF" },
  { id: "miro", name: "Miro", color: "#FFD02F" },
  { id: "slack", name: "Slack", color: "#E01E5A" },
  { id: "notion", name: "Notion", color: "#FFFFFF" },
  { id: "xd", name: "Adobe XD", color: "#FF61F6" },
  { id: "illustrator", name: "Adobe Illustrator", color: "#FF9A00" },
  { id: "photoshop", name: "Adobe Photoshop", color: "#31A8FF" },
];
