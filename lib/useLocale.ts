"use client";

import { usePathname } from "next/navigation";
import { type Locale, localeFromPath, localizeHref } from "@/lib/i18n";

// Bahasa halaman saat ini (dari URL) beserta helper tautan internalnya.
// Dipakai komponen client yang dirender di rute Indonesia maupun /en.
export function useLocale(): { locale: Locale; href: (path: string) => string } {
  const locale = localeFromPath(usePathname());
  return { locale, href: (path: string) => localizeHref(path, locale) };
}
