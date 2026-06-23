import siteContent from "@/app/docs-json/site-content.json";

export type SiteContent = typeof siteContent;

export function getSiteContent(): SiteContent {
  return siteContent;
}

export function resolveAssetUrl(path: string): string {
  const baseUrl = siteContent.meta.baseUrl.replace(/\/$/, "");
  const normalizedPath = path.replace(/^\//, "");
  return `${baseUrl}/${normalizedPath}`;
}
