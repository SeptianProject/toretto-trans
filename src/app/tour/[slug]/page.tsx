import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Star,
  Users,
  XCircle,
} from "lucide-react";
import { mockTestimonials, mockTours } from "@/data/mock";
import { formatCurrency } from "@/lib/utils";
import { buildMetadata } from "@/components/Seo";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://toretto.biz.id"
).replace(/\/$/, "");
const WHATSAPP_NUMBER = "6285103632966";
const CONTACT_EMAIL = "pt.newtorettotrans@gmail.com";

function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, SITE_URL).toString();
}

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return mockTours.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tour = mockTours.find((t) => t.slug === slug);

  if (!tour) {
    return {
      title: "Paket Tour Tidak Ditemukan | PT New Toretto Trans",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: `${tour.title} (${tour.duration}) | PT New Toretto Trans`,
    description: tour.description,
    url: `/tour/${tour.slug}`,
    image: tour.image,
  });
}

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params;
  const tour = mockTours.find((t) => t.slug === slug);

  if (!tour) {
    notFound();
  }

  const pageUrl = toAbsoluteUrl(`/tour/${tour.slug}`);
  const imageUrl = toAbsoluteUrl(tour.image);
  const highlights = tour.highlights ?? [];
  const includes = tour.includes ?? [];
  const excludes = tour.excludes ?? [];
  const itinerary = tour.itinerary ?? [];
  const formattedPrice = formatCurrency(tour.price);

  const participantLabel =
    tour.minParticipants && tour.maxParticipants
      ? `${tour.minParticipants}–${tour.maxParticipants} peserta`
      : tour.minParticipants
        ? `Min. ${tour.minParticipants} peserta`
        : null;

  const whatsappMessage = [
    "Halo Admin PT New Toretto Trans, saya ingin pesan / tanya detail paket tour:",
    `- Paket: ${tour.title}`,
    `- Durasi: ${tour.duration}`,
    `- Harga Mulai: ${formattedPrice} / pax`,
    "- Tanggal Rencana: ",
    "- Jumlah Peserta: ",
  ].join("\n");

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;
  const emailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Booking ${tour.title}`,
  )}`;

  const faqs = [
    {
      q: "Apa saja yang termasuk dalam paket ini?",
      a:
        includes.length > 0
          ? `Fasilitas yang termasuk meliputi: ${includes.join(", ")}.`
          : "Transportasi PP, akomodasi (sesuai durasi paket), pemandu wisata, serta konsumsi sesuai itinerary yang disepakati.",
    },
    {
      q: "Berapa jumlah peserta untuk paket ini?",
      a: participantLabel
        ? `Kapasitas paket ini untuk ${participantLabel}. Jika jumlah rombongan berbeda, biaya dapat disesuaikan.`
        : "Hubungi tim kami via WhatsApp untuk penyesuaian jumlah peserta.",
    },
    {
      q: "Bagaimana cara memesan paket tour ini?",
      a: "Klik tombol Pesan via WhatsApp untuk mengecek ketersediaan jadwal, rincian biaya tertulis, dan ketentuan uang muka (DP).",
    },
  ];

  // Tanpa aggregateRating selama rating/reviewCount masih data mock
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        "@id": `${pageUrl}#trip`,
        name: tour.title,
        description: tour.description,
        image: imageUrl,
        url: pageUrl,
        touristType: tour.category,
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
          price: tour.price,
          priceCurrency: "IDR",
          availability: "https://schema.org/InStock",
          url: pageUrl,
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
            name: "Paket Tour",
            item: toAbsoluteUrl("/tour"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: tour.title,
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

  const relatedTestimonials = mockTestimonials.filter(
    (item) => item.tourName === tour.title,
  );
  const relatedTours = mockTours
    .filter((item) => item.slug !== tour.slug)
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
        <Link href="/tour" className="transition hover:text-amber-300">
          Paket Tour
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-slate-200">{tour.title}</span>
      </nav>

      <Link
        href="/tour"
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-amber-300 transition hover:text-amber-200">
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Semua Paket
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-amber-400/15 px-3 py-1 font-medium text-amber-300">
              {tour.category}
            </span>
            {tour.isPopular && (
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 font-medium text-emerald-300">
                Populer
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
              {tour.rating.toFixed(1)}
              {tour.reviewCount ? (
                <span className="text-slate-400">
                  ({tour.reviewCount} ulasan)
                </span>
              ) : null}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Clock className="h-4 w-4 text-amber-300" />
              {tour.duration}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {tour.title}
          </h1>

          <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <Image
              src={tour.image}
              alt={tour.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <section className="mt-8">
            <h2 className="text-xl font-semibold text-white">
              Tentang Paket Ini
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-300">
              {tour.description}
            </p>
          </section>

          {highlights.length > 0 && (
            <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold text-white">
                Highlight Perjalanan
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-6 text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {itinerary.length > 0 && (
            <section className="mt-8">
              <h2 className="text-xl font-semibold text-white">
                Rencana Perjalanan (Itinerary)
              </h2>
              <div className="mt-4 space-y-4">
                {itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-amber-400/15 px-3 py-0.5 text-xs font-semibold text-amber-300">
                        {step.day}
                      </span>
                      <h3 className="text-base font-semibold text-white">
                        {step.title}
                      </h3>
                    </div>
                    <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm leading-6 text-slate-300">
                      {step.activities.map((activity) => (
                        <li key={activity}>{activity}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(includes.length > 0 || excludes.length > 0) && (
            <section className="mt-8 grid gap-4 sm:grid-cols-2">
              {includes.length > 0 && (
                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                  <h2 className="text-base font-semibold text-white">
                    Sudah Termasuk (Include)
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200">
                    {includes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {excludes.length > 0 && (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h2 className="text-base font-semibold text-white">
                    Belum Termasuk (Exclude)
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {excludes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {relatedTestimonials.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-semibold text-white">
                Ulasan Peserta
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {relatedTestimonials.map((review) => (
                  <blockquote
                    key={review.id}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-300">
                    <p className="text-sm leading-6">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                    <footer className="mt-3 text-xs text-slate-400">
                      — {review.name} • {review.date}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </section>
          )}

          <section className="mt-10">
            <h2 className="text-xl font-semibold text-white">
              Pertanyaan Umum
            </h2>
            <div className="mt-4 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-300">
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
              Ringkasan Paket
            </p>
            <p className="mt-3 text-sm text-slate-400">Harga mulai dari</p>
            <p className="mt-1 text-3xl font-semibold text-white">
              {formattedPrice}
              <span className="ml-1 text-sm font-normal text-slate-400">
                / pax
              </span>
            </p>

            <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-slate-300">
              <div className="flex items-center justify-between gap-4">
                <dt className="inline-flex items-center gap-2 text-slate-400">
                  <Clock className="h-4 w-4 text-amber-300" />
                  Durasi
                </dt>
                <dd className="text-right font-medium text-white">
                  {tour.duration}
                </dd>
              </div>
              {participantLabel && (
                <div className="flex items-center justify-between gap-4">
                  <dt className="inline-flex items-center gap-2 text-slate-400">
                    <Users className="h-4 w-4 text-amber-300" />
                    Peserta
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {participantLabel}
                  </dd>
                </div>
              )}
              {tour.meetingPoint && (
                <div className="flex items-start justify-between gap-4">
                  <dt className="inline-flex shrink-0 items-center gap-2 text-slate-400">
                    <MapPin className="mt-0.5 h-4 w-4 text-amber-300" />
                    Titik Jemput
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {tour.meetingPoint}
                  </dd>
                </div>
              )}
            </dl>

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

      {relatedTours.length > 0 && (
        <section className="mt-16 border-t border-white/10 pt-12">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white">
              Paket Tour Lainnya
            </h2>
            <Link
              href="/tour"
              className="text-sm font-medium text-amber-300 hover:text-amber-200">
              Lihat semua
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {relatedTours.map((item) => (
              <Link
                key={item.id}
                href={`/tour/${item.slug}`}
                className="group flex flex-col rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-amber-300/40">
                <div className="relative mb-4 h-40 w-full overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs font-medium text-amber-300">
                  {item.category}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-auto pt-4 text-sm text-slate-300">
                  {item.duration} • {formatCurrency(item.price)}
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
