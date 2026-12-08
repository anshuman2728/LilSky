import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CollectionItem } from "@/data/brand";

export function CollectionCard({ collection }: { collection: CollectionItem }) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#D4E6F1]/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#6EA4C3] hover:shadow-[0_14px_34px_rgba(47,92,120,0.08)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECF5FA]">
        <img
          src={collection.image}
          alt={collection.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-[#FAF7F2]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2F5C78] backdrop-blur-sm">
          {collection.code} • {collection.pillar}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-serif text-xl font-semibold tracking-wide text-[#2F5C78]">
            {collection.name}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-[#3E7394]">
            {collection.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#5A6B78]">
            {collection.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#ECF5FA] pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#2F5C78]">
          <span>Explore Lookbook</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
