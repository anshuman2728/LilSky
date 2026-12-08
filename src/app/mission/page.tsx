import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Leaf,
  Shirt,
  Sparkles,
  Sun,
} from "lucide-react";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description:
    "Building a thoughtful and sustainable world for children while supporting local artisans and empowering women.",
};

const MISSION_ICONS = [
  Sparkles,
  Compass,
  Shirt,
  Leaf,
  HeartHandshake,
  Sun,
];

export default function MissionPage() {
  return (
    <div>
      {/* Header + Vision */}
      <section className="border-b border-[#D4E6F1]/80 bg-gradient-to-b from-[#ECF5FA] to-[#FAF7F2] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
            Our Vision &amp; Mission
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#2F5C78] sm:text-5xl">
            A thoughtful &amp; sustainable world for children
          </h1>
          <div className="mt-8 rounded-[2rem] border border-[#D4E6F1] bg-white px-7 py-8 shadow-xs sm:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3E7394]">
              Our Vision
            </p>
            <p className="mt-3 font-serif text-2xl leading-snug text-[#2F5C78] sm:text-3xl">
              &ldquo;{BRAND.vision}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* 6 Mission Pillars */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
            Our Mission
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2F5C78]">
            Six commitments guiding everything we make
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BRAND.mission.map((item, idx) => {
            const Icon = MISSION_ICONS[idx % MISSION_ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#D4E6F1] bg-white p-7 transition-shadow hover:shadow-[0_12px_30px_rgba(47,92,120,0.06)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ECF5FA] text-[#2F5C78]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#2F5C78]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6B78]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Artisan Empowerment Deep Dive */}
      <section className="border-t border-[#D4E6F1]/80 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-[#D4E6F1] bg-[#FAF7F2] p-2.5">
              <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                <img
                  src="/images/artisan-story.jpg"
                  alt="Artisan hands stitching felt toys with cotton thread in natural sunlight"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
              People &amp; Planet
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2F5C78]">
              Handmade with dignity, designed to last
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#465764]">
              Every felt animal, quiet book stitch, and smocked cotton collar carries the warmth of human hands. LILSKY is committed to partnering with local craftspeople and building meaningful employment opportunities for women artisans.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#465764]">
              By favoring wood, wool felt, organic cotton, and recyclable keepsake packaging over disposable plastic, we help parents choose calmer, longer-lasting pieces for their homes.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 rounded-full bg-[#2F5C78] px-6 py-3 text-sm font-medium text-white hover:bg-[#24485E]"
              >
                See Our Craft in Collections
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#2F5C78]/25 bg-[#ECF5FA] px-6 py-3 text-sm font-medium text-[#2F5C78] hover:border-[#2F5C78]"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
