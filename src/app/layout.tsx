import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layouts/Footer";
import { Header } from "@/components/layouts/Header";
import { AppProviders } from "@/components/providers/AppProviders";
import { PageTransition } from "@/components/transitions/PageTransition";
import {
  CONTACT_EMAIL,
  SITE_URL,
  WHATSAPP_NUMBER,
  serializeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo-utils";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Toretto Trans | Sewa Bus & Mobil Surabaya",
    template: "%s",
  },
  description:
    "Layanan sewa bus pariwisata, mobil harian, dan paket tour travel dari Surabaya. Armada premium, harga transparan, dan terpercaya.",
  keywords: [
    "sewa bus surabaya",
    "sewa mobil surabaya",
    "tour travel surabaya",
    "rental hiace surabaya",
    "toretto trans",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Toretto Trans | Sewa Bus & Mobil Surabaya",
    description:
      "Paket tour, sewa kendaraan, dan perjalanan wisata premium dari Surabaya.",
    url: "/",
    siteName: "PT New Toretto Trans",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/logo.webp", alt: "PT New Toretto Trans" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Toretto Trans | Sewa Bus & Mobil Surabaya",
    description:
      "Paket tour, sewa kendaraan, dan perjalanan wisata premium dari Surabaya.",
    images: ["/logo.webp"],
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/logo.webp", type: "image/webp" }],
    apple: "/logo.webp",
    shortcut: "/favicon.ico",
  },
  verification: {
    // Hanya token tanpa prefix "google-site-verification="
    // Cek ulang nilainya di Google Search Console > HTML tag
    google: "5DSjLU2ZIQ88StpPAC-v509BWuJqEgb8dZW0TVMPzx4",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["AutoRental", "TravelAgency"],
    "@id": `${SITE_URL}/#organization`,
    name: "PT New Toretto Trans Tour & Travel",
    url: SITE_URL,
    logo: toAbsoluteUrl("/logo.webp"),
    image: toAbsoluteUrl("/logo.webp"),
    description:
      "Layanan sewa bus pariwisata dan mobil harian di Surabaya. Tour & Travel terpercaya.",
    telephone: `+${WHATSAPP_NUMBER}`,
    email: CONTACT_EMAIL,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Jl. Tenggilis Lama IV No.10, Tenggilis Mejoyo, Kec. Tenggilis Mejoyo",
      addressLocality: "Surabaya",
      addressRegion: "Jawa Timur",
      postalCode: "60292",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -7.316676436476973,
      longitude: 112.76134798234531,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: ["Surabaya", "Sidoarjo", "Gresik", "Malang"],
  };

  return (
    <html
      lang="id"
      suppressHydrationWarning
      data-theme="light"
      className={`light ${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="app-shell min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
        <AppProviders>
          <div className="min-h-screen app-hero">
            <Header />
            <PageTransition>{children}</PageTransition>
            <Footer />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
