"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/story", label: "Our Story" },
  { href: "/collections", label: "Collections" },
  { href: "/mission", label: "Vision & Mission" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4E6F1]/80 bg-[#FAF7F2]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-[0.14em] text-[#2F5C78]">
              LILSKY
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#5A6B78] sm:block">
              A little world for growing minds
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-[#2F5C78] underline decoration-[#6EA4C3] decoration-2 underline-offset-8"
                  : "text-[#5A6B78] hover:text-[#2F5C78]"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
              isActive("/contact")
                ? "bg-[#2F5C78] text-white shadow-sm"
                : "border border-[#2F5C78]/25 bg-[#ECF5FA] text-[#2F5C78] hover:border-[#2F5C78] hover:bg-[#2F5C78] hover:text-white"
            }`}
          >
            Connect With Us
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-[#D4E6F1] bg-white p-2 text-[#2F5C78] md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#D4E6F1] bg-[#FAF7F2] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-2 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-[#ECF5FA] text-[#2F5C78]"
                    : "text-[#5A6B78] hover:bg-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-[#2F5C78] px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              Connect With Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
