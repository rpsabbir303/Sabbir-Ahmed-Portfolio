export const profile = {
  name: "MD. Sabbir Ahmed",
  shortName: "Sabbir Ahmed",
  brandWatermark: "SABBIR",
  initial: "S",
  role: "Lead UI/UX & Product Designer",
  tagline: "Crafting User-Centered Digital Solutions",
  email: "rpsabbir.ahmed@gmail.com",
  phone: "+880 1798-512255",
  phoneLocal: "01798512255",
  phoneE164: "+8801798512255",
  address: "Dhaka, Bangladesh",
  locationNote: "Remote",
  company: "Vertex Software and Tech Inc.",
  employment: "Full Time",
  availability: "Available for Freelance Projects",
  yearsExperience: 4,
  yearsExperienceLabel: "4+",
  portfolioUrl: "https://sabbirahmeduiux.vercel.app/",
  portfolioLabel: "sabbirahmeduiux.vercel.app",
  summary:
    "Product-minded UI/UX Designer with 4+ years of design experience, creating user-focused digital products across E-commerce, Marketplace, Service/Booking, HRM, Entertainment and B2B SaaS (POS, Accounting, CRM).",
  summarySecondary:
    "Experienced in designing web and mobile applications, from user flows and wireframes to design systems and pixel-perfect UI, with a focus on solving real user problems.",
  intro:
    "I design web and mobile applications, from user flows and wireframes to design systems and pixel-perfect UI, with a focus on solving real user problems.",
  goal: "Design products that users love and businesses grow from.",
  social: {
    linkedin: "https://www.linkedin.com/in/rpsabbir303/",
    dribbble: "https://dribbble.com/rpsabbir303",
    behance: "https://www.behance.net/rpsabbir303",
  },
} as const;

export const profileBio = profile.summary;

export const profileSeoDescription = `${profile.summary} ${profile.summarySecondary}`;

export const profileExperienceLine = `${profile.role} with ${profile.yearsExperienceLabel} years of experience.`;

export const profileStats = [
  { value: "4+", label: "Years Experience" },
  { value: "18", label: "Live Products" },
  { value: "3,900+", label: "Screens & States" },
  { value: "4", label: "B2B SaaS Products" },
] as const;

export const profileAchievements = [
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 18, suffix: "", label: "Live Products" },
  { value: 3900, suffix: "+", label: "Screens & States" },
  { value: 4, suffix: "", label: "B2B SaaS Products" },
] as const;
