/** Resolves the canonical public origin URL for metadata routes such as sitemap.xml and robots.txt. */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProdUrl) {
    return `https://${vercelProdUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "https://tatan-utility-studio.vercel.app";
}
