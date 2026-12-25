import type { Metadata } from "next";

interface SEOProps {
  title: string;
  description: string;
  url: string;
  image?: string;
}

export function buildMetadata({
  title,
  description,
  url,
  image = "/logo.webp",
}: SEOProps): Metadata {
  const normalizedUrl =
    /^https?:\/\//i.test(url) || url.startsWith("/") ? url : `/${url}`;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedUrl,
    },
    openGraph: {
      title,
      description,
      url: normalizedUrl,
      siteName: "PT New Toretto Trans",
      locale: "id_ID",
      type: "website",
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
