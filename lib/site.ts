/**
 * Public URL of the site, without a trailing slash. DOMAIN wins when it is
 * set; on Vercel the project's production domain is used otherwise.
 */
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.DOMAIN?.replace(/\/+$/, "") ||
  (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000");

export const OG_LOCALES = { en: "en_US", id: "id_ID" } as const;

/** Link preview, 1200 × 630: "home" or a project slug, in public/images/og. */
export const ogImage = (name: string) => ({
  url: `/images/og/${name}.jpg`,
  width: 1200,
  height: 630,
});
