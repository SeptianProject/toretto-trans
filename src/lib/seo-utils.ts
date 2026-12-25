export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://toretto.biz.id"
).replace(/\/$/, "");

export const WHATSAPP_NUMBER = "6285103632966";
export const CONTACT_EMAIL = "pt.newtorettotrans@gmail.com";

// Pastikan file ini ada di public/ (di struktur repo Anda tersedia PT_New_Toretto_Trans_Logo.webp)
export const DEFAULT_OG_IMAGE = "/PT_New_Toretto_Trans_Logo.webp";

export interface VehicleSlugInput {
  id: string;
  name: string;
  slug?: string;
}

export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, SITE_URL).toString();
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getVehicleSlug(vehicle: VehicleSlugInput): string {
  const explicitSlug = vehicle.slug?.trim();
  if (explicitSlug) return slugify(explicitSlug);
  const nameSlug = slugify(vehicle.name);
  return nameSlug || vehicle.id;
}

export function isCarVehicle(vehicle: { type: string }): boolean {
  return vehicle.type.trim().toLowerCase() === "mobil";
}

export function isBusVehicle(vehicle: { type: string }): boolean {
  const normalized = vehicle.type.trim().toLowerCase();
  return ["bus", "bis", "minibus", "hiace", "elf"].includes(normalized);
}

export function getVehicleBasePath(vehicle: { type: string }): string {
  return isCarVehicle(vehicle) ? "/sewa-mobil" : "/sewa-bus";
}
