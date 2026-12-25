import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/components/Seo";
import { mockVehicles } from "@/data/mock";
import { formatCurrency } from "@/lib/utils";
import {
  DEFAULT_OG_IMAGE,
  getVehicleSlug,
  isCarVehicle,
} from "@/lib/seo-utils";

const carVehicles = mockVehicles.filter(isCarVehicle);

export const metadata: Metadata = buildMetadata({
  title: "Sewa Mobil Surabaya | PT New Toretto Trans",
  description:
    "Layanan sewa mobil Surabaya dari PT New Toretto Trans untuk perjalanan keluarga, bisnis, dan wisata dengan driver berpengalaman.",
  url: "/sewa-mobil",
  image: DEFAULT_OG_IMAGE,
});

export default function SewaMobilPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
          Sewa Mobil
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-white">
          Armada mobil untuk perjalanan yang lebih fleksibel.
        </h1>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {carVehicles.map((vehicle, index) => {
            const vehicleSlug = getVehicleSlug(vehicle);

            return (
              <Link
                key={vehicle.id}
                href={`/sewa-mobil/${vehicleSlug}`}
                className="block">
                <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-amber-300/40 hover:shadow-lg">
                  <div className="mb-5 flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-white/5 md:h-56 lg:h-64">
                    <Image
                      src={vehicle.image}
                      alt={`Sewa ${vehicle.name} Surabaya`}
                      width={800}
                      height={533}
                      unoptimized
                      loading={index < 2 ? "eager" : "lazy"}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <p className="text-sm font-medium capitalize text-amber-300">
                      {vehicle.type}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-white">
                      {vehicle.name}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      Kapasitas hingga {vehicle.capacity} penumpang.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {vehicle.features.map((feature, featureIndex) => (
                        <span
                          key={`${feature}-${featureIndex}`}
                          className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-300">
                          {feature}
                        </span>
                      ))}
                    </div>

                    <p className="mt-auto pt-5 text-sm font-medium text-slate-200">
                      Mulai {formatCurrency(vehicle.pricePerDay)} / hari
                    </p>
                  </div>
                </article>
              </Link>
            );
          })}

          {carVehicles.length % 2 !== 0 && (
            <article className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
              <h2 className="mt-3 text-xl font-semibold text-white">
                Coming Soon
              </h2>
            </article>
          )}
        </div>
      </section>
    </main>
  );
}
