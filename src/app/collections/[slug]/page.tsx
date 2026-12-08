import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { COLLECTIONS } from "@/data/brand";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) return { title: "Collection Not Found" };
  return {
    title: collection.name,
    description: `${collection.tagline} ${collection.summary}`,
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = COLLECTIONS.findIndex((c) => c.slug === slug);
  if (index === -1) {
    notFound();
  }

  const collection = COLLECTIONS[index];
  const prevCollection =
    COLLECTIONS[(index - 1 + COLLECTIONS.length) % COLLECTIONS.length];
  const nextCollection = COLLECTIONS[(index + 1) % COLLECTIONS.length];

  return (
    <div>
      {/* Breadcrumb + Hero */}
      <section className="border-b border-[#D4E6F1]/80 bg-gradient-to-b from-[#ECF5FA] to-[#FAF7F2] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#3E7394] hover:text-[#2F5C78]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Collections
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-[#D4E6F1] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F5C78]">
                Collection {collection.code} • {collection.pillar}
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold text-[#2F5C78] sm:text-5xl">
                {collection.name}
              </h1>
              <p className="mt-3 font-serif text-xl italic text-[#3E7394]">
                {collection.tagline}
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#465764]">
                {collection.editorialIntro}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {collection.materials.map((mat) => (
                  <span
                    key={mat}
                    className="rounded-full border border-[#D4E6F1] bg-white px-3.5 py-1.5 text-xs font-medium text-[#2F5C78]"
                  >
                    {mat}
                  </span>
                ))}
                <span className="rounded-full bg-[#F3EDE3] px-3.5 py-1.5 text-xs font-medium text-[#5A4632]">
                  Ages: {collection.ageRange}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-[#D4E6F1] bg-white p-2.5 shadow-sm">
                <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#ECF5FA]">
                  <img
                    src={collection.image}
                    alt={collection.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Showcase Pieces */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3E7394]">
              Categories Included
            </span>
            <ul className="mt-4 space-y-3">
              {collection.categoriesCovered.map((cat) => (
                <li
                  key={cat}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#465764]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3E7394]" />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-3xl border border-[#D4E6F1] bg-[#ECF5FA] p-6">
              <p className="font-serif text-lg font-medium text-[#2F5C78]">
                Interested in {collection.name}?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#465764]">
                Reach out to join the early launch list or inquire about custom gifting and small-batch availability.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2F5C78] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#24485E]"
              >
                Request Early Preview
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3E7394]">
              Lookbook Highlights
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2F5C78]">
              Signature creations in this collection
            </h2>

            <div className="mt-7 space-y-5">
              {collection.pieces.map((piece, idx) => (
                <div
                  key={piece.title}
                  className="rounded-3xl border border-[#D4E6F1] bg-white p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6EA4C3]">
                      Piece 0{idx + 1}
                    </span>
                    <span className="rounded-full bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#5A6B78]">
                      {piece.materialNote}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#2F5C78]">
                    {piece.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#465764]">
                    {piece.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Collection Navigation */}
      <section className="border-t border-[#D4E6F1]/80 bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-stretch justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <Link
            href={`/collections/${prevCollection.slug}`}
            className="group flex items-center gap-3 rounded-2xl border border-[#D4E6F1] bg-[#FAF7F2]/60 px-5 py-4 transition-colors hover:border-[#6EA4C3] hover:bg-[#ECF5FA]/50"
          >
            <ArrowLeft className="h-4 w-4 text-[#2F5C78] transition-transform group-hover:-translate-x-1" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A6B78]">
                Previous Collection
              </p>
              <p className="font-serif text-base font-semibold text-[#2F5C78]">
                {prevCollection.name}
              </p>
            </div>
          </Link>

          <Link
            href={`/collections/${nextCollection.slug}`}
            className="group flex items-center justify-end gap-3 rounded-2xl border border-[#D4E6F1] bg-[#FAF7F2]/60 px-5 py-4 text-right transition-colors hover:border-[#6EA4C3] hover:bg-[#ECF5FA]/50"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A6B78]">
                Next Collection
              </p>
              <p className="font-serif text-base font-semibold text-[#2F5C78]">
                {nextCollection.name}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#2F5C78] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
