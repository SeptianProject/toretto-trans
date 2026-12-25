export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://toretto.biz.id"
).replace(/\/$/, "");

export const WHATSAPP_NUMBER = "6285103632966";
export const CONTACT_EMAIL = "pt.newtorettotrans@gmail.com";

export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, SITE_URL).toString();
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
