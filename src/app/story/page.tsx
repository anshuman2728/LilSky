import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "A parent's thought behind LILSKY — growing a little world of love, learning and creativity.",
};

export default function StoryPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#D4E6F1]/80 bg-gradient-to-b from-[#ECF5FA] to-[#FAF7F2] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
            Brand Identity &amp; Story
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#2F5C78] sm:text-5xl">
            A parent&apos;s thought behind LILSKY
          </h1>
          <p className="mt-4 font-serif text-xl italic text-[#3E7394] sm:text-2xl">
            {BRAND.primarySlogan}
          </p>
        </div>
      </section>

      {/* Narrative Letter */}
      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-[#D4E6F1] bg-white p-7 shadow-xs sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3E7394]">
                From One Parent&apos;s Heart to Another
              </p>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#354652] sm:text-[1.06rem]">
                {BRAND.parentStory.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-7 border-l-2 border-[#6EA4C3] pl-4 font-serif text-lg italic text-[#2F5C78]">
                {BRAND.parentClosing}
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-[#D4E6F1] bg-white p-2.5 shadow-xs">
              <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#ECF5FA]">
                <img
                  src="/images/hero-lilsky.jpg"
                  alt="LILSKY handcrafted wooden toys, felt creations, and organic cotton clothing"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[#D4E6F1] bg-[#ECF5FA] p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F5C78]">
                Brand Positioning
              </h2>
              <p className="mt-2 font-serif text-lg font-medium text-[#2F5C78]">
                LILSKY is a sustainable kids&apos; lifestyle brand.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#465764]">
                {BRAND.positioning}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Expressions / Slogans */}
      <section className="border-t border-[#D4E6F1]/80 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
              Words We Live By
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2F5C78]">
              Little sentiments woven into every piece
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND.secondarySlogans.map((line) => (
              <div
                key={line}
                className="flex items-center justify-center rounded-2xl border border-[#D4E6F1] bg-[#FAF7F2] px-6 py-6 text-center"
              >
                <p className="font-serif text-lg italic text-[#2F5C78]">
                  &ldquo;{line}&rdquo;
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center gap-4">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 rounded-full bg-[#2F5C78] px-7 py-3 text-sm font-medium text-white hover:bg-[#24485E]"
            >
              Explore the Collections
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
