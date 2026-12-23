/**
 * Public URL of the site, without a trailing slash. DOMAIN wins when it is
 * set; on Vercel the project's production domain is used otherwise.
 */
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.DOMAIN?.replace(/\/+$/, "") ||
  (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000");

export const OG_LOCALES = { en: "en_US", id: "id_ID" } as const;
