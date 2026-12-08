"use client";

import { useState } from "react";
import { BRAND, COLLECTIONS } from "@/data/brand";
import { CollectionCard } from "./CollectionCard";

const FILTERS = ["ALL", ...BRAND.pillars] as const;

export function CollectionFilterGrid() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("ALL");

  const visible =
    active === "ALL"
      ? COLLECTIONS
      : COLLECTIONS.filter((c) => c.pillar === active);

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2.5"
        role="tablist"
        aria-label="Filter collections by brand pillar"
      >
        {FILTERS.map((pillar) => {
          const isSelected = active === pillar;
          return (
            <button
              key={pillar}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(pillar)}
              className={`rounded-full px-5 py-2 text-xs font-semibold tracking-[0.18em] transition-all ${
                isSelected
                  ? "bg-[#2F5C78] text-white shadow-xs"
                  : "border border-[#D4E6F1] bg-white text-[#2F5C78] hover:border-[#6EA4C3] hover:bg-[#ECF5FA]"
              }`}
            >
              {pillar === "ALL" ? "ALL COLLECTIONS" : pillar}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((collection) => (
          <CollectionCard key={collection.slug} collection={collection} />
        ))}
      </div>
    </div>
  );
}
