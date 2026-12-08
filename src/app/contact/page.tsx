import type { Metadata } from "next";
import { Heart, Mail, Sparkles } from "lucide-react";
import { BRAND } from "@/data/brand";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Connect With Us",
  description:
    "Connect with LILSKY for early launch previews, custom personalised children's gifts, and artisan collaborations.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-[#D4E6F1]/80 bg-gradient-to-b from-[#ECF5FA] to-[#FAF7F2] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E7394]">
            Connect With LILSKY
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#2F5C78] sm:text-5xl">
            Growing a little world together
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#465764]">
            Whether you&apos;re a parent waiting for our first collection drop, looking for a personalised keepsake gift, or an artisan studio wanting to collaborate — we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#D4E6F1] bg-white p-6">
              <Sparkles className="h-5 w-5 text-[#3E7394]" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#2F5C78]">
                Early Launch Circle
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5A6B78]">
                Be the first to know when LILSKY PLAY, CREATE, IMAGINE, CUSTOM, EVERYDAY, and CELEBRATE open for orders.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D4E6F1] bg-white p-6">
              <Heart className="h-5 w-5 text-[#3E7394]" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#2F5C78]">
                Artisan &amp; Women Makers
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5A6B78]">
                We welcome inquiries from local craft collectives, hand-embroidery studios, and sustainable textile makers.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D4E6F1] bg-[#ECF5FA] p-6">
              <Mail className="h-5 w-5 text-[#2F5C78]" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#2F5C78]">
                {BRAND.welcomeLine}
              </h2>
              <p className="mt-1.5 text-sm text-[#465764]">
                {BRAND.primarySlogan}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
