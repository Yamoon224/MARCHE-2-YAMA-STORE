/** URL publique : variable explicite, sinon domaine de production Vercel, sinon développement local. Sans slash final. */
export function siteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL
    ? process.env.NEXT_PUBLIC_SITE_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000";
  return url.replace(/\/+$/, "");
}
