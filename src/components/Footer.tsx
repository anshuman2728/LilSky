import Link from "next/link";
import { BRAND, COLLECTIONS } from "@/data/brand";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-[#D4E6F1] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-9 w-9" />
              <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#2F5C78]">
                LILSKY
              </span>
            </Link>
            <p className="mt-3 font-serif text-lg italic text-[#3E7394]">
              {BRAND.primarySlogan}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5A6B78]">
              {BRAND.shortDescription}
            </p>
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4E6F1] bg-[#ECF5FA] px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#2F5C78]">
              {BRAND.pillars.map((pillar, index) => (
                <span key={pillar} className="inline-flex items-center gap-2">
                  <span>{pillar}</span>
                  {index < BRAND.pillars.length - 1 && (
                    <span className="text-[#6EA4C3]">•</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F5C78]">
              Brand Collections
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-[#5A6B78] sm:grid-cols-2 md:grid-cols-1">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link
                    href={`/collections/${col.slug}`}
                    className="transition-colors hover:text-[#2F5C78]"
                  >
                    <span className="font-medium text-[#2F5C78]">{col.name}</span>
                    <span className="ml-1.5 text-xs text-[#5A6B78]">— {col.shortName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F5C78]">
              Explore LILSKY
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5A6B78]">
              <li>
                <Link href="/story" className="hover:text-[#2F5C78]">
                  A Parent&apos;s Thought &amp; Story
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#2F5C78]">
                  Full Lookbook &amp; Categories
                </Link>
              </li>
              <li>
                <Link href="/mission" className="hover:text-[#2F5C78]">
                  Vision, Mission &amp; Artisans
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#2F5C78]">
                  Launch Updates &amp; Inquiries
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#ECF5FA] pt-6 text-xs text-[#5A6B78] sm:flex-row sm:items-center">
          <p>{BRAND.welcomeLine}</p>
          <p>© {new Date().getFullYear()} LILSKY • Sustainable Kids&apos; Lifestyle Brand</p>
        </div>
      </div>
    </footer>
  );
}
