import { FAQS, PRICING_PLANS } from "@/data/rankloop";
import {
  LINKEDIN_URL,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

/** Render structured JSON-LD graph strictly matching visible landing page content. */
export function JsonLd() {
  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      email: SITE_EMAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
        streetAddress: SITE_LOCATION,
      },
      sameAs: [LINKEDIN_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      featureList: [
        "AI rank tracking across Perplexity, ChatGPT, Gemini, Claude, and Google AI Mode",
        "Domain and URL citation source attribution",
        "48 weekly technical, schema, and AI-readiness site checks via Autopilot",
        "Direct publishing sync for WordPress, Shopify, Webflow, Ghost, Wix, and GitHub",
        "White-label client portals and HTTP MCP Server / OpenAPI 3.1 API",
      ],
      offers: PRICING_PLANS.map((plan) => ({
        "@type": "Offer",
        name: `${plan.name} (Yearly Plan)`,
        description: plan.description,
        price: String(plan.yearly),
        priceCurrency: "USD",
        availability: "https://schema.org/PreOrder",
        url: `${SITE_URL}/#pricing`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
