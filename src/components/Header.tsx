"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale, NavItem } from "@/i18n/types";
import { locales, localeLabels } from "@/i18n";

interface HeaderProps {
  locale: Locale;
  nav: NavItem[];
}

const localeShorts: Record<Locale, string> = {
  ko: "Korean",
  en: "English",
  zh: "Chinese",
};

function LocaleName({ locale }: { locale: Locale }) {
  if (locale === "zh") return <>孙周延</>;
  if (locale === "en") return <>J. Son</>;
  return <>손주연</>;
}

export default function Header({ locale, nav }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[var(--color-border)]">
      {/* Desktop */}
      <div className="hidden md:flex max-w-5xl mx-auto px-6 items-center justify-between h-16">
        <Link
          href={`/${locale}`}
          className="text-lg font-bold text-[var(--color-primary)]"
        >
          <LocaleName locale={locale} />
        </Link>
        <nav className="flex items-center gap-6">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-1 ml-4 border-l border-[var(--color-border)] pl-4">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                className={`px-2 py-1 text-xs rounded transition-colors ${
                  l === locale
                    ? "bg-[var(--color-primary)] text-white font-semibold"
                    : "text-[var(--color-text-secondary)] hover:bg-gray-100"
                }`}
              >
                {localeLabels[l]}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <div className="flex items-center justify-between px-4 h-12">
          <Link
            href={`/${locale}`}
            className="text-base font-bold text-[var(--color-primary)]"
          >
            <LocaleName locale={locale} />
          </Link>
          <div className="flex items-center gap-1">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                className={`px-1.5 py-1 text-xs font-medium rounded transition-colors ${
                  l === locale
                    ? "bg-[var(--color-primary)] text-white"
                    : "text-[var(--color-text-secondary)]"
                }`}
              >
                {localeShorts[l]}
              </Link>
            ))}
            <button
              className="ml-1 p-1.5 text-[var(--color-text-secondary)]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <nav className="border-t border-[var(--color-border)] bg-white">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block px-6 py-3 text-sm text-[var(--color-text-secondary)] hover:bg-gray-50 active:bg-gray-100"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
