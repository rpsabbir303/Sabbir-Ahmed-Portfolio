import { certification, education, experience } from "@/data/experience";
import { profile, profileAchievements, profileStats } from "@/data/profile";
import { designTools, resumeSkillCategories, skillGroups } from "@/data/skills";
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

export const resumeEducation = education;

export const resumeCertification = certification;

function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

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
    value: displayUrl(site.social.linkedin),
    href: site.social.linkedin,
  },
  {
    label: "Behance",
    value: displayUrl(site.social.behance),
    href: site.social.behance,
  },
  {
    label: "Dribbble",
    value: displayUrl(site.social.dribbble),
    href: site.social.dribbble,
  },
] as const;

export { resumeSkillCategories };

export const resumeContributions = [
  {
    id: "vertex-crm",
    name: "VertexSolutions CRM",
    type: "SaaS CRM Application",
    summary:
      "Led design of 2,500+ screens and states for a SaaS CRM, covering leads, contacts, deals and analytics.",
    core: "Shaped flows for lead routing and conversion, deal lists and Kanban boards, custom fields, marketing campaigns, sales sequences and calendar sync.",
    usp: "Defined a unified workspace bringing sales, marketing and support together, with separate administration for multiple companies, user roles and locations.",
    tool: "Figma",
  },
  {
    id: "vertex-accounting",
    name: "Vertex Accounting",
    type: "SaaS Accounting Platform",
    summary:
      "Led design of 1,100+ screens and states across 50+ accounting features, including dashboards, invoices, ledgers, reports and tables.",
    core: "Led design of accounts receivable screens, including invoice list, invoice create/edit, credit/debit notes, customer receipts, allocation and AR aging, using 270+ reusable UI components.",
    usp: "Led design of accounting modules for Tenant and User roles in Light and Dark modes, including POS/Retail, Fintech, RMG/Export and Integration Hub.",
    tool: "Figma",
  },
  {
    id: "vertex-pos-desktop",
    name: "Vertex POS (Desktop App)",
    type: "Point-of-Sale Platform",
    summary:
      "Led design of 100+ desktop POS screens and states, covering checkout, payments, orders, customers, reports, shifts and settings.",
    core: "Led design of cashier and self-service flows, including product catalog, cart, checkout and payment, hold/recall, void/returns, receipts, and shift open and close.",
    usp: "Led design of a consistent “Minimal glass” interface, with shared top tabs and one glass modal style across POS screens.",
    tool: "Figma",
  },
  {
    id: "vertexbuild",
    name: "VertexBuild SaaS Website",
    type: "Construction SaaS Website",
    summary:
      "Led design of 90+ screens for VertexBuild's construction management web platform, covering projects, financials, field operations and AI.",
    core: "Shaped pages for product features, industry solutions, pricing and resources, plus sign-up, login, company setup, billing, demo booking and quote request flows.",
    usp: "Defined how the website presents one platform connecting projects, financials, field operations, safety and AI.",
    tool: "Figma",
  },
  {
    id: "vertex-pos-website",
    name: "Vertex POS SaaS Website",
    type: "POS SaaS Website",
    summary:
      "Led design of 80+ screens for Vertex POS's marketing website, covering online ordering, payments, kitchen operations, inventory and multi-outlet management.",
    core: "Shaped pages for product features, pricing plans, hardware and resources, with industry solutions, partner applications, free trial and demo request entry points.",
    usp: "Defined how the website presents one platform connecting front-of-house, kitchen and back-office operations.",
    tool: "Figma",
  },
  {
    id: "g-com",
    name: "G-com",
    type: "Multi-Vendor Marketplace & Service Platform",
    summary:
      "Designed the end-to-end UI/UX for G-com’s marketplace and service ecosystem, including customer, seller, and admin experiences.",
    core: "Designed product/service discovery, business profiles, dynamic listings, booking, messaging, payments, event ticketing, and local discovery.",
    usp: "Designed a unified platform where users can discover and purchase products, book services, explore local businesses, and access events from a single ecosystem.",
    tool: "Figma",
  },
  {
    id: "hybrid-marketplace",
    name: "Global hybrid marketplace platform",
    type: "Marketplace & Services",
    summary:
      "Designed the end-to-end UI/UX for a hybrid marketplace combining products and professional services.",
    core: "Designed product shopping and service discovery flows, including product details, cart, checkout, service details, orders, messaging, reviews, and profile management.",
    usp: "Created a hybrid marketplace combining products and professional services in one platform, allowing users to shop for products and find/book services from a single ecosystem.",
    tool: "Figma",
  },
  {
    id: "duty-hour-cv",
    name: "The Duty Hour App",
    type: "HRM SaaS",
    summary:
      "Designed the core self-service flows and subscription-based architecture for this HRM application.",
    core: "Designed dual-factor attendance using geofencing and mandatory Wi-Fi SSID validation.",
    usp: "Designed a secure attendance system that verifies employees through both physical location and workplace Wi-Fi, reducing inaccurate or unauthorized attendance.",
    tool: "Figma",
  },
  {
    id: "streaming-app",
    name: "Streaming App",
    type: "Entertainment & Sports Platform",
    summary:
      "Designed the end-to-end experience for a multi-content streaming platform.",
    core: "Designed content discovery, video streaming, VIP subscription, sports content, favorites, offline downloads, and account management flows.",
    usp: "Designed a multi-content streaming experience combining entertainment, sports, VIP content, and offline viewing within a single platform.",
    tool: "Figma",
  },
] as const;

export const resumeLiveProductGroups = [
  {
    label: "Web App",
    items: [
      { name: "Vertex POS App", category: "POS" },
      { name: "Vertex CRM App", category: "CRM" },
    ],
  },
  {
    label: "Websites",
    items: [
      { name: "VertexBuild", category: "SaaS" },
      { name: "Vertex POS", category: "SaaS" },
      { name: "Vertex Software", category: "Company" },
      { name: "Yahabibi Kabab", category: "Restaurant" },
      { name: "Khalil Biryani House", category: "Restaurant" },
      { name: "YOUR JEWEL", category: "E-commerce" },
      { name: "The Pigeon Hub", category: "" },
      { name: "Woof Spot", category: "Dog Walker" },
    ],
  },
  {
    label: "Mobile Apps (iOS & Play Store)",
    items: [
      { name: "Fitness Yoga", category: "Fitness" },
      { name: "Creepy Shorts", category: "Streaming" },
      { name: "Car Parking", category: "Parking" },
      { name: "Agritec Land", category: "Agritech" },
      { name: "The Duty Hour", category: "HRM" },
      { name: "Padel Now", category: "Sports" },
      { name: "Watch Store", category: "Management" },
      { name: "Ways2Shop", category: "E-commerce" },
    ],
  },
] as const;
