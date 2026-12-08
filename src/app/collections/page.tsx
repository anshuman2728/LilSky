import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND, CATEGORY_OVERVIEW } from "@/data/brand";
import { CollectionFilterGrid } from "@/components/CollectionFilterGrid";

export const metadata: Metadata = {
  title: "Collections Lookbook",
  description:
    "Explore LILSKY PLAY, CREATE, IMAGINE, CUSTOM, EVERYDAY, and CELEBRATE — thoughtful childhood toys, books, play tents, and cotton kidswear.",
};

export default function CollectionsPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#D4E6F1]/80 bg-gradient-to-b from-[#ECF5FA] to-[#FAF7F2] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
            The LILSKY Lookbook
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#2F5C78] sm:text-5xl">
            Six thoughtful worlds for growing minds
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#465764]">
            {BRAND.positioning}
          </p>
        </div>
      </section>

      {/* Filterable Collections Grid */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <CollectionFilterGrid />
      </section>

      {/* Category Matrix from Brand Identity */}
      <section className="border-t border-[#D4E6F1]/80 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
                Complete Category Guide
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2F5C78]">
                Our collection includes
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F5C78] underline decoration-[#6EA4C3] decoration-2 underline-offset-4"
            >
              Inquire about early pieces
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-[#D4E6F1]">
            <div className="divide-y divide-[#ECF5FA]">
              {CATEGORY_OVERVIEW.map((row) => (
                <Link
                  key={row.category}
                  href={`/collections/${row.collectionSlug}`}
                  className="grid items-center gap-2 bg-[#FAF7F2]/40 px-6 py-4 transition-colors hover:bg-[#ECF5FA]/60 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="font-serif text-lg font-semibold text-[#2F5C78] sm:col-span-4">
                    {row.category}
                  </div>
                  <div className="text-sm text-[#465764] sm:col-span-5">
                    {row.description}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3E7394] sm:col-span-3 sm:text-right">
                    {row.collectionName} →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
