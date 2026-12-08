import Link from "next/link";
import { ArrowRight, Heart, Leaf, Sparkles } from "lucide-react";
import { BRAND, CATEGORY_OVERVIEW, COLLECTIONS } from "@/data/brand";
import { CollectionCard } from "@/components/CollectionCard";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#D4E6F1]/70 bg-gradient-to-b from-[#ECF5FA]/80 via-[#FAF7F2] to-[#FAF7F2]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4E6F1] bg-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#2F5C78] shadow-xs">
              {BRAND.pillars.map((pillar, idx) => (
                <span key={pillar} className="inline-flex items-center gap-2">
                  <span>{pillar}</span>
                  {idx < BRAND.pillars.length - 1 && (
                    <span className="text-[#6EA4C3]">•</span>
                  )}
                </span>
              ))}
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-[#2F5C78] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {BRAND.name}
            </h1>
            <p className="mt-3 font-serif text-2xl italic text-[#3E7394] sm:text-3xl">
              {BRAND.primarySlogan}
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#5A6B78]">
              {BRAND.tagline}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#465764] sm:text-lg">
              {BRAND.shortDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 rounded-full bg-[#2F5C78] px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#24485E]"
              >
                Explore Collections
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/story"
                className="inline-flex items-center gap-2 rounded-full border border-[#2F5C78]/25 bg-white px-6 py-3 text-sm font-medium text-[#2F5C78] transition-colors hover:border-[#2F5C78] hover:bg-[#ECF5FA]"
              >
                Read Our Story
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#D4E6F1] bg-white p-2.5 shadow-[0_20px_50px_rgba(47,92,120,0.1)]">
              <div className="aspect-[16/11] w-full overflow-hidden rounded-[1.5rem] bg-[#ECF5FA]">
                <img
                  src="/images/hero-lilsky.jpg"
                  alt="Handcrafted beechwood toys, sky-blue felt bird, organic cotton clothes, and fabric activity book on warm linen"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-[#D4E6F1] bg-white/95 px-5 py-4 shadow-sm sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 sm:max-w-xs">
              <p className="font-serif text-sm italic text-[#2F5C78]">
                &ldquo;From one parent&apos;s heart to another.&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#5A6B78]">
                Mindful materials, less unnecessary plastic, and meaningful childhood moments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Parent's Thought Band */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="rounded-[2rem] border border-[#D4E6F1] bg-[#ECF5FA] px-6 py-10 sm:px-12 sm:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
              A Parent&apos;s Thought Behind LILSKY
            </span>
            <blockquote className="mt-4 font-serif text-2xl leading-snug text-[#2F5C78] sm:text-3xl">
              &ldquo;Because we believe it&apos;s not about having more things,
              but about choosing things that bring more meaning to little moments.&rdquo;
            </blockquote>
            <p className="mt-5 text-base leading-relaxed text-[#465764]">
              {BRAND.parentClosing}
            </p>
            <div className="mt-7">
              <Link
                href="/story"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F5C78] underline decoration-[#6EA4C3] decoration-2 underline-offset-4 hover:text-[#1F2D37]"
              >
                Read the full founder note
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Brand Collections */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
              Brand Collections
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2F5C78] sm:text-4xl">
              Thoughtful childhood products
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5A6B78] sm:text-base">
              {BRAND.positioning}
            </p>
          </div>
          <Link
            href="/collections"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D4E6F1] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2F5C78] transition-colors hover:border-[#2F5C78] hover:bg-[#ECF5FA]"
          >
            View All 6 Collections
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((collection) => (
            <CollectionCard key={collection.slug} collection={collection} />
          ))}
        </div>
      </section>

      {/* What Our Collection Includes */}
      <section className="border-y border-[#D4E6F1]/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
              What We Create
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2F5C78]">
              From playful learning to soft cotton kidswear
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A6B78] sm:text-base">
              Eight thoughtful categories unified under one calm, sustainable brand identity.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORY_OVERVIEW.map((item) => (
              <Link
                key={item.category}
                href={`/collections/${item.collectionSlug}`}
                className="group rounded-2xl border border-[#D4E6F1] bg-[#FAF7F2]/65 p-5 transition-all hover:border-[#6EA4C3] hover:bg-[#ECF5FA]/50"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3E7394]">
                  {item.collectionName}
                </span>
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#2F5C78] group-hover:underline">
                  {item.category}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A6B78]">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Artisan & Sustainability Feature */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-[#D4E6F1] bg-white p-2.5 shadow-sm">
              <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#F3EDE3]">
                <img
                  src="/images/artisan-story.jpg"
                  alt="Woman artisan hand-stitching a sky-blue felt toy on a sunlit wooden worktable"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
              Conscious Craft &amp; Community
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2F5C78] sm:text-4xl">
              Supporting local artisans &amp; empowering women
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#465764]">
              We believe in mindful choices, thoughtful materials, less unnecessary plastic, and more meaningful experiences.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#465764]">
              Our dream is also to support local artisans and create opportunities for women through handmade and sustainable production — making childhood more creative, joyful, and meaningful one little product at a time.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#D4E6F1] bg-white p-4">
                <Leaf className="h-5 w-5 text-[#3E7394]" />
                <p className="mt-2 text-xs font-semibold text-[#2F5C78]">
                  Responsible Materials
                </p>
                <p className="mt-1 text-xs text-[#5A6B78]">
                  Natural wood, cotton &amp; felt
                </p>
              </div>
              <div className="rounded-2xl border border-[#D4E6F1] bg-white p-4">
                <Heart className="h-5 w-5 text-[#3E7394]" />
                <p className="mt-2 text-xs font-semibold text-[#2F5C78]">
                  Women Artisans
                </p>
                <p className="mt-1 text-xs text-[#5A6B78]">
                  Meaningful handmade craft
                </p>
              </div>
              <div className="rounded-2xl border border-[#D4E6F1] bg-white p-4">
                <Sparkles className="h-5 w-5 text-[#3E7394]" />
                <p className="mt-2 text-xs font-semibold text-[#2F5C78]">
                  Less Plastic
                </p>
                <p className="mt-1 text-xs text-[#5A6B78]">
                  Heirloom-minded design
                </p>
              </div>
            </div>

            <div className="mt-7">
              <Link
                href="/mission"
                className="inline-flex items-center gap-2 rounded-full border border-[#2F5C78] bg-[#FAF7F2] px-6 py-2.5 text-sm font-medium text-[#2F5C78] transition-colors hover:bg-[#2F5C78] hover:text-white"
              >
                Explore Our Vision &amp; Mission
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Closing Banner */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-[#D4E6F1] bg-[#2F5C78] px-7 py-12 text-center text-white md:flex-row md:px-12 md:text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B8D5E6]">
              Launching Soon
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
              {BRAND.welcomeLine}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#DCEBF3]">
              Join our early circle for collection previews, custom gifting inquiries, and artisan collaboration notes.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#2F5C78] transition-colors hover:bg-[#ECF5FA]"
          >
            Stay Connected
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
