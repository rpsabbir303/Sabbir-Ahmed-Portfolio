import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { SITE_URL } from "@/lib/site-url";

export function PersonJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: `${profile.summary} ${profile.summarySecondary}`,
    url: SITE_URL,
    email: site.email,
    telephone: site.phoneE164,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
    sameAs: [
      site.social.linkedin,
      site.social.dribbble,
      site.social.behance,
      SITE_URL,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: site.email,
      telephone: site.phoneE164,
      areaServed: "BD",
      availableLanguage: ["English", "Bengali"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
