/** Public URL of the site. Set DOMAIN in the deployment environment. */
export const SITE_URL = process.env.DOMAIN ?? "http://localhost:3000";

export const OG_LOCALES = { en: "en_US", id: "id_ID" } as const;
