// Adresse publique du site : SITE_URL si définie (domaine perso),
// sinon le domaine de production Vercel, sinon le serveur local.
export const siteUrl = (
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
