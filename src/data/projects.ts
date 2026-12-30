import type { Project } from "@/types/project";

export type { Project, ProjectCategory } from "@/types/project";

export const projects: Project[] = [
  {
    id: "vertex-solutions-crm",
    slug: "vertex-solutions-crm",
    title: "VertexSolutions CRM",
    summary: "SaaS CRM Application",
    description:
      "Led design of 2,500+ screens and states for a SaaS CRM covering leads, contacts, deals, analytics, lead routing, conversion, Kanban boards, marketing campaigns, sales sequences, and calendar synchronization.",
    category: "SaaS CRM",
    featured: true,
    thumbnail: "",
    accent: "#FF005C",
    accentGlow: "rgba(255, 0, 92, 0.35)",
    mockupType: "laptop-red",
    caseStudy: {
      overview:
        "VertexSolutions CRM is a SaaS CRM application. I led design of 2,500+ screens and states covering leads, contacts, deals, and analytics.",
      problem:
        "Sales, marketing, and support needed one workspace that could still support separate administration for multiple companies, roles, and locations.",
      solution:
        "I shaped flows for lead routing and conversion, deal lists and Kanban boards, custom fields, marketing campaigns, sales sequences, and calendar sync, then defined a unified workspace with multi-company administration.",
      features: [
        "Leads, contacts, deals, and analytics",
        "Lead routing and conversion",
        "Kanban boards and sales sequences",
        "Multi-company administration, roles, and locations",
      ],
      techStack: ["Product Design", "SaaS UX", "Design Systems", "Figma"],
      screenshots: [],
    },
  },
  {
    id: "vertex-accounting",
    slug: "vertex-accounting",
    title: "Vertex Accounting",
    summary: "SaaS Accounting Platform",
    description:
      "Led design of 1,100+ screens and states across 50+ accounting features, including invoices, ledgers, reports, and dashboards, using 270+ reusable UI components.",
    category: "SaaS Accounting",
    featured: true,
    thumbnail: "",
    accent: "#FF4D8D",
    accentGlow: "rgba(255, 77, 141, 0.35)",
    mockupType: "laptop-light",
    caseStudy: {
      overview:
        "Vertex Accounting is a SaaS accounting platform. I led design of 1,100+ screens and states across 50+ accounting features.",
      problem:
        "Accounting users needed clear invoice, ledger, report, and dashboard flows across Tenant and User roles in Light and Dark modes.",
      solution:
        "I led accounts receivable screens, including invoice list, invoice create/edit, credit/debit notes, customer receipts, allocation, and AR aging, using 270+ reusable UI components.",
      features: [
        "Invoices, ledgers, reports, and dashboards",
        "270+ reusable UI components",
        "POS/Retail, Fintech, RMG/Export, and Integration Hub",
        "Tenant and User roles in Light and Dark modes",
      ],
      techStack: ["Product Design", "Design Systems", "SaaS UX", "Figma"],
      screenshots: [],
    },
    reversed: true,
  },
  {
    id: "vertex-pos",
    slug: "vertex-pos",
    title: "Vertex POS",
    summary: "Desktop Point-of-Sale Platform",
    description:
      "Led design of 100+ desktop POS screens and states covering checkout, payments, orders, customers, reports, shifts, settings, cashier and self-service workflows, hold/recall, void/returns, and receipts.",
    category: "Point of Sale",
    featured: true,
    thumbnail: "",
    accent: "#FF005C",
    accentGlow: "rgba(255, 0, 92, 0.35)",
    mockupType: "laptop-red",
    caseStudy: {
      overview:
        "Vertex POS is a desktop point-of-sale platform. I led design of 100+ desktop screens and states.",
      problem:
        "Cashiers and self-service users needed consistent checkout, payment, hold/recall, void/return, receipt, and shift flows.",
      solution:
        "I led cashier and self-service flows, including product catalog, cart, checkout and payment, hold/recall, void/returns, receipts, and shift open and close, with a consistent Minimal glass interface.",
      features: [
        "Checkout, payments, orders, and customers",
        "Cashier and self-service workflows",
        "Hold/recall, void/returns, and receipts",
        "Reports, shifts, and settings",
      ],
      techStack: ["Product Design", "Desktop UX", "Design Systems", "Figma"],
      screenshots: [],
    },
  },
  {
    id: "vertex-build",
    slug: "vertex-build",
    title: "VertexBuild",
    summary: "Construction Management SaaS Website",
    description:
      "Led design of 90+ screens for a construction management web platform covering projects, financials, field operations, safety, AI, pricing, signup, demo booking, and quote request flows.",
    category: "SaaS Website",
    featured: true,
    thumbnail: "",
    accent: "#F59E0B",
    accentGlow: "rgba(245, 158, 11, 0.35)",
    mockupType: "website-collage",
    caseStudy: {
      overview:
        "VertexBuild is a construction management SaaS website. I led design of 90+ screens.",
      problem:
        "The website needed to present one platform connecting projects, financials, field operations, safety, and AI.",
      solution:
        "I shaped pages for product features, industry solutions, pricing, and resources, plus sign-up, login, company setup, billing, demo booking, and quote request flows.",
      features: [
        "Projects, financials, field operations, safety, and AI",
        "Product features and industry solutions",
        "Pricing, signup, and demo booking",
        "Quote request flows",
      ],
      techStack: ["Web UX", "SaaS Marketing", "Information Architecture", "Figma"],
      screenshots: [],
    },
    reversed: true,
  },
  {
    id: "vertex-pos-saas-website",
    slug: "vertex-pos-saas-website",
    title: "Vertex POS SaaS Website",
    summary: "POS SaaS Website",
    description:
      "Led design of 80+ screens covering online ordering, payments, kitchen operations, inventory, multi-outlet management, pricing, hardware, resources, free trial, and demo request flows.",
    category: "SaaS Website",
    featured: true,
    thumbnail: "",
    accent: "#FB7185",
    accentGlow: "rgba(251, 113, 133, 0.35)",
    mockupType: "website-collage",
    caseStudy: {
      overview:
        "Vertex POS SaaS Website is the marketing site for Vertex POS. I led design of 80+ screens.",
      problem:
        "The website needed to present one platform connecting front-of-house, kitchen, and back-office operations.",
      solution:
        "I shaped pages for product features, pricing plans, hardware, and resources, with industry solutions, partner applications, free trial, and demo request entry points.",
      features: [
        "Online ordering, payments, and kitchen operations",
        "Inventory and multi-outlet management",
        "Pricing, hardware, and resources",
        "Free trial and demo request flows",
      ],
      techStack: ["Web UX", "SaaS Marketing", "Conversion UX", "Figma"],
      screenshots: [],
    },
  },
  {
    id: "g-com",
    slug: "g-com",
    title: "G-com",
    summary: "Multi-Vendor Marketplace & Service Platform",
    description:
      "Designed customer, seller, and admin experiences for product discovery, service discovery, business profiles, bookings, messaging, payments, events, and local discovery.",
    category: "Marketplace",
    featured: true,
    thumbnail: "",
    accent: "#A78BFA",
    accentGlow: "rgba(167, 139, 250, 0.35)",
    mockupType: "website-collage",
    caseStudy: {
      overview:
        "G-com is a multi-vendor marketplace and service platform. I designed the end-to-end UI/UX for customer, seller, and admin experiences.",
      problem:
        "Users needed one ecosystem to discover products, book services, explore local businesses, and access events.",
      solution:
        "I designed product and service discovery, business profiles, dynamic listings, booking, messaging, payments, event ticketing, and local discovery.",
      features: [
        "Customer, seller, and admin experiences",
        "Product and service discovery",
        "Business profiles, bookings, and messaging",
        "Payments, events, and local discovery",
      ],
      techStack: ["Product Design", "Marketplace UX", "Service Design", "Figma"],
      screenshots: [],
    },
    reversed: true,
  },
  {
    id: "duty-hour-app",
    slug: "duty-hour-app",
    dribbbleUrl: "https://dribbble.com/shots/26932125-Duty-Hour-App-Smart-HRM-Solution",
    title: "The Duty Hour",
    summary: "HRM SaaS Application",
    description:
      "Designed core self-service flows and subscription-based architecture for this HRM application, including attendance, subscriptions, employee self-service, geofencing, and mandatory Wi-Fi SSID validation.",
    category: "HRM SaaS",
    featured: true,
    thumbnail: "/projects/duty-hour/thumbnail.webp",
    appStoreUrl: "https://apps.apple.com/ca/app/duty-hour-app/id6753148379",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.duty.users&hl=en",
    accent: "#FF006E",
    accentGlow: "rgba(255, 0, 110, 0.35)",
    mockupType: "phones",
    caseStudy: {
      overview:
        "The Duty Hour is an HRM SaaS application. I designed the core self-service flows and subscription-based architecture.",
      problem:
        "Attendance needed stronger verification than a single check-in method.",
      solution:
        "I designed dual-factor attendance using geofencing and mandatory Wi-Fi SSID validation, verifying employees through both physical location and workplace Wi-Fi.",
      features: [
        "Attendance and employee self-service",
        "Subscription-based architecture",
        "Geofencing validation",
        "Mandatory Wi-Fi SSID validation",
      ],
      techStack: ["Product Design", "Mobile UX", "HRM SaaS", "Figma"],
      screenshots: [
        "/projects/duty-hour/thumbnail.webp",
        "/projects/duty-hour/thumbnail.webp",
      ],
    },
  },
  {
    id: "streaming-application",
    slug: "streaming-application",
    title: "Streaming Application",
    summary: "Entertainment & Sports Platform",
    description:
      "Designed the end-to-end experience for a multi-content streaming platform covering content discovery, video streaming, VIP subscriptions, sports content, favorites, and offline downloads.",
    category: "Streaming",
    featured: true,
    thumbnail: "",
    accent: "#EF4444",
    accentGlow: "rgba(239, 68, 68, 0.35)",
    mockupType: "phones",
    caseStudy: {
      overview:
        "Streaming Application is an entertainment and sports platform. I designed the end-to-end experience for multi-content streaming.",
      problem:
        "Users needed entertainment, sports, VIP content, and offline viewing in one platform.",
      solution:
        "I designed content discovery, video streaming, VIP subscription, sports content, favorites, offline downloads, and account management flows.",
      features: [
        "Content discovery and video streaming",
        "VIP subscriptions",
        "Sports content and favorites",
        "Offline downloads",
      ],
      techStack: ["Product Design", "Mobile UX", "Streaming UX", "Figma"],
      screenshots: [],
    },
    reversed: true,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectCaseStudyHref(
  project: Pick<Project, "dribbbleUrl">
): string | null {
  const href = project.dribbbleUrl?.trim();
  return href ? href : null;
}

export function hasProjectCaseStudy(project: Pick<Project, "dribbbleUrl">): boolean {
  return Boolean(getProjectCaseStudyHref(project));
}
