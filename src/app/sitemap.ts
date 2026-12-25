import type { MetadataRoute } from "next";
import { mockTours, mockVehicles } from "@/data/mock";
import {
  SITE_URL,
  getVehicleBasePath,
  getVehicleSlug,
  isBusVehicle,
  isCarVehicle,
} from "@/lib/seo-utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/tour",
    "/destinasi",
    "/sewa-mobil",
    "/sewa-bus",
    "/tentang",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const tourRoutes: MetadataRoute.Sitemap = mockTours.map((tour) => ({
    url: `${SITE_URL}/tour/${tour.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const vehicleRoutes: MetadataRoute.Sitemap = mockVehicles
    .filter((vehicle) => isCarVehicle(vehicle) || isBusVehicle(vehicle))
    .map((vehicle) => ({
      url: `${SITE_URL}${getVehicleBasePath(vehicle)}/${getVehicleSlug(vehicle)}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  return [...staticRoutes, ...tourRoutes, ...vehicleRoutes];
}
