import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Mail,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { mockVehicles } from "@/data/mock";
import { formatCurrency } from "@/lib/utils";
import { buildMetadata } from "@/components/Seo";
import {
  CONTACT_EMAIL,
  SITE_URL,
  WHATSAPP_NUMBER,
  getVehicleSlug,
  isBusVehicle,
  serializeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo-utils";

function findBusBySlug(slug: string) {
  return mockVehicles.find(
    (vehicle) => isBusVehicle(vehicle) && getVehicleSlug(vehicle) === slug,
  );
}

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return mockVehicles
    .filter(isBusVehicle)
    .map((vehicle) => ({ slug: getVehicleSlug(vehicle) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = findBusBySlug(slug);

  if (!vehicle) {
    return {
      title: "Armada Bus Tidak Ditemukan | PT New Toretto Trans",
      robots: { index: false, follow: false },
    };
  }

  const vehicleSlug = getVehicleSlug(vehicle);

  return buildMetadata({
    title: `Sewa ${vehicle.name} Surabaya | PT New Toretto Trans`,
    description: `Sewa ${vehicle.name} Surabaya kapasitas hingga ${vehicle.capacity} penumpang mulai ${formatCurrency(vehicle.pricePerDay)}/hari. Cocok untuk study tour, ziarah, dan corporate gathering.`,
    url: `/sewa-bus/${vehicleSlug}`,
    image: vehicle.image,
  });
}

export default async function BusDetailPage({ params }: Props) {
  const { slug } = await params;
  const vehicle = findBusBySlug(slug);

  if (!vehicle) {
    notFound();
  }

  const vehicleSlug = getVehicleSlug(vehicle);
  const pageUrl = toAbsoluteUrl(`/sewa-bus/${vehicleSlug}`);
  const imageUrl = toAbsoluteUrl(vehicle.image);
  const formattedPrice = formatCurrency(vehicle.pricePerDay);
  const features = vehicle.features ?? [];
  const pageDescription = `Layanan sewa ${vehicle.name} di Surabaya dengan kapasitas hingga ${vehicle.capacity} penumpang untuk study tour, wisata ziarah, acara kantor, dan perjalanan rombongan rute Jawa–Bali.`;

  const whatsappMessage = [
    "Halo Admin PT New Toretto Trans, saya ingin tanya ketersediaan sewa bus:",
    `- Unit: ${vehicle.name}`,
    `- Kapasitas: Maks. ${vehicle.capacity} penumpang`,
    `- Estimasi Tarif: ${formattedPrice} / hari`,
    "- Rute / Tujuan: ",
    "- Tanggal Berangkat: ",
    "- Durasi (hari): ",
  ].join("\n");

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;
  const emailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Booking Sewa ${vehicle.name}`,
  )}`;

  const faqs = [
    {
      q: `Apakah harga sewa ${vehicle.name} sudah termasuk BBM, tol, dan kru?`,
      a: "Tersedia skema Unit + Driver/Kru maupun paket All-In (termasuk BBM, tol, parkir, dan akomodasi kru sesuai tujuan). Hubungi tim kami via WhatsApp untuk rincian penawaran resmi.",
    },
    {
      q: "Apakah melayani penjemputan dari luar pusat kota Surabaya?",
      a: "Ya, kami melayani titik jemput di area Surabaya, Sidoarjo, Gresik, Bandara Juanda, stasiun, kantor, maupun sekolah sesuai kesepakatan jadwal.",
    },
    {
      q: "Apakah tersedia surat penawaran dan invoice resmi perusahaan?",
      a: "Ya, PT New Toretto Trans menyediakan surat penawaran harga, kuitansi resmi, dan invoice untuk kebutuhan administrasi kantor, kampus, atau instansi.",
    },
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `Sewa ${vehicle.name} Surabaya`,
        serviceType: "Sewa Bus Pariwisata Surabaya",
        description: pageDescription,
        image: imageUrl,
        url: pageUrl,
        areaServed: [
          { "@type": "City", name: "Surabaya" },
          { "@type": "City", name: "Sidoarjo" },
          { "@type": "City", name: "Gresik" },
          { "@type": "AdministrativeArea", name: "Jawa Timur" },
          { "@type": "AdministrativeArea", name: "Bali" },
        ],
        provider: {
          "@type": "TravelAgency",
          "@id": `${SITE_URL}/#organization`,
          name: "PT New Toretto Trans",
          url: SITE_URL,
          telephone: `+${WHATSAPP_NUMBER}`,
          email: CONTACT_EMAIL,
        },
        offers: {
          "@type": "Offer",
          price: vehicle.pricePerDay,
          priceCurrency: "IDR",
          availability: "https://schema.org/InStock",
          url: pageUrl,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: vehicle.pricePerDay,
            priceCurrency: "IDR",
            unitCode: "DAY",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Sewa Bus",
            item: toAbsoluteUrl("/sewa-bus"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: vehicle.name,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  const relatedVehicles = mockVehicles
    .filter((item) => isBusVehicle(item) && item.id !== vehicle.id)
    .slice(0, 3);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
        <Link href="/" className="transition hover:text-amber-300">
          Beranda
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/sewa-bus" className="transition hover:text-amber-300">
          Sewa Bus
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-slate-200">{vehicle.name}</span>
      </nav>

      <Link
        href="/sewa-bus"
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-amber-300 transition hover:text-amber-200">
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Daftar Bus
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-amber-400/15 px-3 py-1 font-medium capitalize text-amber-300">
              {vehicle.type}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Users className="h-4 w-4 text-amber-300" />
              Maks. {vehicle.capacity} penumpang
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Sewa {vehicle.name} Surabaya
          </h1>

          <div className="relative mt-6 flex aspect-16/10 w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6">
            <Image
              src={vehicle.image}
              alt={`Sewa ${vehicle.name} Surabaya - PT New Toretto Trans`}
              fill
              unoptimized
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 768px"
              className="object-contain p-4"
            />
          </div>

          <section className="mt-8">
            <h2 className="text-xl font-semibold text-white">
              Ringkasan Layanan
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-300">
              {pageDescription}
            </p>
          </section>

          {features.length > 0 && (
            <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold text-white">
                Fitur &amp; Fasilitas Armada
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <li
                    key={`${feature}-${index}`}
                    className="flex items-start gap-2.5 text-sm leading-6 text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">
              Standar Layanan PT New Toretto Trans
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-300">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Pengecekan teknis menyeluruh dan sanitasi kabin sebelum
                  keberangkatan rombongan.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Kru berpengalaman rute wisata pegunungan dan perjalanan jarak
                  jauh Jawa–Bali.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Legalitas resmi PT dengan dukungan invoice dan dokumen
                  pengadaan instansi.
                </span>
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold text-white">
              Pertanyaan Umum
            </h2>
            <div className="mt-4 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-300">
                  <summary className="cursor-pointer font-medium text-white">
                    {faq.q}
                  </summary>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Estimasi Tarif
            </p>
            <p className="mt-3 text-sm text-slate-400">Harga mulai dari</p>
            <p className="mt-1 text-3xl font-semibold text-white">
              {formattedPrice}
              <span className="ml-1 text-sm font-normal text-slate-400">
                / hari
              </span>
            </p>

            <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-slate-300">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-400">Kapasitas</dt>
                <dd className="font-medium text-white">
                  Hingga {vehicle.capacity} orang
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-400">Tipe Armada</dt>
                <dd className="font-medium capitalize text-white">
                  {vehicle.type}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-400">Area Layanan</dt>
                <dd className="font-medium text-white">
                  Surabaya &amp; Jawa–Bali
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-xs leading-5 text-slate-400">
              *Tarif menyesuaikan tujuan, durasi sewa, dan pilihan skema Unit +
              Kru atau All-In.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">
                <MessageCircle className="h-4 w-4" />
                Pesan via WhatsApp
              </a>
              <a
                href={emailHref}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
                <Mail className="h-4 w-4" />
                Tanya via Email
              </a>
            </div>
          </div>
        </aside>
      </div>

      {relatedVehicles.length > 0 && (
        <section className="mt-16 border-t border-white/10 pt-12">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white">
              Pilihan Armada Bus Lainnya
            </h2>
            <Link
              href="/sewa-bus"
              className="text-sm font-medium text-amber-300 hover:text-amber-200">
              Lihat semua
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {relatedVehicles.map((item) => (
              <Link
                key={item.id}
                href={`/sewa-bus/${getVehicleSlug(item)}`}
                className="group flex flex-col rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-amber-300/40">
                <div className="relative mb-4 h-40 w-full overflow-hidden rounded-2xl bg-white/5">
                  <Image
                    src={item.image}
                    alt={`Sewa ${item.name} Surabaya`}
                    fill
                    unoptimized
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-contain p-3 transition duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Maks. {item.capacity} penumpang
                </p>
                <p className="mt-auto pt-4 text-sm font-medium text-slate-200">
                  Mulai {formatCurrency(item.pricePerDay)} / hari
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdGraph) }}
      />
    </main>
  );
}
