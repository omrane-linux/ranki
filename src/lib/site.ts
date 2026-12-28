function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  return "https://rankloop.com";
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "RankLoop";
export const SITE_TITLE = "RankLoop | Rank Your Brand in AI Answers";
export const SITE_DESCRIPTION =
  "See where your brand ranks in AI answers, what that costs you in revenue, and how to win it back. Pre-register for early access.";
export const SITE_EMAIL = "omrane@marketing.loopwave.me";
export const SITE_LOCATION = "Mumbai, Maharashtra, India";
export const LINKEDIN_URL = "https://www.linkedin.com/in/omrxne";

export const SEO_KEYWORDS = [
  "AI visibility tracker",
  "Answer Engine Optimization",
  "AEO platform",
  "Generative Engine Optimization",
  "GEO audit",
  "ChatGPT brand ranking",
  "Perplexity citation tracking",
  "Gemini brand mentions",
  "AI search analytics",
  "RankLoop",
];
